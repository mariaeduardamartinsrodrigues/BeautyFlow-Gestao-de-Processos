package com.beautyflow.service;

import com.beautyflow.dto.AtendimentoDTO;
import com.beautyflow.model.*;
import com.beautyflow.repository.*;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.math.BigDecimal;
import java.util.List;
import java.util.stream.Collectors;

@Service
public class AtendimentoService {

    private final AtendimentoRepository atendimentoRepository;
    private final ClienteRepository clienteRepository;
    private final ServicoRepository servicoRepository;
    private final UsuarioRepository usuarioRepository;
    private final AgendamentoRepository agendamentoRepository;
    private final FinanceiroRepository financeiroRepository;

    public AtendimentoService(AtendimentoRepository atendimentoRepository,
                               ClienteRepository clienteRepository,
                               ServicoRepository servicoRepository,
                               UsuarioRepository usuarioRepository,
                               AgendamentoRepository agendamentoRepository,
                               FinanceiroRepository financeiroRepository) {
        this.atendimentoRepository = atendimentoRepository;
        this.clienteRepository = clienteRepository;
        this.servicoRepository = servicoRepository;
        this.usuarioRepository = usuarioRepository;
        this.agendamentoRepository = agendamentoRepository;
        this.financeiroRepository = financeiroRepository;
    }

    /**
     * Registra um atendimento (Processo 3) e, na mesma transacao,
     * gera o lancamento financeiro correspondente (Processo 4),
     * garantindo a integracao entre os dois processos.
     */
    @Transactional
    public AtendimentoDTO.Response registrar(AtendimentoDTO.Request req) {
        Cliente cliente = clienteRepository.findById(req.getIdCliente())
                .orElseThrow(() -> new IllegalArgumentException("Cliente nao encontrada"));
        Servico servico = servicoRepository.findById(req.getIdServico())
                .orElseThrow(() -> new IllegalArgumentException("Servico nao encontrado"));
        Usuario profissional = usuarioRepository.findById(req.getIdProfissional())
                .orElseThrow(() -> new IllegalArgumentException("Profissional nao encontrado"));

        Agendamento agendamento = null;
        if (req.getIdAgendamento() != null) {
            agendamento = agendamentoRepository.findById(req.getIdAgendamento()).orElse(null);
            if (agendamento != null) {
                agendamento.setStatusAgendamento(Agendamento.StatusAgendamento.FINALIZADO);
                agendamentoRepository.save(agendamento);
            }
        }

        BigDecimal valorServico = servico.getValor();
        BigDecimal desconto = req.getDesconto() != null ? req.getDesconto() : BigDecimal.ZERO;
        BigDecimal valorFinal = valorServico.subtract(desconto);
        if (valorFinal.compareTo(BigDecimal.ZERO) < 0) {
            valorFinal = BigDecimal.ZERO;
        }

        Atendimento atendimento = new Atendimento();
        atendimento.setCliente(cliente);
        atendimento.setServico(servico);
        atendimento.setProfissional(profissional);
        atendimento.setAgendamento(agendamento);
        atendimento.setValorServico(valorServico);
        atendimento.setDesconto(desconto);
        atendimento.setValorFinal(valorFinal);
        atendimento.setFormaPagamento(Atendimento.FormaPagamento.valueOf(req.getFormaPagamento()));
        atendimento.setObservacoes(req.getObservacoes());
        atendimento = atendimentoRepository.save(atendimento);

        // Integracao Processo 3 -> Processo 4: gera lancamento financeiro automatico
        Financeiro lancamento = new Financeiro();
        lancamento.setAtendimento(atendimento);
        lancamento.setDescricao(servico.getNomeServico() + " - " + cliente.getNomeCompleto());
        lancamento.setCategoria(servico.getCategoria() != null ? servico.getCategoria().getNomeCategoria() : "Servico");
        lancamento.setFormaPagamento(Financeiro.FormaPagamento.valueOf(req.getFormaPagamento()));
        lancamento.setValor(valorFinal);
        lancamento.setTipoLancamento(Financeiro.TipoLancamento.RECEITA);
        lancamento.setObservacoes("Lancamento automatico gerado pelo atendimento #" + atendimento.getId());
        financeiroRepository.save(lancamento);

        return toResponse(atendimento);
    }

    public List<AtendimentoDTO.Response> listar() {
        return atendimentoRepository.findAllByOrderByDataAtendimentoDesc().stream()
                .map(this::toResponse)
                .collect(Collectors.toList());
    }

    private AtendimentoDTO.Response toResponse(Atendimento a) {
        return new AtendimentoDTO.Response(
                a.getId(),
                a.getCliente().getNomeCompleto(),
                a.getServico().getNomeServico(),
                a.getProfissional().getNome(),
                a.getValorServico(),
                a.getDesconto(),
                a.getValorFinal(),
                a.getFormaPagamento().name(),
                a.getObservacoes(),
                a.getDataAtendimento()
        );
    }
}
