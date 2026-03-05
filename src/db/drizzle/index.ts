import { createClient } from "@libsql/client";
import { drizzle } from "drizzle-orm/libsql";
import { postsTable } from "./schemas";

const client = createClient({ url: "file:./sqlite3.db" });

export const drizzleDB = drizzle({ client, schema: { posts: postsTable } });
