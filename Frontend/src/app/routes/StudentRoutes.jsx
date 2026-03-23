import { Routes, Route } from 'react-router-dom';
import StudentMyProject from '../../features/student/pages/StudentMyProject';
import StudentMyProjectDetail from '../../features/student/pages/StudentMyProjectDetail';

const StudentRoutes = () => {
    return (
        <Routes>
            <Route path="/" element={<StudentMyProject />} />
            <Route path="/project" element={<StudentMyProjectDetail />} />
            <Route path="/project/:id" element={<StudentMyProjectDetail />} />
            {/* Add more student specific routes here */}
        </Routes>
    );
};

export default StudentRoutes;
