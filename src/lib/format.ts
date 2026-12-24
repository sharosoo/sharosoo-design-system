// Shared formatting helpers for React and non-React consumers.

export type TrendDirection = 'up' | 'down' | 'neutral';

/** Korean Won full format: 1234567 -> "1,234,567원". */
export function formatWon(value: number): string {
  return `${value.toLocaleString('ko-KR')}원`;
}

/** Korean Won abbreviated format: 3,500원 / 1,870만원 / 3.8억원 / 1.2조원. */
export function formatKRW(value: number): string {
  const { number, unit } = splitNumberUnit(value);
  return `${number}${unit}`;
}

/** Split number and unit for JSX big-number + small-unit layouts. */
export function splitNumberUnit(value: number): { number: string; unit: string } {
  const abs = Math.abs(value);
  const sign = value < 0 ? '-' : '';

  if (abs >= 1_000_000_000_000) {
    return { number: `${sign}${(abs / 1_000_000_000_000).toFixed(1)}`, unit: '조원' };
  }
  if (abs >= 100_000_000) {
    return { number: `${sign}${(abs / 100_000_000).toFixed(1)}`, unit: '억원' };
  }
  if (abs >= 10_000) {
    return { number: `${sign}${Math.round(abs / 10_000).toLocaleString('ko-KR')}`, unit: '만원' };
  }
  return { number: `${sign}${abs.toLocaleString('ko-KR')}`, unit: '원' };
}

/** Thousand separator formatting with fixed decimal places. */
export function formatNumber(value: number, decimals = 0): string {
  return value.toLocaleString('ko-KR', {
    minimumFractionDigits: decimals,
    maximumFractionDigits: decimals,
  });
}

/** Generic currency formatter. */
export function formatCurrency(value: number, locale = 'en-US', currency = 'USD'): string {
  return new Intl.NumberFormat(locale, {
    style: 'currency',
    currency,
    maximumFractionDigits: 0,
  }).format(value);
}

/** Trend percent format: +12.4% / -3.2%. */
export function formatPercent(value: number, decimals = 1): string {
  const prefix = value > 0 ? '+' : '';
  return `${prefix}${value.toFixed(decimals)}%`;
}

export function getTrendDirection(value: number): TrendDirection {
  if (value > 0) return 'up';
  if (value < 0) return 'down';
  return 'neutral';
}

/** Korean full date format: 2026년 3월 27일 금요일. */
export function formatDateKR(date: Date): string {
  const weekdays = ['일요일', '월요일', '화요일', '수요일', '목요일', '금요일', '토요일'];
  const y = date.getFullYear();
  const m = date.getMonth() + 1;
  const d = date.getDate();
  const w = weekdays[date.getDay()];
  return `${y}년 ${m}월 ${d}일 ${w}`;
}

/** Locale-aware long date with weekday. */
export function formatLongDateWithWeekday(date: Date, locale = 'en-US'): string {
  return date.toLocaleDateString(locale, {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
    weekday: 'long',
  });
}

/** Chart axis date: 03/20. */
export function formatDateShort(date: Date): string {
  const m = String(date.getMonth() + 1).padStart(2, '0');
  const d = String(date.getDate()).padStart(2, '0');
  return `${m}/${d}`;
}

/** YYYY-MM-DD -> M월 D일. */
export function shortDate(value: string): string {
  const [, m, d] = value.split('-').map(Number);
  return `${m}월 ${d}일`;
}

/** Relative time for Korean and English UI. */
export function formatRelativeTime(
  date: Date,
  locale: 'ko' | 'en' = 'en',
  now = new Date()
): string {
  const diff = now.getTime() - date.getTime();
  const minutes = Math.floor(diff / 60_000);
  const hours = Math.floor(diff / 3_600_000);
  const days = Math.floor(diff / 86_400_000);

  if (locale === 'ko') {
    if (minutes < 1) return '방금 전';
    if (minutes < 60) return `${minutes}분 전`;
    if (hours < 24) return `${hours}시간 전`;
    if (days === 1) return '어제';
    if (days < 7) return `${days}일 전`;
    return `${date.getMonth() + 1}월 ${date.getDate()}일`;
  }

  if (minutes < 1) return 'just now';
  if (minutes < 60) return `${minutes}m ago`;
  if (hours < 24) return `${hours}h ago`;
  if (days === 1) return 'yesterday';
  if (days < 7) return `${days}d ago`;
  return date.toLocaleDateString('en-US', { month: 'short', day: 'numeric' });
}

/** Date range: 3/20 ~ 3/27. */
export function formatDateRange(start: Date, end: Date): string {
  return `${start.getMonth() + 1}/${start.getDate()} ~ ${end.getMonth() + 1}/${end.getDate()}`;
}

/** Profile name -> initials (Korean names use one visible character). */
export function initials(name: string): string {
  const trimmed = name.trim();
  if (!trimmed) return '?';
  if (/^[ㄱ-ㅎ가-힣]/u.test(trimmed)) return trimmed.slice(0, 1);
  return trimmed.slice(0, 2).toUpperCase();
}

/** Keep only digits and cap length for numeric form fields. */
export function onlyDigits(value: string, maxLength: number): string {
  return value.replace(/\D/g, '').slice(0, maxLength);
}
