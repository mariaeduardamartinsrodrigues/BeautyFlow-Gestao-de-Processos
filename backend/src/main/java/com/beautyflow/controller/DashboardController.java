package com.beautyflow.controller;

import com.beautyflow.dto.DashboardDTO;
import com.beautyflow.service.DashboardService;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

@RestController
@RequestMapping("/api/dashboard")
public class DashboardController {

    private final DashboardService dashboardService;

    public DashboardController(DashboardService dashboardService) {
        this.dashboardService = dashboardService;
    }

    /** GET /api/dashboard/resumo -> KPIs e graficos da Tela Inicio e do Financeiro */
    @GetMapping("/resumo")
    public DashboardDTO.Resumo resumo() {
        return dashboardService.resumo();
    }

    /** GET /api/dashboard/indicadores -> indicadores formais do Doc 9 */
    @GetMapping("/indicadores")
    public DashboardDTO.Indicadores indicadores() {
        return dashboardService.indicadores();
    }
}
