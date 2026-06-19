<?php

header("Content-Type: application/json");
require_once("conexao.php");

$email = $_POST['email'] ?? '';
$senha = $_POST['senha'] ?? '';

if (!$email || !$senha) {
    echo json_encode(["erro" => "Email e senha são obrigatórios."]);
    exit;
}

$sql  = "SELECT * FROM usuario WHERE email = ?";
$stmt = $conexao->prepare($sql);
$stmt->bind_param("s", $email);
$stmt->execute();
$resultado = $stmt->get_result();

if ($resultado->num_rows === 0) {
    echo json_encode(["erro" => "Usuário não encontrado."]);
    exit;
}

$usuario = $resultado->fetch_assoc();

// Troque por password_verify() quando as senhas forem salvas com password_hash()
if ($senha !== $usuario['senha']) {
    echo json_encode(["erro" => "Senha incorreta."]);
    exit;
}

echo json_encode([
    "status"     => "success",
    "id"         => $usuario['id_usuario'],
    "nome"       => $usuario['nome'],
    "perfil"     => $usuario['perfil']
]);
