-- =====================================================================
-- BEAUTYFLOW - SCRIPT DE BANCO DE DADOS
-- Disciplina: Engenharia de Requisitos - Grupo 4
-- SGBD: MySQL 8
-- Sprint 5/6 - Implantação da solução
-- =====================================================================

DROP DATABASE IF EXISTS beautyflow;
CREATE DATABASE beautyflow;
USE beautyflow;

-- =====================================================================
-- 1. TABELA DE USUÁRIOS / PROFISSIONAIS
-- =====================================================================
CREATE TABLE usuario (
    id_usuario INT PRIMARY KEY AUTO_INCREMENT,
    nome VARCHAR(100) NOT NULL,
    email VARCHAR(100) NOT NULL UNIQUE,
    senha VARCHAR(255) NOT NULL,
    telefone VARCHAR(20),
    perfil ENUM('ADMIN', 'PROFISSIONAL', 'ATENDENTE') DEFAULT 'PROFISSIONAL',
    data_cadastro TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- =====================================================================
-- 2. TABELA DE CLIENTES
-- =====================================================================
CREATE TABLE cliente (
    id_cliente INT PRIMARY KEY AUTO_INCREMENT,
    nome_completo VARCHAR(150) NOT NULL,
    telefone VARCHAR(20) NOT NULL,
    email VARCHAR(100),
    cpf VARCHAR(14),
    data_nascimento DATE,
    observacoes TEXT,
    data_cadastro TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- =====================================================================
-- 3. TABELA DE CATEGORIAS DE SERVIÇOS
-- =====================================================================
CREATE TABLE categoria_servico (
    id_categoria INT PRIMARY KEY AUTO_INCREMENT,
    nome_categoria VARCHAR(100) NOT NULL,
    descricao TEXT
);

-- =====================================================================
-- 4. TABELA DE SERVIÇOS
-- =====================================================================
CREATE TABLE servico (
    id_servico INT PRIMARY KEY AUTO_INCREMENT,
    nome_servico VARCHAR(100) NOT NULL,
    descricao TEXT,
    valor DECIMAL(10,2) NOT NULL,
    duracao_minutos INT,
    id_categoria INT,

    CONSTRAINT fk_servico_categoria
        FOREIGN KEY (id_categoria)
        REFERENCES categoria_servico(id_categoria)
);

-- =====================================================================
-- 5. TABELA DE AGENDAMENTOS
-- =====================================================================
CREATE TABLE agendamento (
    id_agendamento INT PRIMARY KEY AUTO_INCREMENT,
    id_cliente INT NOT NULL,
    id_servico INT NOT NULL,
    id_profissional INT,
    data_agendamento DATE NOT NULL,
    horario TIME NOT NULL,
    canal_agendamento ENUM('SISTEMA', 'WHATSAPP', 'TELEFONE', 'PRESENCIAL') DEFAULT 'SISTEMA',
    status_agendamento ENUM('PENDENTE', 'CONFIRMADO', 'CANCELADO', 'FINALIZADO') DEFAULT 'PENDENTE',
    observacoes TEXT,
    data_criacao TIMESTAMP DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT fk_agendamento_cliente
        FOREIGN KEY (id_cliente)
        REFERENCES cliente(id_cliente),

    CONSTRAINT fk_agendamento_servico
        FOREIGN KEY (id_servico)
        REFERENCES servico(id_servico),

    CONSTRAINT fk_agendamento_profissional
        FOREIGN KEY (id_profissional)
        REFERENCES usuario(id_usuario)
);

-- =====================================================================
-- 6. TABELA DE ATENDIMENTOS
-- =====================================================================
CREATE TABLE atendimento (
    id_atendimento INT PRIMARY KEY AUTO_INCREMENT,
    id_cliente INT NOT NULL,
    id_servico INT NOT NULL,
    id_profissional INT NOT NULL,
    id_agendamento INT,
    valor_servico DECIMAL(10,2) NOT NULL,
    desconto DECIMAL(10,2) DEFAULT 0,
    valor_final DECIMAL(10,2) NOT NULL,
    forma_pagamento ENUM('DINHEIRO', 'PIX', 'CARTAO_CREDITO', 'CARTAO_DEBITO') NOT NULL,
    observacoes TEXT,
    data_atendimento TIMESTAMP DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT fk_atendimento_cliente
        FOREIGN KEY (id_cliente)
        REFERENCES cliente(id_cliente),

    CONSTRAINT fk_atendimento_servico
        FOREIGN KEY (id_servico)
        REFERENCES servico(id_servico),

    CONSTRAINT fk_atendimento_profissional
        FOREIGN KEY (id_profissional)
        REFERENCES usuario(id_usuario),

    CONSTRAINT fk_atendimento_agendamento
        FOREIGN KEY (id_agendamento)
        REFERENCES agendamento(id_agendamento)
);

-- =====================================================================
-- 7. TABELA FINANCEIRA
-- =====================================================================
CREATE TABLE financeiro (
    id_lancamento INT PRIMARY KEY AUTO_INCREMENT,
    id_atendimento INT,
    descricao VARCHAR(255) NOT NULL,
    categoria VARCHAR(100) NOT NULL,
    forma_pagamento ENUM('DINHEIRO', 'PIX', 'CARTAO_CREDITO', 'CARTAO_DEBITO') NOT NULL,
    valor DECIMAL(10,2) NOT NULL,
    data_lancamento TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    tipo_lancamento ENUM('RECEITA', 'DESPESA') DEFAULT 'RECEITA',
    observacoes TEXT,

    CONSTRAINT fk_financeiro_atendimento
        FOREIGN KEY (id_atendimento)
        REFERENCES atendimento(id_atendimento)
);

-- =====================================================================
-- 8. TABELA DE CONFIRMAÇÕES DE AGENDAMENTO
-- =====================================================================
CREATE TABLE confirmacao_agendamento (
    id_confirmacao INT PRIMARY KEY AUTO_INCREMENT,
    id_agendamento INT NOT NULL,
    canal_envio ENUM('WHATSAPP', 'EMAIL', 'SMS') DEFAULT 'WHATSAPP',
    mensagem TEXT,
    data_envio TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    status_envio ENUM('ENVIADO', 'PENDENTE', 'ERRO') DEFAULT 'ENVIADO',

    CONSTRAINT fk_confirmacao_agendamento
        FOREIGN KEY (id_agendamento)
        REFERENCES agendamento(id_agendamento)
);


-- ---------------------------------------------------------------------
-- AVALIACAO  (RF-007 - avaliacao do cliente sobre o atendimento)
-- ---------------------------------------------------------------------
CREATE TABLE avaliacao (
    id_avaliacao INT PRIMARY KEY AUTO_INCREMENT,
    id_atendimento INT NOT NULL,
    nota TINYINT NOT NULL,
    comentario TEXT,
    data_avaliacao TIMESTAMP DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT fk_avaliacao_atendimento
        FOREIGN KEY (id_atendimento)
        REFERENCES atendimento(id_atendimento),
    CONSTRAINT uq_avaliacao_atendimento UNIQUE (id_atendimento),
    CONSTRAINT chk_avaliacao_nota CHECK (nota BETWEEN 1 AND 5)
);


-- =====================================================================
-- INSERÇÃO DE REGISTROS (CARGA DE DADOS - SPRINT 6)
-- =====================================================================

-- ---------------------------------------------------------------------
-- 1) USUÁRIOS / PROFISSIONAIS  (4 registros)
-- ---------------------------------------------------------------------
INSERT INTO usuario (nome, email, senha, telefone, perfil) VALUES
('Camila Souza',   'camila.souza@beautyflow.com',   'senha123', '(31) 98888-0001', 'ADMIN'),
('Fernanda Lima',  'fernanda.lima@beautyflow.com',  'senha123', '(31) 98888-0002', 'PROFISSIONAL'),
('Juliana Alves',  'juliana.alves@beautyflow.com',  'senha123', '(31) 98888-0003', 'PROFISSIONAL'),
('Patrícia Gomes', 'patricia.gomes@beautyflow.com', 'senha123', '(31) 98888-0004', 'ATENDENTE');

-- ---------------------------------------------------------------------
-- 2) CATEGORIAS DE SERVIÇO  (3 registros)
-- ---------------------------------------------------------------------
INSERT INTO categoria_servico (nome_categoria, descricao) VALUES
('Manicure',  'Serviços relacionados ao cuidado e estética das unhas das mãos'),
('Pedicure',  'Serviços relacionados ao cuidado e estética das unhas dos pés'),
('Estética',  'Serviços complementares de estética e bem-estar');

