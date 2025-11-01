import { drizzle } from "drizzle-orm/better-sqlite3";
import Database from "better-sqlite3";
import * as schema from "./schema";

const sqlite = new Database("./google_drive.db");
export const db = drizzle(sqlite, { schema });

// Enable WAL mode for better concurrency
sqlite.pragma("journal_mode = WAL");
