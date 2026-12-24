import * as React from 'react';
import { HStack } from '@astryxdesign/core/HStack';
import { Text } from '@astryxdesign/core/Text';
import { TextInput } from '@astryxdesign/core/TextInput';

interface Props {
  /** YYYY-MM-DD. 빈 문자열이면 미입력. */
  value: string;
  onChange: (next: string) => void;
  /** 세 칸 각각의 접근성 라벨 앞에 붙는 이름 ("시작일" 등). */
  label: string;
}

/**
 * 캘린더 없는 세 칸 숫자 날짜 입력.
 *
 * 잘못된 조합에서는 `onChange` 를 부르지 않는다 — 화면에는 입력한 그대로 두고
 * 바깥 상태는 마지막으로 유효했던 값을 유지한다. 사용자가 연도를 고치는 중에
 * 값이 튀지 않게 하려는 것이다.
 */
export function DateInput({ value, onChange, label }: Props) {
  const [y, m, d] = value.split('-');
  const [yy, setYy] = React.useState(y ?? '');
  const [mm, setMm] = React.useState(m ?? '');
  const [dd, setDd] = React.useState(d ?? '');

  React.useEffect(() => {
    const [ny, nm, nd] = value.split('-');
    setYy(ny ?? '');
    setMm(nm ?? '');
    setDd(nd ?? '');
  }, [value]);

  function commit(yStr: string, mStr: string, dStr: string) {
    const yn = Number.parseInt(yStr, 10);
    const mn = Number.parseInt(mStr, 10);
    const dn = Number.parseInt(dStr, 10);
    if (!Number.isFinite(yn) || !Number.isFinite(mn) || !Number.isFinite(dn)) return;
    if (yn < 1900 || yn > 2100) return;
    if (mn < 1 || mn > 12) return;
    if (dn < 1 || dn > 31) return;
    onChange(
      `${String(yn).padStart(4, '0')}-${String(mn).padStart(2, '0')}-${String(dn).padStart(2, '0')}`
    );
  }

  const digits = (raw: string, max: number) => raw.replace(/\D/g, '').slice(0, max);

  return (
    <HStack gap={2} align="end">
      <TextInput
        label={`${label} 연도`}
        isLabelHidden
        placeholder="YYYY"
        value={yy}
        width={96}
        onChange={(next) => {
          const v = digits(next, 4);
          setYy(v);
          if (v.length === 4) commit(v, mm, dd);
        }}
      />
      <Text color="secondary">/</Text>
      <TextInput
        label={`${label} 월`}
        isLabelHidden
        placeholder="MM"
        value={mm}
        width={72}
        onChange={(next) => {
          const v = digits(next, 2);
          setMm(v);
          if (v.length >= 1) commit(yy, v, dd);
        }}
      />
      <Text color="secondary">/</Text>
      <TextInput
        label={`${label} 일`}
        isLabelHidden
        placeholder="DD"
        value={dd}
        width={72}
        onChange={(next) => {
          const v = digits(next, 2);
          setDd(v);
          if (v.length >= 1) commit(yy, mm, v);
        }}
      />
    </HStack>
  );
}
