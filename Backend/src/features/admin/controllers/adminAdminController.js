import User from '../../auth/models/User.js';

// @desc    Get all admins
// @route   GET /api/admin/admins
// @access  Private/Admin
export const getAdmins = async (req, res) => {
    try {
        const query = { $or: [{ role: 'admin' }, { roles: 'admin' }] };
        const admins = await User.find(query).select('-passcode');
        res.status(200).json({
            success: true,
            count: admins.length,
            data: admins
        });
    } catch (error) {
        console.error(error);
        res.status(500).json({ success: false, message: 'Server Error' });
    }
};

// @desc    Create new admin
// @route   POST /api/admin/admins
// @access  Private/Admin
export const createAdmin = async (req, res) => {
    try {
        const { systemId, email, passcode } = req.body;

        // Check if user already exists
        const exists = await User.findOne({ $or: [{ email }, { systemId }] });
        if (exists) {
            return res.status(400).json({
                success: false,
                message: 'User with this email or ID already exists'
            });
        }

        const admin = await User.create({
            systemId,
            email,
            passcode,
            role: 'admin'
        });

        // Return without passcode
        const adminData = admin.toObject();
        delete adminData.passcode;

        res.status(201).json({ success: true, data: adminData });
    } catch (error) {
        console.error(error);
        res.status(500).json({ success: false, message: 'Server Error' });
    }
};

// @desc    Update admin
// @route   PUT /api/admin/admins/:id
// @access  Private/Admin
export const updateAdmin = async (req, res) => {
    try {
        const { email, systemId, accountStatus } = req.body;

        const admin = await User.findById(req.params.id);
        if (!admin || !admin.roles.includes('admin')) {
            return res.status(404).json({ success: false, message: 'Admin not found' });
        }

        if (email) admin.email = email;
        if (systemId) admin.systemId = systemId;
        if (accountStatus) admin.accountStatus = accountStatus;

        await admin.save();

        const adminData = admin.toObject();
        delete adminData.passcode;

        res.status(200).json({ success: true, data: adminData });
    } catch (error) {
        console.error(error);
        res.status(500).json({ success: false, message: 'Server Error' });
    }
};

// @desc    Delete admin
// @route   DELETE /api/admin/admins/:id
// @access  Private/Admin
export const deleteAdmin = async (req, res) => {
    try {
        const admin = await User.findById(req.params.id);
        if (!admin || !admin.roles.includes('admin')) {
            return res.status(404).json({ success: false, message: 'Admin not found' });
        }

        await admin.deleteOne();

        res.status(200).json({ success: true, data: {} });
    } catch (error) {
        console.error(error);
        res.status(500).json({ success: false, message: 'Server Error' });
    }
};

// @desc    Reset admin passcode
// @route   PATCH /api/admin/admins/:id/passcode
// @access  Private/Admin
export const resetAdminPasscode = async (req, res) => {
    try {
        const admin = await User.findById(req.params.id);
        if (!admin || !admin.roles.includes('admin')) {
            return res.status(404).json({ success: false, message: 'Admin not found' });
        }

        const newPasscode = Math.floor(100000 + Math.random() * 900000).toString();
        admin.passcode = newPasscode;
        await admin.save();

        res.status(200).json({
            success: true,
            data: { _id: admin._id, systemId: admin.systemId, newPasscode }
        });
    } catch (error) {
        console.error(error);
        res.status(500).json({ success: false, message: 'Server Error' });
    }
};
