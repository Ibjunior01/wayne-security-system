import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import LoginPage from './pages/LoginPage';
import DashboardPage from './pages/DashboardPage';
import ResourcesPage from './pages/ResourcesPage';
import SecurityPage from './pages/SecurityPage';

// Componente de rota privada
const PrivateRoute = ({ children, allowedRoles }) => {
    const token = localStorage.getItem('token');
    const userRole = localStorage.getItem('role');

    if (!token) {
        return <Navigate to="/login" />;
    }

    if (allowedRoles && !allowedRoles.includes(userRole)) {
        return <Navigate to="/unauthorized" />; // Ou uma página de erro 403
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
                <Route path="/" element={<Navigate to="/login" />} />
                {/* Adicione outras rotas para usuários não autorizados, 404, etc. */}
            </Routes>
        </Router>
    );
}

export default App;