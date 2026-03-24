import Student from '../../admin/models/Student.js';
import Class from '../../admin/models/Class.js';
import ProjectAssignment from '../../admin/models/ProjectAssignment.js';
import Assignment from '../../teacher/models/Assignment.js';
import Teacher from '../../admin/models/Teacher.js';

// @desc    Get student profile and dashboard data
// @route   GET /api/student/dashboard
// @access  Private/Student
export const getStudentDashboard = async (req, res) => {
    try {
        // 1. Find the student document associated with the logged-in user
        const student = await Student.findOne({ userId: req.user._id });

        if (!student) {
            return res.status(404).json({
                success: false,
                message: 'Student profile not found'
            });
        }

        // 2. Get class details
        // Note: student.classId is stored as a String (e.g., 'CA221')
        const studentClass = await Class.findOne({ code: student.classId });

        // 3. Get projects/groups where this student is a member
        // In ProjectAssignment, members is an array of Student ObjectIds
        const groups = await ProjectAssignment.find({
            members: student._id
        }).populate('members', 'name photo studentId');

        res.status(200).json({
            success: true,
            data: {
                student,
                class: studentClass,
                groups
            }
        });
    } catch (error) {
        console.error('Error fetching student dashboard:', error);
        res.status(500).json({
            success: false,
            message: 'Server Error'
        });
    }
};

// @desc    Get specific project details for a student
// @route   GET /api/student/projects/:id
// @access  Private/Student
export const getProjectDetails = async (req, res) => {
    try {
        const student = await Student.findOne({ userId: req.user._id });
        if (!student) {
            return res.status(404).json({ success: false, message: 'Student not found' });
        }

        const project = await ProjectAssignment.findById(req.params.id)
            .populate('members', 'name photo studentId');

        if (!project) {
            return res.status(404).json({ success: false, message: 'Project not found' });
        }

        // Verify student is a member of this project
        const isMember = project.members.some(m => m._id.toString() === student._id.toString());
        if (!isMember) {
            return res.status(403).json({ success: false, message: 'Not authorized to view this project' });
        }

        res.status(200).json({ success: true, data: project });
    } catch (error) {
        console.error('Error fetching project details:', error);
        res.status(500).json({ success: false, message: 'Server Error' });
    }
};

// @desc    Submit project proposal/documentation
// @route   POST /api/student/projects/:id/submit
// @access  Private/Student
export const submitProjectProposal = async (req, res) => {
    try {
        const student = await Student.findOne({ userId: req.user._id });
        if (!student) {
            return res.status(404).json({ success: false, message: 'Student not found' });
        }

        const project = await ProjectAssignment.findById(req.params.id);
        if (!project) {
            return res.status(404).json({ success: false, message: 'Project not found' });
        }

        // Verify student is a member of this project
        const isMember = project.members.some(m => m.toString() === student._id.toString());
        if (!isMember) {
            return res.status(403).json({ success: false, message: 'Not authorized for this project' });
        }

        if (!req.file) {
            return res.status(400).json({ success: false, message: 'File is required' });
        }

        // Use findByIdAndUpdate to avoid full-document re-validation on legacy data
        const updated = await ProjectAssignment.findByIdAndUpdate(
            req.params.id,
            {
                documentUrl: `/uploads/assignments/${req.file.filename}`,
                originalFileName: req.file.originalname,
                status: 'SUBMITTED'
            },
            { new: true, runValidators: false }
        );

        res.status(200).json({ success: true, message: 'Project proposal submitted successfully', data: updated });
    } catch (error) {
        console.error('Error submitting project proposal:', error.message, error.stack);
        res.status(500).json({ success: false, message: error.message || 'Server Error' });
    }
};

// @desc    Get full student profile data
// @route   GET /api/student/profile
// @access  Private/Student
export const getStudentProfile = async (req, res) => {
    try {
        const student = await Student.findOne({ userId: req.user._id });
        if (!student) {
            return res.status(404).json({ success: false, message: 'Student profile not found' });
        }

        res.status(200).json({
            success: true,
            data: student
        });
    } catch (error) {
        console.error('Error fetching student profile:', error);
        res.status(500).json({ success: false, message: 'Server Error' });
    }
};

