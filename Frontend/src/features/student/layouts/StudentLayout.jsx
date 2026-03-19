import React from 'react';
import { Outlet } from 'react-router-dom';
import StudentSidebar from '../components/StudentSidebar';

const StudentLayout = () => {
    return (
        <div className="flex min-h-screen bg-[#F8FAFB]">
            {/* Sidebar Sticky */}
            <StudentSidebar />

            {/* Main Content Area */}
            <main className="flex-1 overflow-y-auto">
                <Outlet />
            </main>
        </div>
    );
};

export default StudentLayout;
