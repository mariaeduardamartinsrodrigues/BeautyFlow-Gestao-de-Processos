package com.beautyflow.repository;

import com.beautyflow.model.Avaliacao;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;

import java.util.List;
import java.util.Optional;

public interface AvaliacaoRepository extends JpaRepository<Avaliacao, Integer> {

    Optional<Avaliacao> findByAtendimentoId(Integer idAtendimento);

    List<Avaliacao> findAllByOrderByDataAvaliacaoDesc();

    @Query("SELECT COALESCE(AVG(a.nota), 0) FROM Avaliacao a")
    Double notaMedia();

    long countByNotaLessThanEqual(Integer nota);
}