-- ---------------------------------------------------------------------
-- 3) SERVIÇOS  (8 registros)
-- ---------------------------------------------------------------------
INSERT INTO servico (nome_servico, descricao, valor, duracao_minutos, id_categoria) VALUES
('Manicure Simples',     'Corte, lixamento e esmaltação das unhas das mãos', 30.00, 40, 1),
('Manicure em Gel',      'Aplicação de esmaltação em gel nas unhas das mãos', 50.00, 60, 1),
('Pedicure Simples',     'Corte, lixamento e esmaltação das unhas dos pés', 35.00, 45, 2),
('Pedicure com Spa',     'Pedicure com hidratação e esfoliação dos pés', 60.00, 70, 2),
('Esmaltação em Gel',    'Aplicação de esmaltação em gel sem alongamento', 45.00, 50, 1),
('Alongamento em Fibra', 'Alongamento de unhas em fibra de vidro', 90.00, 90, 1),
('Design de Sobrancelha','Modelagem e design de sobrancelhas', 25.00, 20, 3),
('Massagem Relaxante de Pés', 'Massagem terapêutica para relaxamento dos pés', 40.00, 30, 3);

-- ---------------------------------------------------------------------
-- 4) CLIENTES  (10 registros)
-- ---------------------------------------------------------------------
INSERT INTO cliente (nome_completo, telefone, email, cpf, data_nascimento, observacoes) VALUES
('Ana Beatriz Costa',     '(31) 99111-1111', 'ana.costa@email.com',     '111.111.111-11', '1995-03-12', 'Prefere esmaltes em tons claros'),
('Bruna Ferreira',        '(31) 99222-2222', 'bruna.ferreira@email.com','222.222.222-22', '1990-07-25', 'Alérgica a determinados removedores'),
('Carla Mendes',          '(31) 99333-3333', 'carla.mendes@email.com',  '333.333.333-33', '1988-11-02', NULL),
('Débora Martins',        '(31) 99444-4444', 'debora.martins@email.com','444.444.444-44', '1999-01-18', 'Cliente fidelizada, sempre agenda pela manhã'),
('Eduarda Rocha',         '(31) 99555-5555', 'eduarda.rocha@email.com', '555.555.555-55', '1993-05-30', NULL),
('Fabiana Pires',         '(31) 99666-6666', 'fabiana.pires@email.com', '666.666.666-66', '1985-09-14', 'Gosta de unhas decoradas'),
('Gabriela Tavares',      '(31) 99777-7777', 'gabriela.tavares@email.com','777.777.777-77','1997-12-08', NULL),
('Helena Castro',         '(31) 99888-8888', 'helena.castro@email.com', '888.888.888-88', '1992-04-22', 'Prefere atendimento com a Juliana'),
('Isabela Nogueira',      '(31) 99999-9999', 'isabela.nogueira@email.com','999.999.999-99','1996-06-17', NULL),
('Juliana Souza Pereira', '(31) 99000-0000', 'juliana.pereira@email.com','000.000.000-00', '1991-10-05', 'Cliente nova, indicada por amiga');

