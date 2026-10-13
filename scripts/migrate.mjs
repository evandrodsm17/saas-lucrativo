import { createHash } from "node:crypto";
import { readdir, readFile } from "node:fs/promises";
import { join } from "node:path";
import postgres from "postgres";

const databaseUrl = process.env.DATABASE_URL;
if (!databaseUrl) throw new Error("DATABASE_URL não foi configurada.");

const sql = postgres(databaseUrl, { max: 1 });
const migrationDirectory = join(process.cwd(), "db", "migrations");

try {
  await sql`CREATE TABLE IF NOT EXISTS schema_migrations (
    name text PRIMARY KEY,
    checksum text NOT NULL,
    applied_at timestamptz NOT NULL DEFAULT now()
  )`;

  const files = (await readdir(migrationDirectory)).filter((file) => file.endsWith(".sql")).sort();
  for (const name of files) {
    const source = await readFile(join(migrationDirectory, name), "utf8");
    const checksum = createHash("sha256").update(source).digest("hex");
    const previous = await sql`SELECT checksum FROM schema_migrations WHERE name = ${name}`;

    if (previous.length) {
      if (previous[0].checksum !== checksum) throw new Error(`Migration alterada após aplicação: ${name}`);
      console.log(`Migration já aplicada: ${name}`);
      continue;
    }

    await sql.begin(async (transaction) => {
      await transaction.unsafe(source);
      await transaction`INSERT INTO schema_migrations (name, checksum) VALUES (${name}, ${checksum})`;
    });
    console.log(`Migration aplicada: ${name}`);
  }
} finally {
  await sql.end();
}
