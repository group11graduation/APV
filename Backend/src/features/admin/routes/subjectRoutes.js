import express from 'express';
import {
    getSubjects,
    getSubject,
    createSubject,
    updateSubject,
    deleteSubject
} from '../controllers/subjectController.js';

import { protect, authorize } from '../../../middleware/auth.js';

const router = express.Router();

// Apply middleware to all routes in this file
router.use(protect);
router.use(authorize('admin'));

router.route('/')
    .get(getSubjects)
    .post(createSubject);

router.route('/:id')
    .get(getSubject)
    .put(updateSubject)
    .delete(deleteSubject);

export default router;
