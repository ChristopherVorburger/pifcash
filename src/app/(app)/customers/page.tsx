import { Button } from "@/shared/ui/button";
import { ListPage } from "@/shared/ui/layout/page-templates";

const customers = [
  { id: "1", name: "Restaurant A", email: "a@example.com", frequency: "Aucun" },
  {
    id: "2",
    name: "Restaurant B",
    email: "b@example.com",
    frequency: "Chaque mois",
  },
  {
    id: "3",
    name: "Restaurant C",
    email: "c@example.com",
    frequency: "Chaque semaine",
  },
];

export default function CustomersPage() {
  return (
    <ListPage
      title="Clients"
      context="Domaine d'exemple"
      action={<Button>Ajouter un client</Button>}
      label="Clients"
      loadingLabel="Chargement des clients"
      status="ready"
      items={customers.map(({ id, name, email, frequency }) => ({
        id,
        title: name,
        subtitle: email,
        status: frequency,
      }))}
      columns={[
        { key: "name", header: "Raison sociale" },
        { key: "email", header: "E-mail de facturation" },
        { key: "frequency", header: "Rappel de commande" },
      ]}
      rows={customers.map(({ id, ...cells }) => ({ id, cells }))}
      empty={{ title: "Aucun client" }}
      error={{ title: "Impossible de charger les clients." }}
    />
  );
}
