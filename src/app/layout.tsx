import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "PifCash",
  description: "Facturation et relances pour les vignerons",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="fr">
      <body>{children}</body>
    </html>
  );
}
