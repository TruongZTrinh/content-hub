import * as SQLite from "expo-sqlite";
import { emptyLibrary, validateLibrary, type Library } from "@content/core";
let database: SQLite.SQLiteDatabase | null = null;
let opening: Promise<SQLite.SQLiteDatabase> | null = null;

async function getDatabase() {
  if (database) return database;
  if (!opening) {
    opening = (async () => {
      let stage = "open";
      const opened = await SQLite.openDatabaseAsync("content-hub.db");
      try {
        stage = "read schema version";
        const versionRow = await opened.getFirstAsync<{
          user_version: number;
        }>("PRAGMA user_version");
        const version = versionRow?.user_version ?? 0;
        if (version > 1) {
          throw Error(
            `Database schema version ${version} is newer than this app supports.`,
          );
        }

        stage = "create state table";
        await opened.execAsync(
          "CREATE TABLE IF NOT EXISTS state (id INTEGER PRIMARY KEY CHECK(id=1),payload TEXT NOT NULL);",
        );
        if (version < 1) {
          stage = "record schema version";
          await opened.execAsync("PRAGMA user_version=1;");
        }
        database = opened;
        return opened;
      } catch (error) {
        const message = error instanceof Error ? error.message : String(error);
        throw Error(`Database ${stage} failed: ${message}`, {
          cause: error,
        });
      }
    })().finally(() => {
      opening = null;
    });
  }
  return opening;
}

export async function openLibrary() {
  const opened = await getDatabase();
  const row = await opened.getFirstAsync<{ payload: string }>(
    "SELECT payload FROM state WHERE id=1",
  );
  return row ? validateLibrary(JSON.parse(row.payload)) : emptyLibrary();
}
export async function saveLibrary(value: Library) {
  const opened = database;
  if (!opened) throw Error("Library is still opening.");
  await opened.runAsync(
    "INSERT OR REPLACE INTO state(id,payload) VALUES(1,?)",
    JSON.stringify(validateLibrary(value)),
  );
}
