import { readFileSync } from "node:fs";
import { parseEnv } from "node:util";
import { defineConfig, devices } from "@playwright/test";
import { assertTestDatabase } from "./scripts/test-db-target.mts";

const port = 3104;
const testDatabaseUrl = parseEnv(readFileSync(".env.test.local", "utf8")).DATABASE_URL;
assertTestDatabase(testDatabaseUrl);

const serverEnv: Record<string, string> = {};
for (const [key, value] of Object.entries(process.env)) {
  if (value !== undefined) serverEnv[key] = value;
}
serverEnv.DATABASE_URL = testDatabaseUrl as string;

export default defineConfig({
  testDir: "./e2e",
  fullyParallel: true,
  forbidOnly: !!process.env.CI,
  reporter: "list",
  use: { baseURL: `http://localhost:${port}` },
  projects: [{ name: "chromium", use: { ...devices["Desktop Chrome"] } }],
  webServer: {
    command: `pnpm dev --port ${port}`,
    url: `http://localhost:${port}`,
    reuseExistingServer: false,
    env: serverEnv,
  },
});
