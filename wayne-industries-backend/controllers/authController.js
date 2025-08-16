
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const pool = require('../config/db');
const accessLogController = require('./accessLogController'); // <-- Importe o controller de logs aqui

// Função de Login
exports.login = async (req, res) => {
    const { email, password } = req.body;

    try {
        const [rows] = await pool.query('SELECT * FROM users WHERE email = ?', [email]);
        const user = rows[0];

        if (!user) {
            // Log de tentativa de login falha (usuário não encontrado)
            // Note: Se o email não existir, user.id não estará disponível. Você pode logar com um ID padrão ou "null".
            // Para simplicidade, vamos registrar "0" ou um ID de usuário anônimo se não encontrar o usuário.
            await accessLogController.createAccessLog(user ? user.id : 0, 'login_attempt', 'denied');
            return res.status(400).json({ msg: 'Credenciais inválidas' });
        }

        const isMatch = await bcrypt.compare(password, user.password);
        if (!isMatch) {
            // Log de tentativa de login falha (senha incorreta)
            await accessLogController.createAccessLog(user.id, 'login_attempt', 'denied');
            return res.status(400).json({ msg: 'Credenciais inválidas' });
        }

        // Log de login bem-sucedido
        await accessLogController.createAccessLog(user.id, 'login', 'granted'); // <-- Log de sucesso aqui

        const payload = {
            user: {
                id: user.id,
                role: user.role
            }
        };

        jwt.sign(
            payload,
            process.env.JWT_SECRET,
            { expiresIn: '1h' },
            (err, token) => {
                if (err) throw err;
                res.json({ token, role: user.role });
            }
        );

    } catch (err) {
        console.error(err.message);
        res.status(500).send('Erro no servidor durante o login.');
    }
};

// Função de Registro
exports.register = async (req, res) => {
    const { username, email, password, role } = req.body;

    if (!username || !email || !password || !role) {
        // Se a validação básica falhar, podemos logar isso se quisermos,
        // mas talvez seja muito detalhe para logs de acesso.
        return res.status(400).json({ msg: 'Por favor, preencha todos os campos.' });
    }

    try {
        const [existingUserByEmail] = await pool.query('SELECT id FROM users WHERE email = ?', [email]);
        if (existingUserByEmail.length > 0) {
            return res.status(400).json({ msg: 'Email já cadastrado.' });
        }

        const [existingUserByUsername] = await pool.query('SELECT id FROM users WHERE username = ?', [username]);
        if (existingUserByUsername.length > 0) {
            return res.status(400).json({ msg: 'Nome de usuário já cadastrado.' });
        }

        const salt = await bcrypt.genSalt(10);
        const hashedPassword = await bcrypt.hash(password, salt);

        const [result] = await pool.query(
            'INSERT INTO users (username, email, password, role) VALUES (?, ?, ?, ?)',
            [username, email, hashedPassword, role]
        );

        // Log de registro bem-sucedido
        await accessLogController.createAccessLog(result.insertId, 'register', 'granted'); // <-- Log de sucesso aqui

        const payload = {
            user: {
                id: result.insertId,
                role: role
            }
        };

        jwt.sign(
            payload,
            process.env.JWT_SECRET,
            { expiresIn: '1h' },
            (err, token) => {
                if (err) throw err;
                res.status(201).json({ msg: 'Usuário registrado com sucesso!', token, role });
            }
        );

    } catch (err) {
        console.error('Erro ao registrar usuário:', err.message);
        // Opcional: logar falha de registro por erro de servidor
        // await accessLogController.createAccessLog(0, 'register_attempt', 'denied');
        res.status(500).send('Erro no servidor durante o registro.');
    }
};