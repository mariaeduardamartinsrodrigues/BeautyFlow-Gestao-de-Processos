package com.beautyflow.repository;

import com.beautyflow.model.Atendimento;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;

import java.math.BigDecimal;
import java.util.List;

public interface AtendimentoRepository extends JpaRepository<Atendimento, Integer> {

    @Query("SELECT COALESCE(SUM(a.valorFinal), 0) FROM Atendimento a")
    BigDecimal somaValorFinal();

    @Query("SELECT a.profissional.nome, COUNT(a), COALESCE(SUM(a.valorFinal), 0) " +
           "FROM Atendimento a GROUP BY a.profissional.nome ORDER BY SUM(a.valorFinal) DESC")
    List<Object[]> desempenhoPorProfissional();

    @Query("SELECT s.nomeServico, COUNT(a), COALESCE(SUM(a.valorFinal), 0) " +
           "FROM Atendimento a JOIN a.servico s GROUP BY s.nomeServico ORDER BY COUNT(a) DESC")
    List<Object[]> rankingServicos();

    List<Atendimento> findAllByOrderByDataAtendimentoDesc();
}
