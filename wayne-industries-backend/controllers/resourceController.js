
const ResourceModel = require('../models/resourceModel');

// --- READ ---
exports.getAllResources = async (req, res) => {
    try {
        const resources = await ResourceModel.findAll();
        res.json(resources);
    } catch (err) {
        console.error(err.message);
        res.status(500).send('Erro no servidor ao buscar recursos.');
    }
};

exports.getResourceById = async (req, res) => {
    try {
        const resource = await ResourceModel.findById(req.params.id);
        if (!resource) {
            return res.status(404).json({ msg: 'Recurso não encontrado.' });
        }
        res.json(resource);
    } catch (err) {
        console.error(err.message);
        res.status(500).send('Erro no servidor ao buscar recurso.');
    }
};

// --- CREATE ---
exports.createResource = async (req, res) => {
    const { name, type, location, status } = req.body;
    if (!name || !type) {
        return res.status(400).json({ msg: 'Nome e tipo do recurso são obrigatórios.' });
    }
    // Exemplo de autorização: apenas managers ou security_admins podem criar recursos
    if (req.user.role !== 'manager' && req.user.role !== 'security_admin') {
        return res.status(403).json({ msg: 'Acesso negado. Apenas gerentes ou administradores de segurança podem criar recursos.' });
    }

    try {
        const newResourceId = await ResourceModel.create(name, type, location, status);
        res.status(201).json({ msg: 'Recurso criado com sucesso!', resourceId: newResourceId });
    } catch (err) {
        console.error(err.message);
        res.status(500).send('Erro no servidor ao criar recurso.');
    }
};

// --- UPDATE ---
exports.updateResource = async (req, res) => {
    const { name, type, location, status } = req.body;
    const resourceIdToUpdate = req.params.id;

    // Exemplo de autorização: apenas managers ou security_admins podem atualizar recursos
    if (req.user.role !== 'manager' && req.user.role !== 'security_admin') {
        return res.status(403).json({ msg: 'Acesso negado. Apenas gerentes ou administradores de segurança podem atualizar recursos.' });
    }

    try {
        const affectedRows = await ResourceModel.update(resourceIdToUpdate, name, type, location, status);
        if (affectedRows === 0) {
            return res.status(404).json({ msg: 'Recurso não encontrado ou nenhum dado para atualizar.' });
        }
        res.json({ msg: 'Recurso atualizado com sucesso!' });
    } catch (err) {
        console.error(err.message);
        res.status(500).send('Erro no servidor ao atualizar recurso.');
    }
};

// --- DELETE ---
exports.deleteResource = async (req, res) => {
    const resourceIdToDelete = req.params.id;
    // Exemplo de autorização: apenas security_admins podem deletar recursos
    if (req.user.role !== 'security_admin') {
        return res.status(403).json({ msg: 'Acesso negado. Apenas administradores de segurança podem deletar recursos.' });
    }

    try {
        const affectedRows = await ResourceModel.delete(resourceIdToDelete);
        if (affectedRows === 0) {
            return res.status(404).json({ msg: 'Recurso não encontrado.' });
        }
        res.json({ msg: 'Recurso deletado com sucesso!' });
    } catch (err) {
        console.error(err.message);
        res.status(500).send('Erro no servidor ao deletar recurso.');
    }
};