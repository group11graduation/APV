import mongoose from 'mongoose';
import Student from './src/features/admin/models/Student.js';
import Class from './src/features/admin/models/Class.js';

const syncData = async () => {
    try {
        await mongoose.connect('mongodb://localhost:27017/graduation');
        console.log('Connected to DB');

        const studentClassIds = await Student.distinct('classId');
        console.log('Class IDs found in students collection:', studentClassIds);

        const existingClasses = await Class.find({});
        const existingCodes = existingClasses.map(c => c.code.toUpperCase().trim());
        console.log('Existing Class Codes in database:', existingCodes);

        const faculties = ['Computing', 'Engineering', 'Business', 'Arts', 'Social Sciences'];
        const categories = ['ACADEMIC', 'THEORY', 'LAB BASED'];

        for (const code of studentClassIds) {
            const normalizedCode = code.toUpperCase().trim();
            if (!existingCodes.includes(normalizedCode)) {
                console.log(`MISSING CLASS DETECTED: ${normalizedCode}. Creating now...`);
                await Class.create({
                    code: normalizedCode,
                    faculty: faculties[Math.floor(Math.random() * faculties.length)],
                    category: categories[Math.floor(Math.random() * categories.length)],
                    semester: 'Semester 4',
                    description: `Automated management section for ${normalizedCode} academic track.`
                });
            } else {
                console.log(`Class ${normalizedCode} already exists.`);
            }
        }

        const finalClasses = await Class.find({}, { code: 1 });
        console.log('Final Class List:', finalClasses.map(c => c.code));

        console.log('Sync complete.');
        process.exit(0);
    } catch (err) {
        console.error('Sync failed:', err);
        process.exit(1);
    }
};

syncData();
