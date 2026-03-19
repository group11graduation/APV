import express from 'express';
import { getDashboardStats } from '../controllers/adminDashboardController.js';
import { protect, authorize } from '../../../middleware/auth.js';

const router = express.Router();

router.use(protect);
router.use(authorize('admin'));

router.route('/stats').get(getDashboardStats);

export default router;
