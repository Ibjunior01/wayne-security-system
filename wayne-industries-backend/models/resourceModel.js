
const pool = require('../config/db');

class Resource {
    static async findAll() {
        const [rows] = await pool.query('SELECT * FROM resources');
        return rows;
    }

    static async findById(id) {
        const [rows] = await pool.query('SELECT * FROM resources WHERE id = ?', [id]);
        return rows[0];
    }

    // Ajustado para 'is_available'
    static async create(name, type, location, is_available) {
        const [result] = await pool.query(
            'INSERT INTO resources (name, type, location, is_available) VALUES (?, ?, ?, ?)',
            [name, type, location, is_available]
        );
        return result.insertId;
    }

    // Ajustado para 'is_available'
    static async update(id, name, type, location, is_available) {
        const [result] = await pool.query(
            'UPDATE resources SET name = ?, type = ?, location = ?, is_available = ? WHERE id = ?',
            [name, type, location, is_available, id]
        );
        return result.affectedRows;
    }

    static async delete(id) {
        const [result] = await pool.query('DELETE FROM resources WHERE id = ?', [id]);
        return result.affectedRows;
    }
}

module.exports = Resource;