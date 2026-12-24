import { useState } from 'react';
import { Badge } from '@astryxdesign/core/Badge';
import { Banner } from '@astryxdesign/core/Banner';
import { Button } from '@astryxdesign/core/Button';
import { ClickableCard } from '@astryxdesign/core/ClickableCard';
import { Dialog, DialogHeader } from '@astryxdesign/core/Dialog';
import { EmptyState } from '@astryxdesign/core/EmptyState';
import { Grid } from '@astryxdesign/core/Grid';
import { Heading } from '@astryxdesign/core/Heading';
import { HStack } from '@astryxdesign/core/HStack';
import { List, ListItem } from '@astryxdesign/core/List';
import { Tab, TabList } from '@astryxdesign/core/TabList';
import { Text } from '@astryxdesign/core/Text';
import { TextInput } from '@astryxdesign/core/TextInput';
import { Token } from '@astryxdesign/core/Token';
import { VStack } from '@astryxdesign/core/VStack';
import { ResultSection } from '../src/components/section-card';

/** Astryx components as they come, wearing this theme. */
export function Parts() {
  const [tab, setTab] = useState('all');
  const [text, setText] = useState('');
  const [isOpen, setIsOpen] = useState(false);
  return (
    <ResultSection
      id="parts"
      title="astryx 기본 컴포넌트"
      description="감싸지 않고 그대로 가져다 쓰고, 모양은 테마가 정해요."
    >
      <HStack gap={2} wrap="wrap">
        <Button variant="primary" label="주요 버튼" onClick={() => setIsOpen(true)} />
        <Button label="보조 버튼" onClick={() => setIsOpen(true)} />
        <Button variant="ghost" label="조용한 버튼" onClick={() => setIsOpen(true)} />
      </HStack>
      <HStack gap={2} wrap="wrap">
        <Token label="분류" />
        <Badge label="대기" />
        <Badge variant="orange" label="검토 중" />
        <Badge variant="blue" label="채택" />
        <Badge variant="green" label="완료" />
      </HStack>
      <TabList value={tab} onChange={setTab} hasDivider>
        <Tab value="all" label="전체" />
        <Tab value="mine" label="내 것" />
      </TabList>
      <TextInput label="이름" placeholder="이름을 적어 주세요" value={text} onChange={setText} />
      <Banner status="info" title="알림 배너" description="사용자가 꼭 봐야 하는 내용을 알려요." />
      <Grid columns={{ minWidth: 260 }} gap={4}>
        <ClickableCard label="누를 수 있는 카드" onClick={() => setIsOpen(true)} padding={5}>
          <VStack gap={1}>
            <Heading level={3}>누를 수 있는 카드</Heading>
            <Text color="secondary">마우스를 올리면 살짝 떠오르고, 누르면 창이 열려요.</Text>
          </VStack>
        </ClickableCard>
        <List hasDividers>
          <ListItem label="목록 항목" description="조밀한 내용은 카드 대신 목록으로" />
          <ListItem label="목록 항목" description="구분선으로 나눠요" />
        </List>
      </Grid>
      <EmptyState title="아직 아무것도 없어요" description="빈 화면에는 다음에 할 일을 알려 줘요." />
      <Dialog isOpen={isOpen} onOpenChange={setIsOpen}>
        <DialogHeader title="대화 상자" onOpenChange={setIsOpen} />
        <VStack padding={4}>
          <Text>바깥을 누르거나 Esc를 누르면 닫혀요.</Text>
        </VStack>
      </Dialog>
    </ResultSection>
  );
}
