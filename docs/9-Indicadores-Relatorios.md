
# 7. Indicadores de Desempenho e Relatórios

<span style="color:red">Pré-requisitos: <a href="4-Projeto-Solucao.md"> Projeto da Solução</a> e <a href="6-Interface-Sistema.md"> Interface do Sistema</a></span>

Esta seção apresenta os principais indicadores de desempenho do BeautyFlow, definidos com base nas entidades e atributos contemplados no modelo relacional (item 4.3 do Doc 4) e na carga de dados disponível em [`src/db/beautyflow.sql`](../src/db/beautyflow.sql). Todas as informações necessárias para o cálculo dos indicadores estão presentes no modelo relacional, não havendo necessidade de dados adicionais fora do banco de dados proposto.

## Indicadores de desempenho

| Indicador | Objetivos | Descrição | Fonte de dados | Fórmula de cálculo |
| --- | --- | --- | --- | --- |
| Ticket médio por atendimento | Avaliar o valor médio gerado por atendimento, apoiando decisões sobre precificação dos serviços | Mede o valor médio recebido em cada atendimento realizado no período | Tabela `atendimento` | `SUM(valor_final) / COUNT(id_atendimento)` |
| Percentual de faturamento por categoria de serviço | Identificar quais categorias (Manicure, Pedicure, Estética) mais contribuem para a receita, orientando decisões comerciais e de divulgação | Mede a participação percentual de cada categoria de serviço no faturamento total do período | Tabelas `financeiro`, `servico`, `categoria_servico` | `(SUM(valor) da categoria / SUM(valor) total) * 100` |
| Desempenho de faturamento por profissional | Avaliar a contribuição individual de cada profissional para o faturamento, apoiando decisões sobre escala e metas | Mede o valor total e o percentual de receita gerados por cada profissional | Tabelas `atendimento`, `usuario` | `(SUM(valor_final) do profissional / SUM(valor_final) total) * 100` |
| Taxa de cancelamento de agendamentos | Avaliar a eficiência do processo de agendamento e identificar possíveis falhas de comunicação | Mede o percentual de agendamentos cancelados em relação ao total de agendamentos do período | Tabela `agendamento` | `(COUNT(status_agendamento = 'CANCELADO') / COUNT(*)) * 100` |
| Taxa de envio de confirmação de agendamento | Avaliar a confiabilidade do processo de notificação automática às clientes | Mede o percentual de agendamentos cujas confirmações foram enviadas com sucesso | Tabelas `agendamento`, `confirmacao_agendamento` | `(COUNT(status_envio = 'ENVIADO') / COUNT(id_agendamento)) * 100` |
| Nota média de avaliação dos atendimentos | Avaliar a satisfação das clientes com os atendimentos realizados (RF-007) | Mede a nota média (1 a 5) atribuída pelas clientes aos atendimentos avaliados | Tabela `avaliacao` | `AVG(nota)` |

### Metas propostas

| Indicador | Meta |
| --- | --- |
| Ticket médio por atendimento | Aumentar em 10% ao longo do trimestre, por meio da divulgação de serviços de maior valor agregado (ex.: alongamento, spa) |
| Percentual de faturamento por categoria de serviço | Equilibrar a participação das três categorias, evitando dependência excessiva de uma única linha de serviço |
| Desempenho de faturamento por profissional | Reduzir a diferença percentual entre profissionais para no máximo 20 pontos percentuais, indicando distribuição equilibrada da demanda |
| Taxa de cancelamento de agendamentos | Manter abaixo de 10% do total de agendamentos |
| Taxa de envio de confirmação de agendamento | Manter em 100%, garantindo que toda cliente receba a confirmação automática |
| Nota média de avaliação dos atendimentos | Manter média igual ou superior a 4,5, com acompanhamento de notas iguais ou menores que 2 |

As consultas SQL correspondentes a cada indicador estão disponíveis em [`src/db/beautyflow.sql`](../src/db/beautyflow.sql), na seção "Queries de indicadores e relatórios".

## 7.1. Gráficos e Dashboards

O painel de **Controle Financeiro** (Processo 4), disponível no protótipo [`src/interface-beautyflow.html`](../src/interface-beautyflow.html), funciona como o dashboard principal do sistema, reunindo em uma única tela os indicadores e gráficos descritos acima.

<img width="1100" alt="Dashboard de indicadores - Controle Financeiro" src="images/06-processo4-financeiro.png" />

O dashboard é composto por:

- **Cartões de indicadores (KPIs)**: faturamento bruto, total de atendimentos, ticket médio e despesas — calculados a partir das tabelas `atendimento` e `financeiro`;
- **Tabela de lançamentos do dia**: detalha cada lançamento financeiro (receita ou despesa), com categoria e forma de pagamento, vinda da tabela `financeiro`;
- **Gráfico de barras "Faturamento por categoria"**: representa o indicador de percentual de faturamento por categoria de serviço, com dados das tabelas `financeiro`, `servico` e `categoria_servico`;
- **Gráfico de barras "Desempenho por profissional"**: representa o indicador de desempenho de faturamento por profissional, com dados das tabelas `atendimento` e `usuario`.

Os indicadores de **taxa de cancelamento** e **taxa de confirmação de agendamento** podem ser exibidos em uma futura aba de relatórios da Agenda (Processo 2), utilizando as tabelas `agendamento` e `confirmacao_agendamento`, já contempladas no modelo relacional.

Todos os dados exibidos no dashboard são atualizados em tempo real conforme novos atendimentos são registrados (Processo 3) e novos lançamentos financeiros são criados (Processo 4), demonstrando a integração entre os processos do BeautyFlow e o modelo relacional único proposto no item 4.3 do Doc 4.
