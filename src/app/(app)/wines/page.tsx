import { Button } from "@/shared/ui/button";
import { ListPage } from "@/shared/ui/layout/page-templates";

const wines = [
  { id: "1", name: "Vin A 2023", price: "12,00 €", stock: "120 bouteilles" },
  { id: "2", name: "Vin B 2022", price: "18,50 €", stock: "48 bouteilles" },
  { id: "3", name: "Vin C", price: "9,00 €", stock: "300 bouteilles" },
];

export default function WinesPage() {
  return (
    <ListPage
      title="Vins"
      context="Domaine d'exemple"
      action={<Button>Ajouter un vin</Button>}
      label="Vins"
      loadingLabel="Chargement des vins"
      status="ready"
      items={wines.map(({ id, name, price, stock }) => ({
        id,
        title: name,
        meta: price,
        subtitle: stock,
      }))}
      columns={[
        { key: "name", header: "Vin" },
        { key: "price", header: "Prix HT", align: "end" },
        { key: "stock", header: "Stock", align: "end" },
      ]}
      rows={wines.map(({ id, ...cells }) => ({ id, cells }))}
      empty={{ title: "Aucun vin" }}
      error={{ title: "Impossible de charger les vins." }}
    />
  );
}
