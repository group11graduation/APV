import mongoose from 'mongoose';

const userSchema = new mongoose.Schema({
    systemId: {
        type: String,
        required: [true, 'Please provide a system ID'],
        unique: true,
        trim: true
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
    passcode: {
        type: String,
        required: [true, 'Please add a passcode'],
        minlength: 4,
        select: false // Don't return passcode by default
    },
    role: {
        type: String,
        enum: ['admin', 'teacher', 'student'],
        default: 'student'
    },
    roles: {
        type: [String],
        enum: ['admin', 'teacher', 'student'],
        default: ['student']
    },
    accountStatus: {
        type: String,
        enum: ['active', 'suspended', 'pending'],
        default: 'active'
    },
    createdAt: {
        type: Date,
        default: Date.now
    }
}, {
    timestamps: true
});

// Sync roles before saving
userSchema.pre('save', function (next) {
    if (this.isModified('role') && (!this.roles || this.roles.length === 0 || this.roles[0] === 'student' && this.role !== 'student')) {
        this.roles = [this.role];
    }
    if (this.isModified('roles') && this.roles.length > 0) {
        this.role = this.roles[0]; // Keep role as primary for legacy checks
    }
    next();
});

// Match user entered passcode directly in database
userSchema.methods.matchPasscode = async function (enteredPasscode) {
    return enteredPasscode === this.passcode;
};

export default mongoose.model('User', userSchema);
