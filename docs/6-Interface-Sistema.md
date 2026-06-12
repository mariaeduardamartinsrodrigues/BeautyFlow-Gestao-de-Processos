
# 6. Interface do Sistema

<span style="color:red">Pré-requisitos: <a href="4-Projeto-Solucao.md"> Projeto da Solução</a></span>

_Visão geral da interação do usuário por meio das telas do sistema. Apresente as principais interfaces da plataforma._

> O protótipo navegável referente às seções 6.4 e 6.5 está disponível em [`src/interface-atendimento-financeiro.html`](../src/interface-atendimento-financeiro.html). Ele implementa as telas dos processos 3 e 4, integradas ao modelo de dados apresentado no item 4.3 e à carga de dados em [`src/db/beautyflow.sql`](../src/db/beautyflow.sql).

## 6.1. Tela principal do sistema

_Descrição da tela principal do sistema._

[`Tela principal do sistema`](images/)

## 6.2. Telas do processo 1

_Descrição da tela relativa à atividade 1._

[`Tela da atividade 1`](images/)

_Descrição da tela relativa à atividade 2._

[`Tela da atividade 2`](images/)

## 6.3. Telas do processo 2

_Descrição da tela relativa à atividade 1._

[`Tela da atividade 1`](images/)

_Descrição da tela relativa à atividade 2._

[`Tela da atividade 2`](images/)

## 6.4. Telas do processo 3 — Registro de Atendimento

A tela de Registro de Atendimento foi implementada como um assistente (wizard) de 5 etapas, refletindo diretamente a sequência de atividades descrita em [`docs/processos/processo-3-Registro-de-Atendimento.md`](processos/processo-3-Registro-de-Atendimento.md). A barra de progresso no topo indica a etapa atual e as etapas já concluídas, orientando a profissional durante o preenchimento.

[`Wizard de Registro de Atendimento`](../src/interface-atendimento-financeiro.html)

### Etapa 1 — Selecionar cliente

Permite buscar uma cliente já cadastrada por nome, telefone ou CPF, exibindo a lista de resultados para seleção. Caso a cliente não esteja cadastrada, a profissional pode expandir a opção "+ Nova cliente" e preencher um formulário rápido (nome completo, telefone, CPF, data de nascimento e observações), conforme os campos definidos na Atividade 3 do processo 3. A cliente recém-cadastrada é automaticamente selecionada e fica disponível para o restante do fluxo.

### Etapa 2 — Selecionar serviço realizado

Apresenta os serviços cadastrados em formato de cartões, organizados por categoria (Manicure, Pedicure e Estética), cada uma identificada por um indicador de cor. Ao selecionar um serviço, o sistema associa automaticamente o valor cadastrado, eliminando a digitação manual prevista na Atividade 5. Nesta etapa também é selecionada a profissional responsável pelo atendimento.

### Etapa 3 — Pagamento e desconto

Exibe a forma de pagamento (dinheiro, Pix, cartão de débito ou crédito) e permite a aplicação de um desconto opcional. Um resumo é atualizado em tempo real mostrando o valor do serviço, o desconto aplicado e o valor final calculado automaticamente, atendendo à Atividade 5 (associação automática de valor) do processo 3.

### Etapa 4 — Observações

Campo de texto livre e opcional para registrar detalhes específicos do atendimento (ex.: decoração personalizada, preferências da cliente), conforme a Atividade 6.

### Etapa 5 — Confirmação do registro

Apresenta um resumo consolidado de todas as informações preenchidas (cliente, serviço, profissional, forma de pagamento, observações e valor final) para conferência antes da confirmação, conforme a Atividade 7. Ao confirmar:

- o atendimento é registrado e vinculado ao histórico da cliente (Atividade 8);
- um lançamento de receita é criado automaticamente no módulo financeiro (Atividade 9), demonstrando a integração entre os processos 3 e 4.

O usuário pode voltar para corrigir etapas anteriores ou cancelar o registro a qualquer momento, retornando ao estado inicial.

## 6.5. Telas do processo 4 — Controle Financeiro

A tela de Controle Financeiro foi implementada como um painel (dashboard), conforme [`docs/processos/processo-4-Controle-Financeiro.md`](processos/processo-4-Controle-Financeiro.md), permitindo o acompanhamento do faturamento e a gestão dos lançamentos do salão.

[`Painel de Controle Financeiro`](../src/interface-atendimento-financeiro.html)

### Indicadores (KPIs)

No topo da tela são exibidos quatro indicadores principais, conforme a Atividade 7 do processo 4:

- **Faturamento bruto**: soma de todas as receitas registradas no período;
- **Total de atendimentos**: quantidade de atendimentos realizados;
- **Ticket médio**: valor médio por atendimento;
- **Despesas**: total de lançamentos classificados como despesa.

### Lançamentos do dia

Tabela que lista todos os lançamentos financeiros, exibindo descrição, categoria do serviço (com indicador de cor correspondente à categoria), forma de pagamento, tipo de lançamento (receita ou despesa) e valor. Os lançamentos gerados automaticamente pelo processo 3 aparecem aqui em tempo real, conforme descrito na Atividade 2.

### Adicionar lançamento manual

Formulário que permite à profissional inserir lançamentos manuais (descrição, categoria, tipo — receita ou despesa — e valor), atendendo à Atividade 3 (ajuste de lançamento manual), por exemplo para registrar despesas com compra de produtos.

### Faturamento por categoria e desempenho por profissional

Dois gráficos de barras horizontais exibem, respectivamente, a participação de cada categoria de serviço (Manicure, Pedicure, Estética) no faturamento total e o desempenho de cada profissional em valor recebido, oferecendo uma visão analítica conforme a Atividade 7 (análise de desempenho financeiro) do processo 4.

## 6.6. Relação entre as telas e o modelo de dados

| Tela / Componente | Tabelas do banco de dados envolvidas |
|---|---|
| Seleção/cadastro de cliente | `cliente` |
| Seleção de serviço | `servico`, `categoria_servico` |
| Confirmação do atendimento | `atendimento`, `agendamento`, `usuario` |
| Lançamentos do dia | `financeiro` |
| Lançamento manual | `financeiro` |
| Indicadores e gráficos | `atendimento`, `financeiro`, `servico`, `usuario` |

Essa relação garante que toda informação exibida na interface tenha correspondência direta com o modelo físico apresentado no item 4.3.3 e com a carga de dados disponível em `src/db/beautyflow.sql`.
