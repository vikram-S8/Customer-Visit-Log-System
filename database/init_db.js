const sqlite3 = require('sqlite3').verbose();
const fs = require('fs');
const path = require('path');

const dbPath = path.join(__dirname, 'database.sqlite');
const schemaPath = path.join(__dirname, 'schema.sql');
const seedPath = path.join(__dirname, 'seed.sql');

// Remove existing db if you want to start fresh (uncomment if desired)
if (fs.existsSync(dbPath)) {
    console.log('Removing old database...');
    fs.unlinkSync(dbPath);
}

const db = new sqlite3.Database(dbPath, (err) => {
    if (err) {
        console.error('Error opening database', err.message);
        return;
    }
    console.log('Connected to SQLite database.');

    db.serialize(() => {
        // Read and execute schema
        const schema = fs.readFileSync(schemaPath, 'utf8');
        db.exec(schema, (err) => {
            if (err) {
                console.error('Error executing schema', err.message);
                return;
            }
            console.log('Tables created successfully.');

            // Read and execute seed
            const seed = fs.readFileSync(seedPath, 'utf8');
            db.exec(seed, (err) => {
                if (err) {
                    console.error('Error executing seed data', err.message);
                    return;
                }
                console.log('Sample data inserted successfully.');
                
                db.close((err) => {
                    if (err) {
                        console.error('Error closing database', err.message);
                    } else {
                        console.log('Database initialization complete.');
                    }
                });
            });
        });
    });
});
