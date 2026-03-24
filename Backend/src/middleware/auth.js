import jwt from 'jsonwebtoken';
import User from '../features/auth/models/User.js';

export const protect = async (req, res, next) => {
    let token;

    if (
        req.headers.authorization &&
        req.headers.authorization.startsWith('Bearer')
    ) {
        token = req.headers.authorization.split(' ')[1];
    }

    if (!token) {
        return res.status(401).json({
            success: false,
            message: 'Not authorized to access this route'
        });
    }

    try {
        // Verify token
        const decoded = jwt.verify(token, process.env.JWT_SECRET);

        req.user = await User.findById(decoded.id);

        next();
    } catch (err) {
        return res.status(401).json({
            success: false,
            message: 'Not authorized to access this route'
        });
    }
};

// Grant access to specific roles
export const authorize = (...roles) => {
    return (req, res, next) => {
        const userRoles = req.user.roles && req.user.roles.length > 0 ? req.user.roles : [req.user.role];
        
        if (!roles.some(role => userRoles.includes(role))) {
            return res.status(403).json({
                success: false,
                message: `User roles ${userRoles.join(', ')} are not authorized to access this route`
            });
        }
        next();
    };
};
