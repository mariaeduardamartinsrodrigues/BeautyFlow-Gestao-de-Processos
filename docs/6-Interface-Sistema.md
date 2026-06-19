
# 6. Interface do Sistema

<img width="1901" height="870" alt="image" src="https://github.com/user-attachments/assets/e68cd0d7-b950-484b-97fe-b1c39d46505d" />

<span style="color:red">Pré-requisitos: <a href="4-Projeto-Solucao.md"> Projeto da Solução</a></span>

_Visão geral da interação do usuário por meio das telas do sistema. Apresente as principais interfaces da plataforma._

> O protótipo navegável referente a este documento está disponível em [`src/interface-beautyflow.html`](../src/interface-beautyflow.html). Ele implementa a tela principal e as telas dos processos 1, 2, 3 e 4, integradas ao modelo de dados apresentado no item 4.3 e à carga de dados em [`src/db/beautyflow.sql`](../src/db/beautyflow.sql). A navegação entre telas é feita pelas abas no topo: **Início**, **Cadastro**, **Agenda**, **Atendimento** e **Financeiro**.

> **Aplicação real:** as mesmas telas descritas abaixo foram implementadas como uma aplicação completa (frontend + API Java Spring Boot + MySQL) em [`backend/`](../backend/), substituindo os dados fixos do protótipo por persistência real no banco de dados. Veja [`backend/README.md`](../backend/README.md) para executar.

## 6.1. Tela principal do sistema

[`Tela principal (Início)`](../src/interface-beautyflow.html)

<img width="1100" alt="Tela principal (Início) do BeautyFlow" src="images/06-tela-principal.png" />

A tela principal apresenta uma visão geral do dia para a profissional logada, funcionando como ponto de partida para os demais processos.

No topo são exibidos quatro indicadores: **faturamento do dia**, **atendimentos realizados**, **quantidade de próximos agendamentos** e **despesas do dia** — calculados a partir dos lançamentos registrados nos processos 3 e 4.

Abaixo, a seção **Próximos agendamentos** lista os agendamentos pendentes ou confirmados (cliente, serviço, data, horário e status), alimentada pelo processo 2.

Na lateral, os **atalhos** permitem acesso direto a:

- Cadastrar nova cliente (processo 1)
- Novo agendamento (processo 2)
- Registrar atendimento (processo 3)
- Ver financeiro (processo 4)

## 6.2. Telas do processo 1 — Cadastro de Clientes

A tela de Cadastro de Clientes foi implementada como um fluxo de 3 etapas, seguindo exatamente o detalhamento das atividades em [`docs/processos/processo-1-Cadatro-de-Clientes.md`](processos/processo-1-Cadatro-de-Clientes.md).

[`Fluxo de Cadastro de Clientes`](../src/interface-beautyflow.html)

<img width="1100" alt="Tela de acesso ao sistema - Cadastro de Clientes" src="images/06-processo1-cadastro.png" />

### Atividade 1 — Acessar o sistema

_Descrição da tela relativa à atividade 1._

Tela de login com os campos **e-mail** e **senha**, ambos obrigatórios. O botão **Entrar** valida o acesso de clientes já cadastradas; o botão **Cadastre-se** direciona para o formulário de cadastro (Atividade 2).

### Atividade 2 — Preencher formulário de cadastro

_Descrição da tela relativa à atividade 2._

Formulário com os campos **nome completo**, **telefone**, **e-mail**, **data de nascimento** (todos obrigatórios) e **observações** (opcional). O botão **Salvar** valida os dados e avança para a confirmação; o botão **Cancelar** limpa o formulário e retorna à etapa inicial.

### Atividade 3 — Exibir confirmação de cadastro

Ao salvar, o sistema exibe a mensagem **"Cadastro realizado com sucesso!"** com o nome da cliente recém-cadastrada. A partir dessa tela, a usuária pode:

- **Agendar serviço** → direciona para o processo 2 (Agendamento);
- **Voltar ao início** → retorna para a tela principal.

A cliente cadastrada fica imediatamente disponível para seleção nos processos 2 e 3.

## 6.3. Telas do processo 2 — Agendamento de Atendimento

A tela de Agendamento foi implementada como um fluxo de 4 etapas, seguindo o detalhamento das atividades em [`docs/processos/processo-2-Agendamento-de-Atendimento.md`](processos/processo-2-Agendamento-de-Atendimento.md).

[`Fluxo de Agendamento de Atendimento`](../src/interface-beautyflow.html)

