import mongoose from 'mongoose';
import dotenv from 'dotenv';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

dotenv.config({ path: path.join(__dirname, '../.env') });

const migrate = async () => {
    try {
        await mongoose.connect('mongodb://localhost:27017/graduation');
        console.log('Connected to MongoDB');

        const db = mongoose.connection.db;
        const usersCollection = db.collection('users');

        // Update all users that don't have the 'roles' field
        const result = await usersCollection.updateMany(
            { roles: { $exists: false } },
            [
                { 
                    $set: { 
                        roles: { $ifNull: [ ["$role"], ["student"] ] } 
                    } 
                }
            ]
        );

        console.log(`Migration completed. Modified ${result.modifiedCount} users.`);
        process.exit(0);
    } catch (error) {
        console.error('Migration failed:', error);
        process.exit(1);
    }
};

migrate();
