
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const pool = require('../config/db'); // Conexão com o banco

// Sua função de Login 
exports.login = async (req, res) => {
    const { email, password } = req.body;

    try {
        const [rows] = await pool.query('SELECT * FROM users WHERE email = ?', [email]);
        const user = rows[0];

        if (!user) {
            return res.status(400).json({ msg: 'Credenciais inválidas' });
        }

        const isMatch = await bcrypt.compare(password, user.password);
        if (!isMatch) {
            return res.status(400).json({ msg: 'Credenciais inválidas' });
        }

        const payload = {
            user: {
                id: user.id,
                role: user.role
            }
        };

        jwt.sign(
            payload,
            process.env.JWT_SECRET,
            { expiresIn: '1h' }, // Token expira em 1 hora
            (err, token) => {
                if (err) throw err;
                res.json({ token, role: user.role });
            }
        );

    } catch (err) {
        console.error(err.message);
        res.status(500).send('Erro no servidor');
    }
};


exports.register = async (req, res) => {
    const { username, email, password, role } = req.body;

    // 1. Validação básica (opcional, mas recomendado)
    if (!username || !email || !password || !role) {
        return res.status(400).json({ msg: 'Por favor, preencha todos os campos.' });
    }

    try {
        // 2. Verificar se o usuário já existe (por email ou username)
        const [existingUserByEmail] = await pool.query('SELECT id FROM users WHERE email = ?', [email]);
        if (existingUserByEmail.length > 0) {
            return res.status(400).json({ msg: 'Email já cadastrado.' });
        }

        const [existingUserByUsername] = await pool.query('SELECT id FROM users WHERE username = ?', [username]);
        if (existingUserByUsername.length > 0) {
            return res.status(400).json({ msg: 'Nome de usuário já cadastrado.' });
        }

        // 3. Criptografar a senha
        const salt = await bcrypt.genSalt(10); // Gera um "sal" para a criptografia
        const hashedPassword = await bcrypt.hash(password, salt); // Criptografa a senha

        // 4. Inserir o novo usuário no banco de dados
        const [result] = await pool.query(
            'INSERT INTO users (username, email, password, role) VALUES (?, ?, ?, ?)',
            [username, email, hashedPassword, role]
        );

        // Opcional: Gerar e retornar um token JWT para o usuário recém-registrado
        const payload = {
            user: {
                id: result.insertId, // ID do usuário recém-criado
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
        res.status(500).send('Erro no servidor durante o registro.');
    }
};