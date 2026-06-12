package com.beautyflow.controller;

import com.beautyflow.dto.UsuarioDTO;
import com.beautyflow.model.Usuario;
import com.beautyflow.repository.UsuarioRepository;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

import java.util.List;
import java.util.stream.Collectors;

@RestController
@RequestMapping("/api/usuarios")
public class UsuarioController {

    private final UsuarioRepository usuarioRepository;

    public UsuarioController(UsuarioRepository usuarioRepository) {
        this.usuarioRepository = usuarioRepository;
    }

    /** GET /api/usuarios?perfil=PROFISSIONAL -> lista profissionais para selects de Agenda/Atendimento */
    @GetMapping
    public List<UsuarioDTO> listar(@RequestParam(required = false) String perfil) {
        List<Usuario> usuarios = (perfil == null || perfil.isBlank())
                ? usuarioRepository.findAllByOrderByNomeAsc()
                : usuarioRepository.findByPerfil(Usuario.Perfil.valueOf(perfil));

        return usuarios.stream().map(this::toDTO).collect(Collectors.toList());
    }

    private UsuarioDTO toDTO(Usuario u) {
        return new UsuarioDTO(u.getId(), u.getNome(), u.getEmail(), u.getPerfil().name());
    }
}
