import express from 'express';
import { login, register, logout, profile } from '../controllers/authController.js';
import { requireAuth } from '../middleware/requireAuth.js';


const router = express.Router();

router.post('/register', register);

router.post('/login', login);

router.post('/logout', logout);

router.get('/profile', requireAuth, profile);

export default router;