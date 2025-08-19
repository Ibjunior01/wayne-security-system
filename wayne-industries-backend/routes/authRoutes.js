
const express = require('express');
const authController = require('../controllers/authController');
const { auth } = require('../middleware/authMiddleware'); 

// Importar as regras de validação de userAuthValidation.js
const { validateRegister, validateLogin } = require('../middleware/validation/userAuthValidation');

const router = express.Router();

// Rota de registro de usuário
router.post('/register', validateRegister, authController.register); 

// Rota de login de usuário
router.post('/login', validateLogin, authController.login); 

// Exemplo de rota protegida que retorna informações do usuário logado
// router.get('/me', auth, authController.getMe); // Se você tiver esta rota

module.exports = router;