import Teacher from '../models/Teacher.js';
import User from '../../auth/models/User.js';
import Class from '../models/Class.js';
import Student from '../models/Student.js';

// @desc    Get all teachers (Admin View)
// @route   GET /api/admin/teachers
// @access  Private/Admin
export const getTeachers = async (req, res) => {
    try {
        const teachers = await Teacher.find().populate('userId', 'email role systemId');
        res.status(200).json({
            success: true,
            count: teachers.length,
            data: teachers
        });
    } catch (error) {
        console.error(error);
        res.status(500).json({
            success: false,
            message: 'Server Error'
        });
    }
};

// @desc    Get single teacher (Admin View)
// @route   GET /api/admin/teachers/:id
// @access  Private/Admin
export const getTeacher = async (req, res) => {
    try {
        const teacher = await Teacher.findOne({ teacherId: req.params.id }).populate('userId', 'email role systemId');

        if (!teacher) {
            return res.status(404).json({
                success: false,
                message: 'Teacher not found'
            });
        }

        // Enrich with class metadata
        const enrichedClasses = await Promise.all((teacher.assignedClasses || []).map(async (code) => {
            const cls = await Class.findOne({ code });
            const studentCount = await Student.countDocuments({ classId: code });

            return {
                code: code,
                title: cls ? cls.title : 'Unknown Class',
                faculty: cls ? cls.faculty : 'N/A',
                students: studentCount,
                timing: cls ? cls.timing : 'N/A',
                avatars: ['bg-blue-500', 'bg-slate-300'], // Placeholders
                moreStudents: studentCount > 2 ? `+${studentCount - 2}` : ''
            };
        }));

        const data = teacher.toObject();
        data.classes = enrichedClasses;

        res.status(200).json({
            success: true,
            data
        });
    } catch (error) {
        console.error(error);
        res.status(500).json({
            success: false,
            message: 'Server Error'
        });
    }
};

// @desc    Assign classes to teacher
// @route   PATCH /api/admin/teachers/:id/classes
// @access  Private/Admin
export const assignClasses = async (req, res) => {
    try {
        const { id } = req.params;
        const { classes } = req.body;

        const teacher = await Teacher.findOne({ teacherId: id });
        if (!teacher) {
            return res.status(404).json({
                success: false,
                message: 'Teacher not found'
            });
        }

        teacher.assignedClasses = classes;
        await teacher.save();

        res.status(200).json({
            success: true,
            data: teacher
        });
    } catch (error) {
        console.error(error);
        res.status(500).json({
            success: false,
            message: 'Server Error'
        });
    }
};

// @desc    Register new teacher (Admin Action)
// @route   POST /api/admin/teachers
// @access  Private/Admin
export const registerTeacher = async (req, res) => {
    try {
        let {
            teacherId, name, email, password, passcode,
            photo, department, skills, phone
        } = req.body;

        // Ensure 6-digit passcode is generated if not provided
        if (!passcode) {
            passcode = Math.floor(100000 + Math.random() * 900000).toString();
        }
        if (!password) {
            password = passcode;
        }

        // 1. Check if user already exists
        const userExists = await User.findOne({ $or: [{ email }, { systemId: teacherId }] });
        if (userExists) {
            return res.status(400).json({
                success: false,
                message: 'User with this email or ID already exists'
            });
        }

        // 2. Create User account
        const user = await User.create({
            systemId: teacherId,
            email,
            passcode,
            role: 'teacher'
        });

        // 3. Create Teacher profile
        const teacher = await Teacher.create({
            userId: user._id,
            teacherId,
            name,
            email,
            passcode,
            photo,
            department,
            skills,
            phone
        });

        res.status(201).json({
            success: true,
            data: teacher
        });
    } catch (error) {
        console.error(error);
        res.status(500).json({
            success: false,
            message: 'Server Error'
        });
    }
};

// @desc    Update teacher (Admin Action)
// @route   PUT /api/admin/teachers/:id
// @access  Private/Admin
export const updateTeacher = async (req, res) => {
    try {
        let teacher = await Teacher.findOne({ teacherId: req.params.id });

        if (!teacher) {
            return res.status(404).json({
                success: false,
                message: 'Teacher not found'
            });
        }

        teacher = await Teacher.findOneAndUpdate({ teacherId: req.params.id }, req.body, {
            new: true,
            runValidators: true
        });

        res.status(200).json({
            success: true,
            data: teacher
        });
    } catch (error) {
        console.error(error);
        res.status(500).json({
            success: false,
            message: 'Server Error'
        });
    }
};

// @desc    Delete teacher (Admin Action)
// @route   DELETE /api/admin/teachers/:id
// @access  Private/Admin
export const deleteTeacher = async (req, res) => {
    try {
        const teacher = await Teacher.findOne({ teacherId: req.params.id });

        if (!teacher) {
            return res.status(404).json({
                success: false,
                message: 'Teacher not found'
            });
        }

        // Delete associated user
        await User.findByIdAndDelete(teacher.userId);

        // Delete teacher profile
        await teacher.deleteOne();

        res.status(200).json({
            success: true,
            data: {}
        });
    } catch (error) {
        console.error(error);
        res.status(500).json({
            success: false,
            message: 'Server Error'
        });
    }
};

// @desc    Generate random 6-digit passcode for teacher (Admin Action)
// @route   PATCH /api/admin/teachers/:id/passcode
// @access  Private/Admin
export const generatePasscode = async (req, res) => {
    try {
        const teacher = await Teacher.findOne({ teacherId: req.params.id });

        if (!teacher) {
            return res.status(404).json({
                success: false,
                message: 'Teacher not found'
            });
        }

        const newPasscode = Math.floor(100000 + Math.random() * 900000).toString();

        // Update Teacher profile
        teacher.passcode = newPasscode;
        await teacher.save();

        // Synchronize with User account for login
        const user = await User.findById(teacher.userId);
        if (user) {
            user.passcode = newPasscode;
            await user.save();
        }

        res.status(200).json({
            success: true,
            data: teacher
        });
    } catch (error) {
        console.error(error);
        res.status(500).json({
            success: false,
            message: 'Server Error'
        });
    }
};

// @desc    Toggle admin status for a teacher
// @route   PATCH /api/admin/teachers/:id/toggle-admin
// @access  Private/Admin
export const toggleAdminStatus = async (req, res) => {
    try {
        const teacher = await Teacher.findOne({ teacherId: req.params.id });

        if (!teacher) {
            return res.status(404).json({
                success: false,
                message: 'Teacher not found'
            });
        }

        const user = await User.findById(teacher.userId);
        if (!user) {
            return res.status(404).json({
                success: false,
                message: 'Associated user account not found'
            });
        }

        // Toggle 'admin' role in the roles array
        const hasAdmin = (user.roles || []).includes('admin');
        if (hasAdmin) {
            user.roles = (user.roles || []).filter(r => r !== 'admin');
        } else {
            if (!user.roles) user.roles = [user.role];
            if (!user.roles.includes('admin')) {
                user.roles.push('admin');
            }
        }

        // Ensure primary 'role' field is updated
        user.role = user.roles && user.roles.length > 0 ? user.roles[0] : 'teacher';
        
        await user.save();

        res.status(200).json({
            success: true,
            message: hasAdmin ? 'Admin status revoked' : 'Admin status granted',
            data: {
                roles: user.roles,
                isAdmin: user.roles.includes('admin')
            }
        });
    } catch (error) {
        console.error(error);
        res.status(500).json({
            success: false,
            message: 'Server Error'
        });
    }
};
