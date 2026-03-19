import axios from 'axios';

const API_URL = 'http://localhost:5000/api/admin/classes/';

// Add token function helper
const getAuthHeaders = () => {
    const token = localStorage.getItem('token');
    return {
        headers: {
            Authorization: `Bearer ${token}`
        }
    };
};

// Get all classes
const getClasses = async () => {
    const response = await axios.get(API_URL, getAuthHeaders());
    return response.data;
};

// Get single class by code
const getClass = async (code) => {
    const response = await axios.get(API_URL + code, getAuthHeaders());
    return response.data;
};

// Create new class
const createClass = async (classData) => {
    const response = await axios.post(API_URL, classData, getAuthHeaders());
    return response.data;
};

// Generate student accounts for a class
const generateAccounts = async (code) => {
    const response = await axios.post(`${API_URL}${code}/generate-accounts`, {}, getAuthHeaders());
    return response.data;
};

const adminClassService = {
    getClasses,
    getClass,
    createClass,
    generateAccounts
};

export default adminClassService;
