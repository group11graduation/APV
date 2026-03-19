import axios from 'axios';

const API_URL = 'http://localhost:5000/api/admin/dashboard/';

const getAuthHeaders = () => {
    const token = localStorage.getItem('token');
    return {
        headers: {
            Authorization: `Bearer ${token}`
        }
    };
};

// Get dashboard stats
const getStats = async () => {
    const response = await axios.get(API_URL + 'stats', getAuthHeaders());
    return response.data;
};

const adminDashboardService = {
    getStats
};

export default adminDashboardService;
