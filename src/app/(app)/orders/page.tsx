import { Button } from "@/shared/ui/button";
import { ListPage } from "@/shared/ui/layout/page-templates";

export default function OrdersPage() {
  return (
    <ListPage
      title="Commandes"
      context="Domaine d'exemple"
      action={<Button>Saisir une commande</Button>}
      label="Commandes"
      loadingLabel="Chargement des commandes"
      status="ready"
      items={[]}
      columns={[]}
      rows={[]}
      empty={{
        title: "Aucune commande",
        description: "Tes commandes apparaîtront ici.",
      }}
      error={{ title: "Impossible de charger les commandes." }}
    />
  );
}
