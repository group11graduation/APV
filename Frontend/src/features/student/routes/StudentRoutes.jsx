import { Routes, Route } from 'react-router-dom';
import StudentLayout from '../layouts/StudentLayout';
import StudentDashboard from '../pages/StudentDashboard';

const StudentRoutes = () => {
    return (
        <Routes>
            <Route element={<StudentLayout />}>
                <Route index element={<StudentDashboard />} />
                {/* Future Student Routes */}
                <Route path="classes" element={<div className="p-10 text-2xl font-bold text-slate-400">My Classes (Coming Soon)</div>} />
                <Route path="projects" element={<div className="p-10 text-2xl font-bold text-slate-400">My Projects (Coming Soon)</div>} />
                <Route path="chat" element={<div className="p-10 text-2xl font-bold text-slate-400">Group Chat (Coming Soon)</div>} />
                <Route path="submissions" element={<div className="p-10 text-2xl font-bold text-slate-400">Submissions (Coming Soon)</div>} />
            </Route>
        </Routes>
    );
};

export default StudentRoutes;
