package com.beautyflow.controller;

import com.beautyflow.dto.FinanceiroDTO;
import com.beautyflow.model.Financeiro;
import com.beautyflow.repository.FinanceiroRepository;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.stream.Collectors;

@RestController
@RequestMapping("/api/financeiro")
public class FinanceiroController {

    private final FinanceiroRepository financeiroRepository;

    public FinanceiroController(FinanceiroRepository financeiroRepository) {
        this.financeiroRepository = financeiroRepository;
    }

    /** GET /api/financeiro -> lancamentos (Processo 4 - "Lancamentos do dia") */
    @GetMapping
    public List<FinanceiroDTO.Response> listar() {
        return financeiroRepository.findAllByOrderByDataLancamentoDesc().stream()
                .map(this::toDTO)
                .collect(Collectors.toList());
    }

    /** POST /api/financeiro -> lancamento manual (Processo 4, Atividade 3) */
    @PostMapping
    public FinanceiroDTO.Response criar(@RequestBody FinanceiroDTO.Request req) {
        Financeiro f = new Financeiro();
        f.setDescricao(req.getDescricao());
        f.setCategoria(req.getCategoria());
        f.setFormaPagamento(
                req.getFormaPagamento() != null
                        ? Financeiro.FormaPagamento.valueOf(req.getFormaPagamento())
                        : Financeiro.FormaPagamento.DINHEIRO
        );
        f.setValor(req.getValor());
        f.setTipoLancamento(
                req.getTipoLancamento() != null
                        ? Financeiro.TipoLancamento.valueOf(req.getTipoLancamento())
                        : Financeiro.TipoLancamento.DESPESA
        );
        f.setObservacoes(req.getObservacoes());
        f = financeiroRepository.save(f);
        return toDTO(f);
    }

    private FinanceiroDTO.Response toDTO(Financeiro f) {
        return new FinanceiroDTO.Response(
                f.getId(),
                f.getDescricao(),
                f.getCategoria(),
                f.getFormaPagamento() != null ? f.getFormaPagamento().name() : null,
                f.getValor(),
                f.getTipoLancamento().name(),
                f.getDataLancamento()
        );
    }
}