-- ---------------------------------------------------------------------
-- 5) AGENDAMENTOS  (12 registros)
-- ---------------------------------------------------------------------
INSERT INTO agendamento (id_cliente, id_servico, id_profissional, data_agendamento, horario, canal_agendamento, status_agendamento, observacoes) VALUES
(1, 1, 2, '2026-06-01', '09:00:00', 'SISTEMA',   'FINALIZADO', NULL),
(2, 3, 3, '2026-06-01', '10:00:00', 'WHATSAPP',  'FINALIZADO', NULL),
(3, 2, 2, '2026-06-01', '11:00:00', 'SISTEMA',   'FINALIZADO', NULL),
(4, 5, 3, '2026-06-02', '09:30:00', 'TELEFONE',  'FINALIZADO', NULL),
(5, 4, 2, '2026-06-02', '14:00:00', 'SISTEMA',   'FINALIZADO', NULL),
(6, 6, 3, '2026-06-02', '15:30:00', 'WHATSAPP',  'FINALIZADO', 'Cliente solicitou decoração extra'),
(7, 7, 2, '2026-06-03', '10:00:00', 'SISTEMA',   'FINALIZADO', NULL),
(8, 1, 3, '2026-06-03', '11:30:00', 'PRESENCIAL','FINALIZADO', NULL),
(9, 8, 2, '2026-06-03', '16:00:00', 'SISTEMA',   'FINALIZADO', NULL),
(10,2, 3, '2026-06-04', '09:00:00', 'WHATSAPP',  'FINALIZADO', NULL),
(1, 4, 2, '2026-06-10', '10:00:00', 'SISTEMA',   'CONFIRMADO', NULL),
(3, 5, 3, '2026-06-12', '13:00:00', 'SISTEMA',   'PENDENTE',   NULL);

