import React, { useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../../../context/authContext';
import { 
    ShieldCheck, 
    BarChart3, 
    Database, 
    Sigma, 
    PenTool, 
    Calendar,
    CheckCircle2,
    CloudUpload,
    RefreshCw,
    ShieldAlert
} from 'lucide-react';

const StudentAssignments = () => {
    const { user } = useAuth();
    const navigate = useNavigate();

    useEffect(() => {
        window.scrollTo(0, 0);
    }, []);

    const handleAuthAction = () => {
        if (!user) {
            navigate('/login');
        }
    };

    const modules = [
        {
            id: 'A-1',
            title: 'Computer Science',
            done: 12,
            pending: 3,
            review: 1,
            date: 'OCT 24, 2024',
            icon: <BarChart3 className="w-5 h-5" />
        },
        {
            id: 'B-2',
            title: 'Backend Engineering',
            done: 8,
            pending: 5,
            review: 2,
            date: 'OCT 21, 2024',
            icon: <Database className="w-5 h-5" />
        },
        {
            id: 'D-4',
            title: 'Data Science',
            done: 15,
            pending: 2,
            review: 0,
            date: 'OCT 28, 2024',
            icon: <Sigma className="w-5 h-5" />
        },
        {
            id: 'X-9',
            title: 'Digital Interface Design',
            done: 6,
            pending: 1,
            review: 4,
            date: 'NOV 02, 2024',
            icon: <PenTool className="w-5 h-5" />
        }
    ];

    return (
        <div className="min-h-screen bg-[#F8FAFB] font-sans text-slate-900 selection:bg-blue-100 selection:text-blue-900">
            {/* Unified Navbar */}
            <header className="bg-white/90 backdrop-blur-md z-50 border-b border-slate-100 flex items-center justify-between px-8 h-20 sticky top-0">
                <Link to="/" className="flex items-center gap-2">
                    <div className="w-10 h-10 bg-[#1D68E3] rounded-xl flex items-center justify-center">
                        <ShieldCheck className="text-white h-6 w-6" />
                    </div>
                    <span className="text-2xl font-black tracking-tighter text-slate-900">ProjectVerify</span>
                </Link>
                
                <nav className="hidden md:flex items-center gap-10">
                    <Link to="/" className="text-[13px] font-bold text-slate-400 hover:text-slate-800 transition-colors uppercase tracking-widest">Home</Link>
                    <Link to="/gallery" className="text-[13px] font-bold text-slate-400 hover:text-slate-800 transition-colors uppercase tracking-widest">Gallery</Link>
                    <Link to="/student" className="text-[13px] font-bold text-slate-400 hover:text-slate-800 transition-colors uppercase tracking-widest">My Projects</Link>
                    <div className="relative">
                        <Link to="/assignments" className="text-[13px] font-black text-[#1D68E3] uppercase tracking-widest">Assignments</Link>
                        <div className="absolute -bottom-7 left-0 right-0 h-[3px] bg-[#1D68E3]"></div>
                    </div>
                    <Link to="/about" className="text-[13px] font-bold text-slate-400 hover:text-slate-800 transition-colors uppercase tracking-widest">About</Link>
                </nav>

                <button 
                    onClick={handleAuthAction}
                    className="bg-[#1D68E3] text-white px-8 py-2.5 rounded-xl font-bold text-sm tracking-wide hover:shadow-lg hover:shadow-blue-200 transition-all active:scale-95"
                >
                    {user ? 'Dashboard' : 'Login'}
                </button>
            </header>

            <main className="max-w-[1400px] mx-auto px-8 py-10">
                {/* Header Title Section */}
                <div className="mb-10">
                    <div className="flex gap-2 mb-4">
                        <span className="bg-slate-200 text-slate-600 px-3 py-1 rounded-full text-[10px] font-black tracking-widest uppercase">
                            ACADEMIC YEAR 2024
                        </span>
                        <span className="bg-blue-100 text-[#1D68E3] px-3 py-1 rounded-full text-[10px] font-black tracking-widest uppercase">
                            CLASS CA221
                        </span>
                    </div>

                    <h1 className="text-[56px] font-black text-[#0F172A] tracking-tight mb-4">
                        My Assignments
                    </h1>
                    
                    <p className="text-[18px] font-medium text-slate-600 mb-1 max-w-2xl">
                        Welcome back, <span className="text-[#1D68E3] font-bold">Ahmed</span>. You have 4 active modules for the current semester.
                    </p>
                    <p className="text-[18px] font-medium text-slate-600">
                        Your next submission is due in <span className="font-bold text-slate-900">3 days</span>.
                    </p>
                </div>

                <div className="flex flex-col xl:flex-row gap-8">
                    {/* Left Column (Assignments Grid) */}
                    <div className="flex-1 grid grid-cols-1 md:grid-cols-2 gap-6">
                        {modules.map((module) => (
                            <div key={module.id} className="bg-white rounded-2xl p-8 border border-slate-100 shadow-sm relative overflow-hidden group hover:border-[#1D68E3]/30 transition-all cursor-pointer hover:shadow-md">
                                {/* Top faint decorative graphic logic */}
                                <div className="absolute top-4 right-4 text-[#1D68E3] bg-[#F1F5F9] p-2 rounded-lg opacity-80 z-10 transition-transform group-hover:scale-110">
                                    {module.icon}
                                </div>
                                <div className="absolute -top-12 -right-12 text-[#F8FAFB] opacity-50 z-0">
                                    {/* Dummy abstract shape logic mimicking the image */}
                                    <div className="w-40 h-40 bg-slate-50 rounded-full border-[10px] border-slate-100/50"></div>
                                </div>

                                <div className="relative z-10">
                                    <div className="text-[10px] font-black text-slate-400 tracking-[0.15em] uppercase mb-2">
                                        MODULE {module.id}
                                    </div>
                                    <h2 className="text-[22px] font-black text-[#0F172A] tracking-tight mb-8">
                                        {module.title}
                                    </h2>

                                    {/* Stats Grid */}
                                    <div className="grid grid-cols-3 gap-3 mb-8">
                                        <div className="bg-[#F8FAFB] rounded-xl p-4">
                                            <div className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-1">DONE</div>
                                            <div className="text-[24px] font-black text-[#0F172A]">{module.done}</div>
                                        </div>
                                        <div className="bg-blue-50/50 rounded-xl p-4">
                                            <div className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-1">PENDING</div>
                                            <div className="text-[24px] font-black text-[#1D68E3]">{module.pending}</div>
                                        </div>
                                        <div className="bg-[#FAF5F5] rounded-xl p-4">
                                            <div className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-1">REVIEW</div>
                                            <div className="text-[24px] font-black text-red-600">{module.review}</div>
                                        </div>
                                    </div>

                                    {/* Card Footer */}
                                    <div className="flex items-center justify-between mt-auto pt-2">
                                        <div className="flex items-center gap-2 text-[12px] font-bold text-slate-500">
                                            <Calendar className="w-4 h-4" />
                                            {module.date}
                                        </div>
                                        <Link to={`/assignments/${module.id}`} className="bg-[#0F172A] hover:bg-[#1D68E3] text-white px-5 py-2 rounded-lg text-[10px] font-black uppercase tracking-widest transition-colors">
                                            VIEW ASSIGNMENTS
                                        </Link>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>

                    {/* Right Column (Sidebars) */}
                    <div className="w-full xl:w-[400px] flex flex-col gap-6">
                        
                        {/* Integrity Feed */}
                        <div className="bg-[#F8FAFB] rounded-2xl p-8 border border-slate-100 shadow-sm relative lg:bg-slate-50/50">
                            <h3 className="text-[18px] font-black text-[#0F172A] mb-8 flex items-center gap-3">
                                <ShieldCheck className="w-5 h-5 text-[#1D68E3]" /> Integrity Feed
                            </h3>

                            <div className="relative space-y-8 before:absolute before:inset-0 before:ml-[1.15rem] before:-translate-x-px before:h-full before:w-0.5 before:bg-gradient-to-b before:from-transparent before:via-slate-200 before:to-transparent">
                                {/* Feed Item 1 */}
                                <div className="relative flex items-center gap-4">
                                    <div className="relative z-10 w-10 h-10 rounded-full bg-white border-2 border-slate-100 shadow-sm flex items-center justify-center shrink-0">
                                        <CheckCircle2 className="w-4 h-4 text-[#1D68E3]" />
                                    </div>
                                    <div>
                                        <div className="text-[13px] font-bold text-[#0F172A]">Lab Report verified</div>
                                        <div className="text-[11px] font-medium text-slate-500 mt-0.5">Computer Science &bull; Module A-1</div>
                                        <div className="text-[9px] font-black text-slate-400 uppercase tracking-widest mt-1">2 HOURS AGO</div>
                                    </div>
                                </div>

                                {/* Feed Item 2 */}
                                <div className="relative flex items-center gap-4">
                                    <div className="relative z-10 w-10 h-10 rounded-full bg-white border-2 border-slate-100 shadow-sm flex items-center justify-center shrink-0">
                                        <CloudUpload className="w-4 h-4 text-[#1D68E3]" />
                                    </div>
                                    <div>
                                        <div className="text-[13px] font-bold text-[#0F172A]">Assignment uploaded</div>
                                        <div className="text-[11px] font-medium text-slate-500 mt-0.5">Data Science Project V2</div>
                                        <div className="text-[9px] font-black text-slate-400 uppercase tracking-widest mt-1">6 HOURS AGO</div>
                                    </div>
                                </div>

                                {/* Feed Item 3 */}
                                <div className="relative flex items-center gap-4">
                                    <div className="relative z-10 w-10 h-10 rounded-full bg-white border-2 border-slate-100 shadow-sm flex items-center justify-center shrink-0">
                                        <RefreshCw className="w-4 h-4 text-orange-500" />
                                    </div>
                                    <div>
                                        <div className="text-[13px] font-bold text-[#0F172A]">Review completed</div>
                                        <div className="text-[11px] font-medium text-slate-500 mt-0.5">Professor Marcus Smith</div>
                                        <div className="text-[9px] font-black text-slate-400 uppercase tracking-widest mt-1">YESTERDAY</div>
                                    </div>
                                </div>

                                {/* Feed Item 4 */}
                                <div className="relative flex items-center gap-4">
                                    <div className="relative z-10 w-10 h-10 rounded-full bg-white border-2 border-slate-100 shadow-sm flex items-center justify-center shrink-0">
                                        <ShieldAlert className="w-4 h-4 text-[#1D68E3]" />
                                    </div>
                                    <div>
                                        <div className="text-[13px] font-bold text-[#0F172A]">Integrity score updated</div>
                                        <div className="text-[11px] font-medium text-slate-500 mt-0.5">Currently at 99.4% Excellence</div>
                                        <div className="text-[9px] font-black text-slate-400 uppercase tracking-widest mt-1">2 DAYS AGO</div>
                                    </div>
                                </div>
                            </div>
                            
                            <button className="w-full mt-8 bg-slate-200 hover:bg-slate-300 text-slate-700 font-black text-[10px] tracking-widest uppercase py-3.5 rounded-xl transition-colors">
                                VIEW FULL HISTORY
                            </button>
                        </div>

                        {/* Current Standing */}
                        <div className="bg-[#1B2533] rounded-2xl p-8 text-white relative overflow-hidden shadow-lg border border-[#2D3A4A]">
                            <div className="text-[10px] font-black uppercase tracking-widest text-[#93C5FD] mb-2 relative z-10">
                                CURRENT STANDING
                            </div>
                            <h3 className="text-[32px] font-black tracking-tight mb-8 relative z-10 text-white">
                                First Class
                            </h3>
                            
                            <div className="relative z-10">
                                <div className="h-2.5 w-full bg-[#1A2E4C] rounded-full overflow-hidden mb-2">
                                    <div className="h-full bg-[#93C5FD] rounded-full w-[85%]"></div>
                                </div>
                                <div className="text-[11px] font-medium text-slate-400">
                                    Top 5% of class CA221
                                </div>
                            </div>
                        </div>

                    </div>
                </div>

            </main>

            {/* ScholarVerify Footer */}
            <footer className="mt-20 py-12 bg-[#1B2533] text-white flex flex-col md:flex-row items-center justify-between px-10 border-t border-[#2D3A4A]">
                <div className="flex flex-col items-center md:items-start mb-6 md:mb-0">
                    <div className="font-black text-white text-xl tracking-tighter mb-2">
                        ScholarVerify
                    </div>
                    <div className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">
                        &copy; 2024 ScholarVerify Academic Curator. All Rights Reserved.
                    </div>
                </div>
                
                <div className="flex flex-wrap justify-center gap-8">
                    <a href="#" className="text-[11px] font-bold text-slate-400 hover:text-white transition-colors uppercase tracking-widest">Institutional Privacy</a>
                    <a href="#" className="text-[11px] font-bold text-slate-400 hover:text-white transition-colors uppercase tracking-widest">Research Ethics</a>
                    <a href="#" className="text-[11px] font-bold text-slate-400 hover:text-white transition-colors uppercase tracking-widest">System Status</a>
                    <a href="#" className="text-[11px] font-bold text-slate-400 hover:text-white transition-colors uppercase tracking-widest">Support</a>
                </div>
            </footer>
        </div>
    );
};

export default StudentAssignments;
