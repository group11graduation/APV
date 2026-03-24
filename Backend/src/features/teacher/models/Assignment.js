import mongoose from 'mongoose';

const submissionSchema = new mongoose.Schema({
    studentId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'Student',
        required: true
    },
    studentName: { type: String, required: true },
    submissionFile: { type: String, required: true },   // stored path
    originalFileName: { type: String, required: true }, // display name
    submittedAt: { type: Date, default: Date.now }
});

const assignmentSchema = new mongoose.Schema({
    teacher: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'Teacher',
        required: true
    },
    title: { type: String, default: '' }, // optional label
    subject: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'Subject',
        required: true
    },
    assignmentFile: { type: String, required: true },   // stored path
    originalFileName: { type: String, required: true }, // display name
    deadline: { type: Date, default: null },
    submissions: [submissionSchema]
}, { timestamps: true });

const Assignment = mongoose.model('Assignment', assignmentSchema);

export default Assignment;
