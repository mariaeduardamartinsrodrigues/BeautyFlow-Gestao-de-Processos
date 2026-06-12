package com.beautyflow.repository;

import com.beautyflow.model.Servico;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;

public interface ServicoRepository extends JpaRepository<Servico, Integer> {
    List<Servico> findAllByOrderByNomeServicoAsc();
}
