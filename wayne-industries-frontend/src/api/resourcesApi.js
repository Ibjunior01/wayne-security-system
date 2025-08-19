
import axios from 'axios';

const getAuthHeaders = () => {
    const token = localStorage.getItem('token');
    return {
        headers: {
            'x-auth-token': token,
            'Content-Type': 'application/json'
        }
    };
};

// Função para buscar todos os recursos
export const getResources = async () => {
    try {
        const res = await axios.get('/api/resources', getAuthHeaders());
        return res.data;
    } catch (error) {
        console.error('Erro ao buscar recursos:', error.response ? error.response.data : error.message);
        throw error;
    }
};

// Função para adicionar um novo recurso
export const addResource = async (resourceData) => {
    try {
        const res = await axios.post('/api/resources', resourceData, getAuthHeaders());
        return res.data;
    } catch (error) {
        console.error('Erro ao adicionar recurso:', error.response ? error.response.data : error.message);
        throw error;
    }
};

// Função para atualizar um recurso existente
export const updateResource = async (id, resourceData) => {
    try {
        const res = await axios.put(`/api/resources/${id}`, resourceData, getAuthHeaders());
        return res.data;
    } catch (error) {
        console.error(`Erro ao atualizar recurso ${id}:`, error.response ? error.response.data : error.message);
        throw error;
    }
};

// Função para deletar um recurso
export const deleteResource = async (id) => {
    try {
        const res = await axios.delete(`/api/resources/${id}`, getAuthHeaders());
        return res.data;
    } catch (error) {
        console.error(`Erro ao deletar recurso ${id}:`, error.response ? error.response.data : error.message);
        throw error;
    }
};