
const AccessLogModel = require('../models/accessLogModel');

// --- READ ---
exports.getAllAccessLogs = async (req, res) => {
    try {
        // Apenas admin de segurança pode ver todos os logs de acesso
        if (req.user.role !== 'security_admin') {
            return res.status(403).json({ msg: 'Acesso negado. Apenas administradores de segurança podem listar logs de acesso.' });
        }
        const logs = await AccessLogModel.findAll();
        res.json(logs);
    } catch (err) {
        console.error(err.message);
        res.status(500).send('Erro no servidor ao buscar logs de acesso.');
    }
};

exports.getAccessLogById = async (req, res) => {
    try {
        // Apenas admin de segurança pode ver logs de acesso específicos
        if (req.user.role !== 'security_admin') {
            return res.status(403).json({ msg: 'Acesso negado.' });
        }
        const log = await AccessLogModel.findById(req.params.id);
        if (!log) {
            return res.status(404).json({ msg: 'Log de acesso não encontrado.' });
        }
        res.json(log);
    } catch (err) {
        console.error(err.message);
        res.status(500).send('Erro no servidor ao buscar log de acesso.');
    }
};

// --- CREATE ---
// Esta função será chamada internamente por outros controladores (ex: quando um login é tentado)
// ou por um sistema de portaria digital. Não é uma rota diretamente acessível pelo frontend do CRUD.
exports.createAccessLog = async (userId, accessArea, status) => {
    try {
        const newLogId = await AccessLogModel.create(userId, accessArea, status);
        console.log(`Log de acesso registrado: ID ${newLogId}`);
        return newLogId;
    } catch (err) {
        console.error('Erro ao registrar log de acesso:', err.message);
        // Não jogamos o erro para não interromper a requisição principal
        return null; 
    }
};