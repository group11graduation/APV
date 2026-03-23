import React, { useState, useEffect } from 'react';
import { useNavigate, Link, useParams } from 'react-router-dom';
import { 
    ShieldCheck, 
    Download, 
    FileText, 
    CheckCircle, 
    Layers, 
    Server, 
    Code, 
    Globe,
    Cpu,
    Database,
    Search,
    Linkedin,
    GraduationCap,
    Clock,
    Zap,
    Users,
    ArrowLeft,
    Heart,
    ThumbsDown
} from 'lucide-react';
import { useAuth } from '../../../context/authContext';

// Shared project data for detail matching
const allProjects = [
    { id: 1, title: 'Secure E-Vault', category: 'CYBERSECURITY', baseLikes: 24 },
    { id: 2, title: 'AI Path Optimizer', category: 'ARTIFICIAL INTELLIGENCE', baseLikes: 41 },
    { id: 3, title: 'Real-time Collab', category: 'WEB DEVELOPMENT', baseLikes: 33 },
    { id: 4, title: 'Genome Explorer', category: 'DATA SCIENCE', baseLikes: 18 },
    { id: 5, title: 'Campus Connect', category: 'MOBILE APPS', baseLikes: 56 },
    { id: 6, title: 'Smart Grid Hub', category: 'IOT', baseLikes: 12 },
    { id: 7, title: 'Nomadic Flow', category: 'DATA SCIENCE', baseLikes: 29 },
    { id: 8, title: 'Ethical Ledger', category: 'BLOCKCHAIN', baseLikes: 37 },
    { id: 9, title: 'EduPortal VR', category: 'WEB DEVELOPMENT', baseLikes: 45 },
    { id: 10, title: 'AgroFly Mesh', category: 'IOT', baseLikes: 22 },
    { id: 11, title: 'MediSurg AI', category: 'ARTIFICIAL INTELLIGENCE', baseLikes: 63 },
    { id: 12, title: 'QuantumKey', category: 'CYBERSECURITY', baseLikes: 31 }
];

// Helper to get likes from localStorage
const getLikes = () => {
    try {
        return JSON.parse(localStorage.getItem('projectLikes') || '{}');
    } catch { return {}; }
};

const saveLikes = (data) => {
    localStorage.setItem('projectLikes', JSON.stringify(data));
};

