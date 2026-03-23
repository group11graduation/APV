import React, { useEffect, useState, useRef } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import { useAuth } from '../../../context/authContext';
import axios from 'axios';
import { 
    ShieldCheck, 
    Folder, 
    Download, 
    FileText, 
    FileSpreadsheet, 
    UploadCloud, 
    Send,
    Code2,
    CheckCircle2
} from 'lucide-react';

const StudentAssignmentDetail = () => {
    const { id } = useParams();
    const { user } = useAuth();
    const navigate = useNavigate();

    // Upload state tracking
    const [isUploading, setIsUploading] = useState(false);
    const [isDragging, setIsDragging] = useState(false);
    const [uploadedFile, setUploadedFile] = useState(null);
    const fileInputRef = useRef(null);

    useEffect(() => {
        window.scrollTo(0, 0);
    }, []);

    const handleAuthAction = () => {
        if (!user) {
            navigate('/login');
        }
    };

    // Axios Upload logic
    const handleFileUpload = async (file) => {
        if (!file) return;
        
        setIsUploading(true);
        const formData = new FormData();
        formData.append('artifact', file);

        try {
            const response = await axios.post('http://localhost:5000/api/upload/document', formData, {
                headers: { 'Content-Type': 'multipart/form-data' }
            });
            
            // Set uploaded file details
            setUploadedFile({
                name: file.name,
                url: response.data,
                size: (file.size / (1024 * 1024)).toFixed(1) + ' MB'
            });
            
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
                {/* Hero Section */}
                <div className="flex flex-col lg:flex-row gap-12 items-center mb-16">
                    <div className="flex-1">
                        <div className="bg-blue-100/50 text-slate-500 px-4 py-1.5 rounded-full text-[10px] font-black tracking-widest uppercase inline-block mb-6 border border-blue-200">
                            COMPUTER SCIENCE &bull; CS-204
                        </div>
                        <h1 className="text-[56px] font-black tracking-tight leading-[1.1] mb-6">
                            <span className="text-[#0F172A]">React.js</span><br/>
                            <span className="text-[#1D68E3]">Development</span>
                        </h1>
                        <p className="text-[18px] font-medium text-slate-500 max-w-xl leading-relaxed">
                            Master the art of building scalable, high-performance web applications. This course explores modern React patterns, Hooks, State Management with Redux, and the philosophy of Component-Driven Design.
                        </p>
                    </div>

                    <div className="w-full lg:w-[500px] h-[300px] bg-[#0F172A] rounded-3xl relative overflow-hidden shadow-2xl flex items-center justify-center border border-slate-800">
                        {/* Placeholder graphic representing the glowing neon code graphic in the mockup */}
                        <div className="absolute inset-0 opacity-20 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-blue-500 via-[#0F172A] to-[#0F172A]"></div>
                        <Code2 className="w-32 h-32 text-blue-400 opacity-80 z-10 drop-shadow-[0_0_15px_rgba(96,165,250,0.5)] animate-pulse" />
                        <div className="absolute bottom-0 w-full h-1/2 bg-gradient-to-t from-[#0F172A] to-transparent z-0"></div>
                    </div>
                </div>

                <div className="flex flex-col lg:flex-row gap-8 mb-16">
                    {/* Left Sidebar: Course Resources */}
                    <div className="w-full lg:w-[380px]">
                        <div className="bg-[#F1F5F9] rounded-2xl p-8 h-full border border-slate-100">
                            <h3 className="text-[20px] font-black text-[#0F172A] mb-8 flex items-center justify-between">
                                Course Resources
                                <Folder className="w-5 h-5 text-[#1D68E3]" />
                            </h3>

                            <div className="space-y-4">
                                {/* Resource 1 */}
                                <div className="bg-white rounded-xl p-4 flex items-center gap-4 border border-slate-100 shadow-sm hover:shadow-md transition-all group cursor-pointer">
                                    <div className="w-10 h-10 bg-red-50 rounded-lg flex items-center justify-center text-red-500 shrink-0">
                                        <FileText className="w-5 h-5" />
                                    </div>
                                    <div className="flex-1">
                                        <div className="text-[13px] font-bold text-[#0F172A]">React Fundamentals.pdf</div>
                                        <div className="text-[10px] font-bold text-slate-400 tracking-widest uppercase mt-0.5">12.4 MB &bull; Syllabus</div>
                                    </div>
                                    <Download className="w-4 h-4 text-slate-300 group-hover:text-[#1D68E3] transition-colors" />
                                </div>

                                {/* Resource 2 */}
                                <div className="bg-white rounded-xl p-4 flex items-center gap-4 border border-slate-100 shadow-sm hover:shadow-md transition-all group cursor-pointer">
                                    <div className="w-10 h-10 bg-blue-50 rounded-lg flex items-center justify-center text-blue-500 shrink-0">
                                        <FileText className="w-5 h-5" />
                                    </div>
                                    <div className="flex-1">
                                        <div className="text-[13px] font-bold text-[#0F172A]">Lab 1 - Components.docx</div>
                                        <div className="text-[10px] font-bold text-slate-400 tracking-widest uppercase mt-0.5">2.1 MB &bull; Assignment</div>
                                    </div>
                                    <Download className="w-4 h-4 text-slate-300 group-hover:text-[#1D68E3] transition-colors" />
                                </div>

                                {/* Resource 3 */}
                                <div className="bg-white rounded-xl p-4 flex items-center gap-4 border border-slate-100 shadow-sm hover:shadow-md transition-all group cursor-pointer">
                                    <div className="w-10 h-10 bg-green-50 rounded-lg flex items-center justify-center text-green-500 shrink-0">
                                        <FileSpreadsheet className="w-5 h-5" />
                                    </div>
                                    <div className="flex-1">
                                        <div className="text-[13px] font-bold text-[#0F172A]">Reference Guide.xlsx</div>
                                        <div className="text-[10px] font-bold text-slate-400 tracking-widest uppercase mt-0.5">850 KB &bull; Study Aid</div>
                                    </div>
                                    <Download className="w-4 h-4 text-slate-300 group-hover:text-[#1D68E3] transition-colors" />
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Right Column: Submit Your Work */}
                    <div className="flex-1">
                        <div className="bg-white rounded-2xl p-10 border border-slate-100 shadow-sm h-full">
                            <div className="flex justify-between items-center mb-8">
                                <h2 className="text-[28px] font-black text-[#0F172A] tracking-tight">Submit Your Work</h2>
                                <span className="flex items-center gap-2 text-[10px] font-black tracking-widest uppercase text-[#1D68E3]">
                                    <div className="w-2 h-2 rounded-full bg-[#1D68E3] animate-pulse"></div>
                                    OPEN FOR SUBMISSIONS
                                </span>
                            </div>

                            {/* Dropzone Area */}
                            <div 
                                onClick={() => !uploadedFile && fileInputRef.current?.click()}
                                onDragOver={onDragOver}
                                onDragLeave={onDragLeave}
                                onDrop={onDrop}
                                className={`border-2 border-dashed rounded-xl p-10 mb-8 relative overflow-hidden transition-all flex flex-col items-center justify-center min-h-[220px] 
                                    ${uploadedFile ? 'border-green-400 bg-green-50/50 cursor-default' : 
                                      isDragging ? 'border-[#1D68E3] bg-blue-50/50 cursor-pointer' : 
                                      'border-slate-200 bg-slate-50/50 hover:border-[#1D68E3] hover:bg-blue-50/50 cursor-pointer group'}`}
                            >
                                <input 
                                    type="file" 
                                    ref={fileInputRef} 
                                    className="hidden" 
                                    onChange={(e) => {
                                        if (e.target.files?.length) handleFileUpload(e.target.files[0]);
                                    }}
                                    accept=".pdf,.zip,.rar"
                                />
                                
                                {isUploading ? (
                                    <div className="flex flex-col items-center justify-center">
                                        <div className="w-10 h-10 rounded-full border-4 border-slate-200 border-t-[#1D68E3] animate-spin mb-4"></div>
                                        <div className="text-[14px] font-black text-[#1D68E3]">Uploading to server...</div>
                                    </div>
                                ) : uploadedFile ? (
                                    <div className="flex flex-col items-center justify-center text-center">
                                        <div className="w-14 h-14 bg-green-100 text-green-600 rounded-full flex items-center justify-center mb-4 mx-auto">
                                            <CheckCircle2 className="h-7 w-7" />
                                        </div>
                                        <div className="text-[16px] font-bold text-[#0F172A] mb-1">
                                            {uploadedFile.name}
                                        </div>
                                        <div className="text-[13px] font-medium text-slate-500 mb-4">
                                            Successfully staged &bull; {uploadedFile.size}
                                        </div>
                                        <button 
                                            onClick={(e) => { e.stopPropagation(); setUploadedFile(null); }}
                                            className="text-[12px] font-bold text-red-500 hover:text-red-700 underline"
                                        >
                                            Remove and upload different file
                                        </button>
                                    </div>
                                ) : (
                                    <div className="text-center">
                                        <div className="w-12 h-12 bg-blue-100 text-[#1D68E3] rounded-xl flex items-center justify-center mb-5 mx-auto group-hover:bg-[#1D68E3] group-hover:text-white transition-colors">
                                            <UploadCloud className="h-6 w-6" />
                                        </div>
                                        <div className="text-[16px] font-bold text-[#0F172A] mb-2">
                                            Drag and drop your project ZIP or PDF
                                        </div>
                                        <div className="text-[12px] font-medium text-slate-400">
                                            Maximum file size: 50MB
                                        </div>
                                    </div>
                                )}
                            </div>

                            <div className="text-[10px] font-black text-slate-400 uppercase tracking-[0.15em] mb-3">
                                SUBMISSION NOTES
                            </div>
                            <textarea 
                                className="w-full h-[120px] bg-[#F8FAFB] border border-slate-200 rounded-xl p-4 text-[14px] font-medium text-slate-600 focus:outline-none focus:border-[#1D68E3] focus:ring-2 focus:ring-blue-100 transition-all resize-none mb-6"
                                placeholder="Add any additional context or instructions for the reviewer..."
                            ></textarea>

                            <div className="flex justify-end">
                                <button className="bg-[#1D68E3] text-white px-8 py-3.5 rounded-xl text-[13px] font-black tracking-wide hover:shadow-lg hover:shadow-blue-200 transition-all active:scale-95 flex items-center gap-3">
                                    Submit Assignment <Send className="w-4 h-4" />
                                </button>
                            </div>

                        </div>
                    </div>
                </div>

                {/* Submission History Table */}
                <div className="bg-white rounded-2xl border border-slate-100 shadow-sm overflow-hidden mb-8">
                    <div className="p-8 border-b border-slate-100">
                        <h2 className="text-[24px] font-black text-[#0F172A] tracking-tight">My Submission History</h2>
                    </div>
                    
                    <div className="overflow-x-auto">
                        <table className="w-full text-left">
                            <thead className="bg-[#F8FAFB] text-[10px] font-black text-slate-400 uppercase tracking-widest">
                                <tr>
                                    <th className="px-8 py-5">Project Name</th>
                                    <th className="px-8 py-5">Submission Date</th>
                                    <th className="px-8 py-5">Status</th>
                                    <th className="px-8 py-5 text-right">Action</th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-slate-100">
                                {/* Row 1 */}
                                <tr className="hover:bg-slate-50/50 transition-colors group">
                                    <td className="px-8 py-6">
                                        <div className="flex items-center gap-4">
                                            <div className="w-10 h-10 bg-[#0F172A] text-white flex items-center justify-center rounded-lg text-[11px] font-black tracking-wider">
                                                JS
                                            </div>
                                            <span className="text-[14px] font-bold text-[#0F172A]">Vanilla JS Weather Dashboard</span>
                                        </div>
                                    </td>
                                    <td className="px-8 py-6 text-[13px] font-medium text-slate-500">Oct 12, 2024</td>
                                    <td className="px-8 py-6">
                                        <span className="bg-green-100 text-green-700 px-3 py-1 rounded-full text-[10px] font-black uppercase tracking-widest flex items-center gap-1.5 w-max">
                                            <div className="w-1.5 h-1.5 bg-green-500 rounded-full"></div>
                                            GRADED
                                        </span>
                                    </td>
                                    <td className="px-8 py-6 text-right">
                                        <button className="text-[11px] font-black text-[#1D68E3] tracking-widest uppercase hover:underline">VIEW FEEDBACK</button>
                                    </td>
                                </tr>

                                {/* Row 2 */}
                                <tr className="hover:bg-slate-50/50 transition-colors group">
                                    <td className="px-8 py-6">
                                        <div className="flex items-center gap-4">
                                            <div className="w-10 h-10 bg-[#1D68E3] text-white flex items-center justify-center rounded-lg text-[11px] font-black tracking-wider">
                                                RE
                                            </div>
                                            <span className="text-[14px] font-bold text-[#0F172A]">Component Composition Lab</span>
                                        </div>
                                    </td>
                                    <td className="px-8 py-6 text-[13px] font-medium text-slate-500">Nov 05, 2024</td>
                                    <td className="px-8 py-6">
                                        <span className="bg-blue-100 text-blue-700 px-3 py-1 rounded-full text-[10px] font-black uppercase tracking-widest flex items-center gap-1.5 w-max">
                                            <div className="w-1.5 h-1.5 bg-blue-500 rounded-full animate-pulse"></div>
                                            IN REVIEW
                                        </span>
                                    </td>
                                    <td className="px-8 py-6 text-right">
                                        <span className="text-[11px] font-bold text-slate-400 tracking-widest uppercase">PENDING</span>
                                    </td>
                                </tr>

                                {/* Row 3 */}
                                <tr className="hover:bg-slate-50/50 transition-colors group">
                                    <td className="px-8 py-6">
                                        <div className="flex items-center gap-4">
                                            <div className="w-10 h-10 bg-[#0F172A] text-white flex items-center justify-center rounded-lg text-[11px] font-black tracking-wider">
                                                WD
                                            </div>
                                            <span className="text-[14px] font-bold text-[#0F172A]">Responsive Web Design 101</span>
                                        </div>
                                    </td>
                                    <td className="px-8 py-6 text-[13px] font-medium text-slate-500">Sep 28, 2024</td>
                                    <td className="px-8 py-6">
                                        <span className="bg-green-100 text-green-700 px-3 py-1 rounded-full text-[10px] font-black uppercase tracking-widest flex items-center gap-1.5 w-max">
                                            <div className="w-1.5 h-1.5 bg-green-500 rounded-full"></div>
                                            GRADED
                                        </span>
                                    </td>
                                    <td className="px-8 py-6 text-right">
                                        <button className="text-[11px] font-black text-[#1D68E3] tracking-widest uppercase hover:underline">VIEW FEEDBACK</button>
                                    </td>
                                </tr>
                            </tbody>
                        </table>
                    </div>
                </div>

            </main>

            {/* ScholarVerify Footer */}
            <footer className="mt-10 py-12 bg-white text-slate-900 border-t border-slate-100 flex flex-col md:flex-row items-center justify-between px-10 max-w-[1536px] mx-auto w-full">
                <div className="flex flex-col items-center md:items-start mb-6 md:mb-0">
                    <div className="font-black text-slate-900 text-xl tracking-tighter mb-2">
                        ScholarVerify
                    </div>
                    <div className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">
                        &copy; 2024 ScholarVerify Academic Institute. All rights reserved.
                    </div>
                </div>
                
                <div className="flex flex-wrap justify-center gap-8">
                    <a href="#" className="text-[11px] font-bold text-slate-400 hover:text-slate-800 transition-colors uppercase tracking-widest">Institutional Privacy</a>
                    <a href="#" className="text-[11px] font-bold text-slate-400 hover:text-slate-800 transition-colors uppercase tracking-widest">Research Ethics</a>
                    <a href="#" className="text-[11px] font-bold text-slate-400 hover:text-slate-800 transition-colors uppercase tracking-widest">Academic Integrity</a>
                    <a href="#" className="text-[11px] font-bold text-slate-400 hover:text-slate-800 transition-colors uppercase tracking-widest">Support</a>
                </div>
            </footer>
        </div>
    );
};

export default StudentAssignmentDetail;
