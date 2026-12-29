import type { ComponentProps, ReactNode } from "react";
import { Alert } from "@/shared/ui/alert";
import { ErrorState } from "@/shared/ui/blocks/states";
import { Button } from "@/shared/ui/button";
import {
  Field,
  FieldDescription,
  FieldError,
  FieldLabel,
} from "@/shared/ui/field";

export type FormStatus = "idle" | "submitting" | "saved";

type FormShellProps = {
  status: FormStatus;
  submitLabel: string;
  submittingLabel: string;
  savedMessage: ReactNode;
  error?: string;
  action?: ComponentProps<"form">["action"];
  onSubmit?: ComponentProps<"form">["onSubmit"];
  children: ReactNode;
};

export function FormShell({
  status,
  submitLabel,
  submittingLabel,
  savedMessage,
  error,
  action,
  onSubmit,
  children,
}: FormShellProps) {
  if (status === "saved") {
    return (
      <Alert variant="success" role="status" className="px-3 py-2.5">
        {savedMessage}
      </Alert>
    );
  }
  const submitting = status === "submitting";
  return (
    <form
      noValidate
      action={action}
      onSubmit={onSubmit}
      aria-busy={submitting || undefined}
    >
      <fieldset disabled={submitting} className="flex flex-col gap-4">
        {children}
        {error && <ErrorState title={error} />}
        <Button type="submit" className="w-fit">
          {submitting ? submittingLabel : submitLabel}
        </Button>
      </fieldset>
    </form>
  );
}

type ControlProps = {
  id: string;
  "aria-invalid"?: true;
  "aria-describedby"?: string;
};

type FormFieldProps = {
  id: string;
  label: string;
  hint?: ReactNode;
  error?: string;
  children: (control: ControlProps) => ReactNode;
};

export function FormField({
  id,
  label,
  hint,
  error,
  children,
}: FormFieldProps) {
  const hintId = hint ? `${id}-hint` : undefined;
  const errorId = error ? `${id}-error` : undefined;
  const describedBy = [errorId, hintId].filter(Boolean).join(" ") || undefined;
  return (
    <Field data-invalid={error ? true : undefined}>
      <FieldLabel htmlFor={id}>{label}</FieldLabel>
      {children({
        id,
        "aria-invalid": error ? true : undefined,
        "aria-describedby": describedBy,
      })}
      {error ? (
        <FieldError id={errorId}>{error}</FieldError>
      ) : (
        hint && <FieldDescription id={hintId}>{hint}</FieldDescription>
      )}
    </Field>
  );
}
