<?php

header("Content-Type: application/json");
require_once("conexao.php");

$busca = $_GET['busca'] ?? '';

if ($busca) {
    $like = "%$busca%";
    $sql  = "SELECT id_cliente, nome_completo, telefone, cpf, email
             FROM cliente
             WHERE nome_completo LIKE ? OR telefone LIKE ? OR cpf LIKE ?
             ORDER BY nome_completo
             LIMIT 50";
    $stmt = $conexao->prepare($sql);
    $stmt->bind_param("sss", $like, $like, $like);
} else {
    $sql  = "SELECT id_cliente, nome_completo, telefone, cpf, email
             FROM cliente
             ORDER BY nome_completo
             LIMIT 50";
    $stmt = $conexao->prepare($sql);
}

$stmt->execute();
$resultado = $stmt->get_result();

$clientes = [];
while ($linha = $resultado->fetch_assoc()) {
    $clientes[] = $linha;
}

echo json_encode($clientes);
