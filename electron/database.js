const Database = require("better-sqlite3");
const path = require("path");
const { app } = require("electron");

// Save database beside user data
const dbPath = path.join(app.getPath("userData"), "shamapp.db");

const db = new Database(dbPath);

// Create tables
db.exec(`
  CREATE TABLE IF NOT EXISTS notifications (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    title TEXT NOT NULL,
    message TEXT NOT NULL,
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP
  )
`);

module.exports = db;