const StudentProjectDetail = () => {
    const navigate = useNavigate();
    const { id } = useParams();
    const { user } = useAuth();
    const [likesData, setLikesData] = useState(getLikes());
    const [animateLike, setAnimateLike] = useState(false);
    const [animateDislike, setAnimateDislike] = useState(false);

    const projectId = parseInt(id);
    const currentProject = allProjects.find(p => p.id === projectId);
    const isLiked = !!likesData[projectId];
    const totalLikes = (currentProject?.baseLikes || 0) + (isLiked ? 1 : 0);

    useEffect(() => {
        window.scrollTo(0, 0);
    }, []);

    const handleAuthAction = () => {
        if (user) {
            navigate(`/${user.role}`);
        } else {
            navigate('/login');
        }
    };

    const handleLike = () => {
        if (isLiked) return; // already liked
        const newLikes = { ...likesData, [projectId]: true };
        setLikesData(newLikes);
        saveLikes(newLikes);
        setAnimateLike(true);
        setTimeout(() => setAnimateLike(false), 600);
    };

    const handleDislike = () => {
        if (!isLiked) return; // not liked yet
        const newLikes = { ...likesData };
        delete newLikes[projectId];
        setLikesData(newLikes);
        saveLikes(newLikes);
        setAnimateDislike(true);
        setTimeout(() => setAnimateDislike(false), 600);
    };

    return (
        <div className="min-h-screen bg-[#FAFAFA] font-sans text-slate-900 overflow-x-hidden selection:bg-blue-100 selection:text-blue-900">
            {/* Header */}
            <header className="fixed top-0 left-0 right-0 bg-white/90 backdrop-blur-md z-50 border-b border-slate-100">
                <div className="max-w-[1536px] mx-auto px-6 h-20 flex items-center justify-between">
                    <Link to="/" className="flex items-center gap-2">
                        <div className="w-10 h-10 bg-[#1D68E3] rounded-xl flex items-center justify-center">
                            <ShieldCheck className="text-white h-6 w-6" />
                        </div>
                        <span className="text-2xl font-black tracking-tighter text-slate-900">ProjectVerify</span>
                    </Link>
                    
                    <nav className="hidden md:flex items-center gap-10">
                    <Link to="/" className="text-[13px] font-bold text-slate-400 hover:text-slate-800 transition-colors uppercase tracking-widest">Home</Link>
                    <div className="relative">
                        <Link to="/gallery" className="text-[13px] font-black text-[#1D68E3] uppercase tracking-widest">Gallery</Link>
                        <div className="absolute -bottom-7 left-0 right-0 h-[3px] bg-[#1D68E3]"></div>
                    </div>
                    <Link to="/student" className="text-[13px] font-bold text-slate-400 hover:text-slate-800 transition-colors uppercase tracking-widest">My Projects</Link>
                    <Link to="/assignments" className="text-[13px] font-bold text-slate-400 hover:text-slate-800 transition-colors uppercase tracking-widest">Assignments</Link>
                    <Link to="/about" className="text-[13px] font-bold text-slate-400 hover:text-slate-800 transition-colors uppercase tracking-widest">About</Link>
                </nav>

                    <button 
                        onClick={handleAuthAction}
                        className="bg-[#1D68E3] text-white px-8 py-2.5 rounded-xl font-bold text-sm hover:shadow-lg hover:shadow-blue-200 transition-all active:scale-95"
                    >
                        {user ? 'Dashboard' : 'Login'}
                    </button>
                </div>
            </header>

            {/* Main Content */}
            <main className="pt-32 pb-24 px-6 max-w-[1536px] mx-auto">
                
                {/* Back Button */}
                <Link to="/gallery" className="inline-flex items-center gap-2 text-sm font-bold text-slate-500 hover:text-[#1D68E3] transition-colors mb-10 group">
                    <ArrowLeft className="h-4 w-4 group-hover:-translate-x-1 transition-transform" /> Back to Gallery
                </Link>

                {/* Hero Section */}
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center mb-16">
                    <div className="space-y-8">
                        {/* Badges */}
                        <div className="flex items-center gap-4">
                            <div className="inline-flex items-center gap-2 bg-[#E1EDF7] text-[#4F6C8A] px-4 py-2 rounded-full text-xs font-black uppercase tracking-widest border border-[#CFDFEF]">
                                <ShieldCheck className="h-4 w-4" /> VERIFIED PROJECT
                            </div>
                            <span className="text-xs font-bold text-slate-400 tracking-widest uppercase">ID: NX-2024-002</span>
                        </div>
                        
                        <h1 className="text-5xl lg:text-[72px] font-black text-slate-900 leading-[1.05] tracking-tight">
                            Nexus<br />Academic<br />Assistant
                        </h1>
                        
                        <p className="text-xl text-slate-500 font-medium leading-relaxed max-w-lg mb-8">
                            Advanced ML-driven academic project verification and semantic alignment system.
                        </p>

                        <div className="flex flex-col sm:flex-row gap-4 pt-2">
                            <button className="bg-[#1D68E3] text-white px-8 py-3.5 rounded-xl font-bold hover:shadow-lg hover:shadow-blue-200 transition-all flex items-center justify-center gap-2 uppercase tracking-wide text-xs">
                                <Download className="h-4 w-4" /> Download Project Source (.zip)
                            </button>
                            <button className="bg-[#F0F4F8] text-slate-600 border border-slate-200 px-8 py-3.5 rounded-xl font-bold hover:bg-slate-200 transition-all flex items-center justify-center gap-2 uppercase tracking-wide text-xs shadow-sm">
                                <FileText className="h-4 w-4" /> Documentation
                            </button>
                        </div>
                    </div>

                    <div className="relative">
                        {/* Code Editor Window Graphic */}
                        <div className="w-full bg-white rounded-2xl shadow-2xl overflow-hidden border-2 border-blue-500/20 flex flex-col transform rotate-1 hover:rotate-0 transition-transform duration-500">
                            {/* Editor Header */}
                            <div className="bg-slate-50 border-b border-slate-100 flex items-center justify-between px-4 py-3">
                                <div className="flex gap-2">
                                    <div className="w-3 h-3 rounded-full bg-red-400"></div>
                                    <div className="w-3 h-3 rounded-full bg-amber-400"></div>
                                    <div className="w-3 h-3 rounded-full bg-emerald-400"></div>
                                </div>
                                <div className="text-[10px] font-bold text-slate-400 font-mono tracking-widest">nexus_v2.0.py</div>
                            </div>
                            {/* Editor Body */}
                            <div className="p-6 md:p-8 bg-white font-mono text-[13px] md:text-sm leading-[2] overflow-x-auto text-slate-800">
                                <div className="flex gap-6"><span className="text-slate-300 select-none">01</span><span><span className="text-blue-600 font-bold">import</span> <span className="text-emerald-600">tensorflow</span> <span className="text-blue-600 font-bold">as</span> tf</span></div>
                                <div className="flex gap-6"><span className="text-slate-300 select-none">02</span><span><span className="text-blue-600 font-bold">from</span> nexus.engine <span className="text-blue-600 font-bold">import</span> SemanticAligner</span></div>
                                <div className="flex gap-6"><span className="text-slate-300 select-none">03</span><span></span></div>
                                <div className="flex gap-6"><span className="text-slate-300 select-none">04</span><span className="text-slate-400 italic"># Initialize high-integrity verification</span></div>
                                <div className="flex gap-6"><span className="text-slate-300 select-none">05</span><span>engine = SemanticAligner(model=<span className="text-amber-600">"nx-v4-large"</span>)</span></div>
                                <div className="flex gap-6"><span className="text-slate-300 select-none">06</span><span>score = engine.verify(submission_id=<span className="text-amber-600">"NX-2024-002"</span>)</span></div>
                                <div className="flex gap-6"><span className="text-slate-300 select-none">07</span><span></span></div>
                                <div className="flex gap-6"><span className="text-slate-300 select-none">08</span><span><span className="text-emerald-600">print</span>( <span className="text-amber-600">f"Similarity Match: {'{'}score{'}'}%"</span> )</span></div>
                            </div>
                        </div>
                        {/* Decorative blob */}
                        <div className="absolute -z-10 -top-10 -right-10 w-64 h-64 bg-blue-400 rounded-full mix-blend-multiply filter blur-[80px] opacity-20"></div>
                        <div className="absolute -z-10 -bottom-10 -left-10 w-64 h-64 bg-teal-400 rounded-full mix-blend-multiply filter blur-[80px] opacity-20"></div>
                    </div>
                </div>

                {/* ===== LIKE / DISLIKE SECTION ===== */}
                <div className="mb-24">
                    <div className="bg-white rounded-[32px] border border-slate-100 shadow-sm p-8 md:p-10 flex flex-col sm:flex-row items-center justify-between gap-8">
                        <div className="flex items-center gap-6">
                            <div className={`relative w-20 h-20 rounded-2xl flex items-center justify-center transition-all duration-300 ${
                                isLiked 
                                    ? 'bg-gradient-to-br from-rose-500 to-pink-500 shadow-lg shadow-rose-200' 
                                    : 'bg-slate-100'
                            }`}>
                                <Heart className={`h-9 w-9 transition-all duration-300 ${
                                    isLiked ? 'text-white fill-white' : 'text-slate-400'
                                } ${animateLike ? 'scale-125' : 'scale-100'}`} />
                                {animateLike && (
                                    <div className="absolute inset-0 rounded-2xl animate-ping bg-rose-400 opacity-30"></div>
                                )}
                            </div>
                            <div>
                                <div className="text-4xl font-black text-slate-900 leading-none mb-1">{totalLikes}</div>
                                <div className="text-xs font-black text-slate-400 uppercase tracking-widest">
                                    {totalLikes === 1 ? 'Person found this helpful' : 'People found this helpful'}
                                </div>
                            </div>
                        </div>

                        <div className="flex items-center gap-4">
                            {/* Like Button */}
                            <button
                                onClick={handleLike}
                                disabled={isLiked}
                                className={`flex items-center gap-3 px-8 py-4 rounded-2xl font-black text-sm uppercase tracking-wider transition-all duration-300 ${
                                    isLiked
                                        ? 'bg-gradient-to-r from-rose-500 to-pink-500 text-white shadow-lg shadow-rose-200 cursor-default'
                                        : 'bg-rose-50 text-rose-600 border-2 border-rose-200 hover:bg-rose-100 hover:shadow-md hover:shadow-rose-100 active:scale-95'
                                }`}
                            >
                                <Heart className={`h-5 w-5 transition-transform duration-300 ${isLiked ? 'fill-white' : ''} ${animateLike ? 'scale-150' : 'scale-100'}`} />
                                {isLiked ? 'Liked!' : 'Like This Project'}
                            </button>

                            {/* Dislike (Remove Like) Button */}
                            <button
                                onClick={handleDislike}
                                disabled={!isLiked}
                                className={`flex items-center gap-3 px-8 py-4 rounded-2xl font-black text-sm uppercase tracking-wider transition-all duration-300 ${
                                    !isLiked
                                        ? 'bg-slate-50 text-slate-300 border-2 border-slate-100 cursor-default'
                                        : 'bg-slate-50 text-slate-600 border-2 border-slate-200 hover:bg-slate-100 hover:shadow-md hover:shadow-slate-100 active:scale-95'
                                }`}
                            >
                                <ThumbsDown className={`h-5 w-5 transition-transform duration-300 ${animateDislike ? 'scale-150' : 'scale-100'}`} />
                                Unlike
                            </button>
                        </div>
                    </div>
                </div>

                {/* Project Overview */}
                <div className="mb-24">
                    <h2 className="text-3xl font-black text-slate-900 mb-10">Project Overview</h2>
                    <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
                        <div className="lg:col-span-2 space-y-6 text-lg text-slate-600 leading-relaxed font-medium">
                            <p>
                                The Nexus Academic Assistant is a high-integrity verification platform designed to ensure the originality and semantic relevance of academic submissions. Utilizing state-of-the-art Large Language Models (LLMs) and Vector Databases, the system analyzes research abstracts to detect overlapping methodologies and findings.
                            </p>
                            <p>
                                Built for the modern university environment, it functions as a digital curator that not only flags similarities but provides deep insights into how a project complements existing institutional research, fostering cross-lab collaboration and preventing duplicate efforts.
                            </p>
                        </div>
                        
                        <div className="bg-[#F1F5F9] rounded-[32px] p-8 flex flex-col justify-center gap-8">
                            <div>
                                <h3 className="text-xs font-black text-slate-400 uppercase tracking-widest mb-4">QUICK STATS</h3>
                                <div className="text-4xl font-black text-[#1D68E3] mb-1">12.4ms</div>
                                <div className="text-xs font-bold text-slate-500">Avg. Analysis Speed</div>
                            </div>
                            <div>
                                <div className="text-4xl font-black text-[#1D68E3] mb-1">99.2%</div>
                                <div className="text-xs font-bold text-slate-500">Model Accuracy</div>
                            </div>
                            <div>
                                <div className="text-4xl font-black text-[#1D68E3] mb-1">2.4k+</div>
                                <div className="text-xs font-bold text-slate-500">Papers Indexed</div>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Core Technology Stack */}
                <div className="mb-24">
                    <h2 className="text-3xl font-black text-slate-900 mb-10">Core Technology Stack</h2>
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
                        {[
                            { icon: Globe, name: 'React', role: 'FRONTEND LIBRARY' },
                            { icon: Server, name: 'Node.js', role: 'CORE ROUTING' },
                            { icon: Database, name: 'MongoDB', role: 'DATABASE ENGINE' },
                            { icon: Code, name: 'FastAPI', role: 'PYTHON BACKEND' }
                        ].map((tech, idx) => (
                            <div key={idx} className="bg-white rounded-3xl p-8 flex flex-col items-center justify-center text-center shadow-sm border border-slate-100 hover:shadow-lg transition-all duration-300">
                                <div className="w-16 h-16 bg-[#F1F5F9] rounded-2xl flex items-center justify-center text-[#1D68E3] mb-4">
                                    <tech.icon className="w-8 h-8" />
                                </div>
                                <h3 className="text-xl font-black text-slate-900 mb-1">{tech.name}</h3>
                                <p className="text-[9px] font-black text-slate-400 uppercase tracking-widest">{tech.role}</p>
                            </div>
                        ))}
                    </div>
                </div>

                {/* Similarity Score */}
                <div className="bg-[#E4ECF5] rounded-[40px] p-10 md:p-16 mb-24 grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-8 items-center relative overflow-hidden">
                    {/* Decorative subtle stripe */}
                    <div className="absolute top-0 right-0 w-1/2 h-full bg-white opacity-[0.15] skew-x-12 transform translate-x-1/4"></div>

                    <div className="relative z-10 space-y-6">
                        <div className="inline-flex items-center gap-2 bg-[#8C5221] text-white px-3 py-1.5 rounded-md text-[10px] font-black uppercase tracking-widest">
                            <Cpu className="h-3 w-3" /> ML DIAGNOSTICS
                        </div>
                        <h2 className="text-4xl md:text-5xl font-black text-slate-900 tracking-tight">Similarity Score</h2>
                        <p className="text-slate-600 font-medium text-lg max-w-md pb-4">
                            The neural engine has completed the semantic scan. The project shows exceptionally high originality compared to the institutional archive.
                        </p>
                        <div className="flex items-baseline gap-4">
                            <span className="text-7xl md:text-[96px] font-black text-[#1D68E3] leading-none tracking-tight">12%</span>
                            <span className="text-sm font-black text-slate-500 uppercase tracking-widest">LOW SIMILARITY</span>
                        </div>
                    </div>

                    <div className="relative z-10 bg-white rounded-3xl p-8 shadow-xl">
                        <div className="flex items-center gap-2 mb-8">
                            <Zap className="h-5 w-5 text-[#1D68E3]" fill="#1D68E3" />
                            <h3 className="text-sm font-black text-slate-900">Semantic Matching Map</h3>
                        </div>
                        
                        {/* Bar Chart Graphic */}
                        <div className="h-48 flex items-end justify-between gap-2 border-b-2 border-slate-100 pb-2 relative">
                            {/* Y-axis baseline */}
                            <div className="w-[15%] bg-slate-100 rounded-t-sm h-[30%]"></div>
                            <div className="w-[15%] bg-[#CDE0F5] border-t-4 border-[#1D68E3] rounded-t-sm h-[12%] flex items-start justify-center relative">
                                <span className="absolute -top-6 text-[10px] font-black text-[#1D68E3]">BASE</span>
                            </div>
                            <div className="w-[20%] bg-slate-100 rounded-t-sm h-[60%]"></div>
                            <div className="w-[15%] bg-slate-100 rounded-t-sm h-[25%]"></div>
                            <div className="w-[20%] bg-slate-100 rounded-t-sm h-[50%]"></div>
                        </div>
                        <div className="flex justify-between mt-4">
                            <span className="text-[9px] font-black text-slate-400 tracking-widest uppercase">DOMAIN OVERLAP</span>
                            <span className="text-[9px] font-black text-[#1D68E3] tracking-widest uppercase">VALIDATED</span>
                        </div>
                    </div>
                </div>

                {/* Project Researchers */}
                <div>
                    <h2 className="text-3xl font-black text-slate-900 mb-10">Project Researchers</h2>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                        {[
                            { name: 'Abdi Hersi', role: 'LEAD DEVELOPER', class: 'CS421', group: 'Group 4', img: 'https://images.unsplash.com/photo-1506277886164-e25aa3f4ef7f?auto=format&fit=crop&q=80&w=400' },
                            { name: 'Warsame Farah', role: 'ML ARCHITECT', class: 'CS421', group: 'Group 4', img: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&q=80&w=400' },
                            { name: 'Amina Yusuf', role: 'DATA ANALYST', class: 'CS421', group: 'Group 4', img: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&q=80&w=400' }
                        ].map((dev, idx) => (
                            <div key={idx} className="bg-white rounded-[24px] p-6 flex items-center gap-6 border border-slate-100 shadow-sm hover:shadow-md transition-all">
                                <img src={dev.img} alt={dev.name} className="w-20 h-20 rounded-2xl object-cover" />
                                <div>
                                    <h3 className="text-xl font-black text-slate-900 mb-0.5">{dev.name}</h3>
                                    <p className="text-[10px] font-black text-[#1D68E3] uppercase tracking-widest mb-3">{dev.role}</p>
                                    <div className="flex flex-col gap-1.5">
                                        <div className="flex items-center gap-2 text-[10px] font-bold text-slate-500 tracking-wider">
                                            <GraduationCap className="h-3 w-3" /> Class {dev.class}
                                        </div>
                                        <div className="flex items-center gap-2 text-[10px] font-bold text-slate-500 tracking-wider">
                                            <Users className="h-3 w-3" /> {dev.group}
                                        </div>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>

            </main>

            {/* Footer */}
            <footer className="py-12 px-6 border-t border-slate-800 bg-[#1e293b]">
                <div className="max-w-[1536px] mx-auto flex flex-col md:flex-row justify-between items-center gap-6 text-center md:text-left">
                    <div className="flex flex-col gap-2">
                        <span className="text-xl font-black text-white">ProjectVerify</span>
                        <span className="text-[9px] font-bold text-slate-400 tracking-widest uppercase">
                            &copy; 2024 ACADEMIC VANGUARD DIGITAL CURATOR. ALL RIGHTS RESERVED.
                        </span>
                    </div>

                    <nav className="flex flex-wrap justify-center gap-8">
                        <Link to="/about" className="text-[10px] font-black tracking-widest text-slate-400 uppercase hover:text-white transition-colors">Ethics Statement</Link>
                        <Link to="/about" className="text-[10px] font-black tracking-widest text-slate-400 uppercase hover:text-white transition-colors">Data Privacy</Link>
                        <Link to="/about" className="text-[10px] font-black tracking-widest text-slate-400 uppercase hover:text-white transition-colors">Institutional Access</Link>
                        <Link to="/about" className="text-[10px] font-black tracking-widest text-slate-400 uppercase hover:text-white transition-colors">Support</Link>
                    </nav>
                </div>
            </footer>
        </div>
    );
};

export default StudentProjectDetail;
