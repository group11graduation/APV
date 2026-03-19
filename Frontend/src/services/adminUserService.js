import axios from 'axios';

const API_URL = 'http://localhost:5000/api/auth/users';

// Get users by role
const getUsersByRole = async (role) => {
    const token = localStorage.getItem('token');
    const response = await axios.get(`${API_URL}?role=${role}`, {
        headers: {
            Authorization: `Bearer ${token}`
        }
    });
    return response.data;
};

const adminUserService = {
    getUsersByRole
};

export default adminUserService;
