import express from 'express';
import {
    getClasses,
    getClass,
    createClass,
    generateStudentAccounts
} from '../controllers/adminClassController.js';
import { protect, authorize } from '../../../middleware/auth.js';

const router = express.Router();

// Apply middleware to protect all routes
router.use(protect);
router.use(authorize('admin'));

router.route('/')
    .get(getClasses)
    .post(createClass);

router.route('/:code')
    .get(getClass);

router.route('/:code/generate-accounts').post(generateStudentAccounts);

export default router;
