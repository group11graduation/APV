import Subject from '../models/Subject.js';
import Teacher from '../models/Teacher.js';
import Class from '../models/Class.js';

// @desc    Get all subjects
// @route   GET /api/admin/subjects
// @access  Private/Admin
export const getSubjects = async (req, res) => {
    try {
        const subjects = await Subject.find().populate('allocations.teacher', 'name email').sort({ createdAt: -1 });
        res.status(200).json({ success: true, count: subjects.length, data: subjects });
    } catch (error) {
        console.error('Error fetching subjects:', error);
        res.status(500).json({ success: false, message: 'Server Error' });
    }
};

// @desc    Get single subject
// @route   GET /api/admin/subjects/:id
// @access  Private/Admin
export const getSubject = async (req, res) => {
    try {
        const subject = await Subject.findById(req.params.id).populate('allocations.teacher', 'name email');
        if (!subject) return res.status(404).json({ success: false, message: 'Subject not found' });
        res.status(200).json({ success: true, data: subject });
    } catch (error) {
        console.error('Error fetching subject:', error);
        res.status(500).json({ success: false, message: 'Server Error' });
    }
};

// @desc    Create new subject
// @route   POST /api/admin/subjects
// @access  Private/Admin
export const createSubject = async (req, res) => {
    try {
        const subject = await Subject.create(req.body);
        const populated = await subject.populate('allocations.teacher', 'name email');
        res.status(201).json({ success: true, data: populated });
    } catch (error) {
        console.error('Error creating subject:', error);
        if (error.code === 11000) return res.status(400).json({ success: false, message: 'Subject code already exists' });
        res.status(500).json({ success: false, message: 'Server Error' });
    }
};

// @desc    Update subject
// @route   PUT /api/admin/subjects/:id
// @access  Private/Admin
export const updateSubject = async (req, res) => {
    try {
        const subject = await Subject.findByIdAndUpdate(req.params.id, req.body, {
            new: true, runValidators: true
        }).populate('allocations.teacher', 'name email');
        
        if (!subject) return res.status(404).json({ success: false, message: 'Subject not found' });
        res.status(200).json({ success: true, data: subject });
    } catch (error) {
        console.error('Error updating subject:', error);
        if (error.code === 11000) return res.status(400).json({ success: false, message: 'Subject code already exists' });
        res.status(500).json({ success: false, message: 'Server Error' });
    }
};

// @desc    Delete subject
// @route   DELETE /api/admin/subjects/:id
// @access  Private/Admin
export const deleteSubject = async (req, res) => {
    try {
        const subject = await Subject.findByIdAndDelete(req.params.id);
        if (!subject) return res.status(404).json({ success: false, message: 'Subject not found' });
        
        // Optionally, check for associated assignments to prevent orphaned data.
        
        res.status(200).json({ success: true, message: 'Subject deleted successfully' });
    } catch (error) {
        console.error('Error deleting subject:', error);
        res.status(500).json({ success: false, message: 'Server Error' });
    }
};
