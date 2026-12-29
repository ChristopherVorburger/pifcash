import Link from "next/link";
import type { ReactNode } from "react";
import { cn } from "cn";
import { Skeleton } from "@/shared/ui/skeleton";
import {
  EmptyState,
  ErrorState,
  type LoadStatus,
  type StateContent,
} from "@/shared/ui/blocks/states";

export type ResourceListItem = {
  id: string;
  title: ReactNode;
  meta?: ReactNode;
  subtitle?: ReactNode;
  status?: ReactNode;
  tone?: "default" | "danger";
  href?: string;
};

type ResourceListProps = {
  label: string;
  loadingLabel: string;
  status: LoadStatus;
  items: ResourceListItem[];
  empty: StateContent;
  error: StateContent;
};

const skeletonRows = [
  ["w-[60%]", "w-[70px]", "w-[40%]", "w-[60px]"],
  ["w-[50%]", "w-[60px]", "w-[35%]", "w-[50px]"],
  ["w-[65%]", "w-[70px]", "w-[40%]", "w-[60px]"],
] as const;

const rowClass =
  "grid grid-cols-[1fr_auto] items-baseline gap-x-3 gap-y-0.5 px-3 py-[9px]";

function Row({ item }: { item: ResourceListItem }) {
  const className = cn(
    rowClass,
    item.tone === "danger" &&
      "bg-destructive-subtle shadow-[inset_3px_0_0_var(--destructive)]",
    item.href && item.tone !== "danger" && "hover:bg-background",
  );
  const content = (
    <>
      <span className="font-semibold wrap-anywhere">{item.title}</span>
      <span className="text-right font-semibold">{item.meta}</span>
      <span className="text-sm text-muted-foreground">{item.subtitle}</span>
      <span className="text-right">{item.status}</span>
    </>
  );
  return item.href ? (
    <Link href={item.href} className={className}>
      {content}
    </Link>
  ) : (
    <div className={className}>{content}</div>
  );
}

const listClass = "divide-y rounded-lg border bg-card";

export function ResourceList({
  label,
  loadingLabel,
  status,
  items,
  empty,
  error,
}: ResourceListProps) {
  if (status === "error") return <ErrorState {...error} />;
  if (status === "loading") {
    return (
      <div className={listClass} aria-busy="true" aria-label={loadingLabel}>
        {skeletonRows.map((widths, row) => (
          <div key={row} className={rowClass}>
            <Skeleton className={cn("h-3 rounded-sm", widths[0])} />
            <Skeleton
              className={cn("h-3 justify-self-end rounded-sm", widths[1])}
            />
            <Skeleton className={cn("h-3 rounded-sm", widths[2])} />
            <Skeleton
              className={cn("h-3 justify-self-end rounded-sm", widths[3])}
            />
          </div>
        ))}
      </div>
    );
  }
  if (items.length === 0) return <EmptyState {...empty} />;
  return (
    <div className={listClass} role="list" aria-label={label}>
      {items.map((item) => (
        <div key={item.id} role="listitem">
          <Row item={item} />
        </div>
      ))}
    </div>
  );
}
