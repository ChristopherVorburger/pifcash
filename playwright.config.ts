import { readFileSync } from "node:fs";
import { parseEnv } from "node:util";
import { defineConfig, devices } from "@playwright/test";
import { assertTestDatabase } from "./src/shared/lib/test-db-target";

const port = Number(process.env.PORT ?? 3100);
const testDatabase = assertTestDatabase(
  parseEnv(readFileSync(".env.test.local", "utf8")).DATABASE_URL,
);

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
    env: { DATABASE_URL: testDatabase.url },
  },
});
