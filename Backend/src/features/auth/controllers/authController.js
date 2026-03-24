import User from '../models/User.js';
import Teacher from '../../admin/models/Teacher.js';
import jwt from 'jsonwebtoken';

// @desc    Authenticate user & get token
// @route   POST /api/auth/login
// @access  Public
export const login = async (req, res) => {
    try {
        const { identifier, passcode } = req.body;

        // 1. Validation
        if (!identifier || !passcode) {
            return res.status(400).json({
                success: false,
                message: 'Please provide an email/ID and passcode'
            });
        }

        // 2. Check for user (find by email OR systemId)
        const user = await User.findOne({
            $or: [
                { email: identifier },
                { systemId: identifier }
            ]
        }).select('+passcode');

        if (!user) {
            return res.status(401).json({
                success: false,
                message: 'Invalid credentials'
            });
        }

        // 3. Check if passcode matches
        const isMatch = await user.matchPasscode(passcode);

        if (!isMatch) {
            return res.status(401).json({
                success: false,
                message: 'Invalid credentials'
            });
        }

        // 4. Create token
        const token = jwt.sign(
            { id: user._id, role: user.role },
            process.env.JWT_SECRET,
            { expiresIn: '30d' }
        );

        // 5. If teacher, get profile data
        let profile = {};
        if (user.role === 'teacher') {
            const teacher = await Teacher.findOne({ userId: user._id });
            if (teacher) {
                profile = {
                    name: teacher.name,
                    photo: teacher.photo,
                    department: teacher.department
                };
            }
        }

        // 6. Send response
        res.status(200).json({
            success: true,
            token,
            user: {
                id: user._id,
                systemId: user.systemId,
                email: user.email,
                role: user.role,
                roles: user.roles || [user.role],
                ...profile
            }
        });
    } catch (error) {
        console.error(error);
        res.status(500).json({
            success: false,
            message: 'Server Error'
        });
    }
};

// @desc    Get current logged in user
// @route   GET /api/auth/me
// @access  Private
export const getMe = async (req, res) => {
    try {
        const user = await User.findById(req.user.id).lean();
        
        // Ensure roles is always an array
        user.roles = user.roles || [user.role];

        // If teacher, get profile data
        if (user.role === 'teacher') {
            const teacher = await Teacher.findOne({ userId: user._id }).lean();
            if (teacher) {
                user.name = teacher.name;
                user.photo = teacher.photo;
                user.department = teacher.department;
            }
        }

        res.status(200).json({
            success: true,
            data: user
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: 'Server Error'
        });
    }
};

// @desc    List all users (Temporary Debug Route)
// @route   GET /api/auth/verify-db
// @access  Public
export const verifyDb = async (req, res) => {
    try {
        const users = await User.find({});
        res.status(200).json({
            success: true,
            database: 'graduation',
            collection: 'users',
            count: users.length,
            users: users.map(u => ({
                systemId: u.systemId,
                email: u.email,
                role: u.role
            }))
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: 'Server Error'
        });
    }
};

// @desc    Get all users or filtered by role
// @route   GET /api/auth/users
// @access  Private/Admin
export const getUsers = async (req, res) => {
    try {
        const { role } = req.query;
        const query = role ? { $or: [{ role }, { roles: role }] } : {};

        const users = await User.find(query).select('-passcode');

        res.status(200).json({
            success: true,
            count: users.length,
            data: users
        });
    } catch (error) {
        console.error(error);
        res.status(500).json({
            success: false,
            message: 'Server Error'
        });
    }
};
