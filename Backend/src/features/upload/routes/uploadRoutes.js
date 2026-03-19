import express from 'express';
import upload from '../../../utils/upload.js';

const router = express.Router();

// The field name used by multer is 'image'
router.post('/', upload.single('image'), (req, res) => {
    if (!req.file) {
        return res.status(400).send('No file uploaded.');
    }

    res.send(`/uploads/${req.file.filename}`);
});

export default router;
