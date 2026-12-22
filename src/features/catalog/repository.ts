import { and, asc, eq } from "drizzle-orm";
import { db } from "@/shared/db/client";
import { type NewWine, type Wine, wines } from "./schema";

export async function insertWine(values: NewWine): Promise<Wine> {
  const [wine] = await db.insert(wines).values(values).returning();
  return wine;
}

export async function listWinesByOrganization(
  organizationId: string,
): Promise<Wine[]> {
  return db
    .select()
    .from(wines)
    .where(eq(wines.organizationId, organizationId))
    .orderBy(asc(wines.name));
}

export async function findWine(
  organizationId: string,
  id: string,
): Promise<Wine | undefined> {
  const [wine] = await db
    .select()
    .from(wines)
    .where(and(eq(wines.organizationId, organizationId), eq(wines.id, id)));
  return wine;
}
