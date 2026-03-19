import { Routes, Route } from 'react-router-dom';
import TeacherDashboard from '../../features/teacher/pages/TeacherDashboard';
import ManageClasses from '../../features/teacher/pages/ManageClasses';
import ClassDetail from '../../features/teacher/pages/ClassDetail';
import StudentList from '../../features/teacher/pages/StudentList';
import GroupConfiguration from '../../features/teacher/pages/GroupConfiguration';
import GroupManagement from '../../features/teacher/pages/GroupManagement';
import ProjectsOverview from '../../features/teacher/pages/ProjectsOverview';
import GroupDetailPage from '../../features/teacher/pages/GroupDetailPage';
import Assignments from '../../features/teacher/pages/Assignments';
import AssignmentDetail from '../../features/teacher/pages/AssignmentDetail';

const TeacherRoutes = () => {
    return (
        <Routes>
            <Route path="/" element={<TeacherDashboard />} />
            <Route path="/classes" element={<ManageClasses />} />
            <Route path="/classes/:id" element={<ClassDetail />} />
            <Route path="/classes/:id/students" element={<StudentList />} />
            <Route path="/group-management" element={<ProjectsOverview />} />
            <Route path="/groups/:id" element={<GroupDetailPage />} />
            <Route path="/classes/:id/groups">
                <Route index element={<GroupConfiguration />} />
                <Route path="manage" element={<GroupManagement />} />
            </Route>
            <Route path="/assignments" element={<Assignments />} />
            <Route path="/assignments/:id" element={<AssignmentDetail />} />
        </Routes>
    );
};

export default TeacherRoutes;
