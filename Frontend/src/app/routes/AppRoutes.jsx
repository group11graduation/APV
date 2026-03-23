import { Routes, Route, Navigate } from 'react-router-dom';
import AdminRoutes from './AdminRoutes';
import TeacherRoutes from './TeacherRoutes';
import StudentRoutes from './StudentRoutes';
import DashboardLayout from '../../shared/layouts/DashboardLayout';
import LoginPage from '../../features/Auth/pages/LoginPage';
import LandingPage from '../../features/student/pages/LandingPage';
import StudentAbout from '../../features/student/pages/StudentAbout';
import StudentGallery from '../../features/student/pages/StudentGallery';
import StudentProjectDetail from '../../features/student/pages/StudentProjectDetail';
import StudentAssignments from '../../features/student/pages/StudentAssignments';
import StudentAssignmentDetail from '../../features/student/pages/StudentAssignmentDetail';
import { useAuth } from '../../context/authContext';
import { Loader2 } from 'lucide-react';

const AppRoutes = () => {
    const { user, loading } = useAuth();

    if (loading) {
        return (
            <div className="min-h-screen flex items-center justify-center bg-[#F8FAFB]">
                <Loader2 className="h-10 w-10 text-[#1D68E3] animate-spin" />
            </div>
        );
    }

    return (
        <Routes>
            {/* Public/Student Routes (Default Home) */}
            <Route path="/" element={<LandingPage />} />
            <Route path="/about" element={<StudentAbout />} />
            <Route path="/gallery" element={<StudentGallery />} />
            <Route path="/gallery/:id" element={<StudentProjectDetail />} />
            <Route path="/assignments" element={<StudentAssignments />} />
            <Route path="/assignments/:id" element={<StudentAssignmentDetail />} />
            <Route path="/student/*" element={<StudentRoutes />} />
            
            <Route
                path="/login"
                element={user ? <Navigate to={user.role === 'student' ? '/' : `/${user.role}`} replace /> : <LoginPage />}
            />

            {/* Protected Routes */}
            <Route path="/admin/*" element={user?.role === 'admin' ? <AdminRoutes /> : <Navigate to="/login" replace />} />
            <Route
                path="/teacher/*"
                element={user?.role === 'teacher' ? <DashboardLayout><TeacherRoutes /></DashboardLayout> : <Navigate to="/login" replace />}
            />

            <Route path="*" element={<div>404 - Not Found</div>} />
        </Routes>
    );
};

export default AppRoutes;

