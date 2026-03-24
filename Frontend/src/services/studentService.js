import axios from 'axios';

const API_URL = 'http://localhost:5000/api/student';

const studentService = {
    getDashboard: async () => {
        try {
            const token = localStorage.getItem('token');
            const response = await axios.get(`${API_URL}/dashboard`, {
                headers: {
                    Authorization: `Bearer ${token}`
                }
            });
            return response.data;
        } catch (error) {
            return error.response?.data || { success: false, message: 'Server Error' };
        }
    },
    getProjectDetails: async (id) => {
        try {
            const token = localStorage.getItem('token');
            const response = await axios.get(`${API_URL}/projects/${id}`, {
                headers: {
                    Authorization: `Bearer ${token}`
                }
            });
            return response.data;
        } catch (error) {
            return error.response?.data || { success: false, message: 'Server Error' };
        }
    }
};

export default studentService;
