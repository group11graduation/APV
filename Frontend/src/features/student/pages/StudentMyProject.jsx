import React, { useEffect } from 'react';
import { 
    Code, 
    Terminal, 
    Database, 
    Rocket, 
    Settings, 
    ShieldAlert, 
    ArrowRight,
    ShieldCheck
} from 'lucide-react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../../../context/authContext';

const StudentMyProject = () => {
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

    const projects = [
        {
            id: 1,
            code: 'CA221',
            title: 'React.js',
            description: 'Component-based architecture and state management for scalable frontend applications.',
            icon: Code,
            glowColor: 'bg-blue-500'
        },
        {
            id: 2,
            code: 'CS342',
            title: 'Node.js',
            description: 'Asynchronous event-driven JavaScript runtime for high-performance server-side logic.',
            icon: Terminal,
            glowColor: 'bg-emerald-500'
        },
        {
            id: 3,
            code: 'DB109',
            title: 'MongoDB',
            description: 'NoSQL document databases and large-scale data modeling for modern web stacks.',
            icon: Database,
            glowColor: 'bg-teal-500'
        },
        {
            id: 4,
            code: 'AP992',
            title: 'FastAPI',
            description: 'High performance, easy to learn, fast to code, ready for production API design.',
            icon: Rocket,
            glowColor: 'bg-sky-500'
        },
        {
            id: 5,
            code: 'PY001',
            title: 'Python',
            description: 'Scientific computing, automation, and core algorithmic problem solving.',
            icon: Settings,
            glowColor: 'bg-indigo-500'
        },
        {
            id: 6,
            code: 'SEC55',
            title: 'Network Security',
            description: 'Cybersecurity protocols, penetration testing, and infrastructure hardening techniques.',
            icon: ShieldAlert,
            glowColor: 'bg-rose-500'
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
                    <div className="relative">
                        <Link to="/student" className="text-[13px] font-black text-[#1D68E3] uppercase tracking-widest">My Projects</Link>
                        <div className="absolute -bottom-7 left-0 right-0 h-[3px] bg-[#1D68E3]"></div>
                    </div>
                    <Link to="/assignments" className="text-[13px] font-bold text-slate-400 hover:text-slate-800 transition-colors uppercase tracking-widest">Assignments</Link>
                    <Link to="/about" className="text-[13px] font-bold text-slate-400 hover:text-slate-800 transition-colors uppercase tracking-widest">About</Link>
                </nav>

                <button 
                    onClick={handleAuthAction}
                    className="bg-[#1D68E3] text-white px-8 py-2.5 rounded-xl font-bold text-sm tracking-wide hover:shadow-lg hover:shadow-blue-200 transition-all active:scale-95"
                >
                    {user ? 'Dashboard' : 'Login'}
                </button>
            </header>

            <main className="max-w-[1300px] mx-auto px-8 py-16">
                
                {/* Hero Header */}
                <div className="mb-14">
                    <div className="text-[10px] font-black text-[#1D68E3] uppercase tracking-[0.2em] mb-4">
                        Academic Portfolio
                    </div>
                    <h1 className="text-[56px] font-black text-[#0F172A] leading-[1.1] tracking-tight mb-4">
                        My Projects
                    </h1>
                    <p className="text-xl text-slate-500 font-medium max-w-2xl leading-relaxed">
                        A curated overview of your active research components and developmental milestones across current technical enrollments.
                    </p>
                </div>

                {/* Statistics Grid */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16">
                    {/* Stat 1 with blue accent */}
                    <div className="bg-[#F1F5F9] rounded-2xl p-8 relative overflow-hidden group hover:shadow-md transition-shadow">
                        <div className="absolute left-0 top-0 bottom-0 w-1.5 bg-[#1D68E3]"></div>
                        <div className="text-[48px] font-black text-[#0F172A] leading-none mb-3">06</div>
                        <div className="text-[10px] font-black text-[#0F172A] uppercase tracking-widest">Active Enrollments</div>
                    </div>
                    
                    {/* Stat 2 */}
                    <div className="bg-[#F1F5F9] rounded-2xl p-8 group hover:shadow-md transition-shadow">
                        <div className="text-[48px] font-black text-[#0F172A] leading-none mb-3">84%</div>
                        <div className="text-[10px] font-black text-[#0F172A] uppercase tracking-widest">Aggregate Completion</div>
                    </div>

                    {/* Stat 3 */}
                    <div className="bg-[#F1F5F9] rounded-2xl p-8 group hover:shadow-md transition-shadow">
                        <div className="text-[48px] font-black text-[#0F172A] leading-none mb-3">12</div>
                        <div className="text-[10px] font-black text-[#0F172A] uppercase tracking-widest">Days to Submission</div>
                    </div>
                </div>

                {/* Filters */}
                <div className="flex items-center gap-6 mb-10 pb-6 border-b border-slate-200/50">
                    <span className="text-[11px] font-black text-[#0F172A] uppercase tracking-[0.15em]">Filter By:</span>
                    <div className="flex gap-3">
                        <button className="bg-[#1D68E3] text-white px-5 py-2.5 rounded-full text-[12px] font-bold tracking-wide shadow-sm hover:shadow-md transition-all">
                            All Courses
                        </button>
                        <button className="bg-[#F1F5F9] text-slate-500 px-5 py-2.5 rounded-full text-[12px] font-bold tracking-wide hover:bg-slate-200 hover:text-slate-700 transition-all">
                            In Progress
                        </button>
                        <button className="bg-[#F1F5F9] text-slate-500 px-5 py-2.5 rounded-full text-[12px] font-bold tracking-wide hover:bg-slate-200 hover:text-slate-700 transition-all">
                            Upcoming
                        </button>
                    </div>
                </div>

                {/* Projects Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {projects.map((project) => (
                        <div key={project.id} className="bg-white rounded-[32px] p-8 border border-slate-100 shadow-sm hover:shadow-xl hover:shadow-blue-900/5 hover:-translate-y-1 transition-all duration-300 group flex flex-col h-full">
                            
                            {/* Card Top: Badge & Icon */}
                            <div className="flex justify-between items-start mb-6">
                                <div className="bg-blue-50 text-[#1D68E3] px-3 py-1.5 rounded-full text-[10px] font-black uppercase tracking-widest">
                                    {project.code}
                                </div>
                                <project.icon className="h-5 w-5 text-slate-300 group-hover:text-[#1D68E3] transition-colors" />
                            </div>

                            {/* Card Content */}
                            <div className="flex-1 mb-10">
                                <h3 className="text-2xl font-black text-[#0F172A] mb-3 group-hover:text-[#1D68E3] transition-colors">{project.title}</h3>
                                <p className="text-slate-500 text-[15px] font-medium leading-relaxed">
                                    {project.description}
                                </p>
                            </div>

                            {/* Card Footer */}
                            <div className="flex items-center justify-between mt-auto">
                                <Link 
                                    to={`/student/project/${project.id}`} 
                                    className="text-[11px] font-black text-[#1D68E3] tracking-widest uppercase flex items-center gap-2 group/link"
                                >
                                    View Project
                                    <ArrowRight className="h-3 w-3 group-hover/link:translate-x-1 transition-transform" />
                                </Link>

                                {/* Bottom Right Glow Icon (matching the dark squircle from the design) */}
                                <div className="w-10 h-10 bg-[#0F172A] rounded-[14px] flex items-center justify-center relative overflow-hidden group-hover:scale-110 transition-transform">
                                    {/* Subdued Glow effect */}
                                    <div className={`absolute inset-0 opacity-20 blur-md ${project.glowColor}`}></div>
                                    <project.icon className={`h-4 w-4 relative z-10 text-white/90`} />
                                </div>
                            </div>
                        </div>
                    ))}
                </div>

            </main>

            {/* ScholarVerify Footer */}
            <footer className="mt-20 py-12 bg-[#1B2533] text-white text-center flex flex-col md:flex-row items-center justify-between px-10 max-w-[1536px] mx-auto w-full">
                <div className="font-black text-white mb-6 md:mb-0 text-xl tracking-tighter">
                    ScholarVerify
                </div>
                
                <div className="flex gap-8 mb-6 md:mb-0">
                    <a href="#" className="text-[11px] font-medium text-slate-400 hover:text-white transition-colors">Privacy Policy</a>
                    <a href="#" className="text-[11px] font-medium text-slate-400 hover:text-white transition-colors">Terms of Service</a>
                    <a href="#" className="text-[11px] font-medium text-slate-400 hover:text-white transition-colors">Institutional Access</a>
                    <a href="#" className="text-[11px] font-medium text-slate-400 hover:text-white transition-colors">Support</a>
                </div>

                <div className="text-[11px] font-medium text-slate-400 text-right">
                    &copy; 2024 ScholarVerify Academic Systems. All research rights reserved.
                </div>
            </footer>
        </div>
    );
};

export default StudentMyProject;
