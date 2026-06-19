<?php

header("Content-Type: application/json");
require_once("conexao.php");

$sql  = "SELECT id_usuario, nome
         FROM usuario
         WHERE perfil = 'PROFISSIONAL'
         ORDER BY nome";
$stmt = $conexao->prepare($sql);
$stmt->execute();
$resultado = $stmt->get_result();

$profissionais = [];
while ($linha = $resultado->fetch_assoc()) {
    $profissionais[] = $linha;
}

echo json_encode($profissionais);
