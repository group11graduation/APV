import Student from '../models/Student.js';
import User from '../../auth/models/User.js';

// @desc    Get all students (Admin View)
// @route   GET /api/admin/students
// @access  Private/Admin
export const getStudents = async (req, res) => {
    try {
        const students = await Student.find().populate('userId', 'email role systemId');
        res.status(200).json({
            success: true,
            count: students.length,
            data: students
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: 'Server Error'
        });
    }
};

// @desc    Get single student (Admin View)
// @route   GET /api/admin/students/:id
// @access  Private/Admin
export const getStudent = async (req, res) => {
    try {
        const student = await Student.findOne({ studentId: req.params.id }).populate('userId', 'email role systemId');

        if (!student) {
            return res.status(404).json({
                success: false,
                message: 'Student not found'
            });
        }

        res.status(200).json({
            success: true,
            data: student
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: 'Server Error'
        });
    }
};

// @desc    Register new student (Admin Action)
// @route   POST /api/admin/students
// @access  Private/Admin
export const registerStudent = async (req, res) => {
    try {
        const {
            studentId, name, email, passcode,
            photo, personalInfo, parentDetails,
            educationalBackground, academicInfo, classId
        } = req.body;

        // 1. Check if user already exists
        const userExists = await User.findOne({ $or: [{ email }, { systemId: studentId }] });
        if (userExists) {
            return res.status(400).json({
                success: false,
                message: 'User with this email or ID already exists'
            });
        }

        // 2. Create User account
        const user = await User.create({
            systemId: studentId,
            email,
            passcode,
            role: 'student'
        });

        // 3. Create Student profile under Admin management
        const student = await Student.create({
            userId: user._id,
            studentId,
            name,
            passcode,
            photo,
            personalInfo,
            parentDetails,
            educationalBackground,
            academicInfo,
            classId
        });

        res.status(201).json({
            success: true,
            data: student
        });
    } catch (error) {
        console.error(error);
        res.status(500).json({
            success: false,
            message: 'Server Error'
        });
    }
};

// @desc    Update student (Admin Action)
// @route   PUT /api/admin/students/:id
// @access  Private/Admin
export const updateStudent = async (req, res) => {
    try {
        const { email, ...updateData } = req.body;
        let student = await Student.findOne({ studentId: req.params.id });

        if (!student) {
            return res.status(404).json({
                success: false,
                message: 'Student not found'
            });
        }

        // 1. Update Student profile
        student = await Student.findOneAndUpdate({ studentId: req.params.id }, req.body, {
            new: true,
            runValidators: true
        }).populate('userId', 'email role systemId');

        // 2. Synchronize email with User account if updated
        if (email && student.userId) {
            // Using student.userId._id because it was populated above
            await User.findByIdAndUpdate(student.userId._id, { email });
        }

        res.status(200).json({
            success: true,
            data: student
        });
    } catch (error) {
        console.error('Update Error:', error);
        res.status(500).json({
            success: false,
            message: 'Server Error'
        });
    }
};

// @desc    Delete student (Admin Action)
// @route   DELETE /api/admin/students/:id
// @access  Private/Admin
export const deleteStudent = async (req, res) => {
    try {
        const student = await Student.findOne({ studentId: req.params.id });

        if (!student) {
            return res.status(404).json({
                success: false,
                message: 'Student not found'
            });
        }

        // Delete associated user
        await User.findByIdAndDelete(student.userId);

        // Delete student profile
        await student.deleteOne();

        res.status(200).json({
            success: true,
            data: {}
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: 'Server Error'
        });
    }
};
// @desc    Generate random 6-digit passcode for student (Admin Action)
// @route   PATCH /api/admin/students/:id/passcode
// @access  Private/Admin
export const generatePasscode = async (req, res) => {
    try {
        const student = await Student.findOne({ studentId: req.params.id });

        if (!student) {
            return res.status(404).json({
                success: false,
                message: 'Student not found'
            });
        }

        // Generate a random 6-digit passcode (not sequential)
        const newPasscode = Math.floor(100000 + Math.random() * 900000).toString();

        // Update Student profile
        student.passcode = newPasscode;
        await student.save();

        // Synchronize with User account for login
        const user = await User.findById(student.userId);
        if (user) {
            user.passcode = newPasscode;
            await user.save();
        }

        res.status(200).json({
            success: true,
            data: student
        });
    } catch (error) {
        console.error(error);
        res.status(500).json({
            success: false,
            message: 'Server Error'
        });
    }
};
