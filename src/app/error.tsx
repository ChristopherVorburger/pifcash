"use client";

import { ErrorState } from "@/shared/ui/blocks/states";
import { Button } from "@/shared/ui/button";

export default function ErrorPage({
  retry,
}: {
  error: unknown;
  retry: () => void;
}) {
  return (
    <main className="mx-auto w-full max-w-form px-4 py-8">
      <ErrorState
        title="Une erreur est survenue."
        action={
          <Button variant="outline" onClick={() => retry()}>
            Réessayer
          </Button>
        }
      />
    </main>
  );
}
