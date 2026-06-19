<?php

header("Content-Type: application/json");
require_once("conexao.php");

// Filtro opcional por data específica (formato: 2026-06-20).
// Sem esse filtro, mantém o comportamento padrão: próximos agendamentos a partir de hoje.
$data = trim($_GET['data'] ?? '');

$where  = ["a.status_agendamento IN ('PENDENTE','CONFIRMADO')"];
$params = [];
$types  = "";

if ($data) {
    $where[]  = "a.data_agendamento = ?";
    $params[] = $data;
    $types   .= "s";
} else {
    $where[] = "a.data_agendamento >= CURDATE()";
}

$sql = "SELECT a.id_agendamento, c.nome_completo AS cliente,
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
        WHERE " . implode(" AND ", $where) . "
        ORDER BY a.data_agendamento ASC, a.horario ASC";

$stmt = $conexao->prepare($sql);
if ($types) {
    $stmt->bind_param($types, ...$params);
}
$stmt->execute();
$resultado = $stmt->get_result();

$agendamentos = [];
while ($linha = $resultado->fetch_assoc()) {
    $agendamentos[] = $linha;
}

echo json_encode($agendamentos);
