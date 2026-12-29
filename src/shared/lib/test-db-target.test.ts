import { describe, expect, it } from "vitest";
import { assertTestDatabase } from "./test-db-target";

describe("assertTestDatabase", () => {
  it("accepts a local database ending with _test", () => {
    expect(
      assertTestDatabase("postgres://user:pass@127.0.0.1:5433/pifcash_test"),
    ).toMatchObject({
      host: "127.0.0.1",
      port: "5433",
      database: "pifcash_test",
    });
  });

  it("refuses a remote host", () => {
    expect(() =>
      assertTestDatabase("postgres://user:pass@db.example.com/pifcash_test"),
    ).toThrow('host "db.example.com" is not local');
  });

  it.each([
    "postgres://user:pass@127.0.0.1/pifcash_test?host=db.example.com",
    "socket://127.0.0.1/pifcash_test?db=pifcash",
  ])("refuses a URL that connects elsewhere than it shows: %s", (url) => {
    expect(() => assertTestDatabase(url)).toThrow("without a host parameter");
  });

  it("refuses a database that does not end with _test", () => {
    expect(() =>
      assertTestDatabase("postgres://user:pass@127.0.0.1:5433/pifcash"),
    ).toThrow('database "pifcash" does not end with "_test"');
  });

  it("refuses a missing URL", () => {
    expect(() => assertTestDatabase(undefined)).toThrow(
      "DATABASE_URL is not set",
    );
  });
});
