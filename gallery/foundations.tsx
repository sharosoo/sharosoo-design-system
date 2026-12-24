import { Grid } from '@astryxdesign/core/Grid';
import { Heading } from '@astryxdesign/core/Heading';
import { Text } from '@astryxdesign/core/Text';
import { VStack } from '@astryxdesign/core/VStack';
import { ResultSection } from '../src/components/section-card';

const COLORS = [
  ['종이', '--color-background-body'],
  ['카드', '--color-background-card'],
  ['옅은 면', '--color-background-muted'],
  ['먹', '--color-text-primary'],
  ['옅은 먹', '--color-text-secondary'],
  ['인주', '--color-icon-accent'],
  ['초록', '--color-icon-green'],
  ['빨강', '--color-icon-red'],
  ['황토', '--color-icon-orange'],
  ['돌', '--color-icon-gray'],
  ['파랑', '--color-icon-blue'],
] as const;

export function Foundations() {
  return (
    <>
      <ResultSection id="colors" title="색" description="라이트와 다크 값이 토큰 하나에 같이 들어 있어요.">
        <Grid columns={{ minWidth: 130 }} gap={4}>
          {COLORS.map(([name, token]) => (
            <VStack key={token} gap={1}>
              <div
                style={{
                  height: 72,
                  background: `var(${token})`,
                  border: '1px solid var(--color-border)',
                  borderRadius: 'var(--radius-element)',
                }}
              />
              <Text weight="semibold">{name}</Text>
              <Text type="supporting" size="xsm" style={{ overflowWrap: 'anywhere' }}>
                {token}
              </Text>
            </VStack>
          ))}
        </Grid>
      </ResultSection>
      <ResultSection id="type" title="글자" description="글꼴은 Pretendard 하나만 써요. 본문은 16px에 줄 간격 1.75예요.">
        <VStack gap={3}>
          <Heading level={3} type="display-1">큰 제목 1</Heading>
          <Heading level={3} type="display-2">큰 제목 2</Heading>
          <Heading level={3} type="display-3">큰 제목 3</Heading>
          <Heading level={3} accessibilityLevel={3}>작은 제목</Heading>
          <Text>본문이에요. 한글은 줄 사이가 넉넉해야 편하게 읽혀요.</Text>
          <Text type="supporting" color="secondary">보조 설명이에요.</Text>
        </VStack>
      </ResultSection>
    </>
  );
}
