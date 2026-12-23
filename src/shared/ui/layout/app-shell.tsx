import type { ReactNode } from "react";
import { AppNav, type AppNavItem } from "@/shared/ui/blocks/app-nav";

type AppShellProps = {
  navItems: AppNavItem[];
  currentHref?: string;
  brand: ReactNode;
  children: ReactNode;
};

export function AppShell({
  navItems,
  currentHref,
  brand,
  children,
}: AppShellProps) {
  return (
    <div className="grid min-h-screen grid-cols-[minmax(0,1fr)] desk:grid-cols-[220px_minmax(0,1fr)]">
      <AppNav
        variant="side"
        items={navItems}
        currentHref={currentHref}
        brand={brand}
        className="sticky top-0 hidden h-dvh overflow-y-auto desk:block"
      />
      <main className="w-full max-w-[980px] px-4 pt-3 pb-24 desk:px-8 desk:py-5">
        {children}
      </main>
      <AppNav
        variant="bottom"
        items={navItems}
        currentHref={currentHref}
        className="fixed inset-x-0 bottom-0 desk:hidden"
      />
    </div>
  );
}
