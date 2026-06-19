<?php

header("Content-Type: application/json");
require_once("conexao.php");

$id_cliente      = intval($_POST['id_cliente']      ?? 0);
$id_servico      = intval($_POST['id_servico']      ?? 0);
$id_profissional = intval($_POST['id_profissional'] ?? 0) ?: null;
$data            = trim($_POST['data']              ?? '');
$horario         = trim($_POST['horario']           ?? '');
$canal           = trim($_POST['canal']             ?? 'SISTEMA');
$observacoes     = trim($_POST['observacoes']       ?? '') ?: null;

if (!$id_cliente || !$id_servico || !$data || !$horario) {
    echo json_encode(["erro" => "Cliente, serviço, data e horário são obrigatórios."]);
    exit;
}

// Verificar conflito de horário para o mesmo profissional
if ($id_profissional) {
    $chk = $conexao->prepare(
        "SELECT id_agendamento FROM agendamento
         WHERE id_profissional = ? AND data_agendamento = ? AND horario = ?
         AND status_agendamento NOT IN ('CANCELADO')"
    );
    $chk->bind_param("iss", $id_profissional, $data, $horario);
    $chk->execute();
    if ($chk->get_result()->num_rows > 0) {
        echo json_encode(["erro" => "Este horário já está ocupado para a profissional selecionada."]);
        exit;
    }
}

$sql  = "INSERT INTO agendamento
         (id_cliente, id_servico, id_profissional, data_agendamento, horario, canal_agendamento, observacoes)
         VALUES (?, ?, ?, ?, ?, ?, ?)";
$stmt = $conexao->prepare($sql);
$stmt->bind_param(
    "iiissss",
    $id_cliente,
    $id_servico,
    $id_profissional,
    $data,
    $horario,
    $canal,
    $observacoes
);

if ($stmt->execute()) {
    echo json_encode([
        "status"         => "success",
        "id_agendamento" => $conexao->insert_id
    ]);
} else {
    echo json_encode(["erro" => "Erro ao salvar agendamento: " . $stmt->error]);
}
