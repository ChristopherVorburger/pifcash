import type { LucideIcon } from "lucide-react";
import Link from "next/link";
import type { ReactNode } from "react";
import { cn } from "cn";

export type AppNavItem = {
  href: string;
  label: string;
  icon: LucideIcon;
};

type AppNavProps = {
  variant: "bottom" | "side";
  items: AppNavItem[];
  currentHref?: string;
  brand?: ReactNode;
  label?: string;
  className?: string;
};

export function AppNav({
  variant,
  items,
  currentHref,
  brand,
  label = "Navigation",
  className,
}: AppNavProps) {
  if (variant === "bottom") {
    return (
      <nav
        aria-label={label}
        className={cn(
          "grid auto-cols-fr grid-flow-col border-t bg-card",
          className,
        )}
      >
        {items.map(({ href, label: text, icon: Icon }) => {
          const current = href === currentHref;
          return (
            <Link
              key={href}
              href={href}
              aria-current={current ? "page" : undefined}
              className={cn(
                "pt-2.5 pb-3.5 text-center text-xs text-muted-foreground",
                current && "font-bold text-primary",
              )}
            >
              <Icon className="mx-auto mb-0.5 block size-5" strokeWidth={1.8} />
              {text}
            </Link>
          );
        })}
      </nav>
    );
  }
  return (
    <nav
      aria-label={label}
      className={cn("border-r bg-card px-3 py-5", className)}
    >
      {brand && (
        <div className="px-2.5 pb-4 font-bold text-primary">{brand}</div>
      )}
      {items.map(({ href, label: text }) => {
        const current = href === currentHref;
        return (
          <Link
            key={href}
            href={href}
            aria-current={current ? "page" : undefined}
            className={cn(
              "block rounded-lg px-2.5 py-[7px] text-muted-foreground",
              current &&
                "bg-background font-semibold text-primary shadow-[inset_3px_0_0_var(--primary)]",
            )}
          >
            {text}
          </Link>
        );
      })}
    </nav>
  );
}
