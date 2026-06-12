package com.beautyflow.controller;

import com.beautyflow.dto.AtendimentoDTO;
import com.beautyflow.service.AtendimentoService;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/atendimentos")
public class AtendimentoController {

    private final AtendimentoService atendimentoService;

    public AtendimentoController(AtendimentoService atendimentoService) {
        this.atendimentoService = atendimentoService;
    }

    /** GET /api/atendimentos -> lista atendimentos registrados */
    @GetMapping
    public List<AtendimentoDTO.Response> listar() {
        return atendimentoService.listar();
    }

    /**
     * POST /api/atendimentos -> registra atendimento (Processo 3) e
     * gera lancamento financeiro automatico (Processo 4).
     */
    @PostMapping
    public AtendimentoDTO.Response registrar(@RequestBody AtendimentoDTO.Request request) {
        return atendimentoService.registrar(request);
    }
}
