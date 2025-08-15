
const UserModel = require('../models/userModel');
const bcrypt = require('bcryptjs');

// --- READ ---
exports.getAllUsers = async (req, res) => {
    try {
        // Apenas admin de segurança pode ver todos os usuários (exemplo de autorização)
        if (req.user.role !== 'security_admin') {
            return res.status(403).json({ msg: 'Acesso negado. Apenas administradores de segurança podem listar usuários.' });
        }
        const users = await UserModel.findAll();
        res.json(users);
    } catch (err) {
        console.error(err.message);
        res.status(500).send('Erro no servidor ao buscar usuários.');
    }
};

exports.getUserById = async (req, res) => {
    try {
        const user = await UserModel.findById(req.params.id);
        if (!user) {
            return res.status(404).json({ msg: 'Usuário não encontrado.' });
        }
        // Usuário pode ver seu próprio perfil, admin pode ver qualquer um
        if (req.user.id !== user.id && req.user.role !== 'security_admin') {
            return res.status(403).json({ msg: 'Acesso negado.' });
        }
        res.json(user);
    } catch (err) {
        console.error(err.message);
        res.status(500).send('Erro no servidor ao buscar usuário.');
    }
};

// --- CREATE ---
// Note: A rota de registro já lida com a criação inicial. Esta pode ser para um admin criar sem senha inicial ou similar.
// Ou, esta pode ser a rota de registro, se você quiser mover a lógica para cá.
exports.createUser = async (req, res) => {
    const { username, email, password, role } = req.body;
    if (!username || !email || !password || !role) {
        return res.status(400).json({ msg: 'Por favor, preencha todos os campos.' });
    }
    // Apenas admin de segurança pode criar usuários (exemplo de autorização)
    if (req.user.role !== 'security_admin') {
        return res.status(403).json({ msg: 'Acesso negado. Apenas administradores de segurança podem criar usuários.' });
    }

    try {
        const existingUser = await UserModel.findByEmail(email);
        if (existingUser) {
            return res.status(400).json({ msg: 'Email já cadastrado.' });
        }

        const salt = await bcrypt.genSalt(10);
        const hashedPassword = await bcrypt.hash(password, salt);

        const newUserId = await UserModel.create(username, email, hashedPassword, role);
        res.status(201).json({ msg: 'Usuário criado com sucesso!', userId: newUserId });
    } catch (err) {
        console.error(err.message);
        res.status(500).send('Erro no servidor ao criar usuário.');
    }
};

// --- UPDATE ---
exports.updateUser = async (req, res) => {
    const { username, email, role } = req.body;
    const userIdToUpdate = req.params.id;

    // Apenas o próprio usuário ou um admin de segurança pode atualizar
    if (req.user.id !== parseInt(userIdToUpdate) && req.user.role !== 'security_admin') {
        return res.status(403).json({ msg: 'Acesso negado. Você não tem permissão para atualizar este usuário.' });
    }

    try {
        const affectedRows = await UserModel.update(userIdToUpdate, username, email, role);
        if (affectedRows === 0) {
            return res.status(404).json({ msg: 'Usuário não encontrado ou nenhum dado para atualizar.' });
        }
        res.json({ msg: 'Usuário atualizado com sucesso!' });
    } catch (err) {
        console.error(err.message);
        res.status(500).send('Erro no servidor ao atualizar usuário.');
    }
};

// --- DELETE ---
exports.deleteUser = async (req, res) => {
    const userIdToDelete = req.params.id;
    // Apenas admin de segurança pode deletar usuários
    if (req.user.role !== 'security_admin') {
        return res.status(403).json({ msg: 'Acesso negado. Apenas administradores de segurança podem deletar usuários.' });
    }
    // Não permitir que um admin delete a si mesmo (opcional, boa prática)
    if (req.user.id === parseInt(userIdToDelete)) {
        return res.status(400).json({ msg: 'Um administrador não pode deletar sua própria conta via API.' });
    }

    try {
        const affectedRows = await UserModel.delete(userIdToDelete);
        if (affectedRows === 0) {
            return res.status(404).json({ msg: 'Usuário não encontrado.' });
        }
        res.json({ msg: 'Usuário deletado com sucesso!' });
    } catch (err) {
        console.error(err.message);
        res.status(500).send('Erro no servidor ao deletar usuário.');
    }
};