import mongoose from 'mongoose';
import dotenv from 'dotenv';
import User from '../features/auth/models/User.js';

dotenv.config();

const migrateRoles = async () => {
    try {
        await mongoose.connect(process.env.MONGO_URI || 'mongodb://localhost:27017/graduation');
        console.log('MongoDB Connected for migration...');

        const users = await User.find({});
        console.log(`Found ${users.length} users to check.`);

        let updatedCount = 0;

        for (const user of users) {
            let modified = false;

            // 1. If roles array is missing or empty, initialize it with the current role
            if (!user.roles || user.roles.length === 0) {
                user.roles = [user.role || 'student'];
                modified = true;
            }

            // 2. Ensure the primary 'role' field matches the first element of 'roles' for consistency
            if (user.roles.length > 0 && user.role !== user.roles[0]) {
                user.role = user.roles[0];
                modified = true;
            }

            if (modified) {
                await user.save();
                updatedCount++;
            }
        }

        console.log(`Migration complete. Updated ${updatedCount} users.`);
        process.exit(0);
    } catch (error) {
        console.error('Migration failed:', error);
        process.exit(1);
    }
};

migrateRoles();
