import { Badge } from "@/shared/ui/badge";
import { Button } from "@/shared/ui/button";
import { DetailPage, PageSection } from "@/shared/ui/layout/page-templates";

export default function InvoiceExamplePage() {
  return (
    <DetailPage
      title="Facture d'exemple"
      context="Restaurant A"
      back={{ href: "/invoices", label: "Retour aux factures" }}
      facts={[
        { label: "Montant TTC", value: "120,00 €" },
        { label: "Statut", value: <Badge variant="due">À payer</Badge> },
      ]}
      actions={
        <>
          <Button>Action principale</Button>
          <Button variant="outline">Action secondaire</Button>
        </>
      }
    >
      <PageSection title="Historique">
        <p className="text-sm text-muted-foreground">Contenu de la section</p>
      </PageSection>
    </DetailPage>
  );
}
