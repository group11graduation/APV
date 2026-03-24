import Class from '../models/Class.js';
import Student from '../models/Student.js';
import Teacher from '../models/Teacher.js';
import User from '../../auth/models/User.js';

// ... existing code ...

// @desc    Generate User accounts for all students in a class
// @route   POST /api/admin/classes/:code/generate-accounts
// @access  Private/Admin
export const generateStudentAccounts = async (req, res) => {
    try {
        const classCode = req.params.code.toUpperCase();
        const students = await Student.find({ classId: classCode });

        if (students.length === 0) {
            return res.status(404).json({
                success: false,
                message: 'No students found in this class'
            });
        }

        let createdCount = 0;
        let skippedCount = 0;

        for (const student of students) {
            // Check if user already exists (by systemId or email)
            const existingUser = await User.findOne({
                $or: [
                    { systemId: student.studentId },
                    { email: student.email }
                ]
            });

            if (existingUser) {
                // If student doesn't have userId linked but user exists, link them
                if (!student.userId) {
                    student.userId = existingUser._id;
                    await student.save();
                }
                skippedCount++;
                continue;
            }

            // Create new User account
            const defaultPasscode = student.passcode || Math.floor(100000 + Math.random() * 900000).toString();

            const user = await User.create({
                systemId: student.studentId,
                email: student.email,
                passcode: defaultPasscode,
                role: 'student'
            });

            // Update Student record
            student.userId = user._id;
            student.passcode = defaultPasscode;
            await student.save();

            createdCount++;
        }

        res.status(200).json({
            success: true,
            message: `Account generation complete. Created: ${createdCount}, Skipped: ${skippedCount}`,
            data: { createdCount, skippedCount }
        });

    } catch (error) {
        console.error(error);
        res.status(500).json({
            success: false,
            message: 'Server Error'
        });
    }
};


// @desc    Get all classes with student counts
// @route   GET /api/admin/classes
// @access  Private/Admin
export const getClasses = async (req, res) => {
    try {
        const classes = await Class.find().lean();

        // Populate the dynamic student count for each class based on the Students collection
        const classesWithCounts = await Promise.all(classes.map(async (cls) => {
            const studentCount = await Student.countDocuments({ classId: cls.code });
            return {
                ...cls,
                students: studentCount
            };
        }));

        res.status(200).json({
            success: true,
            count: classesWithCounts.length,
            data: classesWithCounts
        });
    } catch (error) {
        console.error(error);
        res.status(500).json({
            success: false,
            message: 'Server Error'
        });
    }
};

// @desc    Get single class along with naturally populated Student records
// @route   GET /api/admin/classes/:code
// @access  Private/Admin
export const getClass = async (req, res) => {
    try {
        const classObj = await Class.findOne({ code: req.params.code.toUpperCase() }).lean();

        if (!classObj) {
            return res.status(404).json({
                success: false,
                message: `Class not found with code of ${req.params.code}`
            });
        }

        // Search the Students table for anyone whose classId matches this class
        const enrolledStudents = await Student.find({ classId: classObj.code }).lean();

        // Find all teachers who have this class in their assignedClasses array
        const assignedTeachers = await Teacher.find({ assignedClasses: classObj.code })
            .populate('userId', 'email role systemId')
            .lean();

        res.status(200).json({
            success: true,
            data: {
                ...classObj,
                enrolledStudents,
                assignedTeachers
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

// @desc    Create new class
// @route   POST /api/admin/classes
// @access  Private/Admin
export const createClass = async (req, res) => {
    try {
        const newClass = await Class.create(req.body);

        res.status(201).json({
            success: true,
            data: newClass
        });
    } catch (error) {
        console.error(error);
        res.status(500).json({
            success: false,
            message: error.code === 11000 ? 'Class code already exists' : 'Server Error'
        });
    }
};
