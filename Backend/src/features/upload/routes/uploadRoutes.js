import express from 'express';
import upload from '../../../utils/upload.js';
import uploadDocument from '../../../utils/uploadDocument.js';

const router = express.Router();

// The field name used by multer is 'image' (for general images)
router.post('/', upload.single('image'), (req, res) => {
    if (!req.file) {
        return res.status(400).send('No file uploaded.');
    }

    res.send(`/uploads/${req.file.filename}`);
});

// Generic endpoint for documents/zip files up to 50MB
router.post('/document', uploadDocument.single('artifact'), (req, res) => {
    if (!req.file) {
        return res.status(400).send('No file uploaded.');
    }

    res.send(`/uploads/assignments/${req.file.filename}`);
});

export default router;
