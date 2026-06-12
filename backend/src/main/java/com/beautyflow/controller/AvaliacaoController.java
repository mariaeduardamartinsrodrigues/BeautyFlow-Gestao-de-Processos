package com.beautyflow.controller;

import com.beautyflow.dto.AvaliacaoDTO;
import com.beautyflow.model.Atendimento;
import com.beautyflow.model.Avaliacao;
import com.beautyflow.repository.AtendimentoRepository;
import com.beautyflow.repository.AvaliacaoRepository;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.stream.Collectors;

/**
 * RF-007 - Registrar avaliacao do cliente sobre um atendimento.
 */
@RestController
@RequestMapping("/api/avaliacoes")
public class AvaliacaoController {

    private final AvaliacaoRepository avaliacaoRepository;
    private final AtendimentoRepository atendimentoRepository;

    public AvaliacaoController(AvaliacaoRepository avaliacaoRepository,
                                AtendimentoRepository atendimentoRepository) {
        this.avaliacaoRepository = avaliacaoRepository;
        this.atendimentoRepository = atendimentoRepository;
    }

    /** GET /api/avaliacoes -> lista todas as avaliacoes registradas */
    @GetMapping
    public List<AvaliacaoDTO.Response> listar() {
        return avaliacaoRepository.findAllByOrderByDataAvaliacaoDesc().stream()
                .map(this::toDTO)
                .collect(Collectors.toList());
    }

    /** POST /api/avaliacoes -> registra a avaliacao de um atendimento (nota 1 a 5) */
    @PostMapping
    public AvaliacaoDTO.Response registrar(@RequestBody AvaliacaoDTO.Request req) {
        if (req.getNota() == null || req.getNota() < 1 || req.getNota() > 5) {
            throw new IllegalArgumentException("A nota deve ser um valor entre 1 e 5");
        }

        Atendimento atendimento = atendimentoRepository.findById(req.getIdAtendimento())
                .orElseThrow(() -> new IllegalArgumentException("Atendimento nao encontrado"));

        Avaliacao avaliacao = avaliacaoRepository.findByAtendimentoId(atendimento.getId())
                .orElseGet(Avaliacao::new);
        avaliacao.setAtendimento(atendimento);
        avaliacao.setNota(req.getNota());
        avaliacao.setComentario(req.getComentario());

        avaliacao = avaliacaoRepository.save(avaliacao);
        return toDTO(avaliacao);
    }

    private AvaliacaoDTO.Response toDTO(Avaliacao a) {
        return new AvaliacaoDTO.Response(
                a.getId(),
                a.getAtendimento().getId(),
                a.getAtendimento().getCliente().getNomeCompleto(),
                a.getAtendimento().getServico().getNomeServico(),
                a.getNota(),
                a.getComentario(),
                a.getDataAvaliacao()
        );
    }
}
