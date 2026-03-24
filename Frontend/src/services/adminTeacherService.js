import axios from 'axios';

const API_URL = 'http://localhost:5000/api/admin/teachers';

const getTeachers = async () => {
    const token = localStorage.getItem('token');
    const response = await axios.get(API_URL, {
        headers: { Authorization: `Bearer ${token}` }
    });
    return response.data;
};

const getTeacher = async (id) => {
    const token = localStorage.getItem('token');
    const response = await axios.get(`${API_URL}/${id}`, {
        headers: { Authorization: `Bearer ${token}` }
    });
    return response.data;
};

const registerTeacher = async (teacherData) => {
    const token = localStorage.getItem('token');
    const response = await axios.post(API_URL, teacherData, {
        headers: { Authorization: `Bearer ${token}` }
    });
    return response.data;
};

const updateTeacher = async (id, teacherData) => {
    const token = localStorage.getItem('token');
    const response = await axios.put(`${API_URL}/${id}`, teacherData, {
        headers: { Authorization: `Bearer ${token}` }
    });
    return response.data;
};

const deleteTeacher = async (id) => {
    const token = localStorage.getItem('token');
    const response = await axios.delete(`${API_URL}/${id}`, {
        headers: { Authorization: `Bearer ${token}` }
    });
    return response.data;
};

const generatePasscode = async (id) => {
    const token = localStorage.getItem('token');
    const response = await axios.patch(`${API_URL}/${id}/passcode`, {}, {
        headers: { Authorization: `Bearer ${token}` }
    });
    return response.data;
};

const uploadProfileImage = async (file) => {
    const token = localStorage.getItem('token');
    const formData = new FormData();
    formData.append('image', file);

    const response = await axios.post('http://localhost:5000/api/upload', formData, {
        headers: {
            Authorization: `Bearer ${token}`,
            'Content-Type': 'multipart/form-data'
        }
    });
    // The backend returns the URL as plain text, not a JSON object with 'success'
    return response.data;
};

const assignClasses = async (id, classCodes) => {
    const token = localStorage.getItem('token');
    const response = await axios.patch(`${API_URL}/${id}/classes`, { classes: classCodes }, {
        headers: { Authorization: `Bearer ${token}` }
    });
    return response.data;
};

const toggleAdmin = async (id) => {
    const token = localStorage.getItem('token');
    const response = await axios.patch(`${API_URL}/${id}/toggle-admin`, {}, {
        headers: { Authorization: `Bearer ${token}` }
    });
    return response.data;
};

const adminTeacherService = {
    getTeachers,
    getTeacher,
    registerTeacher,
    updateTeacher,
    deleteTeacher,
    generatePasscode,
    uploadProfileImage,
    assignClasses,
    toggleAdmin
};

export default adminTeacherService;
