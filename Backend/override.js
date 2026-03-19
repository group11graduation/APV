import mongoose from 'mongoose';

const resetPasscodes = async () => {
    try {
        await mongoose.connect('mongodb://localhost:27017/graduation');
        const db = mongoose.connection.db;

        // Reset Admin to exactly "M5Z7"
        await db.collection('users').updateOne(
            { systemId: 'M5Z7' },
            { $set: { passcode: 'M5Z7' } }
        );

        // Reset all Students and Teachers to "123456" for immediate testing purposes
        await db.collection('users').updateMany(
            { systemId: { $ne: 'M5Z7' } },
            { $set: { passcode: '123456' } }
        );

        await db.collection('students').updateMany(
            {},
            { $set: { passcode: '123456' } }
        );

        await db.collection('teachers').updateMany(
            {},
            { $set: { passcode: '123456' } }
        );

        console.log('Successfully reverted all MongoDB accounts to plaintext passcodes.');
        process.exit(0);
    } catch (error) {
        console.error(error);
        process.exit(1);
    }
};

resetPasscodes();
