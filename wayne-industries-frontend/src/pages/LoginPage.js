
import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext'; // <-- Importe o hook useAuth
import InputField from '../components/InputField'; // <-- Importe o componente InputField (se você já tiver ele)

const LoginPage = () => {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [error, setError] = useState('');
    const [loading, setLoading] = useState(false); // Estado de carregamento para o botão

    const { login } = useAuth(); // Obtenha a função de login do contexto
    const navigate = useNavigate(); // Hook para navegação programática

    const handleSubmit = async (e) => {
        e.preventDefault(); // Previne o comportamento padrão do formulário
        setError(''); // Limpa erros anteriores
        setLoading(true); // Inicia o carregamento

        try {
            await login(email, password); // Chama a função de login do AuthContext
            // Se o login for bem-sucedido, redireciona para o dashboard
            navigate('/dashboard'); // Ou para a home page, ou para uma rota específica baseada na role
        } catch (err) {
            // Captura erros do login (vindos do backend)
            setError(err.response?.data?.msg || 'Erro ao fazer login. Tente novamente.');
        } finally {
            setLoading(false); // Finaliza o carregamento
        }
    };

    return (
        <div className="min-h-screen flex items-center justify-center bg-gray-100">
            <div className="bg-white p-8 rounded-lg shadow-md w-full max-w-md">
                <h2 className="text-2xl font-bold text-center text-gray-800 mb-6">Login</h2>
                <form onSubmit={handleSubmit}>
                    {/* Reutilize o InputField se você o tiver, caso contrário, use um input padrão */}
                    <InputField
                        label="Email"
                        type="email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="seu@email.com"
                        required
                    />
                    <InputField
                        label="Senha"
                        type="password"
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        placeholder="Sua senha secreta"
                        required
                    />

                    {error && <p className="text-red-500 text-sm mt-2">{error}</p>}

                    <button
                        type="submit"
                        className="w-full bg-blue-600 text-white p-3 rounded-lg mt-6 hover:bg-blue-700 transition duration-300 disabled:opacity-50 disabled:cursor-not-allowed"
                        disabled={loading}
                    >
                        {loading ? 'Entrando...' : 'Entrar'}
                    </button>
                </form>
            </div>
        </div>
    );
};

export default LoginPage;