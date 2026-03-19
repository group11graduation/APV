import mongoose from 'mongoose';
import Student from './src/features/admin/models/Student.js';
import Class from './src/features/admin/models/Class.js';

const syncData = async () => {
    try {
        await mongoose.connect('mongodb://localhost:27017/graduation');
        console.log('Connected to DB');

        // 1. Get unique classIds from students
        const studentClassIds = await Student.distinct('classId');
        console.log('Class IDs found in Students:', studentClassIds);

        // 2. Get existing class codes
        const existingClasses = await Class.find({}, { code: 1 });
        const existingCodes = existingClasses.map(c => c.code);
        console.log('Existing Class Codes:', existingCodes);

        // 3. Create missing classes
        const faculties = ['Computing', 'Engineering', 'Business', 'Arts', 'Social Sciences'];
        const categories = ['ACADEMIC', 'THEORY', 'LAB BASED'];

        for (const code of studentClassIds) {
            if (!existingCodes.includes(code)) {
                console.log(`Creating missing class: ${code}`);
                await Class.create({
                    code: code,
                    faculty: faculties[Math.floor(Math.random() * faculties.length)],
                    category: categories[Math.floor(Math.random() * categories.length)],
                    semester: 'Semester 4',
                    description: `Automated management section for ${code} academic track.`
                });
            }
        }

        console.log('Sync complete');
        process.exit(0);
    } catch (err) {
        console.error(err);
        process.exit(1);
    }
};

syncData();
