import nextEnv from "@next/env";
import { configDefaults, defineConfig } from "vitest/config";

nextEnv.loadEnvConfig(process.cwd());

const integrationFiles = [
  "src/**/repository.test.ts",
  "src/shared/db/**/*.test.ts",
];

export default defineConfig({
  resolve: { tsconfigPaths: true },
  test: {
    environment: "node",
    projects: [
      {
        test: {
          name: "unit",
          include: ["src/**/*.test.ts"],
          exclude: [...configDefaults.exclude, ...integrationFiles],
        },
      },
      {
        test: {
          name: "integration",
          include: integrationFiles,
          globalSetup: ["src/shared/lib/test-db-target.ts"],
        },
      },
    ],
  },
});
