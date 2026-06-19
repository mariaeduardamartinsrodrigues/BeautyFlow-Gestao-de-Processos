<?php

header("Content-Type: application/json");
require_once("conexao.php");

$email = trim($_POST['email'] ?? '');
$senha = trim($_POST['senha'] ?? '');

if (!$email || !$senha) {
    echo json_encode(["erro" => "Email e senha são obrigatórios."]);
    exit;
}

$sql  = "SELECT * FROM cliente WHERE email = ?";
$stmt = $conexao->prepare($sql);
$stmt->bind_param("s", $email);
$stmt->execute();
$resultado = $stmt->get_result();

if ($resultado->num_rows === 0) {
    echo json_encode(["erro" => "Cliente não encontrado."]);
    exit;
}

$cliente = $resultado->fetch_assoc();

// Troque por password_verify() quando as senhas forem salvas com password_hash()
if ($senha !== $cliente['senha']) {
    echo json_encode(["erro" => "Senha incorreta."]);
    exit;
}

echo json_encode([
    "status"  => "success",
    "tipo"    => "CLIENTE",
    "id"      => $cliente['id_cliente'],
    "nome"    => $cliente['nome_completo'],
    "perfil"  => "CLIENTE"
]);
