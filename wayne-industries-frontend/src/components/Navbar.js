
import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext'; // Para usar o estado de autenticação e logout

const Navbar = () => {
    const { isAuthenticated, user, logout } = useAuth();
    const navigate = useNavigate();

    const handleLogout = () => {
        logout();
        navigate('/login'); // Redireciona para o login após o logout
    };

    return (
        <nav className="bg-gray-800 p-4 text-white shadow-md">
            <div className="container mx-auto flex justify-between items-center">
                <Link to="/" className="text-xl font-bold">
                    Wayne Industries
                </Link>
                <ul className="flex space-x-4">
                    {isAuthenticated ? (
                        <>
                            {user && user.role === 'security_admin' && (
                                <li>
                                    <Link to="/security" className="hover:text-gray-300">
                                        Segurança
                                    </Link>
                                </li>
                            )}
                            {(user && (user.role === 'manager' || user.role === 'security_admin')) && (
                                <li>
                                    <Link to="/resources" className="hover:text-gray-300">
                                        Recursos
                                    </Link>
                                </li>
                            )}
                            <li>
                                <Link to="/dashboard" className="hover:text-gray-300">
                                    Dashboard
                                </Link>
                            </li>
                            <li>
                                <button onClick={handleLogout} className="hover:text-gray-300">
                                    Sair ({user ? user.role : ''})
                                </button>
                            </li>
                        </>
                    ) : (
                        <li>
                            <Link to="/login" className="hover:text-gray-300">
                                Login
                            </Link>
                        </li>
                    )}
                </ul>
            </div>
        </nav>
    );
};

export default Navbar;