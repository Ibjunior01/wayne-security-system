
const pool = require('../config/db');

exports.getDashboardData = async (req, res) => {
    try {
        // Autorização: Apenas administradores de segurança ou gerentes podem acessar o dashboard
        if (req.user.role !== 'security_admin' && req.user.role !== 'manager') {
            return res.status(403).json({ msg: 'Acesso negado. Apenas administradores de segurança e gerentes podem acessar o dashboard.' });
        }

        // 1. Total de Usuários
        const [totalUsersResult] = await pool.query('SELECT COUNT(*) AS total FROM users');
        const totalUsers = totalUsersResult[0].total;

        // 2. Distribuição de Usuários por Cargo (Role)
        const [usersByRole] = await pool.query('SELECT role, COUNT(*) AS count FROM users GROUP BY role');

        // 3. Total de Recursos
        const [totalResourcesResult] = await pool.query('SELECT COUNT(*) AS total FROM resources');
        const totalResources = totalResourcesResult[0].total;

        // 4. Recursos por Tipo
        const [resourcesByType] = await pool.query('SELECT type, COUNT(*) AS count FROM resources GROUP BY type');

        // 5. Recursos por Status
        const [resourcesByStatus] = await pool.query('SELECT status, COUNT(*) AS count FROM resources GROUP BY status');

        // 6. Tentativas de Login (Sucesso/Falha)
        // Você pode ajustar o período (ex: WHERE access_time >= CURDATE() - INTERVAL 7 DAY)
        const [loginAttempts] = await pool.query('SELECT status, COUNT(*) AS count FROM access_logs WHERE access_area LIKE "login%" GROUP BY status');

        // 7. Últimos Logs de Acesso (para stream de atividade recente)
        const [latestAccessLogs] = await pool.query(
            'SELECT al.access_area, al.status, al.access_time, u.username, u.email ' +
            'FROM access_logs al JOIN users u ON al.user_id = u.id ' +
            'ORDER BY al.access_time DESC LIMIT 10' // Últimos 10 logs
        );

        // Combinar todos os dados em um único objeto para enviar ao frontend
        res.json({
            users: {
                total: totalUsers,
                byRole: usersByRole
            },
            resources: {
                total: totalResources,
                byType: resourcesByType,
                byStatus: resourcesByStatus
            },
            accessLogs: {
                loginAttempts: loginAttempts,
                latest: latestAccessLogs
            }
        });

    } catch (err) {
        console.error('Erro ao buscar dados do dashboard:', err.message);
        res.status(500).send('Erro no servidor ao carregar dados do dashboard.');
    }
};