import { defineConfig, globalIgnores } from "eslint/config";
import nextVitals from "eslint-config-next/core-web-vitals";
import nextTs from "eslint-config-next/typescript";

const featureInternals = {
  group: ["@/features/*/*"],
  message: "Passe par l'entrée publique de la feature : @/features/<nom>.",
};
const dbDriver = {
  group: ["pg", "drizzle-orm/node-postgres", "drizzle-orm/node-postgres/*"],
  message:
    "Seuls src/shared/db/client.ts et migrate.ts créent un Pool ou appellent drizzle().",
};
const dbFromApp = {
  group: ["@/shared/db", "@/shared/db/*", "drizzle-orm", "drizzle-orm/*"],
  message:
    "Une page n'accède pas à la base : elle appelle la couche service de sa feature.",
};
const sharedFromApp = {
  group: [
    "@/shared/*",
    "!@/shared/auth",
    "!@/shared/auth/*",
    "!@/shared/ui",
    "!@/shared/ui/*",
  ],
  message:
    "Une route importe seulement @/features/<nom>, @/shared/auth et @/shared/ui.",
};
const aliasInMigrate = {
  group: ["@/*"],
  message: "migrate.ts est autonome : pas d'alias @/.",
};
const relativeInMigrate = {
  regex: "^\\.{1,2}/",
  message: "migrate.ts est autonome : aucun import du projet.",
};
const restrict = (...patterns) => ({
  "no-restricted-imports": ["error", { patterns }],
});

const eslintConfig = defineConfig([
  ...nextVitals,
  ...nextTs,
  { files: ["src/**/*.{ts,tsx}"], rules: restrict(featureInternals, dbDriver) },
  {
    files: ["src/app/**/*.{ts,tsx}"],
    rules: restrict(featureInternals, dbDriver, dbFromApp, sharedFromApp),
  },
  { files: ["src/shared/db/client.ts"], rules: restrict(featureInternals) },
  {
    files: ["src/shared/db/migrate.ts"],
    rules: restrict(featureInternals, aliasInMigrate, relativeInMigrate),
  },
  // Override default ignores of eslint-config-next.
  globalIgnores([
    // Default ignores of eslint-config-next:
    ".next/**",
    "out/**",
    "build/**",
    "next-env.d.ts",
  ]),
]);

export default eslintConfig;
