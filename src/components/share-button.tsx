import * as React from 'react';
import { Button } from '@astryxdesign/core/Button';
import { Dialog, DialogHeader } from '@astryxdesign/core/Dialog';
import { HStack } from '@astryxdesign/core/HStack';
import { TextInput } from '@astryxdesign/core/TextInput';
import { VStack } from '@astryxdesign/core/VStack';
import { shareCurrentUrl } from '../lib/share';
import { Icon } from '@astryxdesign/core/Icon';
import { Check, Share2 } from 'lucide-react';

/** 공유 결과 문구. `ShareOutcome` 의 갈래와 1:1 이다. */
const SHARE_STATUS = {
  copied: '링크를 복사했어요',
  failed: '복사하지 못했어요. 직접 복사해주세요.',
} as const;

const STATUS_RESET_MS = 2000;

/**
 * 헤더의 공유 버튼.
 *
 * 결과는 세 갈래다 — OS 공유창이 열렸거나, 클립보드에 복사됐거나, 둘 다 막혀
 * 링크를 직접 보여줘야 하거나. 카카오톡 같은 인앱 브라우저에서 clipboard 가
 * 막히는 일이 흔해서 마지막 갈래가 반드시 필요하다.
 */
export function ShareButton({ title }: { title: string }) {
  const [status, setStatus] = React.useState<string | null>(null);
  const [manualUrl, setManualUrl] = React.useState<string | null>(null);
  const resetTimer = React.useRef<number | null>(null);

  React.useEffect(
    () => () => {
      if (resetTimer.current !== null) window.clearTimeout(resetTimer.current);
    },
    []
  );

  function flash(message: string) {
    setStatus(message);
    if (resetTimer.current !== null) window.clearTimeout(resetTimer.current);
    resetTimer.current = window.setTimeout(() => setStatus(null), STATUS_RESET_MS);
  }

  async function share() {
    const outcome = await shareCurrentUrl(title);
    if (outcome.kind === 'manual') {
      setManualUrl(outcome.url);
      return;
    }
    // 'shared' 는 OS 공유창이 스스로 피드백을 준다 — 덧붙이지 않는다.
    if (outcome.kind === 'copied') flash(SHARE_STATUS.copied);
    else if (outcome.kind === 'failed') flash(SHARE_STATUS.failed);
  }

  return (
    <>
      {/* astryx 아이콘 레지스트리에 share 가 없다 — lucide 를 직접 넘긴다. */}
      <Button
        variant="ghost"
        size="sm"
        icon={<Icon icon={status ? Check : Share2} size="sm" />}
        label={status ?? '공유'}
        clickAction={share}
      />
      <ManualShareDialog url={manualUrl} onClose={() => setManualUrl(null)} />
    </>
  );
}

/**
 * 자동 복사가 전부 막혔을 때의 마지막 수단. 주소를 띄우고 전체 선택해 둬서 길게
 * 눌러 복사하게 한다.
 */
function ManualShareDialog({ url, onClose }: { url: string | null; onClose: () => void }) {
  return (
    <Dialog
      isOpen={!!url}
      onOpenChange={(isOpen) => {
        if (!isOpen) onClose();
      }}
    >
      <VStack gap={4}>
        <DialogHeader
          title="링크 복사"
          subtitle="자동으로 복사하지 못했어요. 주소를 길게 눌러 복사해주세요."
          onOpenChange={(isOpen) => {
            if (!isOpen) onClose();
          }}
        />
        <TextInput
          label="공유 링크"
          isLabelHidden
          value={url ?? ''}
          // 읽기 전용이다. 값은 바뀌지 않고, 포커스마다 전체를 선택해 둔다.
          onChange={() => undefined}
          onFocus={(event) => (event.currentTarget as HTMLInputElement).select()}
        />
        <HStack justify="end">
          <Button variant="primary" label="닫기" onClick={onClose} />
        </HStack>
      </VStack>
    </Dialog>
  );
}
