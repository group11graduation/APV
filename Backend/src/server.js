import express from 'express';
import dotenv from 'dotenv';
import cors from 'cors';
import morgan from 'morgan';
import connectDB from './config/db.js';
import authRoutes from './features/auth/routes/authRoutes.js';
import adminStudentRoutes from './features/admin/routes/adminStudentRoutes.js';
import adminTeacherRoutes from './features/admin/routes/adminTeacherRoutes.js';
import adminClassRoutes from './features/admin/routes/adminClassRoutes.js';
import adminDashboardRoutes from './features/admin/routes/adminDashboardRoutes.js';
import adminAdminRoutes from './features/admin/routes/adminAdminRoutes.js';
import adminSubjectRoutes from './features/admin/routes/subjectRoutes.js';
import teacherRoutes from './features/teacher/routes/teacherRoutes.js';
import studentRoutes from './features/student/routes/studentRoutes.js';
import uploadRoutes from './features/upload/routes/uploadRoutes.js';
import path from 'path';
import { fileURLToPath } from 'url';

// Load env vars
dotenv.config();

// Connect to database
connectDB();

const app = express();

// Body parser
app.use(express.json({ limit: '10mb' }));
app.use(express.urlencoded({ limit: '10mb', extended: true }));

// Enable CORS
app.use(cors());

// Logging
if (process.env.NODE_ENV === 'development') {
    app.use(morgan('dev'));
}

// Mount routes
app.use('/api/auth', authRoutes);
app.use('/api/admin/students', adminStudentRoutes);
app.use('/api/admin/teachers', adminTeacherRoutes);
app.use('/api/admin/classes', adminClassRoutes);
app.use('/api/admin/dashboard', adminDashboardRoutes);
app.use('/api/admin/admins', adminAdminRoutes);
app.use('/api/admin/subjects', adminSubjectRoutes);
app.use('/api/teacher', teacherRoutes);
app.use('/api/student', studentRoutes);
app.use('/api/upload', uploadRoutes);

// Make the uploads folder accessible to the frontend
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
app.use('/uploads', express.static(path.join(__dirname, '../public/uploads')));

// Health check route
app.get('/api/health', (req, res) => {
    res.status(200).json({ status: 'OK', message: 'Backend is running' });
});

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});
