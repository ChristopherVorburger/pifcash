import { type ComponentProps, type ReactNode, Suspense } from "react";
import { AppNav, type AppNavItem } from "@/shared/ui/blocks/app-nav";
import { UserMenu, type UserMenuLink } from "@/shared/ui/blocks/user-menu";
import { ActiveNav } from "@/shared/ui/layout/active-nav";

type AppShellProps = {
  navItems: AppNavItem[];
  brand: ReactNode;
  userName: string;
  userLinks: UserMenuLink[];
  children: ReactNode;
};

function ShellNav(props: ComponentProps<typeof ActiveNav>) {
  return (
    <Suspense fallback={<AppNav {...props} />}>
      <ActiveNav {...props} />
    </Suspense>
  );
}

export function AppShell({
  navItems,
  brand,
  userName,
  userLinks,
  children,
}: AppShellProps) {
  return (
    <div className="grid min-h-dvh grid-cols-[minmax(0,1fr)] grid-rows-[auto_1fr] desk:grid-cols-[var(--spacing-sidebar)_minmax(0,1fr)] desk:grid-rows-1">
      <header className="sticky top-0 z-10 flex items-center justify-between border-b bg-card py-2 pr-2 pl-4 desk:hidden">
        <span className="font-bold text-primary">{brand}</span>
        <UserMenu variant="icon" userName={userName} links={userLinks} />
      </header>
      <div className="sticky top-0 hidden h-dvh flex-col border-r bg-card desk:flex">
        <ShellNav
          variant="side"
          items={navItems}
          brand={brand}
          className="min-h-0 flex-1 overflow-y-auto"
        />
        <div className="border-t p-3">
          <UserMenu variant="full" userName={userName} links={userLinks} />
        </div>
      </div>
      <main className="w-full max-w-page px-4 pt-3 pb-24 desk:px-8 desk:py-5">
        {children}
      </main>
      <ShellNav
        variant="bottom"
        items={navItems}
        className="fixed inset-x-0 bottom-0 z-10 desk:hidden"
      />
    </div>
  );
}
