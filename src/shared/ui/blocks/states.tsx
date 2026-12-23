import type { ReactNode } from "react";
import { Alert } from "@/shared/ui/alert";

export type StateContent = {
  title: string;
  description?: ReactNode;
  action?: ReactNode;
};

export type LoadStatus = "loading" | "error" | "ready";

export function EmptyState({ title, description, action }: StateContent) {
  return (
    <div className="rounded-lg border border-dashed bg-card px-4 py-8 text-center">
      <strong className="mb-1 block font-semibold">{title}</strong>
      {description && (
        <p className="mb-3 text-muted-foreground">{description}</p>
      )}
      {action}
    </div>
  );
}

export function ErrorState({ title, description, action }: StateContent) {
  return (
    <Alert
      variant="destructive"
      className="flex flex-wrap items-center justify-between gap-3"
    >
      <span>
        <b className="font-semibold text-destructive">{title}</b>
        {description && <> {description}</>}
      </span>
      {action}
    </Alert>
  );
}
