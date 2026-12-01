const fs = require('fs');
const path = require('path');
const Database = require('better-sqlite3');

const ROOT_DIR = path.resolve(__dirname, '../../..');
const DEFAULT_DB_PATH = path.join(ROOT_DIR, 'data', 'maple.db');
const CORE_MIGRATIONS_DIR = path.join(__dirname, 'migrations');

let dbInstance = null;

function resolveDbPath() {
  const configured = process.env.DB_PATH;
  if (!configured) return DEFAULT_DB_PATH;
  return path.isAbsolute(configured)
    ? configured
    : path.resolve(ROOT_DIR, configured);
}

/**
 * Applies any pending .sql migration files from the given directory.
 * @param {import('better-sqlite3').Database} db
 * @param {string} migrationsDir
 * @param {string} scope
 */
function runMigrations(db, migrationsDir = CORE_MIGRATIONS_DIR, scope = 'core') {
  if (!fs.existsSync(migrationsDir)) return [];

  db.exec(`
    CREATE TABLE IF NOT EXISTS schema_migrations (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      scope TEXT NOT NULL,
      filename TEXT NOT NULL,
      applied_at TEXT NOT NULL DEFAULT (datetime('now')),
      UNIQUE(scope, filename)
    );
  `);

  const files = fs
    .readdirSync(migrationsDir)
    .filter((file) => file.endsWith('.sql'))
    .sort();

  const checkStmt = db.prepare(
    'SELECT 1 FROM schema_migrations WHERE scope = ? AND filename = ?'
  );
  const insertStmt = db.prepare(
    'INSERT INTO schema_migrations (scope, filename) VALUES (?, ?)'
  );

  const applied = [];
  for (const file of files) {
    if (checkStmt.get(scope, file)) continue;
    const sql = fs.readFileSync(path.join(migrationsDir, file), 'utf8');
    const apply = db.transaction(() => {
      db.exec(sql);
      insertStmt.run(scope, file);
    });
    apply();
    applied.push(file);
  }
  return applied;
}

/**
 * Initializes the SQLite connection and runs core migrations.
 * @returns {import('better-sqlite3').Database}
 */
function initDatabase() {
  if (dbInstance) return dbInstance;

  const dbPath = resolveDbPath();
  fs.mkdirSync(path.dirname(dbPath), { recursive: true });

  const db = new Database(dbPath);
  db.pragma('journal_mode = WAL');
  db.pragma('foreign_keys = ON');

  runMigrations(db, CORE_MIGRATIONS_DIR, 'core');
  dbInstance = db;
  return dbInstance;
}

/**
 * Returns the active SQLite database instance, initializing if needed.
 * @returns {import('better-sqlite3').Database}
 */
function getDb() {
  return dbInstance || initDatabase();
}

function closeDatabase() {
  if (dbInstance) {
    dbInstance.close();
    dbInstance = null;
  }
}

module.exports = {
  initDatabase,
  getDb,
  runMigrations,
  closeDatabase,
  resolveDbPath,
};
