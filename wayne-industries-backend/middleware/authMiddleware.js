// backend/middleware/authMiddleware.js
const jwt = require('jsonwebtoken');

// Middleware de autenticação
const auth = (req, res, next) => {
    // Obter o token do cabeçalho
    const token = req.header('x-auth-token');

    // Verificar se não há token
    if (!token) {
        return res.status(401).json({ msg: 'Nenhum token, autorização negada' });
    }

    try {
        // Verificar o token
        const decoded = jwt.verify(token, process.env.JWT_SECRET);

        // Anexar o usuário e sua role à requisição
        // O payload do token deve ter 'user: { id, role }'
        req.user = decoded.user;
        next();
    } catch (err) {
        res.status(401).json({ msg: 'Token não é válido' });
    }
};

// Middleware de autorização por roles
const authorizeRoles = (allowedRoles) => {
    return (req, res, next) => {
        // Se a role do usuário não estiver definida (por exemplo, auth middleware falhou ou não foi executado)
        if (!req.user || !req.user.role) {
            return res.status(401).json({ msg: 'Acesso negado, role do usuário não encontrada' });
        }

        // Verificar se a role do usuário está entre as roles permitidas
        if (!allowedRoles.includes(req.user.role)) {
            return res.status(403).json({ msg: 'Acesso negado, você não tem a permissão necessária' });
        }
        next();
    };
};

// Exporte ambos os middlewares como propriedades de um objeto
module.exports = {
    auth,
    authorizeRoles
};