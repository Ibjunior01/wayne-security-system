
import React from 'react';
import { Link } from 'react-router-dom';

const UnauthorizedPage = () => {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-red-50">
      <h1 className="text-4xl font-bold text-red-800 mb-4">Acesso Negado!</h1>
      <p className="text-lg text-red-600 mb-8">
        Você não tem permissão para acessar esta página.
      </p>
      <Link
        to="/login"
        className="px-6 py-3 bg-red-600 text-white rounded-lg shadow-md hover:bg-red-700 transition duration-300"
      >
        Voltar ao Login
      </Link>
      <Link
        to="/"
        className="px-6 py-3 bg-gray-600 text-white rounded-lg shadow-md hover:bg-gray-700 transition duration-300 mt-4"
      >
        Ir para a Página Inicial
      </Link>
    </div>
  );
};

export default UnauthorizedPage;