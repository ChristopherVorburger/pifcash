import { Suspense } from "react";
import { WineForm, WineList } from "@/features/catalog";

export default function CataloguePage() {
  return (
    <main>
      <h1>Catalogue</h1>
      <WineForm />
      <Suspense fallback={<p>Chargement du catalogue…</p>}>
        <WineList />
      </Suspense>
    </main>
  );
}
