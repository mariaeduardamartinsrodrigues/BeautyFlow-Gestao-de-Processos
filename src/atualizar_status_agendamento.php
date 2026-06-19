<?php

header("Content-Type: application/json");
require_once("conexao.php");

$id_agendamento = intval($_POST['id_agendamento'] ?? 0);
$novo_status    = trim($_POST['status'] ?? '');

$permitidos = ['CONFIRMADO', 'CANCELADO', 'PENDENTE'];

if (!$id_agendamento || !in_array($novo_status, $permitidos)) {
    echo json_encode(["erro" => "Dados inválidos."]);
    exit;
}

$sql  = "UPDATE agendamento SET status_agendamento = ? WHERE id_agendamento = ?";
$stmt = $conexao->prepare($sql);
$stmt->bind_param("si", $novo_status, $id_agendamento);

if ($stmt->execute()) {
    echo json_encode(["status" => "success", "novo_status" => $novo_status]);
} else {
    echo json_encode(["erro" => "Erro ao atualizar: " . $stmt->error]);
}
