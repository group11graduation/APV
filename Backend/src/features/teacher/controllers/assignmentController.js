import Assignment from '../models/Assignment.js';
import Teacher from '../../admin/models/Teacher.js';
import Subject from '../../admin/models/Subject.js';
import Student from '../../admin/models/Student.js';
import Class from '../../admin/models/Class.js';

// Helper: get teacher doc from JWT user
const getTeacher = async (userId) => {
    return await Teacher.findOne({ userId });
};

// @desc    Create a new assignment
// @route   POST /api/teacher/assignments
// @access  Private/Teacher
export const createAssignment = async (req, res) => {
    try {
        if (!req.file) {
            return res.status(400).json({ success: false, message: 'Assignment file is required' });
        }

        const teacher = await getTeacher(req.user.id);
        if (!teacher) {
            return res.status(404).json({ success: false, message: 'Teacher profile not found' });
        }

        const subjectId = req.body.subject;
        if (!subjectId) {
            return res.status(400).json({ success: false, message: 'Subject is required' });
        }

        // Verify subject and teacher allocation
        const subject = await Subject.findById(subjectId);
        if (!subject) {
            return res.status(404).json({ success: false, message: 'Subject not found' });
        }

        const isAllocated = subject.allocations.some(a => a.teacher.toString() === teacher._id.toString());
        if (!isAllocated) {
            return res.status(403).json({ success: false, message: 'You are not allocated to teach this subject' });
        }

        const assignment = await Assignment.create({
            teacher: teacher._id,
            title: req.body.title || '',
            subject: subjectId,
            assignmentFile: `/uploads/assignments/${req.file.filename}`,
            originalFileName: req.file.originalname,
            deadline: req.body.deadline ? new Date(req.body.deadline) : null
        });

        res.status(201).json({ success: true, data: assignment });
    } catch (error) {
        console.error(error);
        res.status(500).json({ success: false, message: 'Server Error' });
    }
};

// @desc    Get all assignments created by this teacher
// @route   GET /api/teacher/assignments
// @access  Private/Teacher
export const getMyAssignments = async (req, res) => {
    try {
        const teacher = await getTeacher(req.user.id);
        if (!teacher) return res.status(404).json({ success: false, message: 'Teacher profile not found' });

        const assignments = await Assignment.find({ teacher: teacher._id })
            .populate('subject')
            .sort({ createdAt: -1 });

        // Enrich with subject titles and submission count
        const enriched = assignments.filter(a => a.subject).map(a => {
            // Find the allocation for this specific teacher
            const allocation = a.subject.allocations.find(alloc => alloc.teacher.toString() === teacher._id.toString());
            const classCode = allocation ? allocation.classId : 'Unknown';

            return {
                _id: a._id,
                title: a.title,
                originalFileName: a.originalFileName,
                assignmentFile: a.assignmentFile,
                subject: {
                    _id: a.subject._id,
                    name: a.subject.name,
                    code: a.subject.code,
                    classId: classCode
                },
                deadline: a.deadline,
                submissionCount: a.submissions.length,
                createdAt: a.createdAt
            };
        });

        res.status(200).json({ success: true, count: enriched.length, data: enriched });
    } catch (error) {
        console.error(error);
        res.status(500).json({ success: false, message: 'Server Error' });
    }
};

