
const pool = require('../config/db');

exports.getDashboardSummary = async (req, res) => {
    try {
        // --- DADOS REAIS (ESTAS LINHAS DEVEM ESTAR DESCOMENTADAS) ---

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

        // 5. Recursos por Status (Disponível/Indisponível, por exemplo)
        // VERIFIQUE SE O NOME DA COLUNA AQUI ESTÁ CORRETO (is_available ou outro nome)
        const [resourcesByAvailability] = await pool.query('SELECT is_available, COUNT(*) AS count FROM resources GROUP BY is_available');


        // 6. Tentativas de Login (Sucesso/Falha) nos últimos 7 dias (exemplo)
        const [loginAttempts] = await pool.query(
            'SELECT status, COUNT(*) AS count FROM access_logs WHERE access_area LIKE "login%" AND access_time >= DATE_SUB(CURDATE(), INTERVAL 7 DAY) GROUP BY status'
        );

        // 7. Últimos Logs de Acesso (para stream de atividade recente)
        const [latestAccessLogs] = await pool.query(
            'SELECT al.id, al.access_area, al.status, al.access_time, u.username, u.email ' +
            'FROM access_logs al LEFT JOIN users u ON al.user_id = u.id ' +
            'ORDER BY al.access_time DESC LIMIT 10'
        );

        // --- FIM DOS DADOS REAIS ---


        // --- DADOS FICTÍCIOS (ESTAS LINHAS DEVEM ESTAR COMENTADAS OU REMOVIDAS) ---
        /*
        const totalUsers = 125;
        const usersByRole = [ /* ... * / ];
        // ... e assim por diante para todos os dados fictícios
        */
        // --- FIM DOS DADOS FICTÍCIOS ---


        // Combinar todos os dados em um único objeto para enviar ao frontend
        res.json({
            users: {
                total: totalUsers,
                byRole: usersByRole
            },
            resources: {
                total: totalResources,
                byType: resourcesByType,
                byStatus: resourcesByAvailability
            },
            accessLogs: {
                loginAttempts: loginAttempts,
                latest: latestAccessLogs
            }
        });

    } catch (err) {
        // MUITO IMPORTANTE: Verifique o console do seu terminal backend para o erro exato
        console.error('Erro ao buscar dados do dashboard:', err.message);
        res.status(500).send('Erro no servidor ao carregar dados do dashboard.');
    }
};

// const pool = require('../config/db');

// exports.getDashboardSummary = async (req, res) => {
//     try {
        
//         // 1. Total de Usuários
//         const [totalUsersResult] = await pool.query('SELECT COUNT(*) AS total FROM users');
//         const totalUsers = totalUsersResult[0].total;

//         // 2. Distribuição de Usuários por Cargo (Role)
//         const [usersByRole] = await pool.query('SELECT role, COUNT(*) AS count FROM users GROUP BY role');

//         // 3. Total de Recursos
//         const [totalResourcesResult] = await pool.query('SELECT COUNT(*) AS total FROM resources');
//         const totalResources = totalResourcesResult[0].total;

//         // 4. Recursos por Tipo
//         const [resourcesByType] = await pool.query('SELECT type, COUNT(*) AS count FROM resources GROUP BY type');

//         // 5. Recursos por Status
//         const [resourcesByStatus] = await pool.query('SELECT status, COUNT(*) AS count FROM resources GROUP BY status');

//         // 6. Tentativas de Login (Sucesso/Falha)
//         // Você pode ajustar o período (ex: WHERE access_time >= CURDATE() - INTERVAL 7 DAY)
//         const [loginAttempts] = await pool.query('SELECT status, COUNT(*) AS count FROM access_logs WHERE access_area LIKE "login%" GROUP BY status');

//         // 7. Últimos Logs de Acesso (para stream de atividade recente)
//         const [latestAccessLogs] = await pool.query(
//             'SELECT al.access_area, al.status, al.access_time, u.username, u.email ' +
//             'FROM access_logs al JOIN users u ON al.user_id = u.id ' +
//             'ORDER BY al.access_time DESC LIMIT 10' // Últimos 10 logs
//         );

//         // Combinar todos os dados em um único objeto para enviar ao frontend
//         res.json({
//             users: {
//                 total: totalUsers,
//                 byRole: usersByRole
//             },
//             resources: {
//                 total: totalResources,
//                 byType: resourcesByType,
//                 byStatus: resourcesByStatus
//             },
//             accessLogs: {
//                 loginAttempts: loginAttempts,
//                 latest: latestAccessLogs
//             }
//         });

//     } catch (err) {
//         console.error('Erro ao buscar dados do dashboard:', err.message);
//         res.status(500).send('Erro no servidor ao carregar dados do dashboard.');
//     }
// };