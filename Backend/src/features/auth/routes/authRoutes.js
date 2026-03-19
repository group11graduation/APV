import express from 'express';
import { login, getMe, verifyDb, getUsers } from '../controllers/authController.js';
import { protect, authorize } from '../../../middleware/auth.js';

const router = express.Router();

router.post('/login', login);
router.get('/me', protect, getMe);
router.get('/verify-db', verifyDb);
router.get('/users', protect, authorize('admin'), getUsers);

export default router;
