const { DatabaseSync } = require('node:sqlite');
const path = require('path');

const db = new DatabaseSync(
    path.join(__dirname, 'portfolio.db')
);

db.exec(`
    CREATE TABLE IF NOT EXISTS contacts (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        name TEXT NOT NULL,
        email TEXT NOT NULL,
        message TEXT NOT NULL,
        created_at DATETIME DEFAULT CURRENT_TIMESTAMP
    )
`);

console.log('SQLite database connected successfully!');

module.exports = db;
