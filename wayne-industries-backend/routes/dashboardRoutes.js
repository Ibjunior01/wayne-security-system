
const express = require('express');
const dashboardController = require('../controllers/dashboardController');
const authMiddleware = require('../middleware/authMiddleware'); // O dashboard exigirá autenticação
const router = express.Router();

// Rota para obter todos os dados do dashboard
router.get('/', authMiddleware, dashboardController.getDashboardData);

module.exports = router;