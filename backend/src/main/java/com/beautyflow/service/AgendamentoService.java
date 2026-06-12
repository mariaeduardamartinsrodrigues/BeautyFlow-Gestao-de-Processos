package com.beautyflow.service;

import com.beautyflow.dto.AgendamentoDTO;
import com.beautyflow.model.Agendamento;
import com.beautyflow.model.Cliente;
import com.beautyflow.model.ConfirmacaoAgendamento;
import com.beautyflow.model.Servico;
import com.beautyflow.model.Usuario;
import com.beautyflow.repository.AgendamentoRepository;
import com.beautyflow.repository.ClienteRepository;
import com.beautyflow.repository.ConfirmacaoAgendamentoRepository;
import com.beautyflow.repository.ServicoRepository;
import com.beautyflow.repository.UsuarioRepository;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.time.LocalTime;
import java.util.List;
import java.util.stream.Collectors;

@Service
public class AgendamentoService {

    private final AgendamentoRepository agendamentoRepository;
    private final ClienteRepository clienteRepository;
    private final ServicoRepository servicoRepository;
    private final UsuarioRepository usuarioRepository;
    private final ConfirmacaoAgendamentoRepository confirmacaoRepository;

    public AgendamentoService(AgendamentoRepository agendamentoRepository,
                               ClienteRepository clienteRepository,
                               ServicoRepository servicoRepository,
                               UsuarioRepository usuarioRepository,
                               ConfirmacaoAgendamentoRepository confirmacaoRepository) {
        this.agendamentoRepository = agendamentoRepository;
        this.clienteRepository = clienteRepository;
        this.servicoRepository = servicoRepository;
        this.usuarioRepository = usuarioRepository;
        this.confirmacaoRepository = confirmacaoRepository;
    }

    /**
     * Registra um agendamento (Processo 2 - Atividades 9 e 10) e dispara
     * o envio automatico de confirmacao (Atividade 11), persistido em
     * confirmacao_agendamento.
     */
    @Transactional
    public AgendamentoDTO.Response registrar(AgendamentoDTO.Request req) {
        Cliente cliente = clienteRepository.findById(req.getIdCliente())
                .orElseThrow(() -> new IllegalArgumentException("Cliente nao encontrada"));
        Servico servico = servicoRepository.findById(req.getIdServico())
                .orElseThrow(() -> new IllegalArgumentException("Servico nao encontrado"));

        Usuario profissional = null;
        if (req.getIdProfissional() != null) {
            profissional = usuarioRepository.findById(req.getIdProfissional()).orElse(null);
        }

        Agendamento agendamento = new Agendamento();
        agendamento.setCliente(cliente);
        agendamento.setServico(servico);
        agendamento.setProfissional(profissional);
        agendamento.setDataAgendamento(req.getDataAgendamento());
        agendamento.setHorario(req.getHorario());
        agendamento.setCanalAgendamento(
                req.getCanalAgendamento() != null
                        ? Agendamento.CanalAgendamento.valueOf(req.getCanalAgendamento())
                        : Agendamento.CanalAgendamento.SISTEMA
        );
        agendamento.setStatusAgendamento(Agendamento.StatusAgendamento.CONFIRMADO);
        agendamento = agendamentoRepository.save(agendamento);

        // Atividade 11 - envio automatico de confirmacao
        ConfirmacaoAgendamento confirmacao = new ConfirmacaoAgendamento();
        confirmacao.setAgendamento(agendamento);
        ConfirmacaoAgendamento.CanalEnvio canal = switch (agendamento.getCanalAgendamento()) {
            case WHATSAPP -> ConfirmacaoAgendamento.CanalEnvio.WHATSAPP;
            default -> ConfirmacaoAgendamento.CanalEnvio.WHATSAPP;
        };
        confirmacao.setCanalEnvio(canal);
        confirmacao.setMensagem("Ola " + cliente.getNomeCompleto() + "! Seu agendamento de "
                + servico.getNomeServico() + " foi confirmado para "
                + agendamento.getDataAgendamento() + " as " + agendamento.getHorario() + ".");
        confirmacao.setStatusEnvio(ConfirmacaoAgendamento.StatusEnvio.ENVIADO);
        confirmacaoRepository.save(confirmacao);

        return toResponse(agendamento);
    }

