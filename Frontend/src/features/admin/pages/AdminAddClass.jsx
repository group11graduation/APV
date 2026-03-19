import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import {
    BookPlus, ArrowLeft, GraduationCap,
    BookOpen, Beaker, Code2, Users,
    Calendar, Clock, Layout, Check
} from 'lucide-react';

const AdminAddClass = () => {
    const navigate = useNavigate();

    return (
        <div className="p-10 max-w-[1200px] mx-auto font-sans bg-[#F8FAFB] min-h-screen">

            {/* Top Bar Area */}
            <div className="flex items-center justify-between mb-8">
                <button
                    onClick={() => navigate('/admin/classes')}
                    className="flex items-center gap-2 text-slate-500 hover:text-slate-800 font-bold transition-colors group"
                >
                    <ArrowLeft className="h-5 w-5 group-hover:-translate-x-1 transition-transform" />
                    Back to Directory
                </button>

                <div className="flex items-center gap-4">
                    <button
                        onClick={() => navigate('/admin/classes')}
                        className="px-6 py-3 text-slate-500 font-bold hover:text-slate-700 transition-colors"
                    >
                        Cancel
                    </button>
                    <button className="flex items-center gap-2 bg-[#1D68E3] text-white px-8 py-3.5 rounded-[12px] font-bold text-[15px] shadow-lg shadow-blue-500/25 hover:bg-blue-700 active:scale-[0.98] transition-all">
                        Register Course
                    </button>
                </div>
            </div>

            {/* Header Section */}
            <header className="mb-10">
                <h1 className="text-[32px] font-extrabold text-[#0F172A] tracking-tight mb-2">Register New Course</h1>
                <p className="text-[16px] text-slate-500 font-medium leading-relaxed">Fill in the details below to create a new academic course section.</p>
            </header>

            {/* Form Layout */}
            <div className="grid grid-cols-1 xl:grid-cols-3 gap-10">

                {/* Left Column: Form Details */}
                <div className="xl:col-span-2 space-y-8">

                    {/* Basic Information */}
                    <div className="bg-white rounded-[24px] border border-slate-200 shadow-sm p-8">
                        <h3 className="text-[13px] font-black text-[#1D68E3] uppercase tracking-[0.2em] mb-8">Basic Information</h3>

                        <div className="space-y-6">
                            <div>
                                <label className="block text-[14px] font-bold text-[#0F172A] mb-2.5">Course Name</label>
                                <input
                                    type="text"
                                    placeholder="e.g. Introduction to Artificial Intelligence"
                                    className="w-full bg-slate-50 border border-slate-200 rounded-[14px] py-4 px-5 text-[15px] focus:ring-2 focus:ring-blue-500/10 focus:border-blue-500 transition-all font-medium text-slate-700 outline-none"
                                />
                            </div>

                            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                <div>
                                    <label className="block text-[14px] font-bold text-[#0F172A] mb-2.5">Course Code</label>
                                    <input
                                        type="text"
                                        placeholder="e.g. CS440"
                                        className="w-full bg-slate-50 border border-slate-200 rounded-[14px] py-4 px-5 text-[15px] focus:ring-2 focus:ring-blue-500/10 focus:border-blue-500 transition-all font-medium text-slate-700 outline-none"
                                    />
                                </div>
                                <div>
                                    <label className="block text-[14px] font-bold text-[#0F172A] mb-2.5">Academic Category</label>
                                    <select className="w-full bg-slate-50 border border-slate-200 rounded-[14px] py-4 px-5 text-[15px] focus:ring-2 focus:ring-blue-500/10 focus:border-blue-500 transition-all font-medium text-slate-700 outline-none appearance-none cursor-pointer">
                                        <option value="ACADEMIC">Academic</option>
                                        <option value="LAB BASED">Lab Based</option>
                                        <option value="THEORY">Theory</option>
                                        <option value="WORKSHOP">Workshop</option>
                                        <option value="SEMINAR">Seminar</option>
                                    </select>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Faculty Assignment */}
                    <div className="bg-white rounded-[24px] border border-slate-200 shadow-sm p-8">
                        <h3 className="text-[13px] font-black text-[#1D68E3] uppercase tracking-[0.2em] mb-8">Faculty Assignment</h3>

                        <div className="space-y-6">
                            <div>
                                <label className="block text-[14px] font-bold text-[#0F172A] mb-2.5">Department / Faculty</label>
                                <select className="w-full bg-slate-50 border border-slate-200 rounded-[14px] py-4 px-5 text-[15px] focus:ring-2 focus:ring-blue-500/10 focus:border-blue-500 transition-all font-medium text-slate-700 outline-none appearance-none cursor-pointer">
                                    <option value="">Select Department</option>
                                    <option value="computing">Faculty of Computing</option>
                                    <option value="engineering">Faculty of Engineering</option>
                                    <option value="business">Faculty of Business</option>
                                    <option value="science">Faculty of Social Science</option>
                                </select>
                            </div>

                            <div>
                                <label className="block text-[14px] font-bold text-[#0F172A] mb-2.5">Primary Lecturer</label>
                                <select className="w-full bg-slate-50 border border-slate-200 rounded-[14px] py-4 px-5 text-[15px] focus:ring-2 focus:ring-blue-500/10 focus:border-blue-500 transition-all font-medium text-slate-700 outline-none appearance-none cursor-pointer">
                                    <option value="">Select Lecturer</option>
                                    <option value="TR-8821">Abdi Mansur (TR-8821)</option>
                                    <option value="TR-4432">Filsan Duale (TR-4432)</option>
                                    <option value="TR-9901">Mohamed Hassan (TR-9901)</option>
                                </select>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Right Column: Schedule & Preview */}
                <div className="space-y-8">

                    {/* Schedule Timing */}
                    <div className="bg-white rounded-[24px] border border-slate-200 shadow-sm p-8">
                        <h3 className="text-[13px] font-black text-[#1D68E3] uppercase tracking-[0.2em] mb-8">Schedule Details</h3>

                        <div className="space-y-6">
                            <div>
                                <label className="block text-[14px] font-bold text-[#0F172A] mb-2.5">Batch / Year</label>
                                <input
                                    type="text"
                                    placeholder="e.g. Year 3, Semester 1"
                                    className="w-full bg-slate-50 border border-slate-200 rounded-[14px] py-4 px-5 text-[15px] focus:ring-2 focus:ring-blue-500/10 focus:border-blue-500 transition-all font-medium text-slate-700 outline-none"
                                />
                            </div>

                            <div className="p-5 bg-blue-50 rounded-[16px] border border-blue-100 flex items-start gap-4">
                                <div className="p-2.5 bg-white rounded-xl shadow-sm">
                                    <Calendar className="h-5 w-5 text-[#1D68E3]" />
                                </div>
                                <div>
                                    <p className="text-[14px] font-bold text-[#0F172A] mb-1">Weekly Schedule</p>
                                    <p className="text-[12px] font-medium text-slate-500 leading-relaxed">
                                        Faculty will be notified once the course is scheduled in the calendar.
                                    </p>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Course Summary Card Preview */}
                    <div className="bg-[#1E293B] rounded-[24px] p-8 text-white relative overflow-hidden shadow-xl shadow-slate-200/50">
                        {/* Abstract background icon */}
                        <Layout className="absolute right-[-20px] top-[-20px] h-40 w-40 text-white/5 rotate-12" />

                        <div className="relative z-10">
                            <span className="inline-block px-3 py-1 bg-white/10 backdrop-blur-md rounded-[6px] text-[10px] font-black uppercase tracking-widest mb-4">
                                Preview
                            </span>
                            <h2 className="text-[32px] font-black tracking-tighter mb-8 leading-none">COURSE<br />PREVIEW</h2>

                            <div className="space-y-4">
                                <div className="flex items-center gap-3">
                                    <div className="h-2 w-2 rounded-full bg-emerald-400"></div>
                                    <p className="text-[13px] font-bold text-slate-300">Ready for registration</p>
                                </div>
                                <div className="flex items-center gap-3">
                                    <div className="h-2 w-2 rounded-full bg-blue-400"></div>
                                    <p className="text-[13px] font-bold text-slate-300">Auto-ID generation active</p>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>

            </div>
        </div>
    );
};

export default AdminAddClass;
