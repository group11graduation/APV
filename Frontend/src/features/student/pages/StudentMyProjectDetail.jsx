import React, { useEffect, useState, useRef } from 'react';
import { 
    Check,
    Cpu,
    MessageSquare,
    UploadCloud,
    FileText,
    FileArchive,
    Upload,
    Edit2,
    ShieldCheck
} from 'lucide-react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../../../context/authContext';
import axios from 'axios';

const StudentMyProjectDetail = () => {
    const { user } = useAuth();
    const navigate = useNavigate();
    
    // Upload state (PRESERVED from previous logic)
    const [uploadedFiles, setUploadedFiles] = useState([
        {
            name: 'SourceCode_v2_Stable.zip',
            url: '#',
            date: 'Oct 14',
            size: '12.4 MB',
            type: 'ZIP'
        },
        {
            name: 'Technical_Specification_Draft.pdf',
            url: '#',
            date: 'Oct 12',
            size: '4.1 MB',
            type: 'PDF'
        }
    ]);
    const [isUploading, setIsUploading] = useState(false);
    const [isDragging, setIsDragging] = useState(false);
    const fileInputRef = useRef(null);

    // Abstract Edit State
    const [isEditingAbstract, setIsEditingAbstract] = useState(false);
    const [abstractText, setAbstractText] = useState(
        "This project explores the implementation of sophisticated Finite State Machines (FSMs) within React.js applications to manage complex UI flows. By decoupling business logic from view components, we aim to reduce side-effect unpredictability and improve the overall testability of enterprise-grade frontend architectures.\n\nThe research focuses on the integration of XState with modern React hooks, analyzing performance bottlenecks in large-scale state trees and proposing a normalized schema for asynchronous data orchestration. The findings suggest a 40% reduction in state-related regression bugs when employing rigorous formal modeling over traditional imperative state management."
    );

    useEffect(() => {
        window.scrollTo(0, 0);
    }, []);

    const handleAuthAction = () => {
        if (!user) {
            navigate('/login');
        }
    };

    const handleFileUpload = async (file) => {
        if (!file) return;
        
        setIsUploading(true);
        const formData = new FormData();
        formData.append('artifact', file);

        try {
            const response = await axios.post('http://localhost:5000/api/upload/document', formData, {
                headers: { 'Content-Type': 'multipart/form-data' }
            });
            
            const sizeInMB = (file.size / (1024 * 1024)).toFixed(1);
            const isPdf = file.type === 'application/pdf' || file.name.endsWith('.pdf');
            const isZip = file.name.endsWith('.zip') || file.name.endsWith('.rar');
            const dateStr = new Date().toLocaleDateString('en-US', { month: 'short', day: 'numeric' });
            
            setUploadedFiles(prev => [{
                name: file.name,
                url: response.data,
                date: dateStr,
                size: `${sizeInMB} MB`,
                type: isPdf ? 'PDF' : isZip ? 'ZIP' : 'DOC'
            }, ...prev]);
            
        } catch (error) {
            console.error('Upload failed:', error);
            alert('Failed to upload file. See console for details.');
        } finally {
            setIsUploading(false);
            if (fileInputRef.current) {
                fileInputRef.current.value = '';
            }
        }
    };

    const onDragOver = (e) => {
        e.preventDefault();
        setIsDragging(true);
    };

    const onDragLeave = () => {
        setIsDragging(false);
    };

    const onDrop = (e) => {
        e.preventDefault();
        setIsDragging(false);
        if (e.dataTransfer.files && e.dataTransfer.files.length > 0) {
            handleFileUpload(e.dataTransfer.files[0]);
        }
    };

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

            <main className="max-w-[1300px] mx-auto px-8 py-10">
                
                {/* Page Header */}
                <div className="mb-6">
                    <div className="flex justify-between items-start">
                        <div>
                            <div className="text-[10px] font-black text-[#1D68E3] uppercase tracking-[0.2em] mb-3">
                                ENGINEERING / FRONTEND
                            </div>
                            <h1 className="text-[48px] font-black text-[#0F172A] leading-[1.05] tracking-tight max-w-[800px]">
                                Architecting Resilient React.js State Machines
                            </h1>
                        </div>
                        <div className="flex gap-3 pt-2">
                            <div className="bg-slate-200 text-slate-600 px-4 py-1.5 rounded-full text-[11px] font-black uppercase tracking-widest">
                                IN REVIEW
                            </div>
                            <div className="bg-slate-200 text-slate-600 px-4 py-1.5 rounded-full text-[11px] font-black uppercase tracking-widest">
                                ID: SV-2024-089
                            </div>
                        </div>
                    </div>
                </div>

                {/* Project Evolution Stepper */}
                <div className="bg-[#F1F5F9] rounded-2xl p-8 mb-8 relative">
                    <div className="text-[10px] font-black text-slate-500 uppercase tracking-[0.15em] mb-10">
                        PROJECT EVOLUTION
                    </div>
                    
                    <div className="flex justify-between items-center relative max-w-[1000px] mx-auto">
                        <div className="absolute left-0 right-0 top-6 h-0.5 bg-slate-300 -z-10"></div>
                        
                        {/* Node 1 */}
                        <div className="flex flex-col items-center">
                            <div className="w-12 h-12 bg-[#1D68E3] rounded-full flex items-center justify-center shadow-[0_0_0_4px_#F1F5F9] mb-3">
                                <Check className="h-5 w-5 text-white" />
                            </div>
                            <div className="text-[10px] font-black text-[#0F172A] uppercase tracking-widest">SUBMITTED</div>
                            <div className="text-[10px] font-medium text-slate-400">Oct 12, 2024</div>
                        </div>

                        {/* Node 2 */}
                        <div className="flex flex-col items-center">
                            <div className="w-12 h-12 bg-[#1D68E3] rounded-full flex items-center justify-center shadow-[0_0_0_4px_#F1F5F9] mb-3 relative group">
                                <Cpu className="h-5 w-5 text-white" />
                            </div>
                            <div className="text-[10px] font-black text-[#0F172A] uppercase tracking-widest">ML ANALYSIS</div>
                            <div className="text-[10px] font-medium text-slate-400">Oct 14, 2024</div>
                        </div>

                        {/* Node 3 (Active) */}
                        <div className="flex flex-col items-center">
                            <div className="w-12 h-12 bg-[#1D68E3] rounded-xl flex items-center justify-center shadow-[0_0_0_4px_#F1F5F9] mb-3 relative">
                                <MessageSquare className="h-5 w-5 text-white fill-current" />
                            </div>
                            <div className="text-[10px] font-black text-[#1D68E3] uppercase tracking-widest">REVIEW</div>
                            <div className="text-[11px] font-medium text-[#1D68E3] italic">Ongoing</div>
                        </div>

                        {/* Node 4 (Pending) */}
                        <div className="flex flex-col items-center grayscale opacity-50">
                            <div className="w-12 h-12 bg-white border-2 border-slate-300 rounded-full flex items-center justify-center shadow-[0_0_0_4px_#F1F5F9] mb-3 text-slate-400">
                                <Check className="h-5 w-5" />
                            </div>
                            <div className="text-[10px] font-black text-[#0F172A] uppercase tracking-widest">DECISION</div>
                            <div className="text-[10px] font-medium text-slate-400">Pending</div>
                        </div>
                    </div>
                </div>

                <div className="flex flex-col lg:flex-row gap-8">
                    {/* Left Column */}
                    <div className="flex-1 space-y-8">
                        
                        {/* Abstract */}
                        <div className="bg-white rounded-2xl p-10 border border-slate-100 shadow-sm relative group">
                            <div className="flex justify-between items-center mb-6">
                                <h2 className="text-[28px] font-black text-[#0F172A] tracking-tight">Research Abstract</h2>
                                <button 
                                    onClick={() => setIsEditingAbstract(!isEditingAbstract)}
                                    className="p-2 text-slate-400 hover:text-[#1D68E3] hover:bg-blue-50 rounded-lg transition-colors"
                                    title="Edit Abstract"
                                >
                                    <Edit2 className="h-5 w-5" />
                                </button>
                            </div>

                            {isEditingAbstract ? (
                                <div className="mb-10">
                                    <textarea 
                                        value={abstractText}
                                        onChange={(e) => setAbstractText(e.target.value)}
                                        className="w-full min-h-[200px] p-4 bg-[#F8FAFB] border border-slate-200 rounded-xl text-[15px] font-medium text-slate-600 focus:outline-none focus:border-[#1D68E3] focus:ring-2 focus:ring-blue-100 transition-all resize-y"
                                        placeholder="Write your research abstract here..."
                                    />
                                    <div className="flex justify-end mt-4">
                                        <button 
                                            onClick={() => setIsEditingAbstract(false)}
                                            className="bg-[#1D68E3] text-white px-6 py-2 rounded-lg text-[13px] font-black tracking-wide hover:shadow-lg transition-all"
                                        >
                                            Save Abstract
                                        </button>
                                    </div>
                                </div>
                            ) : (
                                <div className="mb-10 space-y-4">
                                    {abstractText.split('\n\n').map((paragraph, idx) => (
                                        <p key={idx} className="text-[15px] font-medium text-slate-500 leading-relaxed">
                                            {paragraph}
                                        </p>
                                    ))}
                                </div>
                            )}
                            
                            <hr className="border-slate-100 mb-8" />
                            
                            <div className="flex gap-2 flex-wrap">
                                {['XSTATE', 'ARCHITECTURE', 'PERFORMANCE', 'HOOKS'].map(tag => (
                                    <span key={tag} className="bg-slate-100 text-[#0F172A] px-3 py-1.5 rounded text-[10px] font-black uppercase tracking-widest">
                                        {tag}
                                    </span>
                                ))}
                            </div>
                        </div>

                        {/* Asset Repository & Uploader */}
                        <div className="bg-white rounded-2xl p-10 border border-slate-100 shadow-sm">
                            <div className="flex justify-between items-center mb-8">
                                <h2 className="text-[28px] font-black text-[#0F172A] tracking-tight">Asset Repository</h2>
                                <button 
                                    onClick={() => fileInputRef.current?.click()}
                                    className="text-[13px] font-black text-[#1D68E3] flex items-center gap-2 hover:underline"
                                >
                                    <Upload className="h-4 w-4" /> Upload New
                                </button>
                            </div>

                            {/* Dropzone */}
                            <div 
                                onClick={() => fileInputRef.current?.click()}
                                onDragOver={onDragOver}
                                onDragLeave={onDragLeave}
                                onDrop={onDrop}
                                className={`border-2 border-dashed rounded-xl p-8 mb-10 relative overflow-hidden group transition-all cursor-pointer text-center flex flex-col items-center justify-center 
                                    ${isDragging ? 'border-[#1D68E3] bg-blue-50/50' : 'border-slate-200 bg-white hover:border-[#1D68E3] hover:bg-blue-50/50'}`}
                            >
                                <input 
                                    type="file" 
                                    ref={fileInputRef} 
                                    className="hidden" 
                                    onChange={(e) => {
                                        if (e.target.files?.length) handleFileUpload(e.target.files[0]);
                                    }}
                                    accept=".pdf,.zip,.rar,.docx,.doc,.md"
                                />
                                
                                {isUploading ? (
                                    <div className="flex flex-col items-center justify-center py-4">
                                        <div className="w-8 h-8 rounded-full border-4 border-slate-200 border-t-[#1D68E3] animate-spin mb-4"></div>
                                        <div className="text-[13px] font-black text-[#1D68E3]">Uploading to Repository...</div>
                                    </div>
                                ) : (
                                    <div className="py-6">
                                        <div className="w-12 h-12 bg-slate-400 text-white rounded-full flex items-center justify-center mb-4 mx-auto group-hover:bg-[#1D68E3] transition-colors">
                                            <UploadCloud className="h-6 w-6" />
                                        </div>
                                        <div className="text-[14px] font-bold text-[#0F172A] mb-2">
                                            Drag and drop source code or documentation
                                        </div>
                                        <div className="text-[13px] font-medium text-slate-400">
                                            Accepted formats: .ZIP, .PDF, .MD (Max 50MB)
                                        </div>
                                    </div>
                                )}
                            </div>

                            <div className="text-[11px] font-black text-slate-400 uppercase tracking-[0.15em] mb-4">
                                SUBMISSION HISTORY
                            </div>

                            {/* Dynamic Uploaded Files */}
                            <div className="space-y-3">
                                {uploadedFiles.map((file, idx) => (
                                    <div key={idx} className="bg-[#F8FAFB] p-5 rounded-xl border border-slate-100 flex items-center gap-5">
                                        <div className={`w-12 h-12 rounded flex flex-col items-center justify-center gap-1 ${file.type === 'ZIP' ? 'bg-orange-100 text-orange-600' : 'bg-blue-100 text-blue-600'}`}>
                                            {file.type === 'ZIP' ? <FileArchive className="h-5 w-5" /> : <FileText className="h-5 w-5" />}
                                        </div>
                                        <div className="flex-1 text-left">
                                            <div className="text-[13px] font-bold text-[#0F172A] leading-none mb-1">{file.name}</div>
                                            <div className="text-[11px] font-medium text-slate-400">Uploaded {file.date} &bull; {file.size}</div>
                                        </div>
                                        {/* Optional Download linked if it's not a local dummy link */}
                                        {file.url !== '#' && (
                                            <a href={`http://localhost:5000${file.url}`} target="_blank" rel="noreferrer" className="text-sm font-bold text-[#1D68E3] px-3">Download</a>
                                        )}
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>

                    {/* Right Column / Sidebar */}
                    <div className="w-full lg:w-[350px] space-y-6">
                        
                        {/* Group Members */}
                        <div className="bg-[#F1F5F9] rounded-2xl p-8">
                            <h3 className="text-[20px] font-black text-[#0F172A] mb-6">Group Members</h3>
                            
                            <div className="space-y-6">
                                <div className="flex items-center gap-4">
                                    <img src="https://ui-avatars.com/api/?name=Mohamed+Farah&background=cbd5e1&color=0f172a" alt="Avatar" className="w-12 h-12 rounded-xl object-cover shadow-sm bg-white" />
                                    <div>
                                        <div className="text-[13px] font-black text-[#0F172A]">Mohamed Farah</div>
                                        <div className="text-[10px] font-black text-slate-500 uppercase tracking-widest mt-0.5">PROJECT LEAD</div>
                                    </div>
                                </div>
                                <div className="flex items-center gap-4">
                                    <img src="https://ui-avatars.com/api/?name=Hibaaq+Hassan&background=cbd5e1&color=0f172a" alt="Avatar" className="w-12 h-12 rounded-xl object-cover shadow-sm bg-white" />
                                    <div>
                                        <div className="text-[13px] font-black text-[#0F172A]">Hibaaq Hassan</div>
                                        <div className="text-[10px] font-black text-slate-500 uppercase tracking-widest mt-0.5">FRONTEND RESEARCH</div>
                                    </div>
                                </div>
                                <div className="flex items-center gap-4">
                                    <img src="https://ui-avatars.com/api/?name=Ismail+Warsame&background=0f172a&color=fff" alt="Avatar" className="w-12 h-12 rounded-xl object-cover shadow-sm bg-black" />
                                    <div>
                                        <div className="text-[13px] font-black text-[#0F172A]">Ismail Warsame</div>
                                        <div className="text-[10px] font-black text-slate-500 uppercase tracking-widest mt-0.5">ML SYSTEMS ENGINEER</div>
                                    </div>
                                </div>
                            </div>
                        </div>

                        {/* ML Insights */}
                        <div className="bg-[#1D68E3] rounded-2xl p-8 text-white relative overflow-hidden">
                            <h3 className="text-[18px] font-black mb-6 relative z-10">ML Insights</h3>
                            
                            <div className="space-y-4 mb-6 relative z-10">
                                <div className="flex justify-between items-baseline">
                                    <div className="text-[10px] font-black uppercase tracking-widest text-[#93C5FD]">UNIQUENESS</div>
                                    <div className="text-[24px] font-black">98.2%</div>
                                </div>
                                <div className="flex justify-between items-baseline pt-2 border-t border-blue-500/50">
                                    <div className="text-[10px] font-black uppercase tracking-widest text-[#93C5FD]">LOGIC DEPTH</div>
                                    <div className="text-[20px] font-black">High</div>
                                </div>
                            </div>

                            <p className="text-[13px] font-medium leading-relaxed text-blue-100 relative z-10">
                                The analysis confirms zero plagiarism and exceptional implementation of modular patterns.
                            </p>
                        </div>

                        {/* Project Details Sheet */}
                        <div className="bg-[#F1F5F9] rounded-2xl p-8">
                            <h3 className="text-[11px] font-black text-slate-500 uppercase tracking-[0.15em] mb-6">PROJECT DETAILS</h3>
                            
                            <div className="space-y-4 text-[13px]">
                                <div className="flex justify-between">
                                    <span className="text-slate-500 font-medium">Course Code</span>
                                    <span className="font-black text-[#0F172A]">CS-402</span>
                                </div>
                                <div className="flex justify-between">
                                    <span className="text-slate-500 font-medium">Supervisor</span>
                                    <span className="font-black text-[#0F172A]">Dr. A. Miller</span>
                                </div>
                                <div className="flex justify-between">
                                    <span className="text-slate-500 font-medium">Department</span>
                                    <span className="font-black text-[#0F172A]">Computer Science</span>
                                </div>
                            </div>
                        </div>

                    </div>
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

                <div className="flex items-center gap-6 text-[11px] font-medium text-slate-400">
                    <div>&copy; 2024 ScholarVerify Academic Systems. All research rights reserved.</div>
                    <a href="#" className="text-[#1D68E3] hover:text-blue-300 transition-colors">English</a>
                </div>
            </footer>
        </div>
    );
};

export default StudentMyProjectDetail;
