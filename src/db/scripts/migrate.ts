import { drizzle } from "drizzle-orm/node-postgres";
import { migrate } from "drizzle-orm/node-postgres/migrator";
import { Pool } from "pg";
import { env } from "../core/config/env";

async function main() {
  console.log("🔄 Starting database migration...");

  try {
    const pool = new Pool({
      connectionString: env.DATABASE_URL,
      ssl: env.NODE_ENV === "production" ? { rejectUnauthorized: false } : undefined,
    });

    const db = drizzle(pool);

    console.log("📦 Running migrations...");
    await migrate(db, {
      migrationsFolder: "./src/db/migrations",
    });

    console.log("✅ Migrations completed successfully!");
    await pool.end();
  } catch (error) {
    console.error("❌ Migration failed:", error);
    process.exit(1);
  }
}

main();