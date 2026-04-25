import Database from "better-sqlite3";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const dataDir = path.resolve(__dirname, "../../data");
const dbPath = path.join(dataDir, "mlops.sqlite");
const schemaPath = path.join(__dirname, "schema.sql");

let db;

export function getDatabase() {
  if (!db) {
    fs.mkdirSync(dataDir, { recursive: true });
    db = new Database(dbPath);
    db.pragma("foreign_keys = ON");
  }

  return db;
}

export function initializeDatabase() {
  const database = getDatabase();
  const schema = fs.readFileSync(schemaPath, "utf8");
  database.exec(schema);
}
