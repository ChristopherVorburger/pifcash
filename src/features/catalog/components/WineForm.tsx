"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { unstable_rethrow } from "next/navigation";
import { useLayoutEffect, useTransition } from "react";
import { useForm } from "react-hook-form";
import { FormField, FormShell } from "@/shared/ui/blocks/form-shell";
import { Input } from "@/shared/ui/input";
import { createWineAction } from "../actions";
import { type WineFormInput, wineFormSchema } from "../validation";

export function WineForm() {
  const [pending, startTransition] = useTransition();
  const {
    register,
    handleSubmit,
    reset,
    setError,
    formState: { errors },
  } = useForm({
    resolver: zodResolver(wineFormSchema, undefined, { raw: true }),
    defaultValues: { name: "", price: "", stock: "" },
  });

  // Next garde la page masquée dans le DOM : sans reset, l'ancienne saisie reviendrait à la visite suivante.
  useLayoutEffect(() => () => reset(), [reset]);

  async function submit(input: WineFormInput) {
    try {
      const { error } = await createWineAction(input);
      setError("root.server", { message: error });
    } catch (error) {
      unstable_rethrow(error);
      setError("root.server", {
        message: "Impossible d'enregistrer le vin. La saisie est conservée.",
      });
    }
  }

  return (
    <div data-testid="wine-form">
      <FormShell
        onSubmit={handleSubmit((input) =>
          startTransition(() => submit(input)),
        )}
        status={pending ? "submitting" : "idle"}
        submitLabel="Ajouter le vin"
        submittingLabel="Enregistrement…"
        savedMessage="Vin ajouté."
        error={errors.root?.server?.message}
      >
        <FormField id="wine-name" label="Nom" error={errors.name?.message}>
          {(control) => (
            <Input
              {...control}
              {...register("name")}
              required
              data-testid="wine-name"
            />
          )}
        </FormField>
        <FormField
          id="wine-price"
          label="Prix HT (€)"
          error={errors.price?.message}
        >
          {(control) => (
            <Input
              {...control}
              {...register("price")}
              inputMode="decimal"
              required
              data-testid="wine-price"
            />
          )}
        </FormField>
        <FormField
          id="wine-stock"
          label="Stock (bouteilles)"
          error={errors.stock?.message}
        >
          {(control) => (
            <Input
              {...control}
              {...register("stock")}
              type="number"
              min={0}
              step={1}
              required
              data-testid="wine-stock"
            />
          )}
        </FormField>
      </FormShell>
    </div>
  );
}
