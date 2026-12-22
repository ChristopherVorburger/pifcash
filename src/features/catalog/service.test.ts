import { describe, expect, it, vi } from "vitest";
import { UserFacingError } from "@/shared/errors";
import { insertWine } from "./repository";
import { createWine } from "./service";

vi.mock("./repository", () => ({
  insertWine: vi.fn(),
  findWine: vi.fn(),
  listWinesByOrganization: vi.fn(),
}));

describe("catalog service", () => {
  it("rejects a wine priced at zero", async () => {
    await expect(
      createWine(
        { organizationId: "org-a" },
        { name: "Gigondas 2021", priceCents: 0, stock: 10 },
      ),
    ).rejects.toThrow(UserFacingError);
    expect(insertWine).not.toHaveBeenCalled();
  });
});
