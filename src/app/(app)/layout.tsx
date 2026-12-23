import {
  ClipboardListIcon,
  FileTextIcon,
  UsersIcon,
  WineIcon,
} from "lucide-react";
import { AppShell } from "@/shared/ui/layout/app-shell";

const navItems = [
  { href: "/orders", label: "Commandes", icon: <ClipboardListIcon /> },
  { href: "/invoices", label: "Factures", icon: <FileTextIcon /> },
  { href: "/customers", label: "Clients", icon: <UsersIcon /> },
  { href: "/wines", label: "Vins", icon: <WineIcon /> },
];

const userLinks = [{ href: "/organization", label: "Infos du domaine" }];

export default function AppLayout({ children }: LayoutProps<"/">) {
  return (
    <AppShell
      brand="PifCash"
      navItems={navItems}
      userName="Utilisateur d'exemple"
      userLinks={userLinks}
    >
      {children}
    </AppShell>
  );
}
