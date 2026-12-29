import { UserFacingError } from "@/shared/errors";
import { findWine, insertWine, listWinesByOrganization } from "./repository";
import type { Wine } from "./schema";
import { wineFormSchema } from "./validation";

export type CatalogContext = { organizationId: string };

export type CreateWineInput = {
  name: string;
  priceCents: number;
  stock: number;
};

export async function createWine(
  context: CatalogContext,
  input: CreateWineInput,
): Promise<Wine> {
  const name = input.name.trim();
  if (name === "") throw new UserFacingError("Le nom du vin est obligatoire.");
  if (!Number.isInteger(input.priceCents) || input.priceCents <= 0) {
    throw new UserFacingError("Le prix doit être supérieur à zéro.");
  }
  if (!Number.isInteger(input.stock) || input.stock < 0) {
    throw new UserFacingError(
      "Le stock doit être un nombre entier positif ou nul.",
    );
  }
  return insertWine({
    organizationId: context.organizationId,
    name,
    priceCents: input.priceCents,
    stock: input.stock,
  });
}

export async function createWineFromForm(
  context: CatalogContext,
  input: unknown,
): Promise<Wine> {
  const result = wineFormSchema.safeParse(input);
  if (!result.success) {
    throw new UserFacingError(result.error.issues[0].message);
  }
  return createWine(context, result.data);
}

export async function listWines(context: CatalogContext): Promise<Wine[]> {
  return listWinesByOrganization(context.organizationId);
}

export async function getWine(
  context: CatalogContext,
  id: string,
): Promise<Wine> {
  const wine = await findWine(context.organizationId, id);
  if (!wine || wine.organizationId !== context.organizationId) {
    throw new UserFacingError("Vin introuvable.");
  }
  return wine;
}