-- ---------------------------------------------------------------------
-- 6) ATENDIMENTOS  (10 registros - vinculados aos agendamentos finalizados)
-- ---------------------------------------------------------------------
INSERT INTO atendimento (id_cliente, id_servico, id_profissional, id_agendamento, valor_servico, desconto, valor_final, forma_pagamento, observacoes, data_atendimento) VALUES
(1, 1, 2, 1,  30.00, 0.00,  30.00, 'PIX',            NULL,                              '2026-06-01 09:45:00'),
(2, 3, 3, 2,  35.00, 0.00,  35.00, 'DINHEIRO',       NULL,                              '2026-06-01 10:50:00'),
(3, 2, 2, 3,  50.00, 5.00,  45.00, 'CARTAO_DEBITO',  'Desconto de cliente frequente',   '2026-06-01 12:10:00'),
(4, 5, 3, 4,  45.00, 0.00,  45.00, 'PIX',            NULL,                              '2026-06-02 10:25:00'),
(5, 4, 2, 5,  60.00, 0.00,  60.00, 'CARTAO_CREDITO', NULL,                              '2026-06-02 15:20:00'),
(6, 6, 3, 6,  90.00, 10.00, 80.00, 'PIX',            'Decoração personalizada',         '2026-06-02 17:10:00'),
(7, 7, 2, 7,  25.00, 0.00,  25.00, 'DINHEIRO',       NULL,                              '2026-06-03 10:25:00'),
(8, 1, 3, 8,  30.00, 0.00,  30.00, 'PIX',            NULL,                              '2026-06-03 12:15:00'),
(9, 8, 2, 9,  40.00, 0.00,  40.00, 'CARTAO_DEBITO',  NULL,                              '2026-06-03 16:40:00'),
(10,2, 3, 10, 50.00, 0.00,  50.00, 'PIX',            NULL,                              '2026-06-04 10:00:00');

-- ---------------------------------------------------------------------
-- 7) FINANCEIRO  (10 lançamentos gerados a partir dos atendimentos)
-- ---------------------------------------------------------------------
INSERT INTO financeiro (id_atendimento, descricao, categoria, forma_pagamento, valor, data_lancamento, tipo_lancamento, observacoes) VALUES
(1,  'Manicure Simples - Ana Beatriz Costa',     'Manicure', 'PIX',            30.00, '2026-06-01 09:45:00', 'RECEITA', 'Lançamento automático'),
(2,  'Pedicure Simples - Bruna Ferreira',        'Pedicure', 'DINHEIRO',       35.00, '2026-06-01 10:50:00', 'RECEITA', 'Lançamento automático'),
(3,  'Manicure em Gel - Carla Mendes',           'Manicure', 'CARTAO_DEBITO',  45.00, '2026-06-01 12:10:00', 'RECEITA', 'Lançamento automático'),
(4,  'Esmaltação em Gel - Débora Martins',       'Manicure', 'PIX',            45.00, '2026-06-02 10:25:00', 'RECEITA', 'Lançamento automático'),
(5,  'Pedicure com Spa - Eduarda Rocha',         'Pedicure', 'CARTAO_CREDITO', 60.00, '2026-06-02 15:20:00', 'RECEITA', 'Lançamento automático'),
(6,  'Alongamento em Fibra - Fabiana Pires',     'Manicure', 'PIX',            80.00, '2026-06-02 17:10:00', 'RECEITA', 'Lançamento automático'),
(7,  'Design de Sobrancelha - Gabriela Tavares', 'Estética', 'DINHEIRO',       25.00, '2026-06-03 10:25:00', 'RECEITA', 'Lançamento automático'),
(8,  'Manicure Simples - Helena Castro',         'Manicure', 'PIX',            30.00, '2026-06-03 12:15:00', 'RECEITA', 'Lançamento automático'),
(9,  'Massagem Relaxante de Pés - Isabela Nogueira', 'Estética', 'CARTAO_DEBITO', 40.00, '2026-06-03 16:40:00', 'RECEITA', 'Lançamento automático'),
(10, 'Manicure em Gel - Juliana Souza Pereira',  'Manicure', 'PIX',            50.00, '2026-06-04 10:00:00', 'RECEITA', 'Lançamento automático');

