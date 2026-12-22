import { afterAll, beforeAll, describe, expect, it } from "vitest";
import { pool } from "@/shared/db/client";
import { findWine, insertWine, listWinesByOrganization } from "./repository";
import type { Wine } from "./schema";

describe("catalog repository", () => {
  const organizationA = crypto.randomUUID();
  const organizationB = crypto.randomUUID();
  let wineA: Wine;
  let wineB: Wine;

  beforeAll(async () => {
    wineA = await insertWine({
      organizationId: organizationA,
      name: "Chablis 2022",
      priceCents: 1890,
      stock: 30,
    });
    wineB = await insertWine({
      organizationId: organizationB,
      name: "Pommard 2020",
      priceCents: 4500,
      stock: 6,
    });
  });

  afterAll(async () => {
    await pool.end();
  });

  it("lists only the wines of the given organization", async () => {
    const wines = await listWinesByOrganization(organizationA);
    expect(wines.map((wine) => wine.id)).toEqual([wineA.id]);
  });

  it("does not find a wine from another organization", async () => {
    expect(await findWine(organizationA, wineB.id)).toBeUndefined();
  });
});
