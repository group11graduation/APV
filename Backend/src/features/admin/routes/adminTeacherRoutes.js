import express from 'express';
import {
    getTeachers,
    getTeacher,
    registerTeacher,
    updateTeacher,
    deleteTeacher,
    generatePasscode,
    assignClasses,
    toggleAdminStatus
} from '../controllers/adminTeacherController.js';
import { protect, authorize } from '../../../middleware/auth.js';

const router = express.Router();

// All routes here are protected for Admin only
router.use(protect);
router.use(authorize('admin'));

router
    .route('/')
    .get(getTeachers)
    .post(registerTeacher);

router
    .route('/:id')
    .get(getTeacher)
    .put(updateTeacher)
    .delete(deleteTeacher);

router.patch('/:id/passcode', generatePasscode);
router.patch('/:id/classes', assignClasses);
router.route('/:id/toggle-admin').patch(toggleAdminStatus);

export default router;
