import axios from 'axios';

const API_URL = 'http://localhost:5000/api/admin/students';

// Get all students
const getStudents = async () => {
    const response = await axios.get(API_URL);
    return response.data;
};

// Get single student
const getStudent = async (id) => {
    const response = await axios.get(`${API_URL}/${id}`);
    return response.data;
};

// Register student
const registerStudent = async (studentData) => {
    const response = await axios.post(API_URL, studentData);
    return response.data;
};

// Update student
const updateStudent = async (id, studentData) => {
    const response = await axios.put(`${API_URL}/${id}`, studentData);
    return response.data;
};

// Delete student
const deleteStudent = async (id) => {
    const response = await axios.delete(`${API_URL}/${id}`);
    return response.data;
};

// Generate passcode
const generatePasscode = async (id) => {
    const response = await axios.patch(`${API_URL}/${id}/passcode`);
    return response.data;
};

// Upload profile image
const uploadProfileImage = async (file) => {
    const formData = new FormData();
    formData.append('image', file);

    const response = await axios.post('http://localhost:5000/api/upload', formData, {
        headers: {
            'Content-Type': 'multipart/form-data'
        }
    });
    return response.data;
};

const adminStudentService = {
    getStudents,
    getStudent,
    registerStudent,
    updateStudent,
    deleteStudent,
    generatePasscode,
    uploadProfileImage
};

export default adminStudentService;
