import React from 'react';
import { NavLink, useNavigate } from 'react-router-dom';
import {
    Rocket,
    LayoutDashboard,
    BookOpen,
    FileText,
    Users,
    LogOut,
    Settings,
    Bell
} from 'lucide-react';
import { useAuth } from '../../../context/authContext';

const StudentHeader = () => {
    const { user, logout } = useAuth();
    const navigate = useNavigate();

    const navItems = [
        { icon: LayoutDashboard, label: 'Dashboard', path: '/student' },
        { icon: BookOpen, label: 'My Classes', path: '/student/classes' },
        { icon: Rocket, label: 'My Projects', path: '/student/projects' },
        { icon: Users, label: 'Group Chat', path: '/student/chat' },
        { icon: FileText, label: 'Submissions', path: '/student/submissions' },
    ];

    const handleLogout = () => {
        logout();
        navigate('/');
    };

    return (
        <header className="bg-white border-b border-slate-100 sticky top-0 z-40">
            <div className="max-w-[1600px] mx-auto px-8 h-20 flex items-center justify-between">
                {/* Logo */}
                <div className="flex items-center gap-3">
                    <div className="w-10 h-10 bg-[#1D68E3] rounded-xl flex items-center justify-center shadow-lg shadow-blue-200">
                        <Rocket className="text-white h-6 w-6" />
                    </div>
                    <span className="text-[22px] font-black text-[#0F172A] tracking-tighter hidden sm:block">
                        DriveX <span className="text-[#1D68E3]">Student</span>
                    </span>
                </div>

                {/* Navigation Links */}
                <nav className="hidden lg:flex items-center gap-2">
                    {navItems.map((item, i) => (
                        <NavLink
                            key={i}
                            to={item.path}
                            end={item.path === '/student'}
                            className={({ isActive }) => `
                                flex items-center gap-2 px-5 py-2.5 rounded-xl font-bold text-[14px] transition-all
                                ${isActive
                                    ? 'bg-blue-50 text-[#1D68E3]'
                                    : 'text-slate-500 hover:bg-slate-50 hover:text-[#1D68E3]'}
                            `}
                        >
                            <item.icon className="h-4 w-4" />
                            {item.label}
                        </NavLink>
                    ))}
                </nav>

                {/* Profile and Actions */}
                <div className="flex items-center gap-6">
                    <button className="relative p-2 text-slate-400 hover:text-[#1D68E3] transition-colors">
                        <Bell className="h-5 w-5" />
                        <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-red-500 rounded-full border-2 border-white"></span>
                    </button>

                    <div className="flex items-center gap-4 pl-6 border-l border-slate-100">
                        {user ? (
                            <>
                                <div className="text-right hidden md:block">
                                    <h3 className="text-[14px] font-black text-[#0F172A] leading-none mb-1">{user.name}</h3>
                                    <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">{user.studentId || 'ID Pending'}</p>
                                </div>
                                <div className="relative group">
                                    <img
                                        src={user.photo || 'https://via.placeholder.com/150'}
                                        alt="Profile"
                                        className="w-10 h-10 rounded-xl object-cover border-2 border-white shadow-sm cursor-pointer"
                                    />
                                </div>
                                <button 
                                    onClick={handleLogout}
                                    className="p-2 text-red-400 hover:text-red-500 hover:bg-red-50 rounded-lg transition-all"
                                    title="Log Out"
                                >
                                    <LogOut className="h-5 w-5" />
                                </button>
                            </>
                        ) : (
                            <button 
                                onClick={() => navigate('/login')}
                                className="bg-[#1D68E3] text-white px-6 py-2 rounded-xl font-bold text-sm hover:shadow-lg hover:shadow-blue-200 transition-all active:scale-95"
                            >
                                Log In
                            </button>
                        )}
                    </div>
                </div>
            </div>
        </header>
    );
};

export default StudentHeader;
