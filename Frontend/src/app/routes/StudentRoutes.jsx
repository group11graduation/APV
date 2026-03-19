import { Routes, Route } from 'react-router-dom';

const StudentRoutes = () => {
    return (
        <Routes>
            <Route path="/" element={<div>Student Dashboard</div>} />
            {/* Add more student specific routes here */}
        </Routes>
    );
};

export default StudentRoutes;
