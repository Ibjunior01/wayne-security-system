
const pool = require('../config/db');

class ResourceModel {
    static async findAll() {
        const [rows] = await pool.query('SELECT * FROM resources');
        return rows;
    }

    static async findById(id) {
        const [rows] = await pool.query('SELECT * FROM resources WHERE id = ?', [id]);
        return rows[0];
    }

    static async create(name, type, location, status) {
        const [result] = await pool.query(
            'INSERT INTO resources (name, type, location, status) VALUES (?, ?, ?, ?)',
            [name, type, location, status]
        );
        return result.insertId;
    }

    static async update(id, name, type, location, status) {
        const [result] = await pool.query(
            'UPDATE resources SET name = ?, type = ?, location = ?, status = ? WHERE id = ?',
            [name, type, location, status, id]
        );
        return result.affectedRows;
    }

    static async delete(id) {
        const [result] = await pool.query('DELETE FROM resources WHERE id = ?', [id]);
        return result.affectedRows;
    }
}

module.exports = ResourceModel;