    public List<AgendamentoDTO.Response> proximosAgendamentos() {
        return agendamentoRepository.proximosAgendamentos().stream()
                .map(this::toResponse)
                .collect(Collectors.toList());
    }

    /**
     * RF-003 - Cancela um agendamento existente, alterando seu status
     * para CANCELADO (mantido no historico, sem exclusao do registro).
     */
    @Transactional
    public AgendamentoDTO.Response cancelar(Integer id) {
        Agendamento agendamento = agendamentoRepository.findById(id)
                .orElseThrow(() -> new IllegalArgumentException("Agendamento nao encontrado"));

        if (agendamento.getStatusAgendamento() == Agendamento.StatusAgendamento.FINALIZADO) {
            throw new IllegalStateException("Nao e possivel cancelar um agendamento ja finalizado");
        }

        agendamento.setStatusAgendamento(Agendamento.StatusAgendamento.CANCELADO);
        agendamento = agendamentoRepository.save(agendamento);
        return toResponse(agendamento);
    }

    /**
     * RF-003 - Altera data, horario, servico e/ou profissional de um
     * agendamento pendente/confirmado (reagendamento).
     */
    @Transactional
    public AgendamentoDTO.Response atualizar(Integer id, AgendamentoDTO.Request req) {
        Agendamento agendamento = agendamentoRepository.findById(id)
                .orElseThrow(() -> new IllegalArgumentException("Agendamento nao encontrado"));

        if (agendamento.getStatusAgendamento() == Agendamento.StatusAgendamento.FINALIZADO
                || agendamento.getStatusAgendamento() == Agendamento.StatusAgendamento.CANCELADO) {
            throw new IllegalStateException("Nao e possivel alterar um agendamento finalizado ou cancelado");
        }

        if (req.getIdServico() != null) {
            Servico servico = servicoRepository.findById(req.getIdServico())
                    .orElseThrow(() -> new IllegalArgumentException("Servico nao encontrado"));
            agendamento.setServico(servico);
        }
        if (req.getIdProfissional() != null) {
            Usuario profissional = usuarioRepository.findById(req.getIdProfissional()).orElse(null);
            agendamento.setProfissional(profissional);
        }
        if (req.getDataAgendamento() != null) {
            agendamento.setDataAgendamento(req.getDataAgendamento());
        }
        if (req.getHorario() != null) {
            agendamento.setHorario(req.getHorario());
        }
        if (req.getCanalAgendamento() != null) {
            agendamento.setCanalAgendamento(Agendamento.CanalAgendamento.valueOf(req.getCanalAgendamento()));
        }

        agendamento = agendamentoRepository.save(agendamento);
        return toResponse(agendamento);
    }

    /**
     * Retorna os horarios ja ocupados em uma data, para suporte a
     * Atividade 5/7 (exibir horarios disponiveis / verificar disponibilidade).
     */
    public List<LocalTime> horariosOcupados(java.time.LocalDate data) {
        return agendamentoRepository.horariosOcupados(data);
    }

    private AgendamentoDTO.Response toResponse(Agendamento a) {
        return new AgendamentoDTO.Response(
                a.getId(),
                a.getCliente().getNomeCompleto(),
                a.getServico().getNomeServico(),
                a.getServico().getId(),
                a.getProfissional() != null ? a.getProfissional().getNome() : null,
                a.getProfissional() != null ? a.getProfissional().getId() : null,
                a.getDataAgendamento(),
                a.getHorario(),
                a.getCanalAgendamento().name(),
                a.getStatusAgendamento().name()
        );
    }
}
