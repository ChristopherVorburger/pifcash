const LOCAL_HOSTS = new Set(["127.0.0.1", "localhost", "[::1]"]);

export function assertTestDatabase(url: string | undefined): void {
  if (!url) throw new Error("DATABASE_URL is not set");
  const parsed = new URL(url);
  const host = parsed.hostname;
  const database = parsed.pathname.slice(1);
  console.log(`Base visée : ${host}:${parsed.port || "5432"}/${database}`);
  if (!LOCAL_HOSTS.has(host)) {
    throw new Error(`Refused: test database host "${host}" is not local`);
  }
  if (!database.endsWith("_test")) {
    throw new Error(
      `Refused: database "${database}" does not end with "_test"`,
    );
  }
}

export function setup(): void {
  assertTestDatabase(process.env.DATABASE_URL);
}
