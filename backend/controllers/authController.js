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

    try {
         const { username, password } = req.body;

        if (
            typeof username !== 'string' ||
            typeof password !== 'string'
            ) {
                return res.status(400).json({
                    message: 'Username and password must be text'
                });
            }

        const trimmedUsername = username.trim();
        
        if (!trimmedUsername || !password.trim()) {
            return res.status(400).json({
                    message: 'Username and password cannot be empty'
                });
        }

        const result = await pool.query(`
            SELECT id, username, password_hash FROM
            users WHERE username = $1`,
            [trimmedUsername] 
            );

        if (result.rows.length === 0) {
            return res.status(401).json({
                message: 'Invalid Username or password'
            });
        }    

        const storedHash = result.rows[0].password_hash;

        const isPasswordValid = await bcrypt.compare(password, storedHash);

        if (!isPasswordValid) {
            return res.status(401).json({
                message: 'Invalid username or password'
            });
        }

        req.session.userId = result.rows[0].id;

        res.status(200).json({
            message: 'Login successful',
            userId: result.rows[0].id,
            username: result.rows[0].username
        });
    } catch (error) {
        console.error(error);
        return res.status(500).json({
            message: "Server error"
        });
    }

};

export const logout = (req, res) => {
    req.session.destroy((error) => {
        if (error) {
            return res.status(500).json({
                message: 'Logout failed'
            });
        }
        res.status(200).json({
            message: 'Logout successful'
        });

    });
};

export const profile = async (req, res) => {
    
    try {
            const result = await pool.query(`
            SELECT id, username, email FROM users
            WHERE id = $1`,
            [req.session.userId]
        );

        if (result.rows.length === 0) {
            return res.status(404).json({
                message: 'User not found'
            });
        }

        res.status(200).json({
            message: 'Logged in as:',
            userId: result.rows[0].id,
            username: result.rows[0].username,
            email: result.rows[0].email
        });
    } catch (error) {
        console.error(error);
        res.status(500).json({
            message: 'server error'
        });
    }

};