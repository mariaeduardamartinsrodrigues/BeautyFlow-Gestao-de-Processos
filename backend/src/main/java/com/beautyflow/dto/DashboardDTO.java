package com.beautyflow.dto;

import lombok.AllArgsConstructor;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;

import java.math.BigDecimal;
import java.util.List;
import java.util.Map;

public class DashboardDTO {

    @Getter
    @Setter
    @NoArgsConstructor
    @AllArgsConstructor
    public static class Resumo {
        private BigDecimal faturamentoBruto;
        private long totalAtendimentos;
        private BigDecimal ticketMedio;
        private BigDecimal despesas;
        private Map<String, BigDecimal> faturamentoPorCategoria;
        private Map<String, BigDecimal> desempenhoPorProfissional;
        private List<AgendamentoDTO.Response> proximosAgendamentos;
    }

    @Getter
    @Setter
    @NoArgsConstructor
    @AllArgsConstructor
    public static class Indicadores {
        private BigDecimal ticketMedio;
        private Map<String, BigDecimal> faturamentoPorCategoria;
        private Map<String, BigDecimal> desempenhoPorProfissional;
        private List<RankingServico> rankingServicos;
        private BigDecimal taxaCancelamentoAgendamentos;
        private BigDecimal taxaConfirmacaoAgendamentos;
        private Map<String, BigDecimal> faturamentoPorFormaPagamento;
        private BigDecimal notaMediaAvaliacoes;
        private long totalAvaliacoes;
    }

    @Getter
    @Setter
    @NoArgsConstructor
    @AllArgsConstructor
    public static class RankingServico {
        private String nomeServico;
        private long quantidade;
        private BigDecimal receita;
    }
}
