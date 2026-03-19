import multer from 'multer';
import path from 'path';
import fs from 'fs';

// Ensure upload directory exists
const assignmentUploadDir = 'public/uploads/assignments';
if (!fs.existsSync(assignmentUploadDir)) {
    fs.mkdirSync(assignmentUploadDir, { recursive: true });
}

// Storage config for assignment / submission files
const assignmentStorage = multer.diskStorage({
    destination(req, file, cb) {
        cb(null, assignmentUploadDir);
    },
    filename(req, file, cb) {
        cb(null, `${file.fieldname}-${Date.now()}${path.extname(file.originalname)}`);
    }
});

// Accept any file type (PDF, docx, xlsx, zip, js, etc.)
const uploadDocument = multer({
    storage: assignmentStorage,
    limits: { fileSize: 50 * 1024 * 1024 } // 50 MB max
});

export default uploadDocument;