<img width="1100" alt="Tela de dados do agendamento" src="images/06-processo2-agendamento-dados.png" />

### Etapa 1 — Informar dados do agendamento (Atividade 3)

_Descrição da tela relativa à atividade 1._

Permite selecionar a **cliente** (lista de clientes cadastradas no processo 1), o **serviço desejado**, o **profissional** (opcional) e a **data desejada**. O botão **Continuar** avança para a seleção do canal; **Cancelar** retorna à tela principal.

### Etapa 2 — Selecionar canal de agendamento (Atividade 4)

_Descrição da tela relativa à atividade 2._

Define como o agendamento está sendo realizado: **Sistema** (valor padrão), **WhatsApp**, **Telefone** ou **Presencial**, representando os diferentes canais pelos quais a solicitação pode chegar à profissional.

### Etapa 3 — Exibir horários disponíveis (Atividades 5, 6, 7 e 8)

<img width="1100" alt="Tela de horários disponíveis para agendamento" src="images/06-processo2-agendamento-horarios.png" />

A tela apresenta uma grade com os horários do dia. Horários já ocupados são exibidos com texto tachado e não podem ser selecionados — ao tentar selecioná-los, o sistema exibe a mensagem de **indisponibilidade** (Atividade 8) e orienta a escolha de outro horário entre os disponíveis (Atividade 7 — verificação de disponibilidade). Ao escolher um horário livre, ele é destacado e o fluxo avança.

### Etapa 4 — Confirmar agendamento (Atividades 9, 10 e 11)

Exibe um resumo com cliente, serviço, profissional, data, horário e canal selecionados. Ao confirmar:

- o agendamento é **registrado** e adicionado à agenda (Atividade 9/10);
- uma **confirmação automática** é enviada à cliente pelo canal selecionado (Atividade 11), simulada por uma notificação na interface;
- o agendamento passa a aparecer na lista de **próximos agendamentos** da tela principal.

## 6.4. Telas do processo 3 — Registro de Atendimento

A tela de Registro de Atendimento foi implementada como um assistente (wizard) de 5 etapas, refletindo diretamente a sequência de atividades descrita em [`docs/processos/processo-3-Registro-de-Atendimento.md`](processos/processo-3-Registro-de-Atendimento.md). A barra de progresso no topo indica a etapa atual e as etapas já concluídas, orientando a profissional durante o preenchimento.

[`Wizard de Registro de Atendimento`](../src/interface-beautyflow.html)

<img width="1100" alt="Etapa 1 - Selecionar cliente no Registro de Atendimento" src="images/06-processo3-atendimento-cliente.png" />

### Etapa 1 — Selecionar cliente

Permite buscar uma cliente já cadastrada por nome, telefone ou CPF, exibindo a lista de resultados para seleção. Caso a cliente não esteja cadastrada, a profissional pode expandir a opção "+ Nova cliente" e preencher um formulário rápido (nome completo, telefone, CPF, data de nascimento e observações), conforme os campos definidos na Atividade 3 do processo 3. A cliente recém-cadastrada é automaticamente selecionada e fica disponível para o restante do fluxo.

### Etapa 2 — Selecionar serviço realizado

<img width="1100" alt="Etapa 2 - Selecionar serviço no Registro de Atendimento" src="images/06-processo3-atendimento-servico.png" />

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

[`Painel de Controle Financeiro`](../src/interface-beautyflow.html)

<img width="1100" alt="Painel de Controle Financeiro" src="images/06-processo4-financeiro.png" />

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
| Tela principal (Início) | `atendimento`, `financeiro`, `agendamento` |
| Cadastro de cliente (Processo 1) | `cliente` |
| Agendamento (Processo 2) | `agendamento`, `cliente`, `servico`, `usuario`, `confirmacao_agendamento` |
| Seleção/cadastro de cliente (Processo 3) | `cliente` |
| Seleção de serviço (Processo 3) | `servico`, `categoria_servico` |
| Confirmação do atendimento (Processo 3) | `atendimento`, `agendamento`, `usuario` |
| Lançamentos do dia (Processo 4) | `financeiro` |
| Lançamento manual (Processo 4) | `financeiro` |
| Indicadores e gráficos (Processo 4) | `atendimento`, `financeiro`, `servico`, `usuario` |

Essa relação garante que toda informação exibida na interface tenha correspondência direta com o modelo físico apresentado no item 4.3.3 e com a carga de dados disponível em `src/db/beautyflow.sql`.
