import mongoose from 'mongoose';
import Student from './src/features/admin/models/Student.js';
import Class from './src/features/admin/models/Class.js';

const audit = async () => {
    try {
        await mongoose.connect('mongodb://localhost:27017/graduation');
        console.log('--- Database Audit ---');

        const classes = await Class.find({}, { code: 1, name: 1 });
        const classCodes = classes.map(c => c.code);
        console.log('Available Class Codes:', classCodes);

        const studentStats = await Student.aggregate([
            { $group: { _id: '$classId', count: { $sum: 1 } } }
        ]);
        console.log('Student Distribution by classId:', JSON.stringify(studentStats, null, 2));

        const orphanedStudents = await Student.find({ classId: { $nin: classCodes } }, { name: 1, classId: 1 });
        console.log('Orphaned Students (classId not in Class table):', JSON.stringify(orphanedStudents, null, 2));

        process.exit(0);
    } catch (err) {
        console.error(err);
        process.exit(1);
    }
};

audit();
