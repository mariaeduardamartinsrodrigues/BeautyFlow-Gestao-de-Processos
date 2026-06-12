package com.beautyflow.dto;

import lombok.AllArgsConstructor;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;

import java.math.BigDecimal;

@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
public class ServicoDTO {
    private Integer id;
    private String nomeServico;
    private String descricao;
    private BigDecimal valor;
    private Integer duracaoMinutos;
    private String categoria;
}
