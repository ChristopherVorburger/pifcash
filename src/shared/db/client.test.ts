import { sql } from "drizzle-orm";
import { afterAll, describe, expect, it } from "vitest";
import { db, pool } from "./client";

describe("db client", () => {
  afterAll(async () => {
    await pool.end();
  });

  it("runs a query on the local PostgreSQL", async () => {
    const result = await db.execute<{ answer: number }>(sql`select 1 as answer`);
    expect(result.rows[0].answer).toBe(1);
  });
});
