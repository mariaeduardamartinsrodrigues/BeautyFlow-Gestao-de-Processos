package com.beautyflow.dto;

import lombok.AllArgsConstructor;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;

import java.time.LocalDateTime;

public class AvaliacaoDTO {

    @Getter
    @Setter
    @NoArgsConstructor
    public static class Request {
        private Integer idAtendimento;
        private Integer nota;
        private String comentario;
    }

    @Getter
    @Setter
    @NoArgsConstructor
    @AllArgsConstructor
    public static class Response {
        private Integer id;
        private Integer idAtendimento;
        private String cliente;
        private String servico;
        private Integer nota;
        private String comentario;
        private LocalDateTime dataAvaliacao;
    }
}
