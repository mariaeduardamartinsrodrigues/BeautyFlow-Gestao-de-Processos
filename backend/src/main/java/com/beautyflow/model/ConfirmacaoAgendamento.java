package com.beautyflow.model;

import jakarta.persistence.*;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;

import java.time.LocalDateTime;

@Entity
@Table(name = "confirmacao_agendamento")
@Getter
@Setter
@NoArgsConstructor
public class ConfirmacaoAgendamento {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    @Column(name = "id_confirmacao")
    private Integer id;

    @ManyToOne(fetch = FetchType.LAZY, optional = false)
    @JoinColumn(name = "id_agendamento", nullable = false)
    private Agendamento agendamento;

    @Enumerated(EnumType.STRING)
    @Column(name = "canal_envio", length = 20)
    private CanalEnvio canalEnvio = CanalEnvio.WHATSAPP;

    @Column(columnDefinition = "TEXT")
    private String mensagem;

    @org.hibernate.annotations.CreationTimestamp
    @Column(name = "data_envio", updatable = false)
    private LocalDateTime dataEnvio;

    @Enumerated(EnumType.STRING)
    @Column(name = "status_envio", length = 20)
    private StatusEnvio statusEnvio = StatusEnvio.ENVIADO;

    public enum CanalEnvio {
        WHATSAPP, EMAIL, SMS
    }

    public enum StatusEnvio {
        ENVIADO, PENDENTE, ERRO
    }
}
