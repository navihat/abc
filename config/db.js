const Database = require('better-sqlite3');
const path = require('path');

const db = new Database(path.join(__dirname, '../hoctapdocs.db'));
db.pragma('journal_mode = WAL');
db.pragma('foreign_keys = ON');

// Wrapper tương thích với mysql2 API: execute(sql, params) => [rows|result, []]
const execute = (sql, params = []) => {
  return new Promise((resolve, reject) => {
    try {
      const type = sql.trim().toUpperCase().split(/\s+/)[0];
      const stmt = db.prepare(sql);
      if (type === 'SELECT') {
        resolve([stmt.all(...params), []]);
      } else {
        const info = stmt.run(...params);
        resolve([{ insertId: info.lastInsertRowid, affectedRows: info.changes }, []]);
      }
    } catch (err) {
      reject(err);
    }
  });
};

module.exports = { execute };
