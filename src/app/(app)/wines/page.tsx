import { Suspense } from "react";
import { WineList, WineListPage } from "@/features/catalog";

export default function WinesPage() {
  return (
    <Suspense fallback={<WineListPage status="loading" />}>
      <WineList />
    </Suspense>
  );
}
