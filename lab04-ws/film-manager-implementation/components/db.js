import sqlite3 from 'sqlite3';
import path from 'path';

const sqlite = sqlite3.verbose();

const DBSOURCE = path.join(import.meta.dirname, '../database/databaseV1.db');

const db = new sqlite.Database(DBSOURCE, (err) => {
    if (err) {
        // Cannot open database
        console.error(err.message);
        throw err;
    }

    db.exec('PRAGMA foreign_keys = ON;', function(error)  {
        if (error){
            console.error("Pragma statement didn't work.")
        }
    });
});

export default db;
