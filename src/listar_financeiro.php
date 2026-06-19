<?php

header("Content-Type: application/json");
require_once("conexao.php");

// Filtros opcionais
$tipo      = trim($_GET['tipo']      ?? '');   // RECEITA | DESPESA
$mes       = trim($_GET['mes']       ?? '');   // formato: 2026-06
$dia       = trim($_GET['dia']       ?? '');   // formato: 2026-06-16
$categoria = trim($_GET['categoria'] ?? '');

$where  = ["1=1"];
$params = [];
$types  = "";

if ($tipo) {
    $where[]  = "tipo_lancamento = ?";
    $params[] = $tipo;
    $types   .= "s";
}
if ($mes) {
    $where[]  = "DATE_FORMAT(data_lancamento, '%Y-%m') = ?";
    $params[] = $mes;
    $types   .= "s";
}
if ($dia) {
    $where[]  = "DATE(data_lancamento) = ?";
    $params[] = $dia;
    $types   .= "s";
}
if ($categoria) {
    $where[]  = "categoria = ?";
    $params[] = $categoria;
    $types   .= "s";
}

$sql = "SELECT
            id_lancamento,
            DATE(data_lancamento) AS data,
            descricao,
            categoria,
            forma_pagamento,
            tipo_lancamento AS tipo,
            valor,
            profissional,
            observacoes,
            data_lancamento AS data_hora
        FROM financeiro
        WHERE " . implode(" AND ", $where) . "
        ORDER BY data_lancamento DESC
        LIMIT 500";

$stmt = $conexao->prepare($sql);
if ($types) {
    $stmt->bind_param($types, ...$params);
}
$stmt->execute();
$resultado = $stmt->get_result();

$lancamentos = [];
$totais       = ["RECEITA" => 0.0, "DESPESA" => 0.0];
$por_pagamento = [];
$por_servico   = [];
$por_profissional = [];
$evolucao     = [];

while ($linha = $resultado->fetch_assoc()) {
    $lancamentos[] = $linha;
    $t = $linha['tipo'];
    $v = floatval($linha['valor']);
    $totais[$t] += $v;

    if ($t === 'RECEITA') {
        // Agrupamento por forma de pagamento
        $fp = $linha['forma_pagamento'];
        $por_pagamento[$fp] = ($por_pagamento[$fp] ?? 0) + $v;

        // Agrupamento por profissional
        $prof = $linha['profissional'] ?? 'Sem registro';
        $por_profissional[$prof] = ($por_profissional[$prof] ?? 0) + $v;

        // Evolução: agrupa por mês ou dia
        $data_chave = $mes ? substr($linha['data'], 0, 10) : substr($linha['data'], 0, 7);
        $evolucao[$data_chave] = ($evolucao[$data_chave] ?? 0) + $v;
    }
}

// Serviços lucrativos: precisa buscar na tabela atendimento
$where2  = ["1=1"];
$params2 = [];
$types2  = "";

if ($mes) {
    $where2[]  = "DATE_FORMAT(at.data_atendimento, '%Y-%m') = ?";
    $params2[] = $mes;
    $types2   .= "s";
}
if ($dia) {
    $where2[]  = "DATE(at.data_atendimento) = ?";
    $params2[] = $dia;
    $types2   .= "s";
}

$sql2 = "SELECT s.nome_servico, SUM(at.valor_final) AS total, COUNT(*) AS qtd
         FROM atendimento at
         JOIN servico s ON s.id_servico = at.id_servico
         WHERE " . implode(" AND ", $where2) . "
         GROUP BY s.nome_servico
         ORDER BY total DESC
         LIMIT 20";
$stmt2 = $conexao->prepare($sql2);
if ($types2) {
    $stmt2->bind_param($types2, ...$params2);
}
$stmt2->execute();
$res2 = $stmt2->get_result();
$por_servico = [];
while ($ln = $res2->fetch_assoc()) {
    $por_servico[] = ["nome" => $ln['nome_servico'], "total" => floatval($ln['total']), "qtd" => intval($ln['qtd'])];
}

ksort($evolucao);

echo json_encode([
    "lancamentos"      => $lancamentos,
    "totais"           => $totais,
    "saldo"            => $totais['RECEITA'] - $totais['DESPESA'],
    "por_pagamento"    => $por_pagamento,
    "por_profissional" => $por_profissional,
    "por_servico"      => $por_servico,
    "evolucao"         => $evolucao
]);
