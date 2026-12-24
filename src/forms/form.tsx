'use client';

import * as React from 'react';
import { createFormHook, createFormHookContexts } from '@tanstack/react-form';
import { Button } from '@astryxdesign/core/Button';
import { CheckboxInput } from '@astryxdesign/core/CheckboxInput';
import { HStack } from '@astryxdesign/core/HStack';
import { NumberInput } from '@astryxdesign/core/NumberInput';
import { Selector } from '@astryxdesign/core/Selector';
import { Text } from '@astryxdesign/core/Text';
import { TextArea } from '@astryxdesign/core/TextArea';
import { TextInput } from '@astryxdesign/core/TextInput';
import type { InputStatus } from '@astryxdesign/core/Field';
import { toErrorMessages } from './validation';

export const { fieldContext, formContext, useFieldContext, useFormContext } =
  createFormHookContexts();

/**
 * astryx 입력 컴포넌트는 라벨·설명·오류 표시를 스스로 그린다.
 * 그래서 여기 어댑터는 TanStack Form 의 상태를 그 prop 들로 옮겨 주기만 한다 —
 * 별도의 필드 껍데기(FieldGroup) 를 두지 않는다.
 */
type BaseAdapterProps = {
  label: string;
  helper?: string;
  optional?: boolean;
};

export type TextFieldProps = BaseAdapterProps &
  Omit<
    React.ComponentProps<typeof TextInput>,
    'label' | 'value' | 'onChange' | 'onBlur' | 'status'
  > & {
    /**
     * 비밀번호 관리자와 자동완성에 필요하다. astryx `TextInput` 의 공개 prop 은
     * 아니지만 나머지 prop 과 함께 input 으로 그대로 넘어간다.
     */
    autoComplete?: string;
  };

export type TextareaFieldProps = BaseAdapterProps &
  Omit<React.ComponentProps<typeof TextArea>, 'label' | 'value' | 'onChange' | 'onBlur' | 'status'>;

export type NumberFieldProps = BaseAdapterProps & {
  min?: number;
  max?: number;
  step?: number;
  isInteger?: boolean;
  isDisabled?: boolean;
  placeholder?: string;
};

export type SelectFieldOption = {
  value: string;
  label: string;
  disabled?: boolean;
};

export type SelectFieldProps = BaseAdapterProps & {
  options: SelectFieldOption[];
  placeholder?: string;
  disabled?: boolean;
};

export type CheckboxFieldProps = BaseAdapterProps & {
  description?: string;
  disabled?: boolean;
};

export type FormErrorProps = {
  error?: unknown;
  errors?: unknown;
};

export type FormActionsProps = {
  align?: 'start' | 'end' | 'between' | 'stretch';
  children?: React.ReactNode;
};

export type FormSubmitButtonProps = Omit<
  React.ComponentProps<typeof Button>,
  'type' | 'isDisabled' | 'isLoading'
>;

function fieldError(field: { state: { meta: unknown } }): string[] {
  const meta = field.state.meta as { errors?: unknown; errorMap?: unknown };
  const fromErrors = toErrorMessages(meta.errors);
  if (fromErrors.length > 0) return fromErrors;
  return toErrorMessages(meta.errorMap);
}

/** 첫 오류 메시지를 astryx 의 status prop 모양으로 바꾼다. */
function errorStatus(messages: string[]): InputStatus | undefined {
  const first = messages[0];
  return first ? { type: 'error', message: first } : undefined;
}

export function TextField({ label, helper, optional, ...props }: TextFieldProps) {
  const field = useFieldContext<string>();
  const messages = fieldError(field);

  return (
    <TextInput
      label={label}
      description={helper}
      isOptional={optional}
      htmlName={field.name}
      value={field.state.value ?? ''}
      onBlur={field.handleBlur}
      onChange={(value) => field.handleChange(value)}
      status={errorStatus(messages)}
      {...props}
    />
  );
}

export function TextareaField({ label, helper, optional, ...props }: TextareaFieldProps) {
  const field = useFieldContext<string>();
  const messages = fieldError(field);

  return (
    <TextArea
      label={label}
      description={helper}
      isOptional={optional}
      htmlName={field.name}
      value={field.state.value ?? ''}
      onBlur={field.handleBlur}
      onChange={(value) => field.handleChange(value)}
      status={errorStatus(messages)}
      {...props}
    />
  );
}

export function NumberField({ label, helper, optional, ...props }: NumberFieldProps) {
  const field = useFieldContext<number | null | undefined>();
  const messages = fieldError(field);

  return (
    <NumberInput
      label={label}
      description={helper}
      isOptional={optional}
      value={field.state.value ?? null}
      // 비울 수 있어야 하므로 hasClear 를 켠다 — onChange 가 null 도 받는다.
      hasClear
      onChange={(value) => field.handleChange(value)}
      status={errorStatus(messages)}
      {...props}
    />
  );
}

export function SelectField({
  label,
  helper,
  optional,
  options,
  placeholder,
  disabled,
}: SelectFieldProps) {
  const field = useFieldContext<string>();
  const messages = fieldError(field);

  return (
    <Selector
      label={label}
      description={helper}
      isOptional={optional}
      isDisabled={disabled}
      placeholder={placeholder}
      htmlName={field.name}
      options={options.map((option) => ({
        value: option.value,
        label: option.label,
        isDisabled: option.disabled,
      }))}
      value={field.state.value ?? ''}
      onChange={(value) => field.handleChange(value)}
      status={errorStatus(messages)}
    />
  );
}

export function CheckboxField({
  label,
  helper,
  optional,
  description,
  disabled,
}: CheckboxFieldProps) {
  const field = useFieldContext<boolean>();
  const messages = fieldError(field);

  return (
    <CheckboxInput
      label={label}
      description={description ?? helper}
      isOptional={optional}
      isDisabled={disabled}
      htmlName={field.name}
      value={field.state.value === true}
      onBlur={field.handleBlur}
      onChange={(checked) => field.handleChange(checked)}
      status={errorStatus(messages)}
    />
  );
}

export function FormError({ error, errors }: FormErrorProps) {
  const messages = toErrorMessages(error ?? errors);
  if (messages.length === 0) return null;

  return (
    <Text role="alert" color="accent" type="supporting">
      {messages[0]}
    </Text>
  );
}

export function FormActions({ align = 'end', children }: FormActionsProps) {
  if (align === 'stretch') {
    // 버튼을 가로로 꽉 채우는 배치. HStack 에 stretch 개념이 없어 그리드로 편다.
    return <div style={{ display: 'grid', gap: 8, gridAutoFlow: 'column' }}>{children}</div>;
  }
  return (
    <HStack gap={2} justify={align}>
      {children}
    </HStack>
  );
}

export function FormSubmitButton(props: FormSubmitButtonProps) {
  const form = useFormContext();

  return (
    <form.Subscribe selector={(state) => [state.canSubmit, state.isSubmitting] as const}>
      {([canSubmit, isSubmitting]) => (
        <Button
          type="submit"
          variant="primary"
          isDisabled={!canSubmit || isSubmitting}
          isLoading={isSubmitting}
          {...props}
        />
      )}
    </form.Subscribe>
  );
}

export const { useAppForm, withForm, withFieldGroup, useTypedAppFormContext, extendForm } =
  createFormHook({
    fieldContext,
    formContext,
    fieldComponents: {
      TextField,
      TextareaField,
      NumberField,
      SelectField,
      CheckboxField,
    },
    formComponents: {
      FormError,
      FormActions,
      FormSubmitButton,
    },
  });
