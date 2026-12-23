import Link from "next/link";
import { Badge } from "@/shared/ui/badge";
import { StatusFilter } from "@/shared/ui/blocks/status-filter";
import { ListPage } from "@/shared/ui/layout/page-templates";

const href = "/invoices/example";
const status = <Badge variant="due">À payer</Badge>;

export default function InvoicesPage() {
  return (
    <ListPage
      title="Factures"
      context="Domaine d'exemple"
      filters={
        <StatusFilter
          label="Filtrer par statut"
          options={[
            { value: "all", label: "Toutes" },
            { value: "due", label: "À payer" },
            { value: "late", label: "En retard" },
            { value: "paid", label: "Payées" },
          ]}
        />
      }
      label="Factures"
      loadingLabel="Chargement des factures"
      status="ready"
      items={[
        {
          id: "1",
          title: "Restaurant A",
          meta: "120,00 €",
          subtitle: "Facture d'exemple",
          status,
          href,
        },
      ]}
      columns={[
        { key: "number", header: "Numéro" },
        { key: "customer", header: "Client" },
        { key: "amount", header: "Montant TTC", align: "end" },
        { key: "status", header: "Statut" },
      ]}
      rows={[
        {
          id: "1",
          cells: {
            number: (
              <Link href={href} className="text-primary underline">
                Facture d&apos;exemple
              </Link>
            ),
            customer: "Restaurant A",
            amount: "120,00 €",
            status,
          },
        },
      ]}
      empty={{ title: "Aucune facture" }}
      error={{ title: "Impossible de charger les factures." }}
    />
  );
}
