const express = require('express');
const cors = require('cors');
require('dotenv').config(); // Garanta que o dotenv esteja configurado para carregar as variáveis do .env
const app = express();

// Importar rotas
const authRoutes = require('./routes/authRoutes');
const userRoutes = require('./routes/userRoutes');
const resourceRoutes = require('./routes/resourceRoutes');
const accessLogRoutes = require('./routes/accessLogRoutes');
// Não há mais duplicações aqui!

// Middlewares
app.use(express.json()); // Permite que o app entenda JSON nas requisições
app.use(cors()); // Habilita CORS para o frontend (importante para comunicação entre portas diferentes)

// Rotas da API
app.use('/api/auth', authRoutes); // Rotas de autenticação (login, registro)
app.use('/api/users', userRoutes); // Rotas para CRUD de usuários
app.use('/api/resources', resourceRoutes); // Rotas para CRUD de recursos
app.use('/api/access-logs', accessLogRoutes); // Rotas para logs de acesso
// Não há mais duplicações aqui!

// Rota de teste simples para verificar se o backend está online
app.get('/', (req, res) => {
    res.send('Backend da Wayne Industries está online!');
});

// Configuração da porta
const PORT = process.env.PORT || 3001; // Usa a porta do .env ou 5000 como fallback
app.listen(PORT, () => console.log(`Servidor rodando na porta ${PORT}`));