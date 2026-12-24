/**
 * 공통 share 유틸. native share sheet → clipboard API → execCommand fallback.
 * 인앱 브라우저(카카오톡, 페이스북 등)에서 navigator.clipboard 차단되는 경우까지 대응.
 */

export type ShareOutcome =
  | { kind: 'shared' } // OS share sheet 성공
  | { kind: 'cancelled' } // 사용자가 OS share sheet를 닫음
  | { kind: 'copied' } // 클립보드 복사 성공
  | { kind: 'manual'; url: string } // 복사 API 전부 실패 → URL 직접 노출 필요
  | { kind: 'failed' };

/**
 * execCommand('copy') fallback — navigator.clipboard이 차단된 인앱 브라우저 대응용.
 * 숨김 textarea를 만들어 select → execCommand('copy').
 */
function copyViaExecCommand(text: string): boolean {
  if (typeof document === 'undefined') {
    return false;
  }

  const ta = document.createElement('textarea');
  ta.value = text;
  // iOS에서 readOnly + 화면 밖 위치 트릭 필요.
  ta.setAttribute('readonly', '');
  ta.style.position = 'fixed';
  ta.style.top = '0';
  ta.style.left = '0';
  ta.style.opacity = '0';
  ta.style.pointerEvents = 'none';
  document.body.appendChild(ta);
  try {
    ta.focus();
    ta.select();
    ta.setSelectionRange(0, text.length);
    return document.execCommand('copy');
  } catch {
    return false;
  } finally {
    document.body.removeChild(ta);
  }
}

export async function shareUrl(url: string, title: string): Promise<ShareOutcome> {
  // 1) Native share sheet (iOS Safari, Android Chrome, 일부 안드 인앱).
  if (typeof navigator !== 'undefined' && typeof navigator.share === 'function') {
    try {
      await navigator.share({ title, url });
      return { kind: 'shared' };
    } catch (err) {
      if (err instanceof Error && err.name === 'AbortError') {
        return { kind: 'cancelled' };
      }
      // NotAllowedError → clipboard fallback.
    }
  }

  // 2) Modern Clipboard API (HTTPS + 데스크톱/정상 브라우저).
  if (typeof navigator !== 'undefined' && navigator.clipboard?.writeText) {
    try {
      await navigator.clipboard.writeText(url);
      return { kind: 'copied' };
    } catch {
      /* fall through */
    }
  }

  // 3) execCommand 폴백 (인앱 브라우저 대응).
  if (copyViaExecCommand(url)) {
    return { kind: 'copied' };
  }

  // 4) 최후 수단 — UI에서 URL dialog로 노출해 직접 복사하도록.
  return { kind: 'manual', url };
}

/** 현재 페이지를 공유 (sugar). */
export function shareCurrentUrl(title: string): Promise<ShareOutcome> {
  if (typeof window === 'undefined') {
    return Promise.resolve({ kind: 'failed' });
  }

  return shareUrl(window.location.href, title);
}
