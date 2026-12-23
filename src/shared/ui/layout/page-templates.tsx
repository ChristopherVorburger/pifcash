import Link from "next/link";
import type { ReactNode } from "react";

type PageHeaderProps = {
  title: ReactNode;
  context?: ReactNode;
  actions?: ReactNode;
  back?: { href: string; label: string };
};

export function PageHeader({ title, context, actions, back }: PageHeaderProps) {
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
        <div>
          <h1 className="text-lg font-bold">{title}</h1>
          {context && (
            <div className="text-sm text-muted-foreground">{context}</div>
          )}
        </div>
        {actions}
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

export function ActionsBar({ children }: { children: ReactNode }) {
  return <div className="my-4 flex flex-wrap gap-2">{children}</div>;
}

export type Fact = { label: string; value: ReactNode };

export function FactList({ facts }: { facts: Fact[] }) {
  return (
    <dl className="divide-y rounded-lg border bg-card">
      {facts.map((fact) => (
        <div
          key={fact.label}
          className="flex justify-between gap-3 px-3 py-[9px]"
        >
          <dt className="text-muted-foreground">{fact.label}</dt>
          <dd className="text-right font-semibold">{fact.value}</dd>
        </div>
      ))}
    </dl>
  );
}

type ListPageProps = {
  header: ReactNode;
  toolbar?: ReactNode;
  children: ReactNode;
};

export function ListPage({ header, toolbar, children }: ListPageProps) {
  return (
    <>
      {header}
      {toolbar && <div className="mb-4 flex flex-col gap-3">{toolbar}</div>}
      {children}
    </>
  );
}

type DetailPageProps = {
  header: ReactNode;
  summary: ReactNode;
  actions?: ReactNode;
  children?: ReactNode;
};

export function DetailPage({
  header,
  summary,
  actions,
  children,
}: DetailPageProps) {
  return (
    <>
      {header}
      {summary}
      {actions && <ActionsBar>{actions}</ActionsBar>}
      {children}
    </>
  );
}

type FormPageProps = {
  header: ReactNode;
  children: ReactNode;
};

export function FormPage({ header, children }: FormPageProps) {
  return (
    <>
      {header}
      <div className="mt-4 max-w-[420px]">{children}</div>
    </>
  );
}
