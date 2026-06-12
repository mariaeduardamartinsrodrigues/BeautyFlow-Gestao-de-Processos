package com.beautyflow.repository;

import com.beautyflow.model.Agendamento;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;

import java.time.LocalDate;
import java.util.List;

public interface AgendamentoRepository extends JpaRepository<Agendamento, Integer> {

    @Query("SELECT a FROM Agendamento a WHERE a.statusAgendamento IN ('PENDENTE','CONFIRMADO') " +
           "ORDER BY a.dataAgendamento ASC, a.horario ASC")
    List<Agendamento> proximosAgendamentos();

    @Query("SELECT a.horario FROM Agendamento a WHERE a.dataAgendamento = :data " +
           "AND a.statusAgendamento <> 'CANCELADO'")
    List<java.time.LocalTime> horariosOcupados(@Param("data") LocalDate data);

    long countByStatusAgendamento(Agendamento.StatusAgendamento status);
}
