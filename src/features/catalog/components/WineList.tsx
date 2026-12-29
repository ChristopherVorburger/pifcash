import { connection } from "next/server";
import type { Wine } from "../schema";
import { listWines } from "../service";
import { WineListPage } from "./WineListPage";

const SANDBOX_ORGANIZATION_ID = "seed-org-a";

async function loadWines(): Promise<Wine[] | null> {
  try {
    return await listWines({ organizationId: SANDBOX_ORGANIZATION_ID });
  } catch {
    console.error("Lecture du catalogue impossible", {
      organizationId: SANDBOX_ORGANIZATION_ID,
    });
    return null;
  }
}

export async function WineList() {
  await connection();
  const wines = await loadWines();
  if (!wines) return <WineListPage status="error" />;
  return (
    <div data-testid="wine-list">
      <WineListPage status="ready" wines={wines} />
    </div>
  );
}
