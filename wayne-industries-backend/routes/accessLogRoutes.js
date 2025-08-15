
const express = require('express');
const accessLogController = require('../controllers/accessLogController');
const authMiddleware = require('../middleware/authMiddleware');
const router = express.Router();

// As rotas de log de acesso são protegidas e geralmente apenas para leitura por admins
router.use(authMiddleware);

// READ (apenas para admins)
router.get('/', accessLogController.getAllAccessLogs);
router.get('/:id', accessLogController.getAccessLogById);

// Note: A criação de logs de acesso (createAccessLog) é geralmente feita internamente por outros controllers
// (ex: na função de login ou quando um usuário tenta acessar uma área restrita), e não por uma rota CRUD direta para o frontend.
// Se você precisar de uma API para registrar logs de acesso de um sistema externo, poderia adicioná-la aqui.

module.exports = router;