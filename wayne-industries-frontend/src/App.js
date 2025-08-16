
import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import LoginPage from './pages/LoginPage';
import DashboardPage from './pages/DashboardPage';
import ResourcesPage from './pages/ResourcesPage';
import SecurityPage from './pages/SecurityPage';
import UnauthorizedPage from './pages/UnauthorizedPage';
import { useAuth } from './context/AuthContext'; // 

// Componente de rota privada
const PrivateRoute = ({ children, allowedRoles }) => {
    const { isAuthenticated, user, isLoading } = useAuth(); // <-- NOVO: Use o hook useAuth

    if (isLoading) {
        // Renderiza algo enquanto o AuthContext está carregando
        return <div className="min-h-screen flex items-center justify-center bg-gray-100"><p className="text-gray-700">Verificando acesso...</p></div>;
    }

    if (!isAuthenticated) {
        return <Navigate to="/login" replace />; // Use replace para não empilhar histórico
    }

    if (allowedRoles && (!user || !allowedRoles.includes(user.role))) {
        return <Navigate to="/unauthorized" replace />;
    }

    return children;
};

function App() {
    return (
        <Router>
            <Routes>
                <Route path="/login" element={<LoginPage />} />
                <Route
                    path="/dashboard"
                    element={
                        <PrivateRoute allowedRoles={['employee', 'manager', 'security_admin']}>
                            <DashboardPage />
                        </PrivateRoute>
                    }
                />
                <Route
                    path="/resources"
                    element={
                        <PrivateRoute allowedRoles={['manager', 'security_admin']}>
                            <ResourcesPage />
                        </PrivateRoute>
                    }
                />
                <Route
                    path="/security"
                    element={
                        <PrivateRoute allowedRoles={['security_admin']}>
                            <SecurityPage />
                        </PrivateRoute>
                    }
                />
                <Route path="/unauthorized" element={<UnauthorizedPage />} />
                {/* Rota padrão: redireciona para login se tentar acessar a raiz sem estar logado */}
                <Route path="/" element={<Navigate to="/login" replace />} />
                {/* Rota para qualquer caminho não correspondido (404), redireciona para login também */}
                <Route path="*" element={<Navigate to="/login" replace />} />
            </Routes>
        </Router>
    );
}

export default App;