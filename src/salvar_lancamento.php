<?php

header("Content-Type: application/json");
require_once("conexao.php");

$descricao       = trim($_POST['descricao']       ?? '');
$categoria       = trim($_POST['categoria']       ?? '');
$forma_pagamento = trim($_POST['forma_pagamento'] ?? '');
$tipo            = trim($_POST['tipo']            ?? 'DESPESA');
$valor           = floatval($_POST['valor']       ?? 0);
$profissional    = trim($_POST['profissional']    ?? '') ?: null;
$observacoes     = trim($_POST['observacoes']     ?? '') ?: null;
$data_manual     = trim($_POST['data_lancamento'] ?? ''); // data informada pelo usuário

if (!$descricao || !$categoria || !$forma_pagamento || !$valor) {
    echo json_encode(["erro" => "Preencha todos os campos obrigatórios."]);
    exit;
}

// Se informou data manual usa ela, caso contrário usa NOW()
if ($data_manual) {
    $sql  = "INSERT INTO financeiro
             (descricao, categoria, forma_pagamento, tipo_lancamento, valor, profissional, observacoes, data_lancamento)
             VALUES (?, ?, ?, ?, ?, ?, ?, ?)";
    $stmt = $conexao->prepare($sql);
    $stmt->bind_param(
        "ssssdsss",
        $descricao,
        $categoria,
        $forma_pagamento,
        $tipo,
        $valor,
        $profissional,
        $observacoes,
        $data_manual
    );
} else {
    $sql  = "INSERT INTO financeiro
             (descricao, categoria, forma_pagamento, tipo_lancamento, valor, profissional, observacoes)
             VALUES (?, ?, ?, ?, ?, ?, ?)";
    $stmt = $conexao->prepare($sql);
    $stmt->bind_param(
        "ssssdss",
        $descricao,
        $categoria,
        $forma_pagamento,
        $tipo,
        $valor,
        $profissional,
        $observacoes
    );
}

if ($stmt->execute()) {
    echo json_encode([
        "status"        => "success",
        "id_lancamento" => $conexao->insert_id
    ]);
} else {
    echo json_encode(["erro" => "Erro ao salvar lançamento: " . $stmt->error]);
}
