import { Routes, Route } from 'react-router-dom';
import StudentLayout from '../layouts/StudentLayout';
import StudentMyProject from '../pages/StudentMyProject';
import StudentProfile from '../pages/StudentProfile';

const StudentRoutes = () => {
    return (
        <Routes>
            <Route element={<StudentLayout />}>
                <Route index element={<StudentMyProject />} />
                {/* Future Student Routes */}
                <Route path="projects" element={<StudentMyProject />} />
                <Route path="profile" element={<StudentProfile />} />
                <Route path="chat" element={<div className="p-10 text-2xl font-bold text-slate-400">Group Chat (Coming Soon)</div>} />
                <Route path="submissions" element={<div className="p-10 text-2xl font-bold text-slate-400">Submissions (Coming Soon)</div>} />
            </Route>
        </Routes>
    );
};

export default StudentRoutes;
