package com.beautyflow.repository;

import com.beautyflow.model.Financeiro;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;

import java.math.BigDecimal;
import java.util.List;

public interface FinanceiroRepository extends JpaRepository<Financeiro, Integer> {

    List<Financeiro> findAllByOrderByDataLancamentoDesc();

    @Query("SELECT COALESCE(SUM(f.valor), 0) FROM Financeiro f WHERE f.tipoLancamento = :tipo")
    BigDecimal somaPorTipo(@Param("tipo") Financeiro.TipoLancamento tipo);

    @Query("SELECT f.categoria, COALESCE(SUM(f.valor), 0) FROM Financeiro f " +
           "WHERE f.tipoLancamento = 'RECEITA' GROUP BY f.categoria ORDER BY SUM(f.valor) DESC")
    List<Object[]> faturamentoPorCategoria();

    @Query("SELECT f.formaPagamento, COUNT(f), COALESCE(SUM(f.valor), 0) FROM Financeiro f " +
           "WHERE f.tipoLancamento = 'RECEITA' GROUP BY f.formaPagamento ORDER BY SUM(f.valor) DESC")
    List<Object[]> faturamentoPorFormaPagamento();
}
