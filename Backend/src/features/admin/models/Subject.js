import mongoose from 'mongoose';

const subjectAllocationSchema = new mongoose.Schema({
    classId: {
        type: String, // e.g. 'CA221'
        required: [true, 'Class code is required']
    },
    teacher: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'Teacher',
        required: [true, 'Teacher is required']
    }
});

const subjectSchema = new mongoose.Schema({
    name: {
        type: String,
        required: [true, 'Subject name is required'],
        trim: true
    },
    code: {
        type: String,
        required: [true, 'Subject code is required'],
        unique: true,
        trim: true,
        uppercase: true
    },
    description: {
        type: String,
        default: ''
    },
    allocations: [subjectAllocationSchema]
}, {
    timestamps: true
});

export default mongoose.model('Subject', subjectSchema);
