import mongoose from 'mongoose';
import ProjectAssignment from './src/features/admin/models/ProjectAssignment.js';
import Class from './src/features/admin/models/Class.js';

const MONGODB_URI = 'mongodb://localhost:27017/graduation';

const cleanup = async () => {
    try {
        await mongoose.connect(MONGODB_URI);
        console.log('Connected to MongoDB for cleanup...');

        // 1. Rename groupNumber to assignmentNumber in all documents in the 'groups' collection
        // ProjectAssignment model uses collection 'groups'
        const result = await mongoose.connection.db.collection('groups').updateMany(
            { groupNumber: { $exists: true } },
            { $rename: { "groupNumber": "assignmentNumber" } }
        );
        console.log(`Renamed groupNumber to assignmentNumber in ${result.modifiedCount} documents.`);

        // 2. Fix missing class titles
        const classTitles = {
            'CA221': 'System Analysis and Design',
            'CA222': 'Database Management Systems',
            'CA223': 'Web Development',
            'IT301': 'Network Security',
            'BA101': 'Business Administration',
            'CS221': 'Computer Science Fundamentals',
            'DS221': 'Data Science Basics',
            'IT221': 'Information Technology II',
            'SE221': 'Software Engineering I'
        };

        for (const [code, title] of Object.entries(classTitles)) {
            await Class.updateOne(
                { code: code },
                { $set: { title: title } }
            );
        }
        console.log('Updated class titles.');

        console.log('Cleanup complete.');
        process.exit(0);
    } catch (error) {
        console.error('Cleanup failed:', error);
        process.exit(1);
    }
};

cleanup();
