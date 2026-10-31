import type { SQLiteDatabase } from 'expo-sqlite';

const SCHEMA_VERSION = 1;

export async function migrateDb(db: SQLiteDatabase) {
  const row = await db.getFirstAsync<{ user_version: number }>('PRAGMA user_version');
  if ((row?.user_version ?? 0) >= SCHEMA_VERSION) return;

  await db.execAsync(`
    PRAGMA journal_mode = WAL;
    PRAGMA foreign_keys = ON;

    CREATE TABLE courses (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      code TEXT NOT NULL,
      name TEXT NOT NULL,
      semester TEXT NOT NULL,
      credits INTEGER NOT NULL DEFAULT 3,
      status TEXT NOT NULL DEFAULT 'planned',
      grade TEXT
    );

    CREATE TABLE assignments (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      course_id INTEGER NOT NULL REFERENCES courses(id) ON DELETE CASCADE,
      title TEXT NOT NULL,
      due_at TEXT NOT NULL,
      weight_percent REAL,
      score_percent REAL,
      completed INTEGER NOT NULL DEFAULT 0
    );

    CREATE INDEX idx_assignments_course ON assignments(course_id);
    CREATE INDEX idx_assignments_due ON assignments(due_at);

    PRAGMA user_version = ${SCHEMA_VERSION};
  `);
}
