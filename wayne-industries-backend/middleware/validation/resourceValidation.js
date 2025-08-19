
const { body, validationResult } = require('express-validator');

// Regras de validação para a criação de um recurso
const validateCreateResource = [
    body('name')
        .notEmpty().withMessage('O nome do recurso é obrigatório.')
        .isString().withMessage('O nome do recurso deve ser uma string.')
        .trim(), // Remove espaços em branco do início/fim
    body('type')
        .notEmpty().withMessage('O tipo do recurso é obrigatório.')
        .isString().withMessage('O tipo do recurso deve ser uma string.')
        .trim(),
    body('location')
        .optional() // É opcional
        .isString().withMessage('A localização deve ser uma string.')
        .trim(),
    body('is_available')
        .optional() // É opcional
        .isBoolean().withMessage('O status de disponibilidade deve ser um booleano (true/false).')
        .toBoolean(), // Converte o valor para booleano

    // Middleware para verificar os resultados da validação
    (req, res, next) => {
        const errors = validationResult(req);
        if (!errors.isEmpty()) {
            // Se houver erros, retorna um status 400 com os erros
            return res.status(400).json({ errors: errors.array() });
        }
        next(); // Se não houver erros, passa para o próximo middleware/controlador
    }
];

// Regras de validação para a atualização de um recurso (todos opcionais, mas se presentes, devem ser válidos)
const validateUpdateResource = [
    body('name')
        .optional() // Todos os campos são opcionais na atualização
        .isString().withMessage('O nome do recurso deve ser uma string.')
        .trim(),
    body('type')
        .optional()
        .isString().withMessage('O tipo do recurso deve ser uma string.')
        .trim(),
    body('location')
        .optional()
        .isString().withMessage('A localização deve ser uma string.')
        .trim(),
    body('is_available')
        .optional()
        .isBoolean().withMessage('O status de disponibilidade deve ser um booleano (true/false).')
        .toBoolean(),

    // Middleware para verificar os resultados da validação
    (req, res, next) => {
        const errors = validationResult(req);
        if (!errors.isEmpty()) {
            return res.status(400).json({ errors: errors.array() });
        }
        next();
    }
];

module.exports = {
    validateCreateResource,
    validateUpdateResource
};