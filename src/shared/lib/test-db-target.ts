const LOCAL_HOSTS = new Set(["127.0.0.1", "localhost", "[::1]"]);
const POSTGRES_PROTOCOLS = new Set(["postgres:", "postgresql:"]);

export type TestDatabaseTarget = {
  url: string;
  host: string;
  port: string;
  database: string;
};

export function assertTestDatabase(
  url: string | undefined,
): TestDatabaseTarget {
  if (!url) throw new Error("DATABASE_URL is not set");
  // new URL() would put the connection string, password included, in its error
  if (!URL.canParse(url)) throw new Error("DATABASE_URL is not a valid URL");

  const parsed = new URL(url);
  const host = parsed.hostname;
  const database = decodeURI(parsed.pathname.slice(1));

  // pg lets ?host= and socket: URLs override the host and database shown in the URL
  if (
    !POSTGRES_PROTOCOLS.has(parsed.protocol) ||
    parsed.searchParams.has("host")
  ) {
    throw new Error(
      "Refused: test database URL must be postgres:// without a host parameter",
    );
  }
  if (!LOCAL_HOSTS.has(host)) {
    throw new Error(`Refused: test database host "${host}" is not local`);
  }
  if (!database.endsWith("_test")) {
    throw new Error(
      `Refused: database "${database}" does not end with "_test"`,
    );
  }
  return { url, host, port: parsed.port || "5432", database };
}

export function setup(): void {
  assertTestDatabase(process.env.DATABASE_URL);
}
