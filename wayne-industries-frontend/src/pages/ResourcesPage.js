
import React, { useEffect, useState } from 'react';
import { getResources } from '../api/resourcesApi'; // Importe a função API
import { useAuth } from '../context/AuthContext';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';

const ResourcesPage = () => {
    const { logout } = useAuth(); // Para logout em caso de erro de autenticação
    const [resources, setResources] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');

    useEffect(() => {
        const fetchResources = async () => {
            try {
                const data = await getResources();
                setResources(data);
            } catch (err) {
                setError(err.message || 'Falha ao carregar recursos.');
                if (err.response && (err.response.status === 401 || err.response.status === 403)) {
                    logout(); // Força o logout se o token for inválido ou acesso negado
                }
            } finally {
                setLoading(false);
            }
        };

        fetchResources();
    }, [logout]); // Adicione logout como dependência do useEffect

    if (loading) {
        return (
            <div className="min-h-screen flex items-center justify-center bg-gray-100">
                <p className="text-gray-700">Carregando Recursos...</p>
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

    return (
        <div className="min-h-screen flex flex-col bg-gray-50">
            <Navbar />

            <main className="flex-grow container mx-auto p-6">
                <h1 className="text-3xl font-bold text-gray-900 mb-6">Gerenciamento de Recursos</h1>

                <div className="bg-white p-6 rounded-lg shadow-md">
                    <h2 className="text-2xl font-semibold text-gray-800 mb-4">Recursos Disponíveis</h2>
                    {resources.length > 0 ? (
                        <div className="overflow-x-auto">
                            <table className="min-w-full bg-white">
                                <thead className="bg-gray-200">
                                    <tr>
                                        <th className="py-2 px-4 border-b text-left text-gray-600">ID</th>
                                        <th className="py-2 px-4 border-b text-left text-gray-600">Nome</th>
                                        <th className="py-2 px-4 border-b text-left text-gray-600">Tipo</th>
                                        <th className="py-2 px-4 border-b text-left text-gray-600">Localização</th>
                                        <th className="py-2 px-4 border-b text-left text-gray-600">Disponível</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    {resources.map((resource) => (
                                        <tr key={resource.id} className="hover:bg-gray-50">
                                            <td className="py-2 px-4 border-b text-gray-800">{resource.id}</td>
                                            <td className="py-2 px-4 border-b text-gray-800">{resource.name}</td>
                                            <td className="py-2 px-4 border-b text-gray-800">{resource.type}</td>
                                            <td className="py-2 px-4 border-b text-gray-800">{resource.location}</td>
                                            <td className="py-2 px-4 border-b text-gray-800">
                                                {resource.is_available ? 'Sim' : 'Não'}
                                            </td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>
                    ) : (
                        <p className="text-gray-600">Nenhum recurso encontrado.</p>
                    )}
                </div>
            </main>

            <Footer />
        </div>
    );
};

export default ResourcesPage;