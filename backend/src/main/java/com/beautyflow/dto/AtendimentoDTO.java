package com.beautyflow.dto;

import lombok.AllArgsConstructor;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;

import java.math.BigDecimal;
import java.time.LocalDateTime;

public class AtendimentoDTO {

    @Getter
    @Setter
    @NoArgsConstructor
    public static class Request {
        private Integer idCliente;
        private Integer idServico;
        private Integer idProfissional;
        private Integer idAgendamento;
        private BigDecimal desconto;
        private String formaPagamento;
        private String observacoes;
    }

    @Getter
    @Setter
    @NoArgsConstructor
    @AllArgsConstructor
    public static class Response {
        private Integer id;
        private String cliente;
        private String servico;
        private String profissional;
        private BigDecimal valorServico;
        private BigDecimal desconto;
        private BigDecimal valorFinal;
        private String formaPagamento;
        private String observacoes;
        private LocalDateTime dataAtendimento;
    }
}
