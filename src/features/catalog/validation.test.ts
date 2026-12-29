import { describe, expect, it } from "vitest";
import { wineFormSchema } from "./validation";

const validInput = { name: "Saint-Joseph 2022", price: "18,50", stock: "6" };

describe("wineFormSchema", () => {
  it("converts a price in euros to integer cents", () => {
    expect(wineFormSchema.parse(validInput)).toEqual({
      name: "Saint-Joseph 2022",
      priceCents: 1850,
      stock: 6,
    });
  });

  it.each([
    ["an empty name", { name: "  " }, "name"],
    ["an empty price", { price: "" }, "price"],
    ["a price that is not a number", { price: "abc" }, "price"],
    ["a price of zero", { price: "0" }, "price"],
    ["an empty stock", { stock: "" }, "stock"],
    ["a negative stock", { stock: "-1" }, "stock"],
    ["a fractional stock", { stock: "1.5" }, "stock"],
  ])("rejects %s on its own field", (_case, override, field) => {
    const result = wineFormSchema.safeParse({ ...validInput, ...override });
    expect(result.error?.issues.map((issue) => issue.path)).toEqual([[field]]);
  });
});