-- Lançamento manual de despesa (exemplo de uso da funcionalidade "Adicionar lançamento manual")
INSERT INTO financeiro (id_atendimento, descricao, categoria, forma_pagamento, valor, data_lancamento, tipo_lancamento, observacoes) VALUES
(NULL, 'Compra de esmaltes e produtos de manicure', 'Suprimentos', 'PIX', 120.00, '2026-06-02 18:00:00', 'DESPESA', 'Reposição de estoque - lançamento manual');

-- ---------------------------------------------------------------------
-- 8) CONFIRMAÇÕES DE AGENDAMENTO  (5 registros)
-- ---------------------------------------------------------------------
INSERT INTO confirmacao_agendamento (id_agendamento, canal_envio, mensagem, status_envio) VALUES
(1,  'WHATSAPP', 'Olá Ana! Confirmamos seu horário de Manicure Simples em 01/06 às 09:00.',  'ENVIADO'),
(2,  'WHATSAPP', 'Olá Bruna! Confirmamos seu horário de Pedicure Simples em 01/06 às 10:00.', 'ENVIADO'),
(5,  'EMAIL',    'Olá Eduarda! Confirmamos seu horário de Pedicure com Spa em 02/06 às 14:00.','ENVIADO'),
(9,  'WHATSAPP', 'Olá Isabela! Confirmamos seu horário em 03/06 às 16:00.',                   'ENVIADO'),
(11, 'WHATSAPP', 'Olá Ana! Confirmamos seu horário de Pedicure com Spa em 10/06 às 10:00.',   'PENDENTE');

-- ---------------------------------------------------------------------
-- 9) AVALIAÇÕES  (RF-007 - 6 registros)
-- ---------------------------------------------------------------------
INSERT INTO avaliacao (id_atendimento, nota, comentario) VALUES
(1, 5, 'Adorei o atendimento, super caprichosa!'),
(2, 4, 'Muito bom, só achei a espera um pouco longa.'),
(3, 5, 'Sempre impecável, recomendo demais.'),
(6, 5, 'A decoração personalizada ficou perfeita!'),
(8, 3, 'Atendimento ok, mas o esmalte descascou rápido.'),
(10, 5, 'Excelente profissional, super atenciosa.');


-- =====================================================================
-- RESUMO DA CARGA DE DADOS
-- =====================================================================
-- usuario:                  4 registros
-- categoria_servico:        3 registros
-- servico:                  8 registros
-- cliente:                 10 registros
-- agendamento:             12 registros
-- atendimento:             10 registros
-- financeiro:              11 registros
-- confirmacao_agendamento:  5 registros
-- avaliacao:                6 registros
-- ---------------------------------------------------------------
-- TOTAL:                   69 registros (acima do mínimo de 30 exigido)
-- =====================================================================


-- =====================================================================
-- QUERIES DE INDICADORES E RELATÓRIOS (Sprint 6 - item c)
-- =====================================================================

-- ---------------------------------------------------------------------
-- INDICADOR 1: Faturamento total e ticket médio no período
-- ---------------------------------------------------------------------
SELECT
    COUNT(*)                         AS total_atendimentos,
    SUM(valor_final)                 AS faturamento_total,
    ROUND(AVG(valor_final), 2)       AS ticket_medio
FROM atendimento;

