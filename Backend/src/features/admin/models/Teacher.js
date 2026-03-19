import mongoose from 'mongoose';

const teacherSchema = new mongoose.Schema({
    userId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User',
        required: true
    },
    teacherId: {
        type: String,
        required: [true, 'Please provide a teacher ID'],
        unique: true,
        trim: true
    },
    name: {
        type: String,
        required: [true, 'Please provide the teacher name']
    },
    photo: {
        type: String,
        default: 'https://via.placeholder.com/150'
    },
    department: {
        type: String,
        required: [true, 'Please provide the faculty department']
    },
    skills: {
        type: [String],
        default: []
    },
    email: {
        type: String,
        required: [true, 'Please provide the email']
    },
    phone: {
        type: String
    },
    passcode: {
        type: String
    },
    status: {
        type: String,
        enum: ['ACTIVE', 'INACTIVE'],
        default: 'ACTIVE'
    },
    assignedClasses: {
        type: [String],
        default: []
    }
}, {
    timestamps: true
});

// Removed encryption middleware, passcodes now stored in plaintext

export default mongoose.model('Teacher', teacherSchema);
