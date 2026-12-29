import { execFileSync } from "node:child_process";
import { existsSync } from "node:fs";
import nextEnv from "@next/env";
import { Client, escapeIdentifier } from "pg";
import { assertTestDatabase } from "../src/shared/lib/test-db-target.ts";

Object.assign(process.env, { NODE_ENV: "test" });
nextEnv.loadEnvConfig(process.cwd());

const target = assertTestDatabase(process.env.DATABASE_URL);
console.log(`Base visée : ${target.host}:${target.port}/${target.database}`);

async function withClient(
  connectionString: string,
  run: (client: Client) => Promise<void>,
): Promise<void> {
  const client = new Client({ connectionString });
  await client.connect();
  try {
    await run(client);
  } finally {
    await client.end();
  }
}

const maintenanceUrl = new URL(target.url);
maintenanceUrl.pathname = "/postgres";

await withClient(maintenanceUrl.href, async (client) => {
  const existing = await client.query(
    "select 1 from pg_database where datname = $1",
    [target.database],
  );
  if (existing.rows.length > 0) return;
  await client.query(`create database ${escapeIdentifier(target.database)}`);
  console.log(`Base créée : ${target.database}`);
});

if (existsSync("drizzle/meta/_journal.json")) {
  execFileSync("pnpm", ["db:migrate"], { stdio: "inherit", env: process.env });
} else {
  console.log("Migrations : aucune dans drizzle/, étape sautée");
}

await withClient(target.url, async (client) => {
  const tables = await client.query<{ tablename: string }>(
    "select tablename from pg_tables where schemaname = 'public'",
  );
  if (tables.rows.length > 0) {
    const names = tables.rows.map(
      (row) => `public.${escapeIdentifier(row.tablename)}`,
    );
    await client.query(
      `truncate table ${names.join(", ")} restart identity cascade`,
    );
  }
  console.log(`Reset : ${tables.rows.length} table(s) vidée(s)`);
});
