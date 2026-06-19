<?php

header("Content-Type: application/json");
require_once("conexao.php");

// Atendimentos de hoje (reinicia automaticamente todo dia)
$r1 = $conexao->query(
    "SELECT COUNT(*) AS total, COALESCE(SUM(valor_final),0) AS receita
     FROM atendimento
     WHERE DATE(data_atendimento) = CURDATE()"
)->fetch_assoc();

// Agendamentos futuros (pendentes + confirmados)
$r2 = $conexao->query(
    "SELECT COUNT(*) AS total FROM agendamento
     WHERE data_agendamento >= CURDATE()
       AND status_agendamento IN ('PENDENTE','CONFIRMADO')"
)->fetch_assoc();

// Ticket médio do mês
$ticket = $r1['total'] > 0 ? ($r1['receita'] / $r1['total']) : 0;

// Faturamento por profissional (mês atual)
$r3 = $conexao->query(
    "SELECT u.nome AS profissional, SUM(a.valor_final) AS total
     FROM atendimento a
     JOIN usuario u ON u.id_usuario = a.id_profissional
     WHERE MONTH(a.data_atendimento) = MONTH(CURDATE())
       AND YEAR(a.data_atendimento)  = YEAR(CURDATE())
     GROUP BY a.id_profissional
     ORDER BY total DESC"
);

$por_profissional = [];
while ($linha = $r3->fetch_assoc()) {
    $por_profissional[] = $linha;
}

// Todos os agendamentos futuros (PENDENTE e CONFIRMADO), com id para ações
$r4 = $conexao->query(
    "SELECT a.id_agendamento, c.nome_completo AS cliente,
            s.nome_servico AS servico,
            COALESCE(u.nome, 'Sem preferência') AS profissional,
            a.data_agendamento AS data, a.horario,
            a.status_agendamento AS status,
            a.canal_agendamento AS canal,
            a.observacoes
     FROM agendamento a
     JOIN cliente c  ON c.id_cliente   = a.id_cliente
     JOIN servico s  ON s.id_servico   = a.id_servico
     LEFT JOIN usuario u ON u.id_usuario = a.id_profissional
     WHERE a.data_agendamento >= CURDATE()
       AND a.status_agendamento IN ('PENDENTE','CONFIRMADO')
     ORDER BY a.status_agendamento ASC, a.data_agendamento ASC, a.horario ASC"
);

$proximos = [];
while ($linha = $r4->fetch_assoc()) {
    $proximos[] = $linha;
}

echo json_encode([
    "atendimentos_hoje"     => intval($r1['total']),
    "receita_hoje"          => floatval($r1['receita']),
    "ticket_medio"          => round($ticket, 2),
    "agendamentos"          => intval($r2['total']),
    "por_profissional"      => $por_profissional,
    "proximos_agendamentos" => $proximos
]);
