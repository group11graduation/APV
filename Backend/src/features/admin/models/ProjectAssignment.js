import mongoose from 'mongoose';

const projectAssignmentSchema = new mongoose.Schema({
    classCode: {
        type: String,
        required: true,
        uppercase: true
    },
    assignmentNumber: {
        type: Number,
        required: true
    },
    type: {
        type: String,
        enum: ['individual', 'group'],
        required: true
    },
    title: {
        type: String,
        default: 'Untitled Project'
    },
    members: [{
        type: mongoose.Schema.Types.ObjectId,
        ref: 'Student'
    }],
    status: {
        type: String,
        enum: ['DRAFT', 'SUBMITTED', 'PENDING REVIEW'],
        default: 'DRAFT'
    },
    similarity: {
        type: Number,
        default: 0
    },
    similarityLevel: {
        type: String,
        enum: ['Low', 'Med', 'High'],
        default: 'Low'
    },
    documentUrl: {
        type: String,
        default: null
    },
    originalFileName: {
        type: String,
        default: null
    }
}, {
    timestamps: true
});

export default mongoose.model('ProjectAssignment', projectAssignmentSchema, 'groups');
