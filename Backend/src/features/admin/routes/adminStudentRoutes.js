import express from 'express';
import {
    getStudents,
    getStudent,
    registerStudent,
    updateStudent,
    deleteStudent,
    generatePasscode
} from '../controllers/adminStudentController.js';
import { protect, authorize } from '../../../middleware/auth.js';

const router = express.Router();

// All routes are strictly for Admin
router.use(protect);
router.use(authorize('admin'));

router.route('/')
    .get(getStudents)
    .post(registerStudent);

router.route('/:id')
    .get(getStudent)
    .put(updateStudent)
    .delete(deleteStudent);

router.patch('/:id/passcode', generatePasscode);

export default router;
