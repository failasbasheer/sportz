import express from 'express';
import { db, pool } from './db/db.js';

const app = express();
const PORT = 8000;

// 1. JSON Middleware: Parses incoming requests with JSON payloads
app.use(express.json());

// 2. Logging Middleware: Logs the URL of every request
app.use((req, res, next) => {
    console.log(`Request URL: ${req.url}`);
    next();
});

// 3. GET Route: Sends your special message
app.get('/', (req, res) => {
    res.send('Welcome! You have reached the special message endpoint.');
});

// Clean up DB pool on exit
process.on('SIGINT', async () => {
    console.log('\nShutting down server...');
    if (pool) {
        await pool.end();
        console.log('Database pool closed.');
    }
    process.exit(0);
});

// 4. Start the server
app.listen(PORT, () => {
    console.log(`Server is sprinting on http://localhost:${PORT}`);
});


