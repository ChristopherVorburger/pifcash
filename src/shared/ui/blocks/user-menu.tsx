"use client";

import { CircleUserRoundIcon } from "lucide-react";
import { useTheme } from "next-themes";
import Link from "next/link";
import { Button } from "@/shared/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/shared/ui/dropdown-menu";

export type UserMenuLink = { href: string; label: string };

type UserMenuProps = {
  variant: "icon" | "full";
  userName: string;
  links: UserMenuLink[];
  onSignOut?: () => void;
};

export function UserMenu({
  variant,
  userName,
  links,
  onSignOut,
}: UserMenuProps) {
  const { resolvedTheme, setTheme } = useTheme();
  const nextTheme = resolvedTheme === "dark" ? "light" : "dark";
  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        {variant === "icon" ? (
          <Button variant="ghost" size="icon" aria-label="Menu utilisateur">
            <CircleUserRoundIcon className="size-5" />
          </Button>
        ) : (
          <Button
            variant="ghost"
            className="w-full justify-start"
            aria-label={`Menu utilisateur, ${userName}`}
          >
            <CircleUserRoundIcon />
            <span className="truncate">{userName}</span>
          </Button>
        )}
      </DropdownMenuTrigger>
      <DropdownMenuContent
        align={variant === "icon" ? "end" : "start"}
        className="w-48"
      >
        <DropdownMenuLabel className="truncate">{userName}</DropdownMenuLabel>
        {links.map((link) => (
          <DropdownMenuItem key={link.href} asChild>
            <Link href={link.href}>{link.label}</Link>
          </DropdownMenuItem>
        ))}
        <DropdownMenuItem onSelect={() => setTheme(nextTheme)}>
          {nextTheme === "dark" ? "Thème sombre" : "Thème clair"}
        </DropdownMenuItem>
        <DropdownMenuSeparator />
        <DropdownMenuItem disabled={!onSignOut} onSelect={onSignOut}>
          Se déconnecter
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
