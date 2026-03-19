import { Routes, Route, Navigate } from 'react-router-dom';
import AdminRoutes from './AdminRoutes';
import TeacherRoutes from './TeacherRoutes';
import StudentRoutes from './StudentRoutes';
import DashboardLayout from '../../shared/layouts/DashboardLayout';
import LoginPage from '../../features/Auth/pages/LoginPage';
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
            <Route
                path="/login"
                element={user ? <Navigate to={`/${user.role}`} replace /> : <LoginPage />}
            />

            <Route path="/admin/*" element={user?.role === 'admin' ? <AdminRoutes /> : <Navigate to="/login" replace />} />
            <Route
                path="/teacher/*"
                element={user?.role === 'teacher' ? <DashboardLayout><TeacherRoutes /></DashboardLayout> : <Navigate to="/login" replace />}
            />
            <Route path="/student/*" element={user?.role === 'student' ? <StudentRoutes /> : <Navigate to="/login" replace />} />

            {/* Default Redirect */}
            <Route
                path="/"
                element={<Navigate to={user ? `/${user.role}` : "/login"} replace />}
            />
            <Route path="*" element={<div>404 - Not Found</div>} />
        </Routes>
    );
};

export default AppRoutes;
