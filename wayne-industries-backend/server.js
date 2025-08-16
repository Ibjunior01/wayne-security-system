// server.js
const express = require('express');
const cors = require('cors');
require('dotenv').config();
const app = express();

// Importar rotas
const authRoutes = require('./routes/authRoutes');
const userRoutes = require('./routes/userRoutes');
const resourceRoutes = require('./routes/resourceRoutes');
const accessLogRoutes = require('./routes/accessLogRoutes');
const dashboardRoutes = require('./routes/dashboardRoutes'); // <-- Adicione esta linha

// Middlewares
app.use(express.json());
app.use(cors());

// Rotas da API
app.use('/api/auth', authRoutes);
app.use('/api/users', userRoutes);
app.use('/api/resources', resourceRoutes);
app.use('/api/access-logs', accessLogRoutes);
app.use('/api/dashboard', dashboardRoutes); // <-- Adicione esta linha para as rotas do dashboard

// Rota de teste
app.get('/', (req, res) => {
    res.send('Backend da Wayne Industries está online!');
});

const PORT = process.env.PORT || 3001;
app.listen(PORT, () => console.log(`Servidor rodando na porta ${PORT}`));