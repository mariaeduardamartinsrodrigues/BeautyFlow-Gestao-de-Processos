package com.beautyflow.dto;

import lombok.AllArgsConstructor;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;

import java.time.LocalDate;

@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
public class ClienteDTO {
    private Integer id;
    private String nomeCompleto;
    private String telefone;
    private String email;
    private String cpf;
    private LocalDate dataNascimento;
    private String observacoes;
}
