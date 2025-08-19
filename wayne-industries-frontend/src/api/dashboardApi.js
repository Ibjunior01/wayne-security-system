
import axios from 'axios';

const getAuthHeaders = () => {
    const token = localStorage.getItem('token');
    return {
        headers: {
            'x-auth-token': token, // O nome do cabeçalho que seu backend espera para o token
            'Content-Type': 'application/json'
        }
    };
};

export const getDashboardData = async () => {
    try {
        // O proxy no package.json lidará com o prefixo /api/
        const res = await axios.get('/api/dashboard', getAuthHeaders());
        return res.data;
    } catch (error) {
        console.error('Erro ao buscar dados do dashboard:', error.response ? error.response.data : error.message);
        throw error; 
    }
};