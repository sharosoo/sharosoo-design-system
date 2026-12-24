export type FormKitValidator<TValue> = (context: { value: TValue }) => string | undefined;

export function toErrorMessages(error: unknown): string[] {
  if (error == null || error === false) return [];
  if (Array.isArray(error)) return error.flatMap((item) => toErrorMessages(item));
  if (typeof error === 'string') return error ? [error] : [];
  if (error instanceof Error) return error.message ? [error.message] : [];

  if (typeof error === 'object' && 'message' in error) {
    const message = (error as { message?: unknown }).message;
    return typeof message === 'string' && message ? [message] : [];
  }

  if (typeof error === 'object') {
    return Object.values(error).flatMap((value) => toErrorMessages(value));
  }

  return [String(error)];
}

export function firstErrorMessage(error: unknown): string | undefined {
  return toErrorMessages(error)[0];
}

export function required(message = 'Required'): FormKitValidator<unknown> {
  return ({ value }) => {
    if (value == null) return message;
    if (typeof value === 'string' && value.trim().length === 0) return message;
    if (Array.isArray(value) && value.length === 0) return message;
    return undefined;
  };
}

export function minLength(min: number, message = `Must be at least ${min} characters`) {
  return ({ value }: { value: string }) => (value.length < min ? message : undefined);
}

export function maxLength(max: number, message = `Must be at most ${max} characters`) {
  return ({ value }: { value: string }) => (value.length > max ? message : undefined);
}

export function numberInRange({
  min,
  max,
  message = 'Number is out of range',
}: {
  min?: number;
  max?: number;
  message?: string;
}) {
  return ({ value }: { value: number | null | undefined }) => {
    if (value == null || !Number.isFinite(value)) return message;
    if (min != null && value < min) return message;
    if (max != null && value > max) return message;
    return undefined;
  };
}

export function composeValidators<TValue>(
  ...validators: Array<FormKitValidator<TValue> | undefined | false>
): FormKitValidator<TValue> {
  return (context) => {
    for (const validator of validators) {
      if (!validator) continue;
      const error = validator(context);
      if (error) return error;
    }

    return undefined;
  };
}
