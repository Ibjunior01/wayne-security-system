
import React, { useEffect, useState } from 'react';
import { getDashboardData } from '../api/dashboardApi'; // Importe a função API
import { useAuth } from '../context/AuthContext'; // Para logout e informações do usuário
import Navbar from '../components/Navbar'; // Importe a Navbar
import Footer from '../components/Footer'; // Importe o Footer

const DashboardPage = () => {
    const { user, logout } = useAuth(); // Obtenha informações do usuário e a função de logout
    const [dashboardData, setDashboardData] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');

    useEffect(() => {
        const fetchDashboardData = async () => {
            try {
                const data = await getDashboardData();
                setDashboardData(data);
            } catch (err) {
                setError(err.message || 'Falha ao carregar dados do dashboard.');
                // Opcional: Se o erro for 401/403 (Unauthorized/Forbidden), pode-se forçar logout
                if (err.response && (err.response.status === 401 || err.response.status === 403)) {
                    logout(); // Força o logout se o token for inválido ou acesso negado
                }
            } finally {
                setLoading(false);
            }
        };

        fetchDashboardData();
    }, [logout]); // Adicione logout como dependência do useEffect

    if (loading) {
        return (
            <div className="min-h-screen flex items-center justify-center bg-gray-100">
                <p className="text-gray-700">Carregando dados do Dashboard...</p>
            </div>
        );
    }

    if (error) {
        return (
            <div className="min-h-screen flex items-center justify-center bg-red-100">
                <p className="text-red-700">Erro: {error}</p>
                <button
                    onClick={() => logout()}
                    className="ml-4 px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700"
                >
                    Voltar ao Login
                </button>
            </div>
        );
    }

    // Se user.username não existir, use user.id ou um placeholder
    const welcomeName = user && user.username ? user.username : (user && user.id ? `Usuário ${user.id}` : 'Visitante');

    return (
        <div className="min-h-screen flex flex-col bg-gray-50">
            <Navbar /> {/* Renderiza a Navbar */}

            <main className="flex-grow container mx-auto p-6">
                <h1 className="text-3xl font-bold text-gray-900 mb-6">
                    Bem-vindo, {welcomeName} ({user ? user.role : 'N/A'})!
                </h1>
                <h2 className="text-2xl font-semibold text-gray-800 mb-4">Visão Geral da Segurança e Recursos</h2>

                {dashboardData ? (
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                        {/* Exemplo de exibição de dados do backend */}
                        <div className="bg-white p-6 rounded-lg shadow-md">
                            <h3 className="text-xl font-bold text-gray-700 mb-2">Total de Usuários</h3>
                            <p className="text-4xl text-blue-600">{dashboardData.totalUsers}</p>
                        </div>
                        <div className="bg-white p-6 rounded-lg shadow-md">
                            <h3 className="text-xl font-bold text-gray-700 mb-2">Total de Recursos</h3>
                            <p className="text-4xl text-green-600">{dashboardData.totalResources}</p>
                        </div>
                        <div className="bg-white p-6 rounded-lg shadow-md">
                            <h3 className="text-xl font-bold text-gray-700 mb-2">Logs de Acesso Recentes</h3>
                            {dashboardData.recentLogs && dashboardData.recentLogs.length > 0 ? (
                                <ul className="list-disc list-inside text-gray-600">
                                    {dashboardData.recentLogs.slice(0, 5).map((log, index) => (
                                        <li key={index}>
                                            {new Date(log.timestamp).toLocaleString()}: {log.action} - {log.status} (User ID: {log.user_id})
                                        </li>
                                    ))}
                                </ul>
                            ) : (
                                <p className="text-gray-500">Nenhum log recente.</p>
                            )}
                        </div>
                        {/* Você pode adicionar mais blocos aqui para outras informações do dashboard */}
                    </div>
                ) : (
                    <p className="text-gray-600">Nenhum dado do dashboard disponível.</p>
                )}
            </main>

            <Footer /> {/* Renderiza o Footer */}
        </div>
    );
};

export default DashboardPage;