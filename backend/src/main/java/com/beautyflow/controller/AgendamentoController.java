package com.beautyflow.controller;

import com.beautyflow.dto.AgendamentoDTO;
import com.beautyflow.service.AgendamentoService;
import org.springframework.format.annotation.DateTimeFormat;
import org.springframework.web.bind.annotation.*;

import java.time.LocalDate;
import java.time.LocalTime;
import java.util.List;
import java.util.stream.Collectors;

@RestController
@RequestMapping("/api/agendamentos")
public class AgendamentoController {

    private final AgendamentoService agendamentoService;

    public AgendamentoController(AgendamentoService agendamentoService) {
        this.agendamentoService = agendamentoService;
    }

    /** GET /api/agendamentos -> proximos agendamentos (Tela Inicio e Agenda) */
    @GetMapping
    public List<AgendamentoDTO.Response> listar() {
        return agendamentoService.proximosAgendamentos();
    }

    /**
     * GET /api/agendamentos/horarios?data=2026-06-15
     * -> horarios ja ocupados na data (Processo 2, Atividades 5/7)
     */
    @GetMapping("/horarios")
    public List<String> horariosOcupados(@RequestParam @DateTimeFormat(iso = DateTimeFormat.ISO.DATE) LocalDate data) {
        return agendamentoService.horariosOcupados(data).stream()
                .map(LocalTime::toString)
                .collect(Collectors.toList());
    }

    /** POST /api/agendamentos -> registra agendamento e envia confirmacao automatica (Atividades 9, 10, 11) */
    @PostMapping
    public AgendamentoDTO.Response registrar(@RequestBody AgendamentoDTO.Request request) {
        return agendamentoService.registrar(request);
    }

    /** PUT /api/agendamentos/{id} -> RF-003: altera data/horario/servico/profissional (reagendamento) */
    @PutMapping("/{id}")
    public AgendamentoDTO.Response atualizar(@PathVariable Integer id, @RequestBody AgendamentoDTO.Request request) {
        return agendamentoService.atualizar(id, request);
    }

    /** PATCH /api/agendamentos/{id}/cancelar -> RF-003: cancela um agendamento existente */
    @PatchMapping("/{id}/cancelar")
    public AgendamentoDTO.Response cancelar(@PathVariable Integer id) {
        return agendamentoService.cancelar(id);
    }
}
