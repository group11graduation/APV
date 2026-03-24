import React, { useState, useEffect, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import {
    ClipboardList, Plus, Trash2, ChevronRight,
    Calendar, Users, FileText, Loader2, X, Upload,
    CheckCircle2, Clock, BookOpen
} from 'lucide-react';
import teacherService from '../../../services/teacherService';

const BASE_URL = 'http://localhost:5000';

const Assignments = () => {
    const navigate = useNavigate();
    const [assignments, setAssignments] = useState([]);
    const [subjects, setSubjects] = useState([]);
    const [loading, setLoading] = useState(true);
    const [showModal, setShowModal] = useState(false);

    // Form state
    const [title, setTitle] = useState('');
    const [deadline, setDeadline] = useState('');
    const [selectedSubject, setSelectedSubject] = useState('');
    const [file, setFile] = useState(null);
    const [submitting, setSubmitting] = useState(false);
    const [dragOver, setDragOver] = useState(false);
    const fileRef = useRef();

    const fetchData = async () => {
        try {
            const [aRes, sRes] = await Promise.all([
                teacherService.getMyAssignments(),
                teacherService.getMySubjects()
            ]);
            if (aRes.success) setAssignments(aRes.data);
            if (sRes.success) setSubjects(sRes.data);
        } catch (err) {
            console.error(err);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => { fetchData(); }, []);

    const handleDrop = (e) => {
        e.preventDefault();
        setDragOver(false);
        const dropped = e.dataTransfer.files[0];
        if (dropped) setFile(dropped);
    };

    const handleCreate = async (e) => {
        e.preventDefault();
        if (!file) return alert('Please upload an assignment file.');
        if (!selectedSubject) return alert('Please select a subject to assign to.');
        setSubmitting(true);
        try {
            const formData = new FormData();
            formData.append('assignmentFile', file);
            formData.append('title', title);
            formData.append('deadline', deadline);
            formData.append('subject', selectedSubject);
            await teacherService.createAssignment(formData);
            setShowModal(false);
            resetForm();
            fetchData();
        } catch (err) {
            console.error(err);
            alert('Failed to create assignment.');
        } finally {
            setSubmitting(false);
        }
    };

    const resetForm = () => {
        setTitle(''); setDeadline(''); setSelectedSubject(''); setFile(null);
    };

    const handleDelete = async (id, e) => {
        e.stopPropagation();
        if (!confirm('Delete this assignment?')) return;
        try {
            await teacherService.deleteAssignment(id);
            setAssignments(prev => prev.filter(a => a._id !== id));
        } catch (err) {
            console.error(err);
        }
    };

    const formatDate = (d) => d ? new Date(d).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' }) : '—';
    const isPast = (d) => d && new Date(d) < new Date();

    if (loading) return (
        <div className="min-h-screen flex items-center justify-center bg-white dark:bg-[#0B1120]">
            <Loader2 className="h-10 w-10 text-[#1D68E3] animate-spin" />
        </div>
    );

    return (
        <div className="p-4 md:p-10 max-w-[1400px] mx-auto min-h-screen">
            {/* Header */}
            <header className="flex flex-col md:flex-row justify-between items-start md:items-center mb-8 md:mb-12 gap-4">
                <div>
                    <h1 className="text-2xl md:text-3xl font-black text-slate-800 dark:text-slate-100 mb-1 tracking-tight">
                        Assignments
                    </h1>
                    <p className="text-slate-500 text-sm font-medium">
                        Create and manage assignments for your classes.
                    </p>
                </div>
                <button
                    onClick={() => setShowModal(true)}
                    className="flex items-center gap-2 bg-[#1D68E3] text-white font-bold text-sm px-5 py-3 rounded-2xl hover:bg-blue-700 transition-all shadow-lg shadow-blue-500/20 hover:shadow-blue-500/40 hover:-translate-y-0.5"
                >
                    <Plus className="h-4 w-4" /> New Assignment
                </button>
            </header>

            {/* List */}
            {assignments.length === 0 ? (
                <div className="flex flex-col items-center justify-center py-24 bg-white dark:bg-[#0F172A] rounded-[32px] border border-dashed border-slate-200 dark:border-white/5">
                    <div className="bg-blue-500/10 p-5 rounded-full mb-4">
                        <ClipboardList className="h-10 w-10 text-blue-400" />
                    </div>
                    <h3 className="text-lg font-black text-slate-700 dark:text-slate-200 mb-1">No assignments yet</h3>
                    <p className="text-slate-500 text-sm mb-6">Create your first assignment to get started.</p>
                    <button
                        onClick={() => setShowModal(true)}
                        className="flex items-center gap-2 bg-[#1D68E3] text-white font-bold text-sm px-5 py-2.5 rounded-xl hover:bg-blue-700 transition-all"
                    >
                        <Plus className="h-4 w-4" /> New Assignment
                    </button>
                </div>
            ) : (
                <div className="grid grid-cols-1 gap-4">
                    {assignments.map((a) => (
                        <div
                            key={a._id}
                            onClick={() => navigate(`/teacher/assignments/${a._id}`)}
                            className="group bg-white dark:bg-[#0F172A] border border-slate-100 dark:border-white/5 rounded-[24px] p-6 flex flex-col md:flex-row md:items-center gap-4 hover:border-blue-500/30 hover:shadow-xl hover:shadow-blue-500/5 transition-all cursor-pointer"
                        >
                            {/* Icon */}
                            <div className="bg-blue-500/10 p-4 rounded-2xl self-start">
                                <FileText className="h-6 w-6 text-blue-400" />
                            </div>

                            {/* Info */}
                            <div className="flex-1 min-w-0">
                                <h3 className="font-black text-slate-800 dark:text-slate-100 text-base truncate mb-1">
                                    {a.title || a.originalFileName}
                                </h3>
                                <div className="flex flex-wrap gap-3 text-xs font-bold text-slate-500">
                                    {/* Subject */}
                                    <span className="flex items-center gap-1">
                                        <BookOpen className="h-3.5 w-3.5" />
                                        {a.subject ? a.subject.name : 'Unknown Subject'}
                                    </span>
                                    {/* Class */}
                                    <span className="flex items-center gap-1">
                                        <Users className="h-3.5 w-3.5" />
                                        {a.subject ? a.subject.classId : 'Unknown Class'}
                                    </span>
                                    {/* Deadline */}
                                    <span className={`flex items-center gap-1 ${isPast(a.deadline) ? 'text-rose-400' : 'text-slate-500'}`}>
                                        <Calendar className="h-3.5 w-3.5" />
                                        {a.deadline ? formatDate(a.deadline) : 'No deadline'}
                                    </span>
                                    {/* Submissions */}
                                    <span className="flex items-center gap-1 text-emerald-500">
                                        <CheckCircle2 className="h-3.5 w-3.5" />
                                        {a.submissionCount} submission{a.submissionCount !== 1 ? 's' : ''}
                                    </span>
                                </div>
                            </div>

                            {/* Badges */}
                            <div className="flex items-center gap-3">
                                <div className="flex gap-1.5">
                                    {a.subject && (
                                        <span className="text-[11px] font-black uppercase tracking-widest bg-blue-500/10 text-blue-400 px-2.5 py-1 rounded-full">
                                            {a.subject.code}
                                        </span>
                                    )}
                                </div>
                                <button
                                    onClick={(e) => handleDelete(a._id, e)}
                                    className="p-2 rounded-xl text-slate-400 hover:text-rose-500 hover:bg-rose-500/10 transition-all opacity-0 group-hover:opacity-100"
                                >
                                    <Trash2 className="h-4 w-4" />
                                </button>
                                <ChevronRight className="h-5 w-5 text-slate-300 dark:text-slate-600 group-hover:text-blue-400 group-hover:translate-x-1 transition-all" />
                            </div>
                        </div>
                    ))}
                </div>
            )}

            {/* Create Modal */}
            {showModal && (
                <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
                    <div className="absolute inset-0 bg-black/60 backdrop-blur-sm" onClick={() => { setShowModal(false); resetForm(); }} />
                    <div className="relative bg-white dark:bg-[#0F172A] rounded-[32px] border border-slate-100 dark:border-white/10 shadow-2xl w-full max-w-lg p-8 animate-in fade-in zoom-in-95 duration-200">
                        {/* Modal Header */}
                        <div className="flex justify-between items-center mb-6">
                            <div>
                                <h2 className="text-xl font-black text-slate-800 dark:text-slate-100">New Assignment</h2>
                                <p className="text-slate-500 text-xs font-medium mt-0.5">Upload your assignment file and select classes</p>
                            </div>
                            <button onClick={() => { setShowModal(false); resetForm(); }} className="p-2 rounded-xl hover:bg-slate-100 dark:hover:bg-white/5 text-slate-400 transition-all">
                                <X className="h-5 w-5" />
                            </button>
                        </div>

                        <form onSubmit={handleCreate} className="space-y-5">
                            {/* Optional Title */}
                            <div>
                                <label className="block text-xs font-black uppercase tracking-widest text-slate-500 mb-2">
                                    Title <span className="text-slate-400 normal-case tracking-normal font-medium">(optional)</span>
                                </label>
                                <input
                                    type="text"
                                    placeholder="e.g. Midterm Project, Week 5 Quiz..."
                                    value={title}
                                    onChange={e => setTitle(e.target.value)}
                                    className="w-full bg-white dark:bg-[#0B1120] border border-slate-200 dark:border-white/5 rounded-2xl px-4 py-3 text-sm font-bold text-black dark:text-white placeholder-slate-400 dark:placeholder-slate-600 outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-all"
                                />
                            </div>

                            {/* File Upload */}
                            <div>
                                <label className="block text-xs font-black uppercase tracking-widest text-slate-500 mb-2">
                                    Assignment File <span className="text-rose-400">*</span>
                                </label>
                                <div
                                    onDrop={handleDrop}
                                    onDragOver={e => { e.preventDefault(); setDragOver(true); }}
                                    onDragLeave={() => setDragOver(false)}
                                    onClick={() => fileRef.current.click()}
                                    className={`border-2 border-dashed rounded-2xl p-6 flex flex-col items-center justify-center cursor-pointer transition-all ${dragOver ? 'border-blue-500 bg-blue-500/5' : 'border-slate-200 dark:border-white/10 hover:border-blue-400 hover:bg-blue-500/5'}`}
                                >
                                    <input ref={fileRef} type="file" className="hidden" onChange={e => setFile(e.target.files[0])} />
                                    {file ? (
                                        <div className="flex items-center gap-3">
                                            <div className="bg-blue-500/10 p-2 rounded-xl"><FileText className="h-5 w-5 text-blue-400" /></div>
                                            <div>
                                                <p className="text-sm font-black text-slate-700 dark:text-slate-200">{file.name}</p>
                                                <p className="text-xs text-slate-400">{(file.size / 1024).toFixed(0)} KB</p>
                                            </div>
                                        </div>
                                    ) : (
                                        <>
                                            <Upload className="h-8 w-8 text-slate-300 dark:text-slate-600 mb-2" />
                                            <p className="text-sm font-bold text-slate-500">Drag & drop or click to upload</p>
                                            <p className="text-xs text-slate-400 mt-1">PDF, Word, Excel, ZIP — up to 50 MB</p>
                                        </>
                                    )}
                                </div>
                            </div>

                            {/* Subject Selector */}
                            <div>
                                <label className="block text-xs font-black uppercase tracking-widest text-slate-500 mb-2">
                                    Assign to Subject <span className="text-rose-400">*</span>
                                </label>
                                {subjects.length === 0 ? (
                                    <p className="text-slate-400 text-sm">No subjects found. An Admin must assign you to a subject.</p>
                                ) : (
                                    <select
                                        value={selectedSubject}
                                        onChange={e => setSelectedSubject(e.target.value)}
                                        className="w-full bg-white dark:bg-[#0B1120] border border-slate-200 dark:border-white/5 rounded-2xl px-4 py-3 text-sm font-bold text-black dark:text-white outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-all"
                                        required
                                    >
                                        <option value="">Select a Subject...</option>
                                        {subjects.map(s => (
                                            <option key={s._id} value={s._id}>
                                                {s.code} - {s.name} (Class {s.classId})
                                            </option>
                                        ))}
                                    </select>
                                )}
                            </div>

                            {/* Deadline */}
                            <div>
                                <label className="block text-xs font-black uppercase tracking-widest text-slate-500 mb-2">
                                    Deadline <span className="text-slate-400 normal-case tracking-normal font-medium">(optional)</span>
                                </label>
                                <input
                                    type="date"
                                    value={deadline}
                                    onChange={e => setDeadline(e.target.value)}
                                    className="w-full bg-white dark:bg-[#0B1120] border border-slate-200 dark:border-white/5 rounded-2xl px-4 py-3 text-sm font-bold text-black dark:text-white outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-all"
                                />
                            </div>

                            {/* Submit */}
                            <button
                                type="submit"
                                disabled={submitting}
                                className="w-full bg-[#1D68E3] text-white font-black text-sm py-3.5 rounded-2xl hover:bg-blue-700 transition-all shadow-lg shadow-blue-500/20 hover:shadow-blue-500/30 disabled:opacity-60 flex items-center justify-center gap-2"
                            >
                                {submitting ? <><Loader2 className="h-4 w-4 animate-spin" /> Creating...</> : <><Plus className="h-4 w-4" /> Create Assignment</>}
                            </button>
                        </form>
                    </div>
                </div>
            )}
        </div>
    );
};

export default Assignments;
