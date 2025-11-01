import axios from 'axios';

const API_URL = 'http://localhost:8000/api'; // Adjust the URL as needed

// User authentication
export const login = async (credentials) => {
    const response = await axios.post(`${API_URL}/auth/login`, credentials);
    return response.data;
};

export const register = async (userData) => {
    const response = await axios.post(`${API_URL}/auth/register`, userData);
    return response.data;
};

// File management
export const uploadFile = async (fileData) => {
    const formData = new FormData();
    formData.append('file', fileData);
    const response = await axios.post(`${API_URL}/files/upload`, formData, {
        headers: {
            'Content-Type': 'multipart/form-data',
        },
    });
    return response.data;
};

export const getFiles = async () => {
    const response = await axios.get(`${API_URL}/files`);
    return response.data;
};

export const deleteFile = async (fileId) => {
    const response = await axios.delete(`${API_URL}/files/${fileId}`);
    return response.data;
};

// Additional functions can be added as needed for other operations.