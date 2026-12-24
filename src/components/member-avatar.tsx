import { Center } from '@astryxdesign/core/Center';
import { Text } from '@astryxdesign/core/Text';
import { initials } from '../lib/format';
import { memberColors } from '../lib/member-color';

/**
 * 이름 첫 글자를 담은 원. 한글 이름은 한 글자, 그 외는 두 글자다
 * (`lib/format` 의 `initials`).
 *
 * `color` 는 팔레트 인덱스다. 사람마다 하나를 정해 저장해 두고 그대로 넘긴다
 * (`lib/member-color.ts`).
 */
export function MemberAvatar({
  color,
  name,
  size = 28,
}: {
  color: number;
  name: string;
  size?: number;
}) {
  const { background, text } = memberColors(color);

  return (
    <Center
      width={size}
      height={size}
      aria-hidden="true"
      style={{ background, borderRadius: '50%', flexShrink: 0 }}
    >
      <Text
        type="label"
        size={size >= 32 ? 'sm' : 'xsm'}
        weight="semibold"
        style={{ color: text, lineHeight: 1 }}
      >
        {initials(name)}
      </Text>
    </Center>
  );
}
