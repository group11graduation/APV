import { Routes, Route } from 'react-router-dom';
import StudentMyProject from '../../features/student/pages/StudentMyProject';
import StudentMyProjectDetail from '../../features/student/pages/StudentMyProjectDetail';
import StudentProfile from '../../features/student/pages/StudentProfile';

const StudentRoutes = () => {
    return (
        <Routes>
            <Route path="/" element={<StudentMyProject />} />
            <Route path="/profile" element={<StudentProfile />} />
            <Route path="/project" element={<StudentMyProjectDetail />} />
            <Route path="/project/:id" element={<StudentMyProjectDetail />} />
            {/* Add more student specific routes here */}
        </Routes>
    );
};

export default StudentRoutes;