-- ---------------------------------------------------------------------
-- INDICADOR 2: Serviços mais vendidos (ranking)
-- ---------------------------------------------------------------------
SELECT
    s.nome_servico,
    COUNT(a.id_atendimento)      AS quantidade_vendida,
    SUM(a.valor_final)           AS receita_gerada
FROM atendimento a
JOIN servico s ON s.id_servico = a.id_servico
GROUP BY s.nome_servico
ORDER BY quantidade_vendida DESC, receita_gerada DESC;

-- ---------------------------------------------------------------------
-- INDICADOR 3: Desempenho por profissional
-- ---------------------------------------------------------------------
SELECT
    u.nome                          AS profissional,
    COUNT(a.id_atendimento)         AS total_atendimentos,
    SUM(a.valor_final)              AS receita_gerada,
    ROUND(AVG(a.valor_final), 2)    AS ticket_medio
FROM atendimento a
JOIN usuario u ON u.id_usuario = a.id_profissional
GROUP BY u.nome
ORDER BY receita_gerada DESC;

-- ---------------------------------------------------------------------
-- RELATÓRIO 1: Faturamento diário (receitas x despesas)
-- ---------------------------------------------------------------------
SELECT
    DATE(data_lancamento)                                          AS data,
    SUM(CASE WHEN tipo_lancamento = 'RECEITA' THEN valor ELSE 0 END) AS total_receitas,
    SUM(CASE WHEN tipo_lancamento = 'DESPESA' THEN valor ELSE 0 END) AS total_despesas,
    SUM(CASE WHEN tipo_lancamento = 'RECEITA' THEN valor ELSE -valor END) AS saldo_dia
FROM financeiro
GROUP BY DATE(data_lancamento)
ORDER BY data;

-- ---------------------------------------------------------------------
-- RELATÓRIO 2: Faturamento por forma de pagamento
-- ---------------------------------------------------------------------
SELECT
    forma_pagamento,
    COUNT(*)            AS quantidade_lancamentos,
    SUM(valor)          AS total_valor
FROM financeiro
WHERE tipo_lancamento = 'RECEITA'
GROUP BY forma_pagamento
ORDER BY total_valor DESC;

-- ---------------------------------------------------------------------
-- RELATÓRIO 3: Faturamento por categoria de serviço
-- ---------------------------------------------------------------------
SELECT
    categoria,
    COUNT(*)        AS quantidade_lancamentos,
    SUM(valor)      AS total_valor
FROM financeiro
WHERE tipo_lancamento = 'RECEITA'
GROUP BY categoria
ORDER BY total_valor DESC;

-- ---------------------------------------------------------------------
-- INDICADOR 4: Taxa de cancelamento de agendamentos
-- ---------------------------------------------------------------------
SELECT
    COUNT(*)                                                              AS total_agendamentos,
    SUM(CASE WHEN status_agendamento = 'CANCELADO' THEN 1 ELSE 0 END)     AS total_cancelados,
    ROUND(
        SUM(CASE WHEN status_agendamento = 'CANCELADO' THEN 1 ELSE 0 END) / COUNT(*) * 100
    , 2) AS taxa_cancelamento_percentual
FROM agendamento;

-- ---------------------------------------------------------------------
-- INDICADOR 5: Taxa de envio de confirmação de agendamento
-- ---------------------------------------------------------------------
SELECT
    COUNT(a.id_agendamento)                                                              AS total_agendamentos,
    SUM(CASE WHEN c.status_envio = 'ENVIADO' THEN 1 ELSE 0 END)                          AS total_confirmados,
    ROUND(
        SUM(CASE WHEN c.status_envio = 'ENVIADO' THEN 1 ELSE 0 END) / COUNT(a.id_agendamento) * 100
    , 2) AS taxa_confirmacao_percentual
FROM agendamento a
LEFT JOIN confirmacao_agendamento c ON c.id_agendamento = a.id_agendamento;

-- ---------------------------------------------------------------------
-- INDICADOR 6: Nota media de avaliacao dos atendimentos (RF-007)
-- ---------------------------------------------------------------------
SELECT
    COUNT(*)                       AS total_avaliacoes,
    ROUND(AVG(nota), 2)            AS nota_media,
    SUM(CASE WHEN nota <= 2 THEN 1 ELSE 0 END) AS total_avaliacoes_baixas
FROM avaliacao;