// @desc    Get all assignments for the student's class
// @route   GET /api/student/assignments
// @access  Private/Student
export const getStudentAssignments = async (req, res) => {
    try {
        const student = await Student.findOne({ userId: req.user._id });
        if (!student) {
            return res.status(404).json({ success: false, message: 'Student profile not found' });
        }

        const classCode = student.classId?.toUpperCase();
        if (!classCode) {
            return res.status(400).json({ success: false, message: 'No class assigned to student' });
        }

        const studentClass = await Class.findOne({ code: classCode });

        // 1. Find all subjects allocated to this student's class
        // We import Subject on the fly or at the top
        const { default: Subject } = await import('../../admin/models/Subject.js');
        const subjects = await Subject.find({
            'allocations.classId': classCode
        }).populate('allocations.teacher', 'name email');

        // Transform subjects for the frontend
        const classSubjects = subjects.map(sub => {
            const alloc = sub.allocations.find(a => a.classId === classCode);
            return {
                _id: sub._id,
                name: sub.name,
                code: sub.code,
                teacher: alloc ? alloc.teacher.name : 'Unknown'
            };
        });

        const subjectIds = classSubjects.map(s => s._id);

        // 2. Find assignments for these subjects
        const assignments = await Assignment.find({
            subject: { $in: subjectIds }
        }).sort({ createdAt: -1 });

        // Enrich assignments
        const enriched = await Promise.all(assignments.map(async (a) => {
            const teacher = await Teacher.findById(a.teacher);
            const mySubmission = a.submissions.find(
                s => s.studentId && s.studentId.toString() === student._id.toString()
            );

            // Find subject details
            const subDetail = classSubjects.find(s => s._id.toString() === a.subject.toString());

            return {
                _id: a._id,
                title: a.title || a.originalFileName,
                originalFileName: a.originalFileName,
                assignmentFile: a.assignmentFile,
                subjectName: subDetail ? subDetail.name : 'Unknown Subject',
                subjectCode: subDetail ? subDetail.code : 'UNKNOWN',
                subjectId: a.subject,
                teacherName: teacher?.name || 'Unknown Teacher',
                deadline: a.deadline,
                createdAt: a.createdAt,
                totalSubmissions: a.submissions.length,
                submitted: !!mySubmission,
                mySubmission: mySubmission ? {
                    submissionFile: mySubmission.submissionFile,
                    originalFileName: mySubmission.originalFileName,
                    submittedAt: mySubmission.submittedAt
                } : null
            };
        }));

        res.status(200).json({
            success: true,
            count: enriched.length,
            data: {
                assignments: enriched,
                subjects: classSubjects,
                student: {
                    name: student.name,
                    classId: student.classId,
                    className: studentClass?.title || student.classId
                }
            }
        });
    } catch (error) {
        console.error('Error fetching student assignments:', error);
        res.status(500).json({ success: false, message: 'Server Error' });
    }
};

// @desc    Get single assignment detail for student
// @route   GET /api/student/assignments/:id
// @access  Private/Student
export const getStudentAssignmentById = async (req, res) => {
    try {
        const student = await Student.findOne({ userId: req.user._id });
        if (!student) {
            return res.status(404).json({ success: false, message: 'Student profile not found' });
        }

        const assignment = await Assignment.findById(req.params.id).populate('subject');
        if (!assignment) {
            return res.status(404).json({ success: false, message: 'Assignment not found' });
        }

        // Verify student's class is allocated to this subject
        const isAllocated = assignment.subject.allocations.some(a => a.classId === student.classId?.toUpperCase());
        if (!isAllocated) {
            return res.status(403).json({ success: false, message: 'This assignment is not for your class' });
        }

        const teacher = await Teacher.findById(assignment.teacher);
        const mySubmission = assignment.submissions.find(
            s => s.studentId && s.studentId.toString() === student._id.toString()
        );

        res.status(200).json({
            success: true,
            data: {
                _id: assignment._id,
                title: assignment.title || assignment.originalFileName,
                originalFileName: assignment.originalFileName,
                assignmentFile: assignment.assignmentFile,
                subjectName: assignment.subject.name,
                teacherName: teacher?.name || 'Unknown Teacher',
                deadline: assignment.deadline,
                createdAt: assignment.createdAt,
                submitted: !!mySubmission,
                mySubmission: mySubmission ? {
                    submissionFile: mySubmission.submissionFile,
                    originalFileName: mySubmission.originalFileName,
                    submittedAt: mySubmission.submittedAt
                } : null
            }
        });
    } catch (error) {
        console.error('Error fetching assignment detail:', error);
        res.status(500).json({ success: false, message: 'Server Error' });
    }
};

