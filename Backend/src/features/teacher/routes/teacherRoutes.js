import express from 'express';
import {
    getDashboardStats,
    getMyClasses,
    getClassDetails,
    getClassStudents,
    generateGroups,
    getGroupsByClass,
    getAllGroups,
    getGroupDetails,
    getMySubjects
} from '../controllers/teacherController.js';
import {
    createAssignment,
    getMyAssignments,
    getAssignmentById,
    deleteAssignment,
    submitAssignment
} from '../controllers/assignmentController.js';
import uploadDocument from '../../../utils/uploadDocument.js';
import { protect, authorize } from '../../../middleware/auth.js';

const router = express.Router();

router.use(protect);

// Student submit — accepts both teacher & student tokens (protect only, no role check here)
router.post('/assignments/:id/submit', uploadDocument.single('submissionFile'), submitAssignment);

router.use(authorize('teacher'));

router.route('/groups').get(getAllGroups);
router.get('/groups/:id', getGroupDetails);
router.route('/dashboard/stats').get(getDashboardStats);
router.route('/classes').get(getMyClasses);
router.route('/subjects').get(getMySubjects);
router.route('/classes/:id').get(getClassDetails);
router.route('/classes/:id/students').get(getClassStudents);
router.route('/classes/:id/groups').get(getGroupsByClass);
router.route('/classes/:id/groups/generate').post(generateGroups);

// Assignment routes
router.route('/assignments')
    .get(getMyAssignments)
    .post(uploadDocument.single('assignmentFile'), createAssignment);

router.route('/assignments/:id')
    .get(getAssignmentById)
    .delete(deleteAssignment);



export default router;
