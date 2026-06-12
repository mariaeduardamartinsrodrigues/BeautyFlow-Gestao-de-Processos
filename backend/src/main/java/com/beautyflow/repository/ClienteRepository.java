package com.beautyflow.repository;

import com.beautyflow.model.Cliente;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;

import java.util.List;

public interface ClienteRepository extends JpaRepository<Cliente, Integer> {

    @Query("SELECT c FROM Cliente c WHERE " +
           "LOWER(c.nomeCompleto) LIKE LOWER(CONCAT('%', :busca, '%')) OR " +
           "c.telefone LIKE CONCAT('%', :busca, '%') OR " +
           "c.cpf LIKE CONCAT('%', :busca, '%') " +
           "ORDER BY c.nomeCompleto")
    List<Cliente> buscar(@Param("busca") String busca);

    List<Cliente> findAllByOrderByNomeCompletoAsc();
}
