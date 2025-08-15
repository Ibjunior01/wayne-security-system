
const pool = require('../config/db');

class UserModel {
    static async findAll() {
        const [rows] = await pool.query('SELECT id, username, email, role FROM users');
        return rows;
    }

    static async findById(id) {
        const [rows] = await pool.query('SELECT id, username, email, role FROM users WHERE id = ?', [id]);
        return rows[0];
    }

    static async findByEmail(email) {
        const [rows] = await pool.query('SELECT id, username, email, password, role FROM users WHERE email = ?', [email]);
        return rows[0];
    }

    static async create(username, email, hashedPassword, role) {
        const [result] = await pool.query(
            'INSERT INTO users (username, email, password, role) VALUES (?, ?, ?, ?)',
            [username, email, hashedPassword, role]
        );
        return result.insertId;
    }

    static async update(id, username, email, role) {
        const [result] = await pool.query(
            'UPDATE users SET username = ?, email = ?, role = ? WHERE id = ?',
            [username, email, role, id]
        );
        return result.affectedRows;
    }
    
    // Opcional: Para atualizar senha (requer senha antiga, ou admin para reset)
    static async updatePassword(id, hashedPassword) {
        const [result] = await pool.query(
            'UPDATE users SET password = ? WHERE id = ?',
            [hashedPassword, id]
        );
        return result.affectedRows;
    }

    static async delete(id) {
        const [result] = await pool.query('DELETE FROM users WHERE id = ?', [id]);
        return result.affectedRows;
    }
}

module.exports = UserModel;