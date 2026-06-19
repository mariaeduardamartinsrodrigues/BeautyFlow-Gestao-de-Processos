<?php

$host     = "localhost";
$usuario  = "root";
$senha    = "root";
$banco    = "beautyflow";

$conexao = new mysqli($host, $usuario, $senha, $banco);
$conexao->set_charset("utf8mb4");

if ($conexao->connect_error) {
    http_response_code(500);
    echo json_encode(["erro" => "Falha na conexão: " . $conexao->connect_error]);
    exit;
}
