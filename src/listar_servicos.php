<?php

header("Content-Type: application/json");
require_once("conexao.php");

$sql  = "SELECT id_servico, nome_servico, categoria, descricao, valor, duracao_minutos
         FROM servico
         WHERE ativo = 1
         ORDER BY categoria, nome_servico";
$stmt = $conexao->prepare($sql);
$stmt->execute();
$resultado = $stmt->get_result();

$servicos = [];
while ($linha = $resultado->fetch_assoc()) {
    $servicos[] = $linha;
}

echo json_encode($servicos);
