// front/src/context/AuthContext.js
import React, { createContext, useState, useEffect, useContext } from 'react';
import axios from 'axios';

const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
    const [token, setToken] = useState(null);
    const [user, setUser] = useState(null); // user pode conter { id, role }
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const loadUser = async () => {
            const storedToken = localStorage.getItem('token');
            const storedRole = localStorage.getItem('role'); // <-- NOVO: Carrega a role também
            if (storedToken && storedRole) { // <-- NOVO: Verifica ambos
                try {
                    const decodedToken = JSON.parse(atob(storedToken.split('.')[1]));
                    if (decodedToken && decodedToken.user && decodedToken.user.id && decodedToken.user.role === storedRole) {
                        setToken(storedToken);
                        setUser({ id: decodedToken.user.id, role: storedRole }); // Use a storedRole
                    } else {
                        console.warn("Token ou role armazenado inválido/incompleto. Limpando.");
                        localStorage.removeItem('token');
                        localStorage.removeItem('role'); // Limpa se for inválido
                    }
                } catch (error) {
                    console.error("Erro ao decodificar token do localStorage:", error);
                    localStorage.removeItem('token');
                    localStorage.removeItem('role');
                    setToken(null);
                    setUser(null);
                }
            }
            setLoading(false);
        };
        loadUser();
    }, []);

    const login = async (email, password) => {
        try {
            const res = await axios.post('/api/auth/login', { email, password });
            const { token: receivedToken, role } = res.data; // <-- Garanta que 'role' é desestruturada aqui

            localStorage.setItem('token', receivedToken);
            localStorage.setItem('role', role); // <-- NOVO: Armazena a role no localStorage
            setToken(receivedToken);

            // Decodifica o novo token para obter o id do usuário (se a role já veio na resposta, use-a)
            try {
                const decodedToken = JSON.parse(atob(receivedToken.split('.')[1]));
                if (decodedToken && decodedToken.user && decodedToken.user.id) {
                    setUser({ id: decodedToken.user.id, role: role }); // Use a role que veio na resposta, é mais confiável para o estado imediato
                } else {
                    console.error("Token recebido do login inválido ou incompleto.");
                    throw new Error("Token de login inválido.");
                }
            } catch (decodeError) {
                console.error("Erro ao decodificar token do login:", decodeError);
                throw new Error("Erro de autenticação: token malformado.");
            }

            return res.data;
        } catch (error) {
            console.error('Erro no login:', error.response ? error.response.data : error.message);
            throw error;
        }
    };

    const logout = () => {
        localStorage.removeItem('token');
        localStorage.removeItem('role'); // <-- NOVO: Remove a role também
        setToken(null);
        setUser(null);
    };

    const authContextValue = {
        token,
        user,
        isAuthenticated: !!token,
        isLoading: loading,
        login,
        logout,
        hasRole: (requiredRole) => user && user.role === requiredRole,
        hasAnyRole: (requiredRoles) => user && requiredRoles.includes(user.role)
    };

    if (loading) {
        // Renderiza um placeholder enquanto o AuthContext verifica o token inicial
        // Isso impede redirecionamentos indesejados antes que o estado de autenticação seja conhecido
        return <div className="min-h-screen flex items-center justify-center bg-gray-100"><p className="text-gray-700">Carregando autenticação...</p></div>;
    }

    return (
        <AuthContext.Provider value={authContextValue}>
            {children}
        </AuthContext.Provider>
    );
};

export const useAuth = () => useContext(AuthContext);