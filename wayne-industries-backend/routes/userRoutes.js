
const express = require('express');
const userController = require('../controllers/userController');
const authMiddleware = require('../middleware/authMiddleware'); // Middleware de autenticação
const router = express.Router();

// Rotas protegidas por autenticação
router.use(authMiddleware); // Todas as rotas abaixo usarão este middleware

// READ
router.get('/', userController.getAllUsers); // Listar todos os usuários (geralmente apenas para admins)
router.get('/:id', userController.getUserById); // Obter usuário por ID

// CREATE (se for uma rota para admins criarem, o register em authRoutes é para o self-signup)
router.post('/', userController.createUser);

// UPDATE
router.put('/:id', userController.updateUser);

// DELETE
router.delete('/:id', userController.deleteUser);

module.exports = router;