import React, { useState, useEffect } from 'react';
import { useParams, useNavigate, Link, useLocation } from 'react-router-dom';
import {
    Users, GraduationCap, Calendar, Clock, Search,
    MoreVertical, Plus, ArrowLeft, Layout, BookOpen, Loader2,
    UserPlus, CheckCircle2
} from 'lucide-react';
import adminClassService from '../../../services/adminClassService';

const AdminClassDetail = () => {
    const { id } = useParams();
    const navigate = useNavigate();
    const [activeTab, setActiveTab] = useState('students');
    const [searchQuery, setSearchQuery] = useState('');

    const [classInfo, setClassInfo] = useState(null);
    const [students, setStudents] = useState([]);
    const [teachers, setTeachers] = useState([]);
    const [loading, setLoading] = useState(true);
    const [generating, setGenerating] = useState(false);

    const handleGenerateAccounts = async () => {
        if (!window.confirm('This will create User login accounts for all students in this class. Proceed?')) return;

        try {
            setGenerating(true);
            const res = await adminClassService.generateAccounts(id);
            if (res.success) {
                alert(res.message);
                // Refresh class details to see updated user status
                const updatedRes = await adminClassService.getClass(id);
                if (updatedRes.success) {
                    setStudents(updatedRes.data.enrolledStudents || []);
                }
            }
        } catch (error) {
            console.error("Error generating accounts:", error);
            alert("Failed to generate student accounts.");
        } finally {
            setGenerating(false);
        }
    };

    useEffect(() => {
        const fetchClassDetails = async () => {
            try {
                const res = await adminClassService.getClass(id);
                if (res.success) {
                    setClassInfo(res.data);
                    setStudents(res.data.enrolledStudents || []);
                    setTeachers(res.data.assignedTeachers || []);
                }
            } catch (error) {
                console.error("Error fetching class details:", error);
            } finally {
                setLoading(false);
            }
        };
        fetchClassDetails();
    }, [id]);

    const filteredData = activeTab === 'students'
        ? students.filter(s => (s.name || '').toLowerCase().includes(searchQuery.toLowerCase()) || (s.studentId || '').toLowerCase().includes(searchQuery.toLowerCase()))
        : teachers.filter(t => (t.name || '').toLowerCase().includes(searchQuery.toLowerCase()) || (t.teacherId || '').toLowerCase().includes(searchQuery.toLowerCase()));

    if (loading) {
        return (
            <div className="min-h-screen bg-[#F8FAFB] dark:bg-slate-800 flex flex-col items-center justify-center transition-colors duration-300">
                <Loader2 className="h-10 w-10 text-[#1D68E3] animate-spin mb-4" />
                <p className="text-slate-500 dark:text-slate-400 font-medium transition-colors">Loading class details...</p>
            </div>
        );
    }

    if (!classInfo) {
        return (
            <div className="min-h-screen bg-[#F8FAFB] dark:bg-slate-800 flex flex-col items-center justify-center transition-colors duration-300">
                <p className="text-slate-500 dark:text-slate-400 font-medium transition-colors">Class not found.</p>
                <button onClick={() => navigate('/admin/classes')} className="mt-4 text-blue-500 font-bold hover:underline">
                    Back to Directory
                </button>
            </div>
        );
    }

    return (
        <div className="p-4 md:p-10 max-w-[1600px] mx-auto min-h-screen transition-colors duration-300">
            {/* Top Navigation Bar */}
            <div className="flex items-center justify-between mb-8">
                <button
                    onClick={() => navigate('/admin/classes')}
                    className="flex items-center gap-3 px-5 py-2.5 bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl text-slate-600 dark:text-slate-400 font-bold text-[14px] hover:bg-slate-50 dark:hover:bg-slate-750 hover:text-[#1D68E3] transition-all shadow-sm group"
                >
                    <ArrowLeft className="h-4 w-4 transition-transform group-hover:-translate-x-1" />
                    Back to Classes
                </button>

                <div className="relative w-[320px]">
                    <Search className="absolute left-4 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400 dark:text-slate-500" />
                    <input
                        type="text"
                        placeholder="Global search..."
                        value={searchQuery}
                        onChange={(e) => setSearchQuery(e.target.value)}
                        className="w-full bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl py-2.5 pl-11 pr-4 text-[14px] outline-none focus:ring-2 focus:ring-blue-500/10 focus:border-blue-500 dark:text-white transition-colors shadow-sm"
                    />
                </div>
            </div>

            {/* Header Content */}
            <div className="mb-10">
                <h1 className="text-[36px] font-black text-[#0F172A] dark:text-white tracking-tight mb-2 transition-colors">{classInfo.code}</h1>
                <p className="text-[16px] text-slate-500 dark:text-slate-400 font-medium transition-colors">{classInfo.description}</p>
            </div>

            {/* Tabs Selector */}
            <div className="flex items-center gap-10 border-b border-slate-200 dark:border-slate-700 mb-10 transition-colors">
                <button
                    onClick={() => { setActiveTab('students'); setSearchQuery(''); }}
                    className={`pb-4 text-[15px] font-bold transition-all relative ${activeTab === 'students' ? 'text-[#1D68E3]' : 'text-slate-400 dark:text-slate-500 hover:text-slate-600 dark:hover:text-slate-300'}`}
                >
                    Students
                    {activeTab === 'students' && <div className="absolute bottom-0 left-0 w-full h-[3px] bg-[#1D68E3] rounded-full"></div>}
                </button>
                <button
                    onClick={() => { setActiveTab('teachers'); setSearchQuery(''); }}
                    className={`pb-4 text-[15px] font-bold transition-all relative ${activeTab === 'teachers' ? 'text-[#1D68E3]' : 'text-slate-400 dark:text-slate-500 hover:text-slate-600 dark:hover:text-slate-300'}`}
                >
                    Teachers
                    {activeTab === 'teachers' && <div className="absolute bottom-0 left-0 w-full h-[3px] bg-[#1D68E3] rounded-full"></div>}
                </button>
            </div>

            {/* Stats Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-6 mb-10">
                {[
                    { label: 'Total Students', value: students.length },
                    { label: 'Faculty', value: classInfo.faculty },
                    { label: 'Semester', value: classInfo.semester },
                    { label: 'Total Teachers', value: teachers.length },
                ].map((stat, i) => (
                    <div key={i} className="bg-white dark:bg-slate-800 p-7 rounded-[24px] border border-slate-100 dark:border-slate-700 shadow-sm transition-colors">
                        <p className="text-[14px] font-bold text-slate-400 dark:text-slate-500 mb-3 transition-colors">{stat.label}</p>
                        <h3 className="text-[32px] font-black text-[#0F172A] dark:text-white tracking-tight leading-none transition-colors">{stat.value}</h3>
                    </div>
                ))}
            </div>

            {/* Main Content Area */}
            <div className="bg-white dark:bg-slate-800 rounded-[32px] border border-slate-100 dark:border-slate-700 shadow-sm overflow-hidden pb-8 transition-colors">

                <div className="p-8 flex flex-col md:flex-row md:items-center justify-between gap-6">
                    <h3 className="text-[20px] font-black text-[#0F172A] dark:text-white transition-colors">
                        {activeTab === 'students' ? 'Enrolled Students' : 'Class Teachers'}
                    </h3>

                    <div className="flex items-center gap-4">
                        <button
                            onClick={handleGenerateAccounts}
                            disabled={generating}
                            className="flex items-center gap-2 px-5 py-3 bg-[#1D68E3] text-white rounded-xl font-bold text-[14px] hover:bg-blue-600 transition-all shadow-md disabled:opacity-50"
                        >
                            <UserPlus className="h-4 w-4" />
                            {generating ? 'Generating...' : 'Generate Student Accounts'}
                        </button>
                        <div className="relative">
                            <Search className="absolute left-4 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400 dark:text-slate-500" />
                            <input
                                type="text"
                                placeholder={`Filter ${activeTab}...`}
                                value={searchQuery}
                                onChange={(e) => setSearchQuery(e.target.value)}
                                className="bg-[#F8FAFB] dark:bg-slate-900 border-none rounded-xl py-3 pl-11 pr-4 text-[14px] w-[280px] outline-none focus:ring-2 focus:ring-blue-500/10 dark:text-white transition-all transition-colors"
                            />
                        </div>
                    </div>
                </div>

                {/* Table */}
                <div className="overflow-x-auto">
                    <table className="w-full text-left">
                        <thead>
                            <tr className="border-t border-b border-slate-50 dark:border-slate-700 uppercase tracking-widest text-[11px] font-black text-slate-400 dark:text-slate-500 transition-colors">
                                <th className="px-8 py-5">Name</th>
                                <th className="px-8 py-5">ID / Department</th>
                                <th className="px-8 py-5">{activeTab === 'students' ? 'Enrollment Date' : 'Faculty Email'}</th>
                                <th className="px-8 py-5">Status</th>
                                <th className="px-8 py-5 text-right">Actions</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-slate-50 dark:divide-slate-700">
                            {filteredData.map((item) => (
                                <tr key={item._id} className="group hover:bg-slate-50/50 dark:hover:bg-slate-750/50 transition-colors">
                                    <td className="px-8 py-5">
                                        <div className="flex items-center gap-4">
                                            <Link
                                                to={`/admin/${activeTab}/${activeTab === 'students' ? item.studentId : item.teacherId}`}
                                                state={{ from: location.pathname }}
                                                className="hover:scale-110 transition-transform"
                                            >
                                                <img src={item.photo || 'https://via.placeholder.com/150'} alt="" className="w-11 h-11 rounded-full object-cover border-2 border-slate-100 dark:border-slate-700 shadow-sm transition-colors" />
                                            </Link>
                                            <div>
                                                <Link
                                                    to={`/admin/${activeTab}/${activeTab === 'students' ? item.studentId : item.teacherId}`}
                                                    state={{ from: location.pathname }}
                                                    className="text-[15px] font-bold text-[#0F172A] dark:text-white hover:text-[#1D68E3] transition-colors line-clamp-1"
                                                >
                                                    {item.name || 'Unknown User'}
                                                </Link>
                                                <p className="text-[12px] font-medium text-slate-400 dark:text-slate-500 transition-colors line-clamp-1">{item.email}</p>
                                            </div>
                                        </div>
                                    </td>
                                    <td className="px-8 py-5">
                                        <span className="text-[14px] font-bold text-slate-600 dark:text-slate-300 tracking-tight transition-colors">
                                            {activeTab === 'students' ? item.studentId : item.department}
                                        </span>
                                    </td>
                                    <td className="px-8 py-5">
                                        <span className="text-[14px] font-medium text-slate-500 dark:text-slate-400 transition-colors">
                                            {activeTab === 'students' ? new Date(item.createdAt).toLocaleDateString() : item.email}
                                        </span>
                                    </td>
                                    <td className="px-8 py-5">
                                        <span className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-[12px] font-black ${(item.accountStatus || 'active') === 'active' ? 'bg-emerald-50 dark:bg-emerald-500/10 text-emerald-600 dark:text-emerald-500' : 'bg-amber-50 dark:bg-amber-500/10 text-amber-600 dark:text-amber-500'} transition-colors`}>
                                            <div className={`h-1.5 w-1.5 rounded-full ${(item.accountStatus || 'active') === 'active' ? 'bg-emerald-500' : 'bg-amber-500'}`}></div>
                                            {(item.accountStatus || 'active').charAt(0).toUpperCase() + (item.accountStatus || 'active').slice(1)}
                                        </span>
                                    </td>
                                    <td className="px-8 py-5 text-right">
                                        <button className="p-2 text-slate-400 dark:text-slate-500 hover:bg-slate-100 dark:hover:bg-slate-700 rounded-lg transition-colors">
                                            <MoreVertical className="h-5 w-5" />
                                        </button>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </div>
        </div>
    );
};

export default AdminClassDetail;