// @desc    Get single assignment with full submission details
// @route   GET /api/teacher/assignments/:id
// @access  Private/Teacher
export const getAssignmentById = async (req, res) => {
    try {
        const teacher = await getTeacher(req.user.id);
        if (!teacher) return res.status(404).json({ success: false, message: 'Teacher profile not found' });

        const assignment = await Assignment.findById(req.params.id)
            .populate('subject');

        if (!assignment) return res.status(404).json({ success: false, message: 'Assignment not found' });
        if (assignment.teacher.toString() !== teacher._id.toString()) {
            return res.status(403).json({ success: false, message: 'Not authorized' });
        }

        const allocation = assignment.subject.allocations.find(alloc => alloc.teacher.toString() === teacher._id.toString());
        const classCode = allocation ? allocation.classId : 'Unknown';

        // Get class document for the name
        const classDoc = await Class.findOne({ code: classCode });

        // Get all students from this class code
        const allStudents = await Student.find({ classId: classCode });

        const studentRows = allStudents.map(s => {
            const sub = assignment.submissions.find(sub => sub.studentId && sub.studentId.toString() === s._id.toString());
            return {
                studentId: s._id,
                studentName: s.name,
                classId: s.classId,
                submitted: !!sub,
                submissionFile: sub ? sub.submissionFile : null,
                originalFileName: sub ? sub.originalFileName : null,
                submittedAt: sub ? sub.submittedAt : null
            };
        });

        res.status(200).json({
            success: true,
            data: {
                _id: assignment._id,
                title: assignment.title,
                assignmentFile: assignment.assignmentFile,
                originalFileName: assignment.originalFileName,
                subject: {
                    _id: assignment.subject._id,
                    name: assignment.subject.name,
                    code: assignment.subject.code,
                    classId: classCode
                },
                classNames: classDoc ? [classDoc.title] : [], // Backwards compatibility for frontend
                assignedClasses: [classCode], // Backwards compatibility for frontend
                deadline: assignment.deadline,
                createdAt: assignment.createdAt,
                students: studentRows
            }
        });
    } catch (error) {
        console.error(error);
        res.status(500).json({ success: false, message: 'Server Error' });
    }
};

// @desc    Delete an assignment
// @route   DELETE /api/teacher/assignments/:id
// @access  Private/Teacher
export const deleteAssignment = async (req, res) => {
    try {
        const teacher = await getTeacher(req.user.id);
        if (!teacher) return res.status(404).json({ success: false, message: 'Teacher profile not found' });

        const assignment = await Assignment.findById(req.params.id);
        if (!assignment) return res.status(404).json({ success: false, message: 'Assignment not found' });
        if (assignment.teacher.toString() !== teacher._id.toString()) {
            return res.status(403).json({ success: false, message: 'Not authorized' });
        }

        await assignment.deleteOne();
        res.status(200).json({ success: true, message: 'Assignment deleted' });
    } catch (error) {
        console.error(error);
        res.status(500).json({ success: false, message: 'Server Error' });
    }
};

// @desc    Submit (student uploads answer file)
// @route   POST /api/teacher/assignments/:id/submit
// @access  Private/Student  (uses same protect middleware; student token)
export const submitAssignment = async (req, res) => {
    try {
        if (!req.file) {
            return res.status(400).json({ success: false, message: 'Submission file is required' });
        }

        const assignment = await Assignment.findById(req.params.id).populate('subject');
        if (!assignment) return res.status(404).json({ success: false, message: 'Assignment not found' });

        // Find student profile
        const student = await Student.findOne({ userId: req.user.id });
        if (!student) return res.status(404).json({ success: false, message: 'Student profile not found' });

        // Verify student belongs to one of the allocated classes for this subject
        const isAllocated = assignment.subject.allocations.some(a => a.classId === student.classId?.toUpperCase());
        if (!isAllocated) {
            return res.status(403).json({ success: false, message: 'This assignment is not for your class' });
        }

        // Replace existing submission if re-submitting
        const existingIndex = assignment.submissions.findIndex(
            s => s.studentId.toString() === student._id.toString()
        );

        const submissionData = {
            studentId: student._id,
            studentName: student.name,
            submissionFile: `/uploads/assignments/${req.file.filename}`,
            originalFileName: req.file.originalname,
            submittedAt: new Date()
        };

        if (existingIndex >= 0) {
            assignment.submissions[existingIndex] = submissionData;
        } else {
            assignment.submissions.push(submissionData);
        }

        await assignment.save();
        res.status(200).json({ success: true, message: 'Submission received', data: submissionData });
    } catch (error) {
        console.error(error);
        res.status(500).json({ success: false, message: 'Server Error' });
    }
};
