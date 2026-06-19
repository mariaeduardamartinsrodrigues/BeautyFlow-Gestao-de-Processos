<?php

header("Content-Type: application/json");
require_once("conexao.php");

$nome           = trim($_POST['nome']           ?? '');
$telefone       = trim($_POST['telefone']       ?? '');
$email          = trim($_POST['email']          ?? '');
$senha          = trim($_POST['senha']          ?? '');
$cpf            = trim($_POST['cpf']            ?? '');
$dataNascimento = trim($_POST['data_nascimento'] ?? '') ?: null;
$observacoes    = trim($_POST['observacoes']    ?? '') ?: null;

if (!$nome || !$telefone) {
    echo json_encode(["erro" => "Nome e telefone são obrigatórios."]);
    exit;
}

// Email é único — verificar antes de inserir
if ($email) {
    $chk  = $conexao->prepare("SELECT id_cliente FROM cliente WHERE email = ?");
    $chk->bind_param("s", $email);
    $chk->execute();
    if ($chk->get_result()->num_rows > 0) {
        echo json_encode(["erro" => "Este e-mail já está cadastrado."]);
        exit;
    }
}

$sql  = "INSERT INTO cliente
         (nome_completo, telefone, email, senha, cpf, data_nascimento, observacoes)
         VALUES (?, ?, ?, ?, ?, ?, ?)";
$stmt = $conexao->prepare($sql);
$stmt->bind_param(
    "sssssss",
    $nome,
    $telefone,
    $email,
    $senha,
    $cpf,
    $dataNascimento,
    $observacoes
);

if ($stmt->execute()) {
    echo json_encode([
        "status"     => "success",
        "id_cliente" => $conexao->insert_id,
        "nome"       => $nome,
        "telefone"   => $telefone,
        "cpf"        => $cpf
    ]);
} else {
    echo json_encode(["erro" => "Erro ao cadastrar cliente: " . $stmt->error]);
}
