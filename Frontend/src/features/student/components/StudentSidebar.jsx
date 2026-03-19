import React from 'react';
import { NavLink } from 'react-router-dom';
import {
    LayoutDashboard,
    BookOpen,
    Users,
    FileText,
    Settings,
    LogOut,
    Rocket
} from 'lucide-react';
import { useAuth } from '../../../context/AuthContext';

const StudentSidebar = () => {
    const { user, logout } = useAuth();

    const navItems = [
        { icon: LayoutDashboard, label: 'Dashboard', path: '/student' },
        { icon: BookOpen, label: 'My Classes', path: '/student/classes' },
        { icon: Rocket, label: 'My Projects', path: '/student/projects' },
        { icon: Users, label: 'Group Chat', path: '/student/chat' },
        { icon: FileText, label: 'Submissions', path: '/student/submissions' },
    ];

    return (
        <aside className="w-[280px] bg-white border-r border-slate-100 flex flex-col h-screen sticky top-0">
            {/* Logo */}
            <div className="p-8 pb-10">
                <div className="flex items-center gap-3">
                    <div className="w-10 h-10 bg-[#1D68E3] rounded-xl flex items-center justify-center shadow-lg shadow-blue-200">
                        <Rocket className="text-white h-6 w-6" />
                    </div>
                    <span className="text-[22px] font-black text-[#0F172A] tracking-tighter">DriveX <span className="text-[#1D68E3]">Student</span></span>
                </div>
            </div>

            {/* Profile Info */}
            <div className="px-6 mb-10">
                <div className="bg-[#F8FAFB] p-5 rounded-[24px] border border-slate-50">
                    <div className="flex items-center gap-4 mb-4">
                        <img
                            src={user?.photo || 'https://via.placeholder.com/150'}
                            alt="Student Profile"
                            className="w-12 h-12 rounded-2xl object-cover border-2 border-white shadow-sm"
                        />
                        <div>
                            <h3 className="text-[15px] font-black text-[#0F172A] line-clamp-1">{user?.name || 'Student Name'}</h3>
                            <p className="text-[11px] font-bold text-slate-400 uppercase tracking-widest">{user?.studentId || 'ID Pending'}</p>
                        </div>
                    </div>
                    <div className="flex items-center gap-2 px-3 py-1.5 bg-white rounded-lg border border-slate-100">
                        <div className="h-1.5 w-1.5 rounded-full bg-emerald-500 animate-pulse"></div>
                        <span className="text-[10px] font-black text-slate-600 uppercase tracking-widest">Active Status</span>
                    </div>
                </div>
            </div>

            {/* Navigation */}
            <nav className="flex-1 px-4 space-y-2">
                {navItems.map((item, i) => (
                    <NavLink
                        key={i}
                        to={item.path}
                        end={item.path === '/student'}
                        className={({ isActive }) => `
                            flex items-center gap-4 px-5 py-4 rounded-2xl transition-all font-bold text-[14px]
                            ${isActive
                                ? 'bg-[#1D68E3] text-white shadow-lg shadow-blue-100'
                                : 'text-slate-500 hover:bg-slate-50 hover:text-[#1D68E3]'}
                        `}
                    >
                        <item.icon className="h-5 w-5" />
                        {item.label}
                    </NavLink>
                ))}
            </nav>

            {/* Bottom Actions */}
            <div className="p-6 space-y-3">
                <button className="flex items-center gap-4 px-5 py-4 w-full text-slate-500 hover:text-[#0F172A] font-bold text-[14px] transition-colors group">
                    <Settings className="h-5 w-5 group-hover:rotate-45 transition-transform" />
                    Settings
                </button>
                <button
                    onClick={logout}
                    className="flex items-center gap-4 px-5 py-4 w-full text-red-500 hover:bg-red-50 rounded-2xl font-bold text-[14px] transition-all"
                >
                    <LogOut className="h-5 w-5" />
                    Log Out
                </button>
            </div>
        </aside>
    );
};

export default StudentSidebar;
