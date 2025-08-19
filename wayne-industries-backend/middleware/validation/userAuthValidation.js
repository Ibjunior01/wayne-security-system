
const { body, validationResult } = require('express-validator');

// Middleware para tratamento de erros de validação
const handleValidationErrors = (req, res, next) => {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
        return res.status(400).json({ errors: errors.array() });
    }
    next();
};

// --- Regras de Validação para Registro de Usuário ---
const validateRegister = [
    body('username')
        .notEmpty().withMessage('O nome de usuário é obrigatório.')
        .isLength({ min: 3 }).withMessage('O nome de usuário deve ter no mínimo 3 caracteres.')
        .trim(),
    body('email')
        .notEmpty().withMessage('O email é obrigatório.')
        .isEmail().withMessage('Formato de email inválido.')
        .normalizeEmail(), // Converte para minúsculas e remove pontos em alguns domínios
    body('password')
        .notEmpty().withMessage('A senha é obrigatória.')
        .isLength({ min: 6 }).withMessage('A senha deve ter no mínimo 6 caracteres.'),
    body('role')
        .notEmpty().withMessage('A função (role) é obrigatória.')
        .isIn(['manager', 'security_admin', 'user']).withMessage('Função inválida. Valores permitidos: manager, security_admin, user.'),
    handleValidationErrors // Middleware para verificar e retornar erros
];

// --- Regras de Validação para Login de Usuário ---
const validateLogin = [
    body('email')
        .notEmpty().withMessage('O email é obrigatório para o login.')
        .isEmail().withMessage('Formato de email inválido.'),
    body('password')
        .notEmpty().withMessage('A senha é obrigatória para o login.'),
    handleValidationErrors
];

// --- Regras de Validação para Atualização de Usuário (Admin/Self-Update) ---
const validateUserUpdate = [
    body('username')
        .optional() // Todos os campos são opcionais na atualização
        .isLength({ min: 3 }).withMessage('O nome de usuário deve ter no mínimo 3 caracteres se fornecido.')
        .trim(),
    body('email')
        .optional()
        .isEmail().withMessage('Formato de email inválido se fornecido.')
        .normalizeEmail(),
    body('password')
        .optional()
        .isLength({ min: 6 }).withMessage('A senha deve ter no mínimo 6 caracteres se fornecida.'),
    body('role')
        .optional()
        .isIn(['manager', 'security_admin', 'user']).withMessage('Função inválida se fornecida. Valores permitidos: manager, security_admin, user.'),
    handleValidationErrors
];

module.exports = {
    validateRegister,
    validateLogin,
    validateUserUpdate
};