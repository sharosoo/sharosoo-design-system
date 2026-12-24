import type { ReactNode } from 'react';
import { HStack } from '@astryxdesign/core/HStack';
import { Text } from '@astryxdesign/core/Text';
import { VStack } from '@astryxdesign/core/VStack';

export interface FieldGroupProps {
  label: string;
  optional?: boolean;
  description?: string;
  children: ReactNode;
}

/**
 * 입력이 여럿이라 `Field` 를 못 쓰는 자리의 라벨 묶음.
 *
 * astryx `Field` 는 `inputID` 하나를 요구한다 — 라벨이 정확히 한 컨트롤을 가리키는
 * 구조다. 날짜 세 칸, 이모지 격자, 칩 목록처럼 컨트롤이 여럿인 곳에서는 그 계약을
 * 지킬 수 없으므로 `role="group"` + `aria-label` 로 묶는다. 컨트롤이 하나면 이걸
 * 쓰지 말고 `Field` 나 astryx 입력의 `label` 을 써라.
 */
export function FieldGroup({ label, optional, description, children }: FieldGroupProps) {
  return (
    <VStack gap={1.5} role="group" aria-label={label}>
      <HStack gap={1} align="end">
        <Text type="label">{label}</Text>
        {optional && (
          <Text type="supporting" color="secondary">
            선택
          </Text>
        )}
      </HStack>
      {description && <Text type="supporting">{description}</Text>}
      {children}
    </VStack>
  );
}
