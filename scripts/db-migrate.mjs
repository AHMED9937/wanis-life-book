/**
 * Applies pending Prisma migrations during the Vercel build, so the database
 * is never behind the code that is about to serve traffic.
 *
 * - No DATABASE_URL (local `npm run build`, a fresh clone): skip quietly.
 * - Migration fails: exit non-zero so the build fails and Vercel keeps the
 *   previous deployment live instead of shipping code the schema cannot serve.
 */
import { spawnSync } from "node:child_process";

const databaseUrl = process.env.DIRECT_DATABASE_URL ?? process.env.DATABASE_URL;

if (!databaseUrl || databaseUrl.trim() === "") {
  console.warn("[db-migrate] DATABASE_URL is not set — skipping `prisma migrate deploy`.");
  process.exit(0);
}

// Neon serves a pooled host (`...-pooler.region...`) that cannot hold the
// advisory lock migrations need; the direct host is the same database.
const migrationUrl = databaseUrl.replace("-pooler.", ".");

console.log("[db-migrate] Running `prisma migrate deploy`…");

const result = spawnSync("npx", ["--no-install", "prisma", "migrate", "deploy"], {
  stdio: "inherit",
  shell: process.platform === "win32",
  env: { ...process.env, DATABASE_URL: migrationUrl },
});

if (result.error) {
  console.error("[db-migrate] Could not run Prisma:", result.error.message);
  process.exit(1);
}

if (result.status !== 0) {
  console.error(
    "[db-migrate] Migration failed. Run `npx prisma migrate deploy` against the " +
      "production DATABASE_URL, then redeploy.",
  );
  process.exit(result.status ?? 1);
}

console.log("[db-migrate] Database is up to date.");
