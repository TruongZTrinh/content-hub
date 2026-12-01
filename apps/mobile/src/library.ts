import * as SQLite from "expo-sqlite";
import { emptyLibrary, validateLibrary, type Library } from "@content/core";
let database: SQLite.SQLiteDatabase | null = null;
export async function openLibrary() {
  database = await SQLite.openDatabaseAsync("content-hub.db");
  await database.execAsync(
    "CREATE TABLE IF NOT EXISTS state (id INTEGER PRIMARY KEY CHECK(id=1),payload TEXT NOT NULL); PRAGMA user_version=1;",
  );
  const row = await database.getFirstAsync<{ payload: string }>(
    "SELECT payload FROM state WHERE id=1",
  );
  return row ? validateLibrary(JSON.parse(row.payload)) : emptyLibrary();
}
export async function saveLibrary(value: Library) {
  if (!database) throw Error("Library is still opening.");
  await database.runAsync(
    "INSERT OR REPLACE INTO state(id,payload) VALUES(1,?)",
    JSON.stringify(validateLibrary(value)),
  );
}
