import axios from 'axios';

const api = axios.create({
    baseURL: import.meta.env.VITE_API_BASE_URL || 'http://localhost:5000/api',
});

export const fetchAssignments = async () => {
    const response = await api.get('/assignments');
    return response.data;
};

export const fetchAssignmentById = async (id) => {
    const response = await api.get(`/assignments/${id}`);
    return response.data;
};

export const executeQuery = async (query) => {
    const response = await api.post('/execute', { query });
    return response.data;
};

export const getHint = async (question, currentQuery, schema) => {
    const response = await api.post('/hint', { question, currentQuery, schema });
    return response.data;
};

export default api;
