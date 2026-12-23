import Link from "next/link";
import type { ReactNode } from "react";
import { cn } from "cn";

export type AppNavItem = {
  href: string;
  label: string;
  icon: ReactNode;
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
        {items.map(({ href, label: text, icon }) => {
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
              <span
                aria-hidden
                className="mb-0.5 flex justify-center [&_svg]:size-5"
              >
                {icon}
              </span>
              {text}
            </Link>
          );
        })}
      </nav>
    );
  }
  return (
    <nav aria-label={label} className={cn("px-3 py-5", className)}>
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
              "block rounded-lg px-2.5 py-1.75 text-muted-foreground",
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
