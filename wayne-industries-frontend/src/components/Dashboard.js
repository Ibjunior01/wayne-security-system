
import React, { useEffect, useState } from 'react';
import { getDashboardData } from '../api/dashboardApi'; // Assumindo que você tem isso
import { Pie, Bar } from 'react-chartjs-2'; // Importe os componentes de gráfico
import { Chart as ChartJS, ArcElement, Tooltip, Legend, CategoryScale, LinearScale, BarElement, Title } from 'chart.js';

// Registrar os elementos e escalas necessários do Chart.js
ChartJS.register(ArcElement, Tooltip, Legend, CategoryScale, LinearScale, BarElement, Title);

const Dashboard = () => {
    const [dashboardStats, setDashboardStats] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    useEffect(() => {
        const fetchStats = async () => {
            try {
                // Obtenha o token de autenticação (armazenado no localStorage, Context, Redux, etc.)
                const token = localStorage.getItem('token'); // Exemplo
                if (!token) {
                    throw new Error('Token de autenticação não encontrado.');
                }
                const data = await getDashboardData(token);
                setDashboardStats(data);
                setLoading(false);
            } catch (err) {
                console.error("Erro ao carregar dados do dashboard:", err);
                setError("Não foi possível carregar os dados do dashboard. Tente novamente.");
                setLoading(false);
            }
        };

        fetchStats();
    }, []); // O array vazio garante que isso rode apenas uma vez ao montar o componente

    if (loading) {
        return <div>Carregando dados do dashboard...</div>;
    }

    if (error) {
        return <div style={{ color: 'red' }}>{error}</div>;
    }

    // --- Dados para Gráficos ---

    // 1. Gráfico de Pizza: Usuários por Cargo
    const usersByRoleData = {
        labels: dashboardStats.users.byRole.map(item => item.role),
        datasets: [{
            label: 'Usuários',
            data: dashboardStats.users.byRole.map(item => item.count),
            backgroundColor: [
                'rgba(255, 99, 132, 0.6)', // Cor para security_admin
                'rgba(54, 162, 235, 0.6)', // Cor para manager
                'rgba(75, 192, 192, 0.6)'  // Cor para user
            ],
            borderColor: [
                'rgba(255, 99, 132, 1)',
                'rgba(54, 162, 235, 1)',
                'rgba(75, 192, 192, 1)'
            ],
            borderWidth: 1,
        }],
    };

    // 2. Gráfico de Barras: Recursos por Tipo
    const resourcesByTypeData = {
        labels: dashboardStats.resources.byType.map(item => item.type),
        datasets: [{
            label: 'Quantidade de Recursos',
            data: dashboardStats.resources.byType.map(item => item.count),
            backgroundColor: 'rgba(153, 102, 255, 0.6)', // Cor única para barras
            borderColor: 'rgba(153, 102, 255, 1)',
            borderWidth: 1,
        }],
    };

    // 3. Gráfico de Pizza: Tentativas de Login
    const loginAttemptsChartData = {
        labels: dashboardStats.accessLogs.loginAttempts.map(item => item.status === 'granted' ? 'Sucesso' : 'Falha'),
        datasets: [{
            label: 'Tentativas de Login',
            data: dashboardStats.accessLogs.loginAttempts.map(item => item.count),
            backgroundColor: [
                'rgba(75, 192, 192, 0.6)', // Sucesso
                'rgba(255, 99, 132, 0.6)'  // Falha
            ],
            borderColor: [
                'rgba(75, 192, 192, 1)',
                'rgba(255, 99, 132, 1)'
            ],
            borderWidth: 1,
        }],
    };

    return (
        <div style={{ padding: '20px', maxWidth: '1200px', margin: 'auto' }}>
            <h1>Bem-vindo, {dashboardStats.user ? dashboardStats.user.username : 'Usuário'}!</h1>
            <h2>Visão Geral da Segurança e Recursos</h2>

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: '20px', marginBottom: '40px' }}>
                {/* Card: Total de Usuários */}
                <div style={cardStyle}>
                    <h3>Total de Usuários</h3>
                    <p style={kpiNumberStyle}>{dashboardStats.users.total}</p>
                </div>

                {/* Card: Total de Recursos */}
                <div style={cardStyle}>
                    <h3>Total de Recursos</h3>
                    <p style={kpiNumberStyle}>{dashboardStats.resources.total}</p>
                </div>
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '20px' }}>
                {/* Gráfico de Pizza: Usuários por Cargo */}
                <div style={chartContainerStyle}>
                    <h3>Usuários por Cargo</h3>
                    <Pie data={usersByRoleData} options={pieChartOptions} />
                    
                </div>

                {/* Gráfico de Barras: Recursos por Tipo */}
                <div style={chartContainerStyle}>
                    <h3>Recursos por Tipo</h3>
                    <Bar data={resourcesByTypeData} options={barChartOptions} />
                    
                </div>

                {/* Gráfico de Pizza: Tentativas de Login */}
                <div style={chartContainerStyle}>
                    <h3>Tentativas de Login (Últimos 7 Dias)</h3>
                    <Pie data={loginAttemptsChartData} options={pieChartOptions} />
                </div>
            </div>

            {/* Tabela de Logs de Acesso Recentes */}
            <h2 style={{ marginTop: '40px' }}>Logs de Acesso Recentes</h2>
            <div style={tableContainerStyle}>
                <table>
                    <thead>
                        <tr>
                            <th>ID</th>
                            <th>Área</th>
                            <th>Status</th>
                            <th>Usuário</th>
                            <th>Email</th>
                            <th>Hora</th>
                        </tr>
                    </thead>
                    <tbody>
                        {dashboardStats.accessLogs.latest.length > 0 ? (
                            dashboardStats.accessLogs.latest.map(log => (
                                <tr key={log.id}>
                                    <td>{log.id}</td>
                                    <td>{log.access_area}</td>
                                    <td>{log.status}</td>
                                    <td>{log.username || 'N/A'}</td>
                                    <td>{log.email || 'N/A'}</td>
                                    <td>{new Date(log.access_time).toLocaleString('pt-BR')}</td>
                                </tr>
                            ))
                        ) : (
                            <tr><td colSpan="6" style={{ textAlign: 'center' }}>Nenhum log recente.</td></tr>
                        )}
                    </tbody>
                </table>
            </div>

            <p style={{ textAlign: 'center', marginTop: '50px', fontSize: '0.9em', color: '#666' }}>
                © 2025 Wayne Industries. Todos os direitos reservados.
            </p>
        </div>
    );
};

