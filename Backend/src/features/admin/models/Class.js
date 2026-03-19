import mongoose from 'mongoose';

const classSchema = new mongoose.Schema({
    code: {
        type: String,
        required: [true, 'Please provide a class code (e.g. CA221)'],
        unique: true,
        trim: true,
        uppercase: true
    },
    category: {
        type: String,
        required: [true, 'Please provide the class category'],
        enum: ['ACADEMIC', 'LAB BASED', 'THEORY', 'WORKSHOP', 'SEMINAR'],
        default: 'ACADEMIC'
    },
    faculty: {
        type: String,
        required: [true, 'Please provide the faculty']
    },
    semester: {
        type: String,
        required: [true, 'Please provide the semester'],
        default: 'Semester 1'
    },
    description: {
        type: String,
        default: 'Manage student enrollment and class performance metrics'
    },
    totalTeachers: {
        type: Number,
        default: 1
    },
    status: {
        type: String,
        enum: ['ACTIVE', 'INACTIVE'],
        default: 'ACTIVE'
    }
}, {
    timestamps: true
});

export default mongoose.model('Class', classSchema);
