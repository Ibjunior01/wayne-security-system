
const express = require('express');
const resourceController = require('../controllers/resourceController');

const { auth, authorizeRoles } = require('../middleware/authMiddleware');
// Importar as regras de validação
const { validateCreateResource, validateUpdateResource } = require('../middleware/validation/resourceValidation'); 

const router = express.Router();

// READ - Obter todos os recursos
router.get('/', auth, authorizeRoles(['manager', 'security_admin']), resourceController.getAllResources);

// READ - Obter recurso por ID
router.get('/:id', auth, authorizeRoles(['manager', 'security_admin']), resourceController.getResourceById);

// CREATE - Criar um novo recurso
// Adicionar o middleware de validação antes do controlador
router.post('/', auth, authorizeRoles(['security_admin']), validateCreateResource, resourceController.createResource); 

// UPDATE - Atualizar um recurso
// Adicionar o middleware de validação antes do controlador
router.put('/:id', auth, authorizeRoles(['security_admin']), validateUpdateResource, resourceController.updateResource); 

// DELETE - Deletar um recurso
router.delete('/:id', auth, authorizeRoles(['security_admin']), resourceController.deleteResource);

module.exports = router;