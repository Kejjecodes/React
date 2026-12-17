const path = require("path");
const Database = require("better-sqlite3");
const dbFile = path.join(__dirname, "freaky-fashion.db");
const db = new Database(dbFile);

const createTable = () => {
  db.prepare(
    `
        CREATE TABLE IF NOT EXISTS clothes (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            name TEXT NOT NULL,
            model TEXT NOT NULL,
            sku TEXT NOT NULL UNIQUE,
            price INTEGER NOT NULL,
            image_url TEXT
        )
    `,
  ).run();
};

const insertTable = () => {
  db.prepare(
    `
        INSERT OR IGNORE INTO clothes
        (name, model, sku, price, image_url)
        VALUES
        ('Svart Hoodie', 'Hoodie', 'HOO001', 699, 'Svart_Hoodie.png'),
        ('Röd Hoodie', 'Hoodie', 'HOO002', 699, 'Röd_Hoodie.png'),
        ('Blå Hoodie', 'Hoodie', 'HOO003', 699, 'Blå_Hoodie.png')
    `,
  ).run();
};
