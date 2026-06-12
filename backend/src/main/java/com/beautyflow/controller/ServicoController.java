package com.beautyflow.controller;

import com.beautyflow.dto.ServicoDTO;
import com.beautyflow.model.Servico;
import com.beautyflow.repository.ServicoRepository;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import java.util.List;
import java.util.stream.Collectors;

@RestController
@RequestMapping("/api/servicos")
public class ServicoController {

    private final ServicoRepository servicoRepository;

    public ServicoController(ServicoRepository servicoRepository) {
        this.servicoRepository = servicoRepository;
    }

    /** GET /api/servicos -> catalogo de servicos (Processo 3, etapa "Selecionar servico") */
    @GetMapping
    public List<ServicoDTO> listar() {
        return servicoRepository.findAllByOrderByNomeServicoAsc().stream()
                .map(this::toDTO)
                .collect(Collectors.toList());
    }

    private ServicoDTO toDTO(Servico s) {
        return new ServicoDTO(
                s.getId(),
                s.getNomeServico(),
                s.getDescricao(),
                s.getValor(),
                s.getDuracaoMinutos(),
                s.getCategoria() != null ? s.getCategoria().getNomeCategoria() : null
        );
    }
}
