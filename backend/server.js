import express from 'express';
import 'dotenv/config';
import pool from './db.js';

const app = express();
app.use(express.json());
const PORT = process.env.PORT || 3000;//process.env.PORT reads the value from .env.

app.get('/', (req, res) => {
    res.send('Welcome to DevTrack API!');
});

app.post('/test', (req, res) => {
    console.log(req.body);

    res.status(200).json({
        message: 'Data received successfully',
        receivedData: req.body
    });
});

app.get('/health', async (req, res) => {
    try {
        await pool.query('SELECT 1');
        res.json({ status: 'ok', database: 'connected' });
    } catch (error) {
        console.error(error);
        res.status(500).json({ status: 'error', database: 'disconnected' });
    }
});

app.listen(PORT, () => {
    console.log(`server running on http://localhost:${PORT}`);
});