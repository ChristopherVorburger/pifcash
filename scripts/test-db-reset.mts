import { execFileSync } from "node:child_process";
import nextEnv from "@next/env";
import { sql } from "drizzle-orm";
import { drizzle } from "drizzle-orm/node-postgres";
import { Pool } from "pg";
import { assertTestDatabase } from "./test-db-target.mts";
import { seed } from "./test-db-seed.mts";

Object.assign(process.env, { NODE_ENV: "test" });
nextEnv.loadEnvConfig(process.cwd());

const url = process.env.DATABASE_URL;
assertTestDatabase(url);

execFileSync("pnpm", ["db:migrate"], { stdio: "inherit", env: process.env });

const pool = new Pool({ connectionString: url });
const db = drizzle({ client: pool, casing: "snake_case" });

try {
  const tables = await db.execute<{ tablename: string }>(
    sql`select tablename from pg_tables where schemaname = 'public'`,
  );
  if (tables.rows.length > 0) {
    const names = tables.rows.map((row) => sql.identifier(row.tablename));
    await db.execute(
      sql`truncate table ${sql.join(names, sql`, `)} restart identity cascade`,
    );
  }
  console.log(`Reset : ${tables.rows.length} table(s) vidée(s)`);
  await seed(db);
} finally {
  await pool.end();
}
