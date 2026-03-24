import axios from 'axios';

const API_URL = 'http://localhost:5000/api/admin/admins';

const getAuthHeader = () => ({
    headers: { Authorization: `Bearer ${localStorage.getItem('token')}` }
});

const getAdmins = async () => {
    const response = await axios.get(API_URL, getAuthHeader());
    return response.data;
};

const createAdmin = async (data) => {
    const response = await axios.post(API_URL, data, getAuthHeader());
    return response.data;
};

const updateAdmin = async (id, data) => {
    const response = await axios.put(`${API_URL}/${id}`, data, getAuthHeader());
    return response.data;
};

const deleteAdmin = async (id) => {
    const response = await axios.delete(`${API_URL}/${id}`, getAuthHeader());
    return response.data;
};

const resetPasscode = async (id) => {
    const response = await axios.patch(`${API_URL}/${id}/passcode`, {}, getAuthHeader());
    return response.data;
};

const adminAdminService = {
    getAdmins,
    createAdmin,
    updateAdmin,
    deleteAdmin,
    resetPasscode
};

export default adminAdminService;
