<?php

header("Content-Type: application/json");
require_once("conexao.php");

$sql = "SELECT
            a.id_agendamento,
            c.nome_completo  AS cliente,
            s.nome_servico   AS servico,
            a.id_profissional,
            u.nome           AS profissional,
            a.data_agendamento AS data,
            a.horario,
            a.status_agendamento AS status,
            a.canal_agendamento  AS canal
        FROM agendamento a
        JOIN cliente c  ON c.id_cliente   = a.id_cliente
        JOIN servico s  ON s.id_servico   = a.id_servico
        LEFT JOIN usuario u ON u.id_usuario = a.id_profissional
        WHERE a.data_agendamento >= CURDATE()
          AND a.status_agendamento != 'CANCELADO'
        ORDER BY a.data_agendamento, a.horario
        LIMIT 100";

$resultado = $conexao->query($sql);

$agendamentos = [];
while ($linha = $resultado->fetch_assoc()) {
    $agendamentos[] = $linha;
}

echo json_encode($agendamentos);
