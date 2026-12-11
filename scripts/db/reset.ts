import { dbProvider } from "@/shared/lib/db";
import { logUtil } from "@/shared/utils/log.util";
import { appConfig } from "@/shared/config/app.config";

async function reset() {
  if (appConfig.nodeEnv === "production") {
    logUtil.error("db:reset is not allowed in production.");
    process.exit(1);
  }

  logUtil.title("DATABASE RESET STARTING...");

  await dbProvider.withTransaction(async (client) => {
    await client.query(`
      DROP SCHEMA public CASCADE;
      CREATE SCHEMA public;
    `);
  });

  logUtil.title("DATABASE RESET COMPLETED!", "green");
  process.exit(0);
}

reset().catch((error) => {
  logUtil.error(error.message);
  process.exit(1);
});
