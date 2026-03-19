import React, { useState, useEffect } from 'react';
import {
    BookOpen,
    Users,
    Clock,
    Calendar,
    ChevronRight,
    Trophy,
    Target,
    Layout
} from 'lucide-react';
import { useAuth } from '../../../context/AuthContext';

const StudentDashboard = () => {
    const { user } = useAuth();
    const [stats, setStats] = useState({
        completedProjects: 12,
        currentClasses: 4,
        averageSimilarity: "85%",
        attendance: "94%"
    });

    const activeProjects = [
        {
            title: "AI Neural Network implementation",
            class: "CS402 AI Fundamentals",
            dueDate: "Oct 28, 2023",
            status: "In Progress",
            progress: 65,
            color: "text-blue-600",
            bg: "bg-blue-50"
        },
        {
            title: "Database Optimization Project",
            class: "CS301 Advanced DB",
            dueDate: "Nov 02, 2023",
            status: "Pending",
            progress: 30,
            color: "text-purple-600",
            bg: "bg-purple-50"
        }
    ];

    const upcomingClasses = [
        { name: "Advanced Algorithms", time: "10:00 AM - 12:00 PM", room: "Lab 04", instructor: "Dr. Smith" },
        { name: "Network Security", time: "02:00 PM - 03:30 PM", room: "Room 102", instructor: "Prof. Alan" }
    ];

    return (
        <div className="p-8 max-w-[1600px] mx-auto space-y-8 font-sans bg-[#F8FAFB] min-h-screen">
            {/* Welcome Header */}
            <header className="flex justify-between items-end mb-4">
                <div>
                    <h1 className="text-[32px] font-black text-[#0F172A] tracking-tight mb-2">
                        Welcome back, {user?.name?.split(' ')[0] || 'Student'}! 👋
                    </h1>
                    <p className="text-slate-500 font-medium text-[16px]">Here's what's happening with your studies today.</p>
                </div>
                <div className="bg-white px-6 py-3 rounded-2xl border border-slate-200 shadow-sm flex items-center gap-3">
                    <Calendar className="h-5 w-5 text-[#1D68E3]" />
                    <span className="text-sm font-bold text-slate-700">{new Date().toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' })}</span>
                </div>
            </header>

            {/* Quick Stats */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                {[
                    { label: 'Current Classes', value: stats.currentClasses, icon: BookOpen, color: 'text-blue-600', bg: 'bg-blue-100' },
                    { label: 'Completed Projects', value: stats.completedProjects, icon: Trophy, color: 'text-amber-600', bg: 'bg-amber-100' },
                    { label: 'Avg. Similarity', value: stats.averageSimilarity, icon: Target, color: 'text-emerald-600', bg: 'bg-emerald-100' },
                    { label: 'Attendance', value: stats.attendance, icon: Clock, color: 'text-indigo-600', bg: 'bg-indigo-100' },
                ].map((stat, i) => (
                    <div key={i} className="bg-white p-6 rounded-[24px] border border-slate-100 shadow-sm flex items-center gap-5 hover:border-slate-200 transition-all group">
                        <div className={`w-14 h-14 rounded-2xl flex items-center justify-center ${stat.bg} ${stat.color}`}>
                            <stat.icon className="h-7 w-7" />
                        </div>
                        <div>
                            <p className="text-[13px] font-bold text-slate-400 uppercase tracking-widest mb-0.5">{stat.label}</p>
                            <h3 className="text-[24px] font-black text-[#0F172A] tracking-tight">{stat.value}</h3>
                        </div>
                    </div>
                ))}
            </div>

            <div className="grid grid-cols-1 xl:grid-cols-3 gap-8">
                {/* Active Projects */}
                <div className="xl:col-span-2 space-y-6">
                    <div className="flex items-center justify-between">
                        <h2 className="text-[22px] font-black text-[#0F172A]">Active Projects</h2>
                        <button className="text-[#1D68E3] text-sm font-bold hover:underline">View All Projects</button>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        {activeProjects.map((project, i) => (
                            <div key={i} className="bg-white p-7 rounded-[32px] border border-slate-100 shadow-sm hover:shadow-md transition-all group cursor-pointer">
                                <div className="flex justify-between items-start mb-6">
                                    <div className={`px-4 py-1.5 rounded-full text-[11px] font-black uppercase tracking-widest ${project.bg} ${project.color}`}>
                                        {project.status}
                                    </div>
                                    <span className="text-[12px] font-bold text-slate-400">{project.dueDate}</span>
                                </div>

                                <h3 className="text-[18px] font-extrabold text-[#0F172A] mb-2 group-hover:text-[#1D68E3] transition-colors line-clamp-1">{project.title}</h3>
                                <p className="text-[14px] font-medium text-slate-500 mb-6 flex items-center gap-2">
                                    <Layout className="h-4 w-4" /> {project.class}
                                </p>

                                <div className="space-y-2">
                                    <div className="flex justify-between text-[12px] font-bold">
                                        <span className="text-slate-400 uppercase tracking-wider">Progress</span>
                                        <span className="text-[#0F172A]">{project.progress}%</span>
                                    </div>
                                    <div className="w-full bg-slate-100 h-2 rounded-full overflow-hidden">
                                        <div
                                            className="bg-[#1D68E3] h-full rounded-full transition-all duration-1000"
                                            style={{ width: `${project.progress}%` }}
                                        ></div>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>

                {/* Schedule / Sidebar */}
                <div className="space-y-6">
                    <h2 className="text-[22px] font-black text-[#0F172A]">Today's Schedule</h2>
                    <div className="bg-white p-8 rounded-[32px] border border-slate-100 shadow-sm space-y-8">
                        {upcomingClasses.map((cls, i) => (
                            <div key={i} className="flex gap-5 group">
                                <div className="flex flex-col items-center">
                                    <div className="w-3 h-3 rounded-full bg-[#1D68E3] ring-4 ring-blue-50"></div>
                                    {i !== upcomingClasses.length - 1 && <div className="w-0.5 h-full bg-slate-100 my-1"></div>}
                                </div>
                                <div className="pb-4">
                                    <p className="text-[12px] font-black text-[#1D68E3] uppercase tracking-widest mb-1">{cls.time}</p>
                                    <h4 className="text-[16px] font-bold text-[#0F172A] mb-1">{cls.name}</h4>
                                    <p className="text-[13px] font-medium text-slate-500 flex items-center gap-2">
                                        <Users className="h-3.5 w-3.5" /> {cls.instructor} &bull; {cls.room}
                                    </p>
                                </div>
                            </div>
                        ))}
                        <button className="w-full py-4 bg-slate-50 text-slate-600 rounded-2xl font-bold text-sm hover:bg-slate-100 transition-all flex items-center justify-center gap-2">
                            View Full Schedule <ChevronRight className="h-4 w-4" />
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default StudentDashboard;
