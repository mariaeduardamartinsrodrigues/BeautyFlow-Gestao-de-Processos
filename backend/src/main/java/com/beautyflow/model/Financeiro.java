package com.beautyflow.model;

import jakarta.persistence.*;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;

import java.math.BigDecimal;
import java.time.LocalDateTime;

@Entity
@Table(name = "financeiro")
@Getter
@Setter
@NoArgsConstructor
public class Financeiro {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    @Column(name = "id_lancamento")
    private Integer id;

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "id_atendimento")
    private Atendimento atendimento;

    @Column(nullable = false, length = 255)
    private String descricao;

    @Column(nullable = false, length = 100)
    private String categoria;

    @Enumerated(EnumType.STRING)
    @Column(name = "forma_pagamento", nullable = false, length = 20)
    private FormaPagamento formaPagamento;

    @Column(nullable = false, precision = 10, scale = 2)
    private BigDecimal valor;

    @org.hibernate.annotations.CreationTimestamp
    @Column(name = "data_lancamento", updatable = false)
    private LocalDateTime dataLancamento;

    @Enumerated(EnumType.STRING)
    @Column(name = "tipo_lancamento", length = 20)
    private TipoLancamento tipoLancamento = TipoLancamento.RECEITA;

    @Column(columnDefinition = "TEXT")
    private String observacoes;

    public enum FormaPagamento {
        DINHEIRO, PIX, CARTAO_CREDITO, CARTAO_DEBITO
    }

    public enum TipoLancamento {
        RECEITA, DESPESA
    }
}
