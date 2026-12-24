import { StrictMode, useState } from 'react';
import { createRoot } from 'react-dom/client';
import { AppShell } from '@astryxdesign/core/AppShell';
import { Heading } from '@astryxdesign/core/Heading';
import { SegmentedControl, SegmentedControlItem } from '@astryxdesign/core/SegmentedControl';
import { Text } from '@astryxdesign/core/Text';
import { Theme } from '@astryxdesign/core/theme';
import { TopNav } from '@astryxdesign/core/TopNav';
import { VStack } from '@astryxdesign/core/VStack';
import { neutralTheme } from '@astryxdesign/theme-neutral/built';
import '../src/styles/index.css';
import { Foundations } from './foundations';
import { Parts } from './parts';
import { OwnComponents } from './own-components';

type Mode = 'light' | 'dark';

function Gallery() {
  const [mode, setMode] = useState<Mode>('light');
  return (
    <Theme theme={neutralTheme} mode={mode}>
      <AppShell
        height="auto"
        contentPadding={5}
        mobileNav={false}
        topNav={
          <TopNav
            label="Sharosoo 디자인 시스템"
            style={{ paddingInline: 'var(--spacing-5)' }}
            heading={
              <Text type="large" weight="bold">
                Sharosoo
              </Text>
            }
            endContent={
              <SegmentedControl label="화면 모드" size="sm" value={mode} onChange={(next) => setMode(next as Mode)}>
                <SegmentedControlItem value="light" label="라이트" />
                <SegmentedControlItem value="dark" label="다크" />
              </SegmentedControl>
            }
          />
        }
      >
        <VStack gap={10} maxWidth={960} style={{ marginInline: 'auto', paddingBlock: 'var(--spacing-8)' }}>
          <VStack gap={2}>
            <Heading level={1} type="display-2" textWrap="balance">
              먹과 인주
            </Heading>
            <Text color="secondary">
              종이색 바탕에 흰 카드, 글자와 버튼은 먹색, 화면에서 가장 중요한 표시 하나에만 인주색을 써요.
            </Text>
          </VStack>
          <Foundations />
          <Parts />
          <OwnComponents />
        </VStack>
      </AppShell>
    </Theme>
  );
}

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <Gallery />
  </StrictMode>
);
