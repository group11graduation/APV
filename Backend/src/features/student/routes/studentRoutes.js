import express from 'express';
import { getStudentDashboard, getProjectDetails, getStudentProfile, getStudentAssignments, getStudentAssignmentById, submitProjectProposal } from '../controllers/studentController.js';
import { protect, authorize } from '../../../middleware/auth.js';
import uploadDocument from '../../../utils/uploadDocument.js';

const router = express.Router();

// Apply protection to all student routes
router.use(protect);
router.use(authorize('student'));

router.get('/dashboard', getStudentDashboard);
router.get('/projects/:id', getProjectDetails);
router.post('/projects/:id/submit', uploadDocument.single('proposalFile'), submitProjectProposal);
router.get('/profile', getStudentProfile);
router.get('/assignments', getStudentAssignments);
router.get('/assignments/:id', getStudentAssignmentById);

export default router;

