import pool from '../config/db.js';
import bcrypt from 'bcrypt';

export const register = async (req, res) => {

    try {
        const { username, email, password } = req.body;

        if (
        typeof username !== 'string' ||
        typeof email !== 'string' ||
        typeof password !== 'string'
        ) {
            return res.status(400).json({
                message: 'Username password and email must be text'
            });
        }

        const trimmedUsername = username.trim();
        const trimmedEmail = email.trim();

        if (!trimmedEmail || !trimmedUsername || !password.trim()) {
            return res.status(400).json({
                message: 'All fields are required'
            });
        }
        const passwordHash = await bcrypt.hash(password, 10);

        const result = await pool.query(`
            INSERT INTO users (username, password_hash, email) VALUES ($1, $2, $3)
            RETURNING id, username, email
            `,
            [trimmedUsername, passwordHash, trimmedEmail]
        );

        res.status(201).json({
            message: 'Registration successful',
            userId: result.rows[0].id,
            username: result.rows[0].username,
            email: result.rows[0].email
        });
    } catch (error) {
        console.error(error);

        if (error.code === '23505') {
            return res.status(409).json({
                message: 'username or email already exists'
            });
        }

        res.status(500).json({
            message: 'Registration failed.'
        });
    }

};

export const login = async (req, res) => {

};

export const logout = async (req, res) => {

};