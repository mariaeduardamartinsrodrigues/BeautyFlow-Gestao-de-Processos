package com.beautyflow.service;

import com.beautyflow.dto.AgendamentoDTO;
import com.beautyflow.dto.DashboardDTO;
import com.beautyflow.model.Agendamento;
import com.beautyflow.model.ConfirmacaoAgendamento;
import com.beautyflow.repository.AgendamentoRepository;
import com.beautyflow.repository.AtendimentoRepository;
import com.beautyflow.repository.ConfirmacaoAgendamentoRepository;
import com.beautyflow.repository.FinanceiroRepository;
import org.springframework.stereotype.Service;

import java.math.BigDecimal;
import java.math.RoundingMode;
import java.util.LinkedHashMap;
import java.util.List;
import java.util.Map;
import java.util.stream.Collectors;

@Service
public class DashboardService {

    private final AtendimentoRepository atendimentoRepository;
    private final FinanceiroRepository financeiroRepository;
    private final AgendamentoRepository agendamentoRepository;
    private final ConfirmacaoAgendamentoRepository confirmacaoRepository;
    private final com.beautyflow.repository.AvaliacaoRepository avaliacaoRepository;
    private final AgendamentoService agendamentoService;

    public DashboardService(AtendimentoRepository atendimentoRepository,
                             FinanceiroRepository financeiroRepository,
                             AgendamentoRepository agendamentoRepository,
                             ConfirmacaoAgendamentoRepository confirmacaoRepository,
                             com.beautyflow.repository.AvaliacaoRepository avaliacaoRepository,
                             AgendamentoService agendamentoService) {
        this.atendimentoRepository = atendimentoRepository;
        this.financeiroRepository = financeiroRepository;
        this.agendamentoRepository = agendamentoRepository;
        this.confirmacaoRepository = confirmacaoRepository;
        this.avaliacaoRepository = avaliacaoRepository;
        this.agendamentoService = agendamentoService;
    }

    /** Resumo exibido na Tela Principal (Inicio) e no painel Financeiro. */
    public DashboardDTO.Resumo resumo() {
        BigDecimal faturamento = financeiroRepository.somaPorTipo(com.beautyflow.model.Financeiro.TipoLancamento.RECEITA);
        BigDecimal despesas = financeiroRepository.somaPorTipo(com.beautyflow.model.Financeiro.TipoLancamento.DESPESA);
        long totalAtendimentos = atendimentoRepository.count();

        BigDecimal ticketMedio = totalAtendimentos > 0
                ? faturamento.divide(BigDecimal.valueOf(totalAtendimentos), 2, RoundingMode.HALF_UP)
                : BigDecimal.ZERO;

        List<AgendamentoDTO.Response> proximos = agendamentoService.proximosAgendamentos();

        return new DashboardDTO.Resumo(
                faturamento,
                totalAtendimentos,
                ticketMedio,
                despesas,
                faturamentoPorCategoria(),
                desempenhoPorProfissional(),
                proximos
        );
    }

    /** Indicadores formais descritos no Doc 9. */
    public DashboardDTO.Indicadores indicadores() {
        BigDecimal faturamento = financeiroRepository.somaPorTipo(com.beautyflow.model.Financeiro.TipoLancamento.RECEITA);
        long totalAtendimentos = atendimentoRepository.count();
        BigDecimal ticketMedio = totalAtendimentos > 0
                ? faturamento.divide(BigDecimal.valueOf(totalAtendimentos), 2, RoundingMode.HALF_UP)
                : BigDecimal.ZERO;

        List<DashboardDTO.RankingServico> ranking = atendimentoRepository.rankingServicos().stream()
                .map(row -> new DashboardDTO.RankingServico(
                        (String) row[0],
                        (Long) row[1],
                        (BigDecimal) row[2]
                ))
                .collect(Collectors.toList());

        long totalAgendamentos = agendamentoRepository.count();
        long cancelados = agendamentoRepository.countByStatusAgendamento(Agendamento.StatusAgendamento.CANCELADO);
        BigDecimal taxaCancelamento = percentual(cancelados, totalAgendamentos);

        long confirmacoesEnviadas = confirmacaoRepository.findAll().stream()
                .filter(c -> c.getStatusEnvio() == ConfirmacaoAgendamento.StatusEnvio.ENVIADO)
                .count();
        BigDecimal taxaConfirmacao = percentual(confirmacoesEnviadas, totalAgendamentos);

        BigDecimal notaMedia = BigDecimal.valueOf(avaliacaoRepository.notaMedia()).setScale(2, RoundingMode.HALF_UP);
        long totalAvaliacoes = avaliacaoRepository.count();

        return new DashboardDTO.Indicadores(
                ticketMedio,
                faturamentoPorCategoria(),
                desempenhoPorProfissional(),
                ranking,
                taxaCancelamento,
                taxaConfirmacao,
                faturamentoPorFormaPagamento(),
                notaMedia,
                totalAvaliacoes
        );
    }

    private Map<String, BigDecimal> faturamentoPorCategoria() {
        Map<String, BigDecimal> map = new LinkedHashMap<>();
        for (Object[] row : financeiroRepository.faturamentoPorCategoria()) {
            map.put((String) row[0], (BigDecimal) row[1]);
        }
        return map;
    }

    private Map<String, BigDecimal> desempenhoPorProfissional() {
        Map<String, BigDecimal> map = new LinkedHashMap<>();
        for (Object[] row : atendimentoRepository.desempenhoPorProfissional()) {
            map.put((String) row[0], (BigDecimal) row[2]);
        }
        return map;
    }

    private Map<String, BigDecimal> faturamentoPorFormaPagamento() {
        Map<String, BigDecimal> map = new LinkedHashMap<>();
        for (Object[] row : financeiroRepository.faturamentoPorFormaPagamento()) {
            Object forma = row[0];
            String nome = forma instanceof Enum<?> e ? e.name() : String.valueOf(forma);
            map.put(nome, (BigDecimal) row[2]);
        }
        return map;
    }

    private BigDecimal percentual(long parte, long total) {
        if (total == 0) return BigDecimal.ZERO;
        return BigDecimal.valueOf(parte)
                .divide(BigDecimal.valueOf(total), 4, RoundingMode.HALF_UP)
                .multiply(BigDecimal.valueOf(100))
                .setScale(2, RoundingMode.HALF_UP);
    }
}
