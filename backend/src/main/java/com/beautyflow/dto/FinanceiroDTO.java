package com.beautyflow.dto;

import lombok.AllArgsConstructor;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;

import java.math.BigDecimal;
import java.time.LocalDateTime;

public class FinanceiroDTO {

    @Getter
    @Setter
    @NoArgsConstructor
    public static class Request {
        private String descricao;
        private String categoria;
        private String formaPagamento;
        private BigDecimal valor;
        private String tipoLancamento;
        private String observacoes;
    }

    @Getter
    @Setter
    @NoArgsConstructor
    @AllArgsConstructor
    public static class Response {
        private Integer id;
        private String descricao;
        private String categoria;
        private String formaPagamento;
        private BigDecimal valor;
        private String tipoLancamento;
        private LocalDateTime dataLancamento;
    }
}
