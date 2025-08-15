
const express = require('express');
const resourceController = require('../controllers/resourceController');
const authMiddleware = require('../middleware/authMiddleware');
const router = express.Router();

// Todas as rotas de recurso exigem autenticação
router.use(authMiddleware);

// READ
router.get('/', resourceController.getAllResources);
router.get('/:id', resourceController.getResourceById);

// CREATE
router.post('/', resourceController.createResource);

// UPDATE
router.put('/:id', resourceController.updateResource);

// DELETE
router.delete('/:id', resourceController.deleteResource);

module.exports = router;