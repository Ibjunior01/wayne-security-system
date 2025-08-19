
const express = require('express');
const userController = require('../controllers/userController');
const { auth, authorizeRoles } = require('../middleware/authMiddleware');
// Importar as regras de validação de userAuthValidation.js
const { validateRegister, validateUserUpdate } = require('../middleware/validation/userAuthValidation'); 

const router = express.Router();

// Rotas de Usuário - Apenas para security_admin (exemplo)

// CREATE - Criar um novo usuário (geralmente por um admin)
// Usamos validateRegister aqui, pois a criação por admin é semelhante ao registro inicial
router.post('/', auth, authorizeRoles(['security_admin']), validateRegister, userController.createUser); 

// READ - Obter todos os usuários
router.get('/', auth, authorizeRoles(['manager', 'security_admin']), userController.getAllUsers);

// READ - Obter usuário por ID
router.get('/:id', auth, authorizeRoles(['manager', 'security_admin']), userController.getUserById);

// UPDATE - Atualizar um usuário
router.put('/:id', auth, authorizeRoles(['security_admin']), validateUserUpdate, userController.updateUser); 

// DELETE - Deletar um usuário
router.delete('/:id', auth, authorizeRoles(['security_admin']), userController.deleteUser);

module.exports = router;