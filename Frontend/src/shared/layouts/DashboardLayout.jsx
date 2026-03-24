import React from 'react';
import { NavLink, useLocation, useNavigate } from 'react-router-dom';
import {
    LayoutDashboard,
    Users,
    CheckSquare,
    ClipboardList,
    Shield,
    LogOut,
    ChevronLeft,
    ChevronRight,
    Sun,
    Moon
} from 'lucide-react';
import { useAuth } from '../../context/authContext';

const DashboardLayout = ({ children }) => {
    const location = useLocation();
    const navigate = useNavigate();
    const [isDarkMode, setIsDarkMode] = React.useState(() => {
        const savedTheme = localStorage.getItem('app-theme');
        return savedTheme === 'dark';
    });
    const [isCollapsed, setIsCollapsed] = React.useState(false);
    const { user, logout } = useAuth();

    React.useEffect(() => {
        if (isDarkMode) {
            document.documentElement.classList.add('dark');
            localStorage.setItem('app-theme', 'dark');
        } else {
            document.documentElement.classList.remove('dark');
            localStorage.setItem('app-theme', 'light');
        }
    }, [isDarkMode]);

    const navItems = [
        { name: 'Dashboard', path: '/teacher', icon: LayoutDashboard },
        { name: 'My Classes', path: '/teacher/classes', icon: Users },
        { name: 'Group Management', path: '/teacher/group-management', icon: CheckSquare },
        { name: 'Assignments', path: '/teacher/assignments', icon: ClipboardList },
    ];

    if (user?.roles?.includes('admin')) {
        navItems.push({ name: 'Admin Panel', path: '/admin', icon: Shield });
    }

    return (
        <div className="flex bg-[#F1F5F9] dark:bg-[#0F172A] min-h-screen font-sans p-4 lg:p-6 gap-4 lg:gap-8 transition-colors duration-300">
            {/* Floating Sidebar Container */}
            <aside className={`bg-white dark:bg-slate-800 rounded-[32px] flex flex-col h-[calc(100vh-32px)] lg:h-[calc(100vh-48px)] z-20 shadow-[0_8px_30px_rgb(0,0,0,0.04)] dark:shadow-none sticky top-4 lg:top-6 overflow-hidden transition-all duration-300 flex-shrink-0 ${isCollapsed ? 'w-20' : 'w-[250px]'}`}>
                
                {/* Header Profile Section */}
                <div className={`px-6 pt-8 pb-6 flex items-center border-b border-slate-50 dark:border-slate-700 relative ${isCollapsed ? 'justify-center border-b-0 dark:border-b-0' : 'justify-between'}`}>
                    <div className="flex items-center gap-3 cursor-pointer" onClick={() => navigate('/teacher')}>
                       <div className={`w-10 h-10 rounded-[14px] bg-[#1D68E3] text-white flex items-center justify-center flex-shrink-0 ${isCollapsed ? 'shadow-none' : 'shadow-lg shadow-blue-500/20'}`}>
                           <Shield className="h-5 w-5" />
                       </div>
                       {!isCollapsed && (
                           <div>
                               <h1 className="text-[18px] font-black text-[#0F172A] dark:text-white leading-tight tracking-tight">ProjectVerify</h1>
                           </div>
                       )}
                   </div>
                   <button 
                       onClick={() => setIsCollapsed(!isCollapsed)}
                       className={`text-slate-400 dark:text-slate-500 hover:text-slate-600 dark:hover:text-white bg-slate-50 dark:bg-slate-700/50 p-1.5 rounded-full transition-colors ${isCollapsed ? 'absolute -right-3 top-10 shadow-sm border border-slate-100 dark:border-slate-600 z-50' : ''}`}
                   >
                       {isCollapsed ? <ChevronRight className="w-4 h-4" /> : <ChevronLeft className="w-4 h-4" />}
                   </button>
                </div>

                {/* Navigation Links */}
                <nav className={`flex-1 py-6 space-y-2 overflow-y-auto overflow-x-hidden ${isCollapsed ? 'px-3 no-scrollbar' : 'px-4 custom-scrollbar'}`}>
                    {navItems.map((item) => {
                        const Icon = item.icon;
                        const isActive = location.pathname === item.path || (item.path !== '/teacher' && location.pathname.startsWith(item.path));

                        return (
                            <NavLink
                                key={item.name}
                                to={item.path}
                                end={item.path === '/teacher'}
                                title={isCollapsed ? item.name : ""}
                                className={({ isActive }) => `flex items-center transition-all duration-200 group relative ${isCollapsed
                                    ? `mx-auto w-11 h-11 rounded-[14px] justify-center ${isActive ? 'bg-[#1D68E3] text-white' : 'hover:bg-slate-50 dark:hover:bg-slate-700/50'}`
                                    : `px-5 py-3.5 rounded-[16px] gap-4 text-[14px] font-bold ${isActive ? 'bg-[#1D68E3] text-white shadow-md shadow-blue-500/20' : 'text-slate-500 dark:text-slate-400 hover:bg-slate-50 dark:hover:bg-slate-700/50 hover:text-slate-700 dark:hover:text-slate-200'}`
                                }`}
                            >
                                <Icon className={`h-5 w-5 transition-colors ${isActive ? 'text-white' : 'text-slate-400 dark:text-slate-500 group-hover:text-slate-500 dark:group-hover:text-slate-300'}`} />
                                {!isCollapsed && item.name}
                            </NavLink>
                        );
                    })}
                </nav>

                {/* Bottom Section */}
                <div className={`p-4 mt-auto ${isCollapsed ? 'space-y-4' : 'space-y-2'}`}>
                    {/* User Profile Info */}
                    {!isCollapsed && (
                        <div className="px-5 py-3 flex items-center gap-4 bg-slate-50/50 dark:bg-slate-900/50 rounded-[16px]">
                            <div className="w-10 h-10 rounded-full bg-blue-100 border-2 border-white dark:border-slate-800 shadow-sm overflow-hidden flex flex-shrink-0 items-end justify-center">
                                <img
                                    src={user?.photo || "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e"}
                                    alt={user?.name}
                                    className="w-full h-full object-cover"
                                />
                            </div>
                            <div className="overflow-hidden">
                                <h3 className="text-[13px] font-black text-[#0F172A] dark:text-white truncate">{user?.name}</h3>
                                <p className="text-[10px] font-bold text-slate-400 dark:text-slate-500 truncate uppercase tracking-widest">{user?.department || 'Faculty'}</p>
                            </div>
                        </div>
                    )}
                    {isCollapsed && (
                        <div className="mx-auto w-10 h-10 rounded-full bg-blue-100 border-2 border-white dark:border-slate-800 shadow-none overflow-hidden flex items-end justify-center mb-4">
                            <img
                                src={user?.photo || "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e"}
                                alt={user?.name}
                                className="w-full h-full object-cover"
                            />
                        </div>
                    )}

                    {/* Theme Toggle Button */}
                    <button
                        onClick={() => setIsDarkMode(!isDarkMode)}
                        className={`group flex items-center justify-center transition-all duration-300 bg-slate-50 dark:bg-slate-900 border border-slate-100 dark:border-slate-700 hover:border-blue-200 dark:hover:border-blue-900 hover:bg-blue-50/50 dark:hover:bg-blue-900/20 ${isCollapsed ? 'w-12 h-12 rounded-2xl mx-auto' : 'w-full py-4 px-5 rounded-[20px] gap-4 mb-2'}`}
                    >
                        <div className={`p-2 rounded-xl transition-colors ${isDarkMode ? 'bg-blue-500 text-white' : 'bg-amber-100 text-amber-600'}`}>
                            {isDarkMode ? <Moon className="h-5 w-5" /> : <Sun className="h-5 w-5" />}
                        </div>
                        {!isCollapsed && (
                            <div className="flex-1 text-left">
                                <p className="text-[14px] font-black text-[#0F172A] dark:text-white leading-tight">{isDarkMode ? 'Dark Mode' : 'Light Mode'}</p>
                                <p className="text-[10px] font-bold text-slate-400 dark:text-slate-500 uppercase tracking-widest">Active Theme</p>
                            </div>
                        )}
                    </button>

                    {/* Logout Button */}
                    <button
                        onClick={() => {
                            logout();
                            navigate('/');
                        }}
                        title={isCollapsed ? "Logout" : ""}
                        className={`flex items-center font-black transition-all relative group ${isCollapsed ? 'justify-center mx-auto w-12 h-12 rounded-2xl bg-slate-50 dark:bg-slate-900/50 hover:bg-rose-50 dark:hover:bg-rose-900/20 text-slate-400 hover:text-rose-500 border border-slate-100 dark:border-slate-800 hover:border-rose-100 mt-4' : 'gap-4 text-slate-500 dark:text-slate-400 hover:text-rose-600 dark:hover:text-rose-400 hover:bg-rose-50 dark:hover:bg-rose-900/20 w-full py-4 px-6 rounded-[20px] text-[14px]'}`}
                    >
                        <div className="relative">
                            <LogOut className={`h-5 w-5 transition-transform group-hover:rotate-12 ${isCollapsed ? '' : ''}`} />
                            <div className="absolute -top-1 -right-1 w-2 h-2 bg-rose-500 rounded-full opacity-0 group-hover:opacity-100 transition-opacity"></div>
                        </div>
                        {!isCollapsed && "Logout System"}
                    </button>
                </div>
            </aside>

            {/* Main Content Area */}
            <main className="flex-1 overflow-hidden transition-all duration-300">
                <div className="h-full overflow-y-auto custom-scrollbar rounded-[32px] bg-white dark:bg-slate-800 shadow-[0_8px_30px_rgb(0,0,0,0.04)] dark:shadow-[0_8px_30px_rgb(0,0,0,0.2)]">
                   {children}
                </div>
            </main>
            
            {/* Global style to hide scrollbar where needed but keep functionality */}
            <style dangerouslySetInnerHTML={{__html: `
                .no-scrollbar::-webkit-scrollbar {
                    display: none;
                }
                .no-scrollbar {
                    -ms-overflow-style: none;
                    scrollbar-width: none;
                }
            `}} />
        </div>
    );
};

export default DashboardLayout;
