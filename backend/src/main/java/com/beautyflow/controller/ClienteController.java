package com.beautyflow.controller;

import com.beautyflow.dto.ClienteDTO;
import com.beautyflow.model.Cliente;
import com.beautyflow.repository.ClienteRepository;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.stream.Collectors;

@RestController
@RequestMapping("/api/clientes")
public class ClienteController {

    private final ClienteRepository clienteRepository;

    public ClienteController(ClienteRepository clienteRepository) {
        this.clienteRepository = clienteRepository;
    }

    /** GET /api/clientes?busca=ana -> lista clientes (Processo 1 e 3 - selecionar/buscar cliente) */
    @GetMapping
    public List<ClienteDTO> listar(@RequestParam(required = false) String busca) {
        List<Cliente> clientes = (busca == null || busca.isBlank())
                ? clienteRepository.findAllByOrderByNomeCompletoAsc()
                : clienteRepository.buscar(busca);

        return clientes.stream().map(this::toDTO).collect(Collectors.toList());
    }

    /** POST /api/clientes -> cadastra nova cliente (Processo 1, Atividade 2) */
    @PostMapping
    public ClienteDTO criar(@RequestBody ClienteDTO dto) {
        Cliente cliente = new Cliente();
        cliente.setNomeCompleto(dto.getNomeCompleto());
        cliente.setTelefone(dto.getTelefone());
        cliente.setEmail(dto.getEmail());
        cliente.setCpf(dto.getCpf());
        cliente.setDataNascimento(dto.getDataNascimento());
        cliente.setObservacoes(dto.getObservacoes());
        cliente = clienteRepository.save(cliente);
        return toDTO(cliente);
    }

    private ClienteDTO toDTO(Cliente c) {
        return new ClienteDTO(c.getId(), c.getNomeCompleto(), c.getTelefone(),
                c.getEmail(), c.getCpf(), c.getDataNascimento(), c.getObservacoes());
    }
}
