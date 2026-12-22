"use server";

import { refresh } from "next/cache";
import { createWine } from "./service";

// Sandbox ST-05 : pas de session, domaine fixé sur celui du seed. Écart assumé aux rules actions et validation.
const SANDBOX_ORGANIZATION_ID = "seed-org-a";

function eurosToCents(value: FormDataEntryValue | null): number {
  return Math.round(Number(String(value ?? "").replace(",", ".")) * 100);
}

export async function createWineAction(formData: FormData): Promise<void> {
  await createWine(
    { organizationId: SANDBOX_ORGANIZATION_ID },
    {
      name: String(formData.get("name") ?? ""),
      priceCents: eurosToCents(formData.get("price")),
      stock: Number(formData.get("stock")),
    },
  );
  refresh();
}
