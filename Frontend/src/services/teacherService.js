import axios from 'axios';

const API_URL = 'http://localhost:5000/api/teacher/';

const getAuthHeaders = () => {
    const token = localStorage.getItem('token');
    return {
        headers: {
            Authorization: `Bearer ${token}`
        }
    };
};

// Get teacher dashboard stats
const getDashboardStats = async () => {
    const response = await axios.get(API_URL + 'dashboard/stats', getAuthHeaders());
    return response.data;
};

// Get teacher's assigned classes
const getMyClasses = async () => {
    const response = await axios.get(API_URL + 'classes', getAuthHeaders());
    return response.data;
};

// Get teacher's assigned subjects
const getMySubjects = async () => {
    const response = await axios.get(API_URL + 'subjects', getAuthHeaders());
    return response.data;
};

// Get details of a specific assigned class
const getClassDetails = async (classId) => {
    const response = await axios.get(`${API_URL}classes/${classId}`, getAuthHeaders());
    return response.data;
};

// Get students for a specific assigned class
const getClassStudents = async (classId) => {
    const response = await axios.get(`${API_URL}classes/${classId}/students`, getAuthHeaders());
    return response.data;
};

// Get groups for a specific class
const getGroups = async (classId) => {
    const response = await axios.get(`${API_URL}classes/${classId}/groups`, getAuthHeaders());
    return response.data;
};

// Generate groups for a class
const generateGroups = async (classId, config) => {
    const response = await axios.post(`${API_URL}classes/${classId}/groups/generate`, config, getAuthHeaders());
    return response.data;
};

// Get all groups for all assigned classes
const getAllGroups = async () => {
    const response = await axios.get(`${API_URL}groups`, getAuthHeaders());
    return response.data;
};

const teacherService = {
    getDashboardStats,
    getMyClasses,
    getMySubjects,
    getClassDetails,
    getClassStudents,
    getGroups,
    generateGroups,
    getAllGroups,
    getGroupDetails: async (id) => {
        const response = await axios.get(`${API_URL}groups/${id}`, getAuthHeaders());
        return response.data;
    },

    // ---------- Assignment Service Methods ----------
    createAssignment: async (formData) => {
        const token = localStorage.getItem('token');
        const response = await axios.post(`${API_URL}assignments`, formData, {
            headers: {
                Authorization: `Bearer ${token}`,
                'Content-Type': 'multipart/form-data'
            }
        });
        return response.data;
    },

    getMyAssignments: async () => {
        const response = await axios.get(`${API_URL}assignments`, getAuthHeaders());
        return response.data;
    },

    getAssignmentById: async (id) => {
        const response = await axios.get(`${API_URL}assignments/${id}`, getAuthHeaders());
        return response.data;
    },

    deleteAssignment: async (id) => {
        const response = await axios.delete(`${API_URL}assignments/${id}`, getAuthHeaders());
        return response.data;
    },

    submitAssignment: async (id, formData) => {
        const token = localStorage.getItem('token');
        const response = await axios.post(`${API_URL}assignments/${id}/submit`, formData, {
            headers: {
                Authorization: `Bearer ${token}`,
                'Content-Type': 'multipart/form-data'
            }
        });
        return response.data;
    }
};

export default teacherService;
