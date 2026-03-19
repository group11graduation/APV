import mongoose from 'mongoose';

const studentSchema = new mongoose.Schema({
    userId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User',
        required: true
    },
    studentId: {
        type: String,
        required: [true, 'Please provide a student ID'],
        unique: true,
        trim: true
    },
    name: {
        type: String,
        required: [true, 'Please provide the student name']
    },
    email: {
        type: String,
        required: [true, 'Please provide an email'],
        unique: true,
        match: [
            /^\w+([\.-]?\w+)*@\w+([\.-]?\w+)*(\.\w{2,3})+$/,
            'Please add a valid email'
        ]
    },
    photo: {
        type: String,
        default: 'default-student.jpg'
    },
    classId: {
        type: String, // Keeping it as String for now to match the frontend ID/Code, can be changed to ObjectId if we have a Class model
        default: 'CA221'
    },
    enrollmentDate: {
        type: Date,
        default: Date.now
    },
    personalInfo: {
        phone: String,
        address: String,
        dob: Date,
        gender: { type: String, enum: ['Male', 'Female', 'Unknown'], default: 'Unknown' }
    },
    parentDetails: {
        fatherName: String,
        fatherContact: String,
        motherName: String,
        motherContact: String
    },
    educationalBackground: {
        highSchoolName: String,
        graduationYear: String,
        certificateUrl: String
    },
    academicInfo: {
        faculty: String,
        campus: String,
        studyMode: { type: String, enum: ['Full-time', 'Part-time'] },
        entryDate: Date,
        projectType: String,
        projectTitle: String
    },
    passcode: {
        type: String
    },
    status: {
        type: String,
        enum: ['Active', 'On Leave', 'Graduated'],
        default: 'Active'
    }
}, {
    timestamps: true
});

// Removed encryption middleware, passcodes now stored in plaintext

export default mongoose.model('Student', studentSchema);
