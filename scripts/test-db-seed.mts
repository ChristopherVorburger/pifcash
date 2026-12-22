import type { NodePgDatabase } from "drizzle-orm/node-postgres";
import { type NewWine, wines } from "../src/features/catalog/schema.ts";

const createdAt = new Date("2026-01-01T00:00:00.000Z");

const seedWines: NewWine[] = [
  {
    id: "00000000-0000-4000-8000-00000000a001",
    organizationId: "seed-org-a",
    name: "Côtes du Rhône 2023",
    priceCents: 1200,
    stock: 48,
    createdAt,
  },
  {
    id: "00000000-0000-4000-8000-00000000a002",
    organizationId: "seed-org-a",
    name: "Gigondas 2021",
    priceCents: 2650,
    stock: 12,
    createdAt,
  },
  {
    id: "00000000-0000-4000-8000-00000000a003",
    organizationId: "seed-org-a",
    name: "Rosé de Provence 2024",
    priceCents: 950,
    stock: 0,
    createdAt,
  },
  {
    id: "00000000-0000-4000-8000-00000000b001",
    organizationId: "seed-org-b",
    name: "Chablis 2022",
    priceCents: 1890,
    stock: 30,
    createdAt,
  },
  {
    id: "00000000-0000-4000-8000-00000000b002",
    organizationId: "seed-org-b",
    name: "Pommard 2020",
    priceCents: 4500,
    stock: 6,
    createdAt,
  },
  {
    id: "00000000-0000-4000-8000-00000000b003",
    organizationId: "seed-org-b",
    name: "Crémant de Bourgogne",
    priceCents: 1350,
    stock: 60,
    createdAt,
  },
];

export async function seed(db: NodePgDatabase): Promise<void> {
  await db.insert(wines).values(seedWines);
  console.log(
    `Seed : ${seedWines.length} vins, 2 domaines (seed-org-a, seed-org-b)`,
  );
}
