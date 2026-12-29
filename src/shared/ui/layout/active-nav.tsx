"use client";

import { usePathname } from "next/navigation";
import type { ComponentProps } from "react";
import { AppNav } from "@/shared/ui/blocks/app-nav";

type ActiveNavProps = Omit<ComponentProps<typeof AppNav>, "currentHref">;

export function ActiveNav(props: ActiveNavProps) {
  const pathname = usePathname();
  const current = props.items.find(
    ({ href }) => pathname === href || pathname.startsWith(`${href}/`),
  );
  return <AppNav {...props} currentHref={current?.href} />;
}
