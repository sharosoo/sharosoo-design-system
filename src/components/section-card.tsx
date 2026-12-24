import type { ReactNode } from 'react';
import { Card } from '@astryxdesign/core/Card';
import { HStack } from '@astryxdesign/core/HStack';
import { Heading } from '@astryxdesign/core/Heading';
import { Text } from '@astryxdesign/core/Text';
import { VStack } from '@astryxdesign/core/VStack';

export interface SectionCardProps {
  /** 결과 화면 내비게이션이 스크롤 타깃으로 쓰는 앵커 id. */
  id?: string;
  title?: string;
  /** 제목 우측 슬롯. 보통 작은 액션 버튼 하나. */
  headerRight?: ReactNode;
  /** 본문 아래 슬롯. 보통 제출 버튼. */
  footer?: ReactNode;
  children?: ReactNode;
}

/**
 * 입력 폼처럼 한 덩어리로 묶여야 하는 블록. 제목 + 본문 + (선택) 푸터.
 *
 * astryx `Card` 위에 제목 계층만 얹은 얇은 조합이다. 여백·모서리·테두리는
 * 전부 테마 토큰이 결정한다 — 여기서 다시 정하지 않는다.
 */
export function SectionCard({ id, title, headerRight, footer, children }: SectionCardProps) {
  return (
    <Card id={id} padding={6}>
      <VStack gap={4}>
        {(title || headerRight) && (
          <HStack justify="between" align="center" gap={2}>
            {title && <Heading level={3}>{title}</Heading>}
            {headerRight}
          </HStack>
        )}
        {children}
        {footer}
      </VStack>
    </Card>
  );
}

export interface ResultHeroProps {
  /** 제목 위 한 줄: 누구의, 언제 태어난 결과인지. */
  eyebrow: string;
  title: string;
  lead?: string;
  /** 제목 옆의 표식. */
  mark?: ReactNode;
  /** 제목 아래 슬롯. 핵심 지표나 점수처럼 바로 보여 줄 계산 결과. */
  children?: ReactNode;
}

/**
 * 결과 화면 맨 위. 카드 없이 제목만으로 시작해서 계산 결과를 바로 보여 준다.
 * 넓은 화면에선 표식이 제목 옆에, 폰에선 제목 블록의 260px 기준폭 때문에 표식 아래로
 * 내려간다 — 제목을 좁은 칸에 욱여넣지 않으려고.
 */
export function ResultHero({ eyebrow, title, lead, mark, children }: ResultHeroProps) {
  return (
    <VStack as="header" gap={6} paddingBlock={2} data-motion="enter">
      <HStack gap={5} align="center" wrap="wrap">
        {mark}
        <VStack gap={2} style={{ flex: '1 1 260px', minWidth: 0 }}>
          <Text type="supporting" color="secondary">
            {eyebrow}
          </Text>
          <Heading level={1} textWrap="balance">
            {title}
          </Heading>
          {lead && <Text color="secondary">{lead}</Text>}
        </VStack>
      </HStack>
      {children}
    </VStack>
  );
}

export interface ResultSectionProps {
  id: string;
  title: string;
  /** 제목 아래 한 줄 설명. */
  description?: string;
  /** 제목 우측 슬롯. 짧은 상태 표시나 작은 버튼 하나. */
  headerRight?: ReactNode;
  children?: ReactNode;
}

/**
 * 결과 화면의 섹션. 카드로 감싸지 않고 제목과 여백만으로 구분한다 —
 * 결과 화면은 섹션마다 박스를 치면 상자 속 상자가 되기 때문이다.
 * 페이지 진입 때 형제 순서대로 한 번 떠오른다 (theme.css `data-motion="enter"`).
 */
export function ResultSection({
  id,
  title,
  description,
  headerRight,
  children,
}: ResultSectionProps) {
  return (
    <VStack as="section" id={id} gap={5} aria-labelledby={`${id}-title`} data-motion="enter">
      <VStack gap={1}>
        <HStack justify="between" align="center" gap={2}>
          <Heading level={2} id={`${id}-title`}>
            {title}
          </Heading>
          {headerRight}
        </HStack>
        {description && (
          <Text type="supporting" color="secondary">
            {description}
          </Text>
        )}
      </VStack>
      {children}
    </VStack>
  );
}
