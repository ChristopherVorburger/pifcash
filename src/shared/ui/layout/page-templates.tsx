import Link from "next/link";
import type { ReactNode } from "react";
import {
  ResourceList,
  type ResourceListItem,
} from "@/shared/ui/blocks/resource-list";
import {
  ResourceTable,
  type ResourceTableColumn,
  type ResourceTableRow,
} from "@/shared/ui/blocks/resource-table";
import type { LoadStatus, StateContent } from "@/shared/ui/blocks/states";

type PageHeading = {
  title: ReactNode;
  context?: ReactNode;
};

type BackLink = { href: string; label: string };

function PageHeader({
  title,
  context,
  back,
  action,
}: PageHeading & { back?: BackLink; action?: ReactNode }) {
  return (
    <>
      {back && (
        <Link
          href={back.href}
          className="mb-2 inline-block text-sm text-muted-foreground"
        >
          {back.label}
        </Link>
      )}
      <div className="flex items-start justify-between gap-3 pt-1 pb-3">
        <div className="min-w-0">
          <h1 className="text-lg font-bold">{title}</h1>
          {context && (
            <div className="text-sm text-muted-foreground">{context}</div>
          )}
        </div>
        {action}
      </div>
    </>
  );
}

export function PageSection({
  title,
  children,
}: {
  title: string;
  children: ReactNode;
}) {
  return (
    <section>
      <h2 className="mt-6 mb-2 text-md font-semibold">{title}</h2>
      {children}
    </section>
  );
}

export type Fact = { label: string; value: ReactNode };

function FactList({ facts }: { facts: Fact[] }) {
  return (
    <dl className="divide-y rounded-lg border bg-card">
      {facts.map((fact) => (
        <div
          key={fact.label}
          className="flex justify-between gap-3 px-3 py-2.25"
        >
          <dt className="text-muted-foreground">{fact.label}</dt>
          <dd className="text-right font-semibold">{fact.value}</dd>
        </div>
      ))}
    </dl>
  );
}

type ListPageProps = PageHeading & {
  action?: ReactNode;
  filters?: ReactNode;
  label: string;
  loadingLabel: string;
  status: LoadStatus;
  items: ResourceListItem[];
  columns: ResourceTableColumn[];
  rows: ResourceTableRow[];
  empty: StateContent;
  error: StateContent;
};

export function ListPage({
  title,
  context,
  action,
  filters,
  items,
  columns,
  rows,
  ...content
}: ListPageProps) {
  return (
    <>
      <PageHeader title={title} context={context} action={action} />
      {filters && <div className="mb-4">{filters}</div>}
      <div className="desk:hidden">
        <ResourceList items={items} {...content} />
      </div>
      <div className="hidden desk:block">
        <ResourceTable columns={columns} rows={rows} {...content} />
      </div>
    </>
  );
}

type DetailPageProps = PageHeading & {
  back: BackLink;
  facts: Fact[];
  actions?: ReactNode;
  children?: ReactNode;
};

export function DetailPage({
  title,
  context,
  back,
  facts,
  actions,
  children,
}: DetailPageProps) {
  return (
    <>
      <PageHeader title={title} context={context} back={back} />
      <FactList facts={facts} />
      {actions && <div className="my-4 flex flex-wrap gap-2">{actions}</div>}
      {children}
    </>
  );
}

type FormPageProps = PageHeading & {
  back?: BackLink;
  children: ReactNode;
};

export function FormPage({ title, context, back, children }: FormPageProps) {
  return (
    <>
      <PageHeader title={title} context={context} back={back} />
      <div className="mt-4 max-w-form">{children}</div>
    </>
  );
}
