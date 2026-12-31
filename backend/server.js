import express from 'express';
import 'dotenv/config';
import pool from './config/db.js';
import session from 'express-session';
import pgSession from 'connect-pg-simple';
import cors from 'cors';
import authRoutes from './routes/auth.js';

const app = express();

app.use(cors({
    origin: 'http://localhost:5173',
    credentials: true
}));

app.use(express.json());
const PORT = process.env.PORT || 3000;//process.env.PORT reads the value from .env.

const PgSession = pgSession(session);

app.use(session({
    store: new PgSession({
        pool: pool,
        tableName: 'user_sessions',
        createTableIfMissing: true
    }),
    secret: process.env.SESSION_SECRET,
    resave: false,
    saveUninitialized: false,
    cookie: {
        httpOnly: true,
        secure: false,
        maxAge: 1000 * 60 * 60
    }
}));



app.get('/health', async (req, res) => {
    try {
        await pool.query('SELECT 1');
        res.json({ status: 'ok', database: 'connected' });
    } catch (error) {
        console.error(error);
        res.status(500).json({ status: 'error', database: 'disconnected' });
    }
});



app.use('/api/auth', authRoutes);

app.listen(PORT, () => {
    console.log(`server running on http://localhost:${PORT}`);
});