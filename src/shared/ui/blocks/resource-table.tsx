import type { ReactNode } from "react";
import { cn } from "cn";
import { Skeleton } from "@/shared/ui/skeleton";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/shared/ui/table";
import {
  EmptyState,
  ErrorState,
  type LoadStatus,
  type StateContent,
} from "@/shared/ui/blocks/states";

export type ResourceTableColumn = {
  key: string;
  header: ReactNode;
  align?: "start" | "end";
};

export type ResourceTableRow = {
  id: string;
  tone?: "default" | "danger";
  cells: Record<string, ReactNode>;
};

type ResourceTableProps = {
  label: string;
  loadingLabel: string;
  status: LoadStatus;
  columns: ResourceTableColumn[];
  rows: ResourceTableRow[];
  empty: StateContent;
  error: StateContent;
  loadingRows?: number;
};

const cellClass = "px-3 py-[7px] text-md";

export function ResourceTable({
  label,
  loadingLabel,
  status,
  columns,
  rows,
  empty,
  error,
  loadingRows = 3,
}: ResourceTableProps) {
  if (status === "error") return <ErrorState {...error} />;
  if (status === "ready" && rows.length === 0) return <EmptyState {...empty} />;
  const loading = status === "loading";
  return (
    <div className="overflow-hidden rounded-lg border bg-card">
      <Table
        className="min-w-[680px]"
        aria-label={loading ? loadingLabel : label}
        aria-busy={loading || undefined}
      >
        <TableHeader>
          <TableRow className="hover:bg-transparent">
            {columns.map((column) => (
              <TableHead
                key={column.key}
                className={cn(
                  "h-auto px-3 py-2 text-xs text-muted-foreground",
                  column.align === "end" && "text-right",
                )}
              >
                {column.header}
              </TableHead>
            ))}
          </TableRow>
        </TableHeader>
        <TableBody>
          {loading
            ? Array.from({ length: loadingRows }, (_, row) => (
                <TableRow key={row} className="hover:bg-transparent">
                  {columns.map((column) => (
                    <TableCell key={column.key} className={cellClass}>
                      <Skeleton
                        className={cn(
                          "h-3 w-16 rounded-sm",
                          column.align === "end" && "ml-auto",
                        )}
                      />
                    </TableCell>
                  ))}
                </TableRow>
              ))
            : rows.map((row) => (
                <TableRow
                  key={row.id}
                  className={cn(
                    "hover:bg-transparent",
                    row.tone === "danger" &&
                      "bg-destructive-subtle hover:bg-destructive-subtle [&>td:first-child]:shadow-[inset_3px_0_0_var(--destructive)]",
                  )}
                >
                  {columns.map((column) => (
                    <TableCell
                      key={column.key}
                      className={cn(
                        cellClass,
                        column.align === "end"
                          ? "text-right"
                          : "whitespace-normal wrap-anywhere",
                      )}
                    >
                      {row.cells[column.key]}
                    </TableCell>
                  ))}
                </TableRow>
              ))}
        </TableBody>
      </Table>
    </div>
  );
}
