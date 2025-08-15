
const pool = require('../config/db');

class AccessLogModel {
    static async findAll() {
        // Retorna os logs mais recentes primeiro
        const [rows] = await pool.query('SELECT al.*, u.username, u.email FROM access_logs al JOIN users u ON al.user_id = u.id ORDER BY access_time DESC');
        return rows;
    }

    static async findById(id) {
        const [rows] = await pool.query('SELECT al.*, u.username, u.email FROM access_logs al JOIN users u ON al.user_id = u.id WHERE al.id = ?', [id]);
        return rows[0];
    }

    static async create(userId, accessArea, status) {
        const [result] = await pool.query(
            'INSERT INTO access_logs (user_id, access_area, status) VALUES (?, ?, ?)',
            [userId, accessArea, status]
        );
        return result.insertId;
    }
    
}

module.exports = AccessLogModel;