// Estilos básicos para o exemplo
const cardStyle = {
    backgroundColor: '#f9f9f9',
    padding: '20px',
    borderRadius: '8px',
    boxShadow: '0 2px 4px rgba(0,0,0,0.1)',
    textAlign: 'center'
};

const kpiNumberStyle = {
    fontSize: '2.5em',
    fontWeight: 'bold',
    color: '#333'
};

const chartContainerStyle = {
    backgroundColor: '#f9f9f9',
    padding: '20px',
    borderRadius: '8px',
    boxShadow: '0 2px 4px rgba(0,0,0,0.1)',
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    justifyContent: 'center',
    height: '400px' // Altura fixa para os gráficos
};

const tableContainerStyle = {
    backgroundColor: '#f9f9f9',
    padding: '20px',
    borderRadius: '8px',
    boxShadow: '0 2px 4px rgba(0,0,0,0.1)',
    overflowX: 'auto'
};

const pieChartOptions = {
    responsive: true,
    maintainAspectRatio: false, // Permite controlar a altura do contêiner
    plugins: {
        legend: {
            position: 'top',
        },
        title: {
            display: false, // O título já está no h3 acima
            text: 'Gráfico de Pizza',
        },
    },
};

const barChartOptions = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
        legend: {
            display: false,
        },
        title: {
            display: false,
            text: 'Gráfico de Barras',
        },
    },
    scales: {
        y: {
            beginAtZero: true,
            ticks: {
                stepSize: 1, // Garante que os ticks sejam números inteiros
            }
        }
    }
};

export default Dashboard;