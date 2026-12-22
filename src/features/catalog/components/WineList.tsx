import { connection } from "next/server";
import { listWines } from "../service";

const SANDBOX_ORGANIZATION_ID = "seed-org-a";

const euros = new Intl.NumberFormat("fr-FR", { style: "currency", currency: "EUR" });

export async function WineList() {
  await connection();
  const wines = await listWines({ organizationId: SANDBOX_ORGANIZATION_ID });
  if (wines.length === 0) return <p>Aucun vin au catalogue.</p>;
  return (
    <ul data-testid="wine-list">
      {wines.map((wine) => (
        <li key={wine.id}>
          {wine.name} · {euros.format(wine.priceCents / 100)} · stock {wine.stock}
        </li>
      ))}
    </ul>
  );
}
