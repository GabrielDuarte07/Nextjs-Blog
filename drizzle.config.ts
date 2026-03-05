import { defineConfig } from "drizzle-kit";

export default defineConfig({
  dialect: "sqlite",
  schema: "./src/db/drizzle/schemas.ts",
  out: "./src/db/drizzle/migrations",
  dbCredentials: {
    url: "./sqlite3.db",
  },
});
