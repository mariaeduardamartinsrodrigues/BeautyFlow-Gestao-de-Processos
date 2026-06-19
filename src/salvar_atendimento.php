<?php

header("Content-Type: application/json");
require_once("conexao.php");

$id_cliente      = intval($_POST['id_cliente']      ?? 0);
$id_servico      = intval($_POST['id_servico']      ?? 0);
$id_profissional = intval($_POST['id_profissional'] ?? 0);
$id_agendamento  = intval($_POST['id_agendamento']  ?? 0) ?: null;
$valor_original  = floatval($_POST['valor_original'] ?? 0);
$desconto        = floatval($_POST['desconto']       ?? 0);
$valor_final     = floatval($_POST['valor_final']    ?? 0);
$forma_pagamento = trim($_POST['forma_pagamento']   ?? '');
$observacoes     = trim($_POST['observacoes']       ?? '') ?: null;
$data_atendimento = trim($_POST['data_atendimento']  ?? ''); // formato: 2026-06-20 (opcional)

// Usa a data escolhida pela profissional (com a hora atual) ou, na ausência dela, o momento atual
$dataHora = $data_atendimento
    ? $data_atendimento . ' ' . date('H:i:s')
    : date('Y-m-d H:i:s');

if (!$id_cliente || !$id_servico || !$id_profissional || !$forma_pagamento) {
    echo json_encode(["erro" => "Dados obrigatórios faltando."]);
    exit;
}

$conexao->begin_transaction();

try {
    // 1. Inserir atendimento
    $sql  = "INSERT INTO atendimento
             (id_cliente, id_servico, id_profissional, id_agendamento,
              desconto, valor_original, valor_final, forma_pagamento, observacoes, data_atendimento)
             VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)";
    $stmt = $conexao->prepare($sql);
    $stmt->bind_param(
        "iiiidddsss",
        $id_cliente,
        $id_servico,
        $id_profissional,
        $id_agendamento,
        $desconto,
        $valor_original,
        $valor_final,
        $forma_pagamento,
        $observacoes,
        $dataHora
    );
    $stmt->execute();
    $id_atendimento = $conexao->insert_id;

    // 2. Gerar lançamento financeiro automaticamente
    $sql2  = "SELECT nome_completo FROM cliente  WHERE id_cliente = ?";
    $s2    = $conexao->prepare($sql2);
    $s2->bind_param("i", $id_cliente);
    $s2->execute();
    $cli = $s2->get_result()->fetch_assoc();

    $sql3  = "SELECT nome_servico FROM servico WHERE id_servico = ?";
    $s3    = $conexao->prepare($sql3);
    $s3->bind_param("i", $id_servico);
    $s3->execute();
    $srv = $s3->get_result()->fetch_assoc();

    $sql4  = "SELECT nome FROM usuario WHERE id_usuario = ?";
    $s4    = $conexao->prepare($sql4);
    $s4->bind_param("i", $id_profissional);
    $s4->execute();
    $prof = $s4->get_result()->fetch_assoc();

    $descricao    = $srv['nome_servico'] . " - " . $cli['nome_completo'];
    $categoria    = "Atendimento";
    $tipo         = "RECEITA";
    $profissional = $prof['nome'];

    $sql5  = "INSERT INTO financeiro
              (id_atendimento, descricao, categoria, forma_pagamento, tipo_lancamento, valor, profissional, data_lancamento)
              VALUES (?, ?, ?, ?, ?, ?, ?, ?)";
    $stmt5 = $conexao->prepare($sql5);
    $stmt5->bind_param(
        "issssdss",
        $id_atendimento,
        $descricao,
        $categoria,
        $forma_pagamento,
        $tipo,
        $valor_final,
        $profissional,
        $dataHora
    );
    $stmt5->execute();

    // 3. Se veio de um agendamento, marcar como FINALIZADO
    if ($id_agendamento) {
        $sql6  = "UPDATE agendamento SET status_agendamento = 'FINALIZADO' WHERE id_agendamento = ?";
        $stmt6 = $conexao->prepare($sql6);
        $stmt6->bind_param("i", $id_agendamento);
        $stmt6->execute();
    }

    $conexao->commit();

    echo json_encode([
        "status"         => "success",
        "id_atendimento" => $id_atendimento
    ]);

} catch (Exception $e) {
    $conexao->rollback();
    echo json_encode(["erro" => "Erro ao salvar atendimento: " . $e->getMessage()]);
}
