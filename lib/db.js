import { Pool } from 'pg';
import Database from 'better-sqlite3';
import path from 'path';

// Check if DATABASE_URL is valid and not a placeholder
const isValidDatabaseUrl = process.env.DATABASE_URL && 
  !process.env.DATABASE_URL.includes('username:password@host') &&
  !process.env.DATABASE_URL.includes('your_') &&
  process.env.DATABASE_URL.startsWith('postgresql://');

let pool = null;
let sqliteDb = null;

if (isValidDatabaseUrl) {
  // Use PostgreSQL for production
  pool = new Pool({
    connectionString: process.env.DATABASE_URL,
    ssl: {
      rejectUnauthorized: false,
    },
  });
} else {
  // Use SQLite for local development
  console.log('Using SQLite for local development (DATABASE_URL not configured)');
  const dbPath = path.resolve(process.cwd(), 'database.sqlite');
  sqliteDb = new Database(dbPath);
  
  // Create tables if they don't exist
  sqliteDb.exec(`
    CREATE TABLE IF NOT EXISTS requests (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      name TEXT,
      contact TEXT,
      type TEXT,
      urgency TEXT,
      description TEXT,
      latitude REAL,
      longitude REAL,
      status TEXT DEFAULT 'pending',
      created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
      image_url TEXT
    );
    
    CREATE TABLE IF NOT EXISTS users (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      email TEXT UNIQUE,
      password TEXT,
      name TEXT,
      created_at DATETIME DEFAULT CURRENT_TIMESTAMP
    );
    
    CREATE TABLE IF NOT EXISTS staff (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      email TEXT UNIQUE,
      password TEXT,
      name TEXT,
      created_at DATETIME DEFAULT CURRENT_TIMESTAMP
    );
    
    CREATE TABLE IF NOT EXISTS volunteers (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      name TEXT,
      contact TEXT,
      skills TEXT,
      location TEXT,
      availability TEXT,
      created_at DATETIME DEFAULT CURRENT_TIMESTAMP
    );
  `);
}

// Export unified database interface
export default {
  async connect() {
    if (pool) {
      return await pool.connect();
    } else {
      return sqliteDb;
    }
  },
  
  async query(text, params = []) {
    if (pool) {
      const client = await pool.connect();
      try {
        const result = await client.query(text, params);
        return result;
      } finally {
        client.release();
      }
    } else {
      // Convert PostgreSQL query to SQLite
      const sqliteQuery = text.replace(/\$(\d+)/g, '?');
      try {
        const stmt = sqliteDb.prepare(sqliteQuery);
        const result = stmt.all(...params);
        return { rows: result };
      } catch (error) {
        console.error('SQLite query error:', error);
        throw error;
      }
    }
  }
};
