
-- Limpa as tabelas (opcional, cuidado em ambientes de produção!)
DELETE FROM access_logs;
DELETE FROM resources;
DELETE FROM users;

-- Inserir Usuários Fictícios (senhas 'password' hashed com bcrypt)
INSERT INTO users (username, email, password, role) VALUES
('admin_seg', 'admin@wayne.com', '$2a$10$fV2vH6.yD.o5N8X/8Z.m9.A9X2X2X2X2X2X2X2X2X2X2X2X2X2X', 'security_admin'), -- password
('gerente_ops', 'manager@wayne.com', '$2a$10$fV2vH6.yD.o5N8X/8Z.m9.A9X2X2X2X2X2X2X2X2X2X2X2X2X2X', 'manager'),    -- password
('usuario_comum', 'user@wayne.com', '$2a$10$fV2vH6.yD.o5N8X/8Z.m9.A9X2X2X2X2X2X2X2X2X2X2X2X2X2X', 'user');       -- password

-- Inserir Recursos Fictícios
INSERT INTO resources (name, type, location, is_available) VALUES
('Servidor Batcaverna', 'Hardware', 'Batcaverna S01', TRUE),
('Batmovel v2.0', 'Veículo', 'Garagem Secreta', TRUE),
('Computador QG', 'Eletrônico', 'Gotham QG', TRUE),
('Drone de Vigilância', 'Equipamento', 'Torre Wayne', FALSE),
('Armário de Arquivos', 'Mobiliário', 'Escritório CEO', TRUE),
('Kit de Detetive', 'Equipamento', 'Batcaverna A03', TRUE),
('Servidor Arkham', 'Hardware', 'Arkham Asylum Subsolo', FALSE);

-- Inserir Logs de Acesso Fictícios (assumindo user IDs 1, 2, 3 respectivamente para admin_seg, gerente_ops, usuario_comum)
-- Use as IDs reais dos usuários criados se você tiver acesso a elas ou use NULL para usuários não encontrados.
INSERT INTO access_logs (user_id, access_area, status, access_time) VALUES
(1, 'login', 'granted', NOW()),
(1, 'resource_access', 'granted', NOW() - INTERVAL 1 MINUTE),
(2, 'login', 'granted', NOW() - INTERVAL 2 MINUTE),
(3, 'login', 'granted', NOW() - INTERVAL 3 MINUTE),
(NULL, 'login_attempt', 'denied', NOW() - INTERVAL 4 MINUTE), -- Tentativa de login falha (usuário inexistente)
(1, 'user_update', 'granted', NOW() - INTERVAL 5 MINUTE),
(2, 'resource_create', 'granted', NOW() - INTERVAL 6 MINUTE),
(1, 'dashboard_view', 'granted', NOW() - INTERVAL 7 MINUTE),
(NULL, 'login_attempt', 'denied', NOW() - INTERVAL 8 MINUTE),
(3, 'resource_access', 'denied', NOW() - INTERVAL 9 MINUTE);