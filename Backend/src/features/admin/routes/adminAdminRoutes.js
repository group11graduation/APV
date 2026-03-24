import express from 'express';
import {
    getAdmins,
    createAdmin,
    updateAdmin,
    deleteAdmin,
    resetAdminPasscode
} from '../controllers/adminAdminController.js';
import { protect, authorize } from '../../../middleware/auth.js';

const router = express.Router();

router.use(protect);
router.use(authorize('admin'));

router.route('/')
    .get(getAdmins)
    .post(createAdmin);

router.route('/:id')
    .put(updateAdmin)
    .delete(deleteAdmin);

router.route('/:id/passcode')
    .patch(resetAdminPasscode);

export default router;
