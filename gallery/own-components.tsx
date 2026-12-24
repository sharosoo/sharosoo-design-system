import { useState } from 'react';
import { Button } from '@astryxdesign/core/Button';
import { HStack } from '@astryxdesign/core/HStack';
import { Text } from '@astryxdesign/core/Text';
import { VStack } from '@astryxdesign/core/VStack';
import { BottomCtaBar } from '../src/components/bottom-cta-bar';
import { DateInput } from '../src/components/date-input';
import { FieldGroup } from '../src/components/field-group';
import { MemberAvatar } from '../src/components/member-avatar';
import { ScorePositionBar } from '../src/components/score-position-bar';
import { ResultSection, SectionCard } from '../src/components/section-card';
import { ShareButton } from '../src/components/share-button';
import { required, useAppForm } from '../src/forms';

function SignupForm() {
  const [sent, setSent] = useState('');
  const form = useAppForm({
    defaultValues: { name: '' },
    onSubmit: ({ value }) => setSent(value.name),
  });
  return (
    <form
      onSubmit={(event) => {
        event.preventDefault();
        void form.handleSubmit();
      }}
    >
      <VStack gap={4}>
        <form.AppField name="name" validators={{ onSubmit: required('이름을 적어 주세요') }}>
          {(field) => <field.TextField label="이름" helper="비워 두고 보내면 오류가 보여요" />}
        </form.AppField>
        <form.AppForm>
          <form.FormActions>
            <form.FormSubmitButton label="보내기" />
          </form.FormActions>
        </form.AppForm>
        {sent && <Text aria-live="polite">{sent}님, 잘 받았어요.</Text>}
      </VStack>
    </form>
  );
}

export function OwnComponents() {
  const [date, setDate] = useState('2027-01-15');
  const [pressed, setPressed] = useState(0);
  return (
    <ResultSection
      id="own"
      title="직접 만든 컴포넌트"
      description="astryx에 없거나 자주 같이 쓰는 조합만 만들었어요."
    >
      <SectionCard
        title="섹션 카드"
        headerRight={<ShareButton title="Sharosoo 디자인 시스템" />}
        footer={<Button variant="primary" label="저장" onClick={() => setPressed((n) => n + 1)} />}
      >
        <Text>제목, 본문, 아래쪽 버튼을 한 덩어리로 묶어요. 오른쪽 위는 공유 버튼이에요.</Text>
      </SectionCard>
      <SectionCard title="멤버 아바타">
        <HStack gap={3} wrap="wrap">
          {['서준', '유진', '민수', '지영', '하늘', 'Alex'].map((name, index) => (
            <HStack key={name} gap={1.5} align="center">
              <MemberAvatar name={name} color={index} size={32} />
              <Text>{name}</Text>
            </HStack>
          ))}
        </HStack>
      </SectionCard>
      <SectionCard title="날짜 입력">
        <FieldGroup label="시작 날짜" description="달력 없이 숫자로 빠르게 적어요">
          <DateInput label="시작 날짜" value={date} onChange={setDate} />
        </FieldGroup>
      </SectionCard>
      <SectionCard title="점수 위치 막대">
        <ScorePositionBar value={72} label="점수" markerLabel="72점" />
      </SectionCard>
      <SectionCard title="입력 폼">
        <SignupForm />
      </SectionCard>
      <BottomCtaBar
        lead={pressed ? `${pressed}번 눌렀어요` : '화면 아래에 따라다니는 버튼 막대'}
        actionLabel="눌러 보기"
        onAction={() => setPressed((n) => n + 1)}
      />
    </ResultSection>
  );
}
