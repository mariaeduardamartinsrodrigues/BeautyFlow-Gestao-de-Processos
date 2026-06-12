package com.beautyflow.dto;

import lombok.AllArgsConstructor;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;

import java.time.LocalDate;
import java.time.LocalTime;

public class AgendamentoDTO {

    @Getter
    @Setter
    @NoArgsConstructor
    public static class Request {
        private Integer idCliente;
        private Integer idServico;
        private Integer idProfissional;
        private LocalDate dataAgendamento;
        private LocalTime horario;
        private String canalAgendamento;
    }

    @Getter
    @Setter
    @NoArgsConstructor
    @AllArgsConstructor
    public static class Response {
        private Integer id;
        private String cliente;
        private String servico;
        private Integer idServico;
        private String profissional;
        private Integer idProfissional;
        private LocalDate dataAgendamento;
        private LocalTime horario;
        private String canalAgendamento;
        private String statusAgendamento;
    }
}
