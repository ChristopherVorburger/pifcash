import { z } from "zod";

const invalidStock = "Le stock doit être un nombre entier positif ou nul.";

export const wineFormSchema = z
  .object({
    name: z.string().trim().min(1, "Le nom du vin est obligatoire."),
    price: z
      .string()
      .trim()
      .min(1, "Le prix est obligatoire.")
      .transform((euros) => Math.round(Number(euros.replace(",", ".")) * 100))
      .pipe(
        z
          .number("Le prix doit être un montant, par exemple 18,50.")
          .positive("Le prix doit être supérieur à zéro."),
      ),
    stock: z
      .string()
      .trim()
      .min(1, "Le stock est obligatoire.")
      .transform(Number)
      .pipe(z.int(invalidStock).min(0, invalidStock)),
  })
  .transform(({ name, price, stock }) => ({ name, priceCents: price, stock }));

export type WineFormInput = z.input<typeof wineFormSchema>;
