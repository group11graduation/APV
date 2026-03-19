import mongoose from 'mongoose';
import Student from './src/features/admin/models/Student.js';
import Class from './src/features/admin/models/Class.js';
import ProjectAssignment from './src/features/admin/models/ProjectAssignment.js';
import Teacher from './src/features/admin/models/Teacher.js';

// Define a simple User model
const User = mongoose.models.User || mongoose.model('User', new mongoose.Schema({
    name: String,
    email: String,
    role: String
}));

const checkData = async () => {
    try {
        await mongoose.connect('mongodb://localhost:27017/graduation');
        console.log('--- Database Check ---');

        const collections = await mongoose.connection.db.listCollections().toArray();
        console.log('Collections:', collections.map(c => c.name));

        const students = await Student.find({});
        const classes = await Class.find({});
        const teachers = await Teacher.find({});
        const users = await User.find({});
        const assignments = await ProjectAssignment.find({}).populate('members');

        console.log(`Counts: Users(${users.length}), Teachers(${teachers.length}), Students(${students.length}), Classes(${classes.length}), Projects(${assignments.length})`);

        console.log('\n--- Classes ---');
        classes.forEach(c => console.log(`Code: ${c.code}, Title: ${c.title}`));

        console.log('\n--- Teachers ---');
        teachers.forEach(t => console.log(`Name: ${t.name}, Assigned: ${t.assignedClasses}`));

        console.log('\n--- Students ---');
        students.forEach(s => console.log(`Name: ${s.name}, ClassId: ${s.classId}, Email: ${s.email}`));

        console.log('\n--- Users ---');
        users.forEach(u => console.log(`Name: ${u.name}, Email: ${u.email}, Role: ${u.role}`));

        const groupsData = await mongoose.connection.db.collection('groups').find({}).toArray();
        console.log('\n--- "groups" Collection Data ---');
        console.log(JSON.stringify(groupsData, null, 2));

        console.log('\n--- Project Assignments ---');
        console.log(JSON.stringify(assignments, null, 2));

        console.log('\n--- Searching for "Aaron" ---');
        const matches = [
            ...users.filter(u => u.name && u.name.match(/Aaron/i)),
            ...teachers.filter(t => t.name && t.name.match(/Aaron/i)),
            ...students.filter(s => s.name && s.name.match(/Aaron/i))
        ];
        if (matches.length > 0) {
            console.log('Matches:', matches);
        } else {
            console.log('No "Aaron" found in names.');
        }

        process.exit(0);
    } catch (err) {
        console.error('Error:', err);
        process.exit(1);
    }
};

checkData();
