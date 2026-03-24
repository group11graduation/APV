import axios from 'axios';

const API_URL = 'http://localhost:5000/api/admin/subjects/';

// Add token function helper
const getAuthHeaders = () => {
    const token = localStorage.getItem('token');
    return {
        headers: {
            Authorization: `Bearer ${token}`
        }
    };
};

// Get all subjects
const getSubjects = async () => {
    const response = await axios.get(API_URL, getAuthHeaders());
    return response.data;
};

// Get single subject by ID
const getSubject = async (id) => {
    const response = await axios.get(API_URL + id, getAuthHeaders());
    return response.data;
};

// Create new subject
const createSubject = async (subjectData) => {
    const response = await axios.post(API_URL, subjectData, getAuthHeaders());
    return response.data;
};

// Update subject
const updateSubject = async (id, subjectData) => {
    const response = await axios.put(API_URL + id, subjectData, getAuthHeaders());
    return response.data;
};

// Delete subject
const deleteSubject = async (id) => {
    const response = await axios.delete(API_URL + id, getAuthHeaders());
    return response.data;
};

export default {
    getSubjects,
    getSubject,
    createSubject,
    updateSubject,
    deleteSubject
};
