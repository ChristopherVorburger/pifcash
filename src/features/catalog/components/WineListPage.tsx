import Link from "next/link";
import type { LoadStatus } from "@/shared/ui/blocks/states";
import { Button } from "@/shared/ui/button";
import { ListPage } from "@/shared/ui/layout/page-templates";
import type { Wine } from "../schema";
import { RetryButton } from "./RetryButton";

const euros = new Intl.NumberFormat("fr-FR", {
  style: "currency",
  currency: "EUR",
});

function formatStock(stock: number): string {
  return `${stock} ${stock > 1 ? "bouteilles" : "bouteille"}`;
}

type WineListPageProps = { status: LoadStatus; wines?: Wine[] };

export function WineListPage({ status, wines = [] }: WineListPageProps) {
  const rows = wines.map((wine) => ({
    id: wine.id,
    name: wine.name,
    price: euros.format(wine.priceCents / 100),
    stock: formatStock(wine.stock),
  }));
  const addWine = (
    <Button asChild>
      <Link href="/catalogue">Ajouter un vin</Link>
    </Button>
  );
  return (
    <ListPage
      title="Vins"
      context="Domaine d'exemple"
      action={addWine}
      label="Vins"
      loadingLabel="Chargement des vins"
      status={status}
      items={rows.map(({ id, name, price, stock }) => ({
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
      rows={rows.map(({ id, ...cells }) => ({ id, cells }))}
      empty={{ title: "Aucun vin au catalogue.", action: addWine }}
      error={{
        title: "Impossible de charger les vins.",
        action: <RetryButton />,
      }}
    />
  );
}
