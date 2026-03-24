import Teacher from '../../admin/models/Teacher.js';
import Class from '../../admin/models/Class.js';
import Student from '../../admin/models/Student.js';
import ProjectAssignment from '../../admin/models/ProjectAssignment.js';

// @desc    Get teacher dashboard stats
// @route   GET /api/teacher/dashboard/stats
// @access  Private/Teacher
export const getDashboardStats = async (req, res) => {
    try {
        const userId = req.user.id;
        const teacher = await Teacher.findOne({ userId });

        if (!teacher) {
            return res.status(404).json({
                success: false,
                message: 'Teacher profile not found'
            });
        }

        const assignedClassCodes = teacher.assignedClasses || [];

        // Enrich classes
        const classes = await Promise.all(assignedClassCodes.map(async (code) => {
            const cls = await Class.findOne({ code });
            const studentCount = await Student.countDocuments({ classId: code });
            return {
                code: code,
                title: cls ? cls.title : 'Unknown Class',
                section: cls ? cls.section || 'A' : 'A',
                students: studentCount,
                pending: Math.floor(Math.random() * 5), // Mock pending data
                active: true
            };
        }));

        res.status(200).json({
            success: true,
            data: {
                totalProjectsReviewed: 128, // Mocked for now
                pendingReviews: 14, // Mocked for now
                similarityAlerts: 3, // Mocked for now
                activeClasses: classes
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

// @desc    Get teacher's assigned classes
// @route   GET /api/teacher/classes
// @access  Private/Teacher
export const getMyClasses = async (req, res) => {
    try {
        const userId = req.user.id;
        const teacher = await Teacher.findOne({ userId });

        if (!teacher) {
            return res.status(404).json({
                success: false,
                message: 'Teacher profile not found'
            });
        }

        const assignedClassCodes = teacher.assignedClasses || [];

        // Fetch class documents and add student counts
        const classes = await Promise.all(assignedClassCodes.map(async (code) => {
            const cls = await Class.findOne({ code });
            const studentCount = await Student.countDocuments({ classId: code });

            return {
                code: code,
                title: cls ? cls.title : 'Unknown Class',
                faculty: cls ? cls.faculty : 'N/A',
                students: studentCount,
                timing: cls ? cls.timing : 'N/A'
            };
        }));

        res.status(200).json({
            success: true,
            count: classes.length,
            data: classes
        });

    } catch (error) {
        console.error(error);
        res.status(500).json({
            success: false,
            message: 'Server Error'
        });
    }
};

// @desc    Get details of a specific assigned class
// @route   GET /api/teacher/classes/:id
// @access  Private/Teacher
export const getClassDetails = async (req, res) => {
    try {
        const userId = req.user.id;
        const classCode = req.params.id.toUpperCase();

        // Verify the teacher is assigned to this class
        const teacher = await Teacher.findOne({ userId });
        if (!teacher || !teacher.assignedClasses.includes(classCode)) {
            return res.status(403).json({
                success: false,
                message: 'Not authorized to access this class'
            });
        }

        const cls = await Class.findOne({ code: classCode });
        if (!cls) {
            return res.status(404).json({
                success: false,
                message: 'Class not found'
            });
        }

        const studentCount = await Student.countDocuments({ classId: classCode });

        res.status(200).json({
            success: true,
            data: {
                ...cls.toObject(),
                studentCount,
                projectsSubmitted: Math.floor(studentCount * 0.8), // Placeholder
                similarityAlerts: Math.floor(Math.random() * 5)    // Placeholder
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

// @desc    Get students for a specific assigned class
// @route   GET /api/teacher/classes/:id/students
// @access  Private/Teacher
export const getClassStudents = async (req, res) => {
    try {
        const userId = req.user.id;
        const classCode = req.params.id.toUpperCase();

        // Verify the teacher is assigned to this class
        const teacher = await Teacher.findOne({ userId });
        if (!teacher || !teacher.assignedClasses.includes(classCode)) {
            return res.status(403).json({
                success: false,
                message: 'Not authorized to access this class'
            });
        }

        // Fetch students
        const students = await Student.find({ classId: classCode }).populate('userId', 'email');

        // Fetch group assignments for this class
        const assignments = await ProjectAssignment.find({ classCode });

        // Transform data for frontend
        const formattedStudents = students.map(student => {
            // Find if student is in any group
            const studentAssignment = assignments.find(a => 
                a.members.some(memberId => memberId.toString() === student._id.toString())
            );

            return {
                id: student.studentId,
                name: student.name,
                email: student.userId ? student.userId.email : student.email,
                photo: student.photo,
                status: student.status === 'Active' ? 'Active' : 'Inactive',
                attendance: Math.floor(Math.random() * 40) + 60, // Placeholder
                group: studentAssignment 
                    ? (studentAssignment.type === 'individual' ? 'INDIVIDUAL' : `GROUP ${studentAssignment.assignmentNumber}`)
                    : 'UNASSIGNED',
                avatarColor: ['bg-orange-200', 'bg-teal-200', 'bg-slate-200', 'bg-blue-200', 'bg-purple-200'][Math.floor(Math.random() * 5)]
            };
        });

        res.status(200).json({
            success: true,
            count: formattedStudents.length,
            data: formattedStudents
        });

    } catch (error) {
        console.error(error);
        res.status(500).json({
            success: false,
            message: 'Server Error'
        });
    }
};

// @desc    Generate student groups for a class
// @route   POST /api/teacher/classes/:id/groups/generate
// @access  Private/Teacher
export const generateGroups = async (req, res) => {
    try {
        const userId = req.user.id;
        const classCode = req.params.id.toUpperCase();
        const { groupSize, type } = req.body; // groupSize is number of students per group

        // 1. Verify teacher
        const teacher = await Teacher.findOne({ userId });
        if (!teacher || !teacher.assignedClasses.includes(classCode)) {
            return res.status(403).json({ success: false, message: 'Unauthorized' });
        }

        // 2. Clear existing assignments for this class
        await ProjectAssignment.deleteMany({ classCode });

        // 3. Get students
        const students = await Student.find({ classId: classCode });
        if (students.length === 0) {
            return res.status(400).json({ success: false, message: 'No students found in this class' });
        }

        // 4. Shuffle students
        const shuffled = [...students].sort(() => 0.5 - Math.random());

        // 5. Generate groups
        const groupsToCreate = [];

        if (type === 'individual') {
            shuffled.forEach((student, index) => {
                groupsToCreate.push({
                    classCode,
                    assignmentNumber: index + 1,
                    type: 'individual',
                    title: `${student.name}'s Project`,
                    members: [student._id],
                    status: 'DRAFT'
                });
            });
        } else {
            const size = parseInt(groupSize) || 4;
            for (let i = 0; i < shuffled.length; i += size) {
                const chunk = shuffled.slice(i, i + size);
                groupsToCreate.push({
                    classCode,
                    assignmentNumber: Math.floor(i / size) + 1,
                    type: 'group',
                    title: 'New Group Project',
                    members: chunk.map(s => s._id),
                    status: 'DRAFT'
                });
            }
        }

        const createdAssignments = await ProjectAssignment.insertMany(groupsToCreate);

        res.status(201).json({
            success: true,
            count: createdAssignments.length,
            data: createdAssignments
        });

    } catch (error) {
        console.error(error);
        res.status(500).json({ success: false, message: 'Server Error' });
    }
};

// @desc    Get groups for a class
// @route   GET /api/teacher/classes/:id/groups
// @access  Private/Teacher
export const getGroupsByClass = async (req, res) => {
    try {
        const userId = req.user.id;
        const classCode = req.params.id.toUpperCase();

        const assignments = await ProjectAssignment.find({ classCode })
            .populate({
                path: 'members',
                select: 'name studentId photo'
            })
            .sort('assignmentNumber');

        res.status(200).json({
            success: true,
            count: assignments.length,
            data: assignments
        });

    } catch (error) {
        console.error(error);
        res.status(500).json({ success: false, message: 'Server Error' });
    }
};

// @desc    Get all groups for all assigned classes of a teacher
// @route   GET /api/teacher/groups
// @access  Private/Teacher
export const getAllGroups = async (req, res) => {
    try {
        const userId = req.user.id;
        const teacher = await Teacher.findOne({ userId });

        if (!teacher) {
            return res.status(404).json({
                success: false,
                message: 'Teacher profile not found'
            });
        }

        const assignedClassCodes = teacher.assignedClasses || [];

        // Fetch all classes to get their titles
        const classesInfo = await Class.find({ code: { $in: assignedClassCodes.map(code => code.toUpperCase()) } });

        // Fetch all assignments for these classes
        const allAssignments = await ProjectAssignment.find({
            classCode: { $in: assignedClassCodes.map(code => code.toUpperCase()) }
        })
            .populate({
                path: 'members',
                select: 'name studentId photo'
            })
            .sort('classCode assignmentNumber');

        // Structure the results: each class with its respective assignments
        const structuredData = assignedClassCodes.map(code => {
            const normalizedCode = code.toUpperCase();
            const cls = classesInfo.find(c => c.code === normalizedCode);
            return {
                code: normalizedCode,
                title: cls ? cls.title : 'Unknown Class',
                semester: cls ? cls.semester : 'Semester 1',
                projects: allAssignments.filter(a => a.classCode === normalizedCode)
            };
        });

        res.status(200).json({
            success: true,
            data: structuredData
        });

    } catch (error) {
        console.error(error);
        res.status(500).json({
            success: false,
            message: 'Server Error'
        });
    }
};

// @desc    Get single group details
// @route   GET /api/teacher/groups/:id
// @access  Private/Teacher
export const getGroupDetails = async (req, res) => {
    try {
        const userId = req.user.id;
        const teacher = await Teacher.findOne({ userId });

        if (!teacher) {
            return res.status(404).json({ success: false, message: 'Teacher profile not found' });
        }

        const assignment = await ProjectAssignment.findById(req.params.id)
            .populate({
                path: 'members',
                select: 'name studentId photo'
            });

        if (!assignment) {
            return res.status(404).json({ success: false, message: 'Assignment not found' });
        }

        // Verify teacher has access to this class
        if (!teacher.assignedClasses.includes(assignment.classCode)) {
            return res.status(403).json({ success: false, message: 'Not authorized for this class' });
        }

        const cls = await Class.findOne({ code: assignment.classCode });

        res.status(200).json({
            success: true,
            data: {
                ...assignment.toObject(),
                classInfo: cls ? { title: cls.title, code: cls.code } : { title: 'Unknown', code: assignment.classCode }
            }
        });

    } catch (error) {
        console.error(error);
        res.status(500).json({ success: false, message: 'Server Error' });
    }
};

// @desc    Get teacher's assigned subjects
// @route   GET /api/teacher/subjects
// @access  Private/Teacher
export const getMySubjects = async (req, res) => {
    try {
        const userId = req.user.id;
        const teacher = await Teacher.findOne({ userId });

        if (!teacher) {
            return res.status(404).json({ success: false, message: 'Teacher profile not found' });
        }

        // We imported Subject implicitly or we need to ensure it's imported at the top
        // Wait, I will add the import at the top in another chunk.
        // Find subjects where this teacher is in the allocations array
        const { default: Subject } = await import('../../admin/models/Subject.js');
        const subjects = await Subject.find({
            'allocations.teacher': teacher._id
        });

        // Format the return data so the teacher sees the class specific subject
        let formattedSubjects = [];
        subjects.forEach(sub => {
            const myAllocations = sub.allocations.filter(a => a.teacher.toString() === teacher._id.toString());
            myAllocations.forEach(alloc => {
                formattedSubjects.push({
                    _id: sub._id,
                    name: sub.name,
                    code: sub.code,
                    classId: alloc.classId
                });
            });
        });

        res.status(200).json({
            success: true,
            count: formattedSubjects.length,
            data: formattedSubjects
        });
    } catch (error) {
        console.error(error);
        res.status(500).json({ success: false, message: 'Server Error' });
    }
};

