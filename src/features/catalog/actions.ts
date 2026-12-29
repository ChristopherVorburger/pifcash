"use server";

import { redirect } from "next/navigation";
import { UserFacingError } from "@/shared/errors";
import { createWineFromForm } from "./service";
import type { WineFormInput } from "./validation";

// Sandbox ST-05 : pas de session, domaine fixé sur celui du seed. Écart assumé à la rule actions.
const SANDBOX_ORGANIZATION_ID = "seed-org-a";

export async function createWineAction(
  input: WineFormInput,
): Promise<{ error: string }> {
  try {
    await createWineFromForm(
      { organizationId: SANDBOX_ORGANIZATION_ID },
      input,
    );
  } catch (error) {
    if (error instanceof UserFacingError) return { error: error.message };
    throw error;
  }
  redirect("/wines");
}
