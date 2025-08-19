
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
    // A VALIDAÇÃO JÁ É FEITA PELO MIDDLEWARE 'validateCreateResource'
    const { name, type, location, is_available } = req.body;

    try {
        const newResourceId = await ResourceModel.create(name, type, location, is_available);
        res.status(201).json({ msg: 'Recurso criado com sucesso!', resourceId: newResourceId });
    } catch (err) {
        console.error(err.message);
        res.status(500).send('Erro no servidor ao criar recurso.');
    }
};

// --- UPDATE ---
exports.updateResource = async (req, res) => {
    // A VALIDAÇÃO JÁ É FEITA PELO MIDDLEWARE 'validateUpdateResource'
    const { name, type, location, is_available } = req.body;
    const resourceIdToUpdate = req.params.id;

    try {
        const affectedRows = await ResourceModel.update(resourceIdToUpdate, name, type, location, is_available);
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