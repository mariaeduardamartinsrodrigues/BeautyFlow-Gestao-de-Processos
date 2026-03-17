# Especificações do Projeto

<span style="color:red">Pré-requisitos: <a href="01-Documentação de Contexto.md"> Documentação de Contexto</a></span>

## Personas

### Persona 1 — **Carla, a Proprietária, Gestora e Profissional do Salão**
- **Idade:** 38 anos
- **Profissão:** Manicure, pedicure, proprietária e gestora do salão.
- **Objetivos:** Organizar melhor os atendimentos, registrar clientes e controlar o financeiro do salão.
- **Dores:** Utiliza agenda de papel e anotações em cadernos, o que dificulta acompanhar o histórico das clientes, controlar pagamentos e analisar os resultados do negócio.
- **Comportamento:** Realiza atendimentos no salão e precisa consultar a agenda com frequência. Prefere soluções simples e rápidas.
- **Tecnologias:** Utiliza principalmente smartphone e, eventualmente, computador.

### Persona 2 — **Juliana, a Colaboradora do Salão**
- **Idade:** 27 anos
- **Profissão:** Manicure, pedicure, colaboradora do salão.
- **Objetivos:** Organizar seus horários e registrar os serviços realizados de forma prática.
- **Dores:** Falta de acesso fácil à agenda e ao histórico de atendimentos, podendo gerar confusão de horários e falta de controle dos serviços realizados.
- **Comportamento:** Agenda atendimentos principalmente por WhatsApp e redes sociais. Como é responsável por todas as atividades do salão, precisa organizar horários, registrar serviços e controlar o financeiro do salão.
- **Tecnologias:** Utiliza smartphone durante o trabalho.

- ### Persona 3 — **Ana, a Cliente do Salão**
- **Idade:** 32 anos
- **Profissão:** Assistente administrativa
- **Objetivos:** Agendar serviços com facilidade e rapidez, além de ter um atendimento organizado.
- **Dores:** Demora na resposta para agendamentos, dificuldade de confirmar horários e risco de esquecimentos.
- **Comportamento:** Agenda serviços por WhatsApp e redes sociais. Valoriza praticidade.
- **Tecnologias:** Utiliza smartphone e aplicativos de mensagens.

---

## Histórias de Usuários

|EU COMO... `PERSONA`| QUERO/PRECISO ... `FUNCIONALIDADE` |PARA ... `MOTIVO/VALOR`|
|--------------------|------------------------------------|------------------------|
|Carla, proprietária do salão| Cadastrar e gerenciar clientes | Manter um histórico organizado de atendimentos |
|Carla, gestora do salão| Visualizar relatórios financeiros | Acompanhar o desempenho do negócio |
|Juliana, colaboradora| Visualizar seus agendamentos | Organizar seus horários de trabalho |
|Juliana, colaboradora| Registrar serviços realizados | Manter controle dos atendimentos feitos |
|Ana, cliente do salão| Agendar atendimentos | Garantir praticidade e rapidez no atendimento |
|Ana, cliente do salão| Receber confirmação de agendamento | Evitar esquecimentos ou erros de horário |

---

## Requisitos

### Requisitos Funcionais

|ID    | Descrição do Requisito  | Prioridade |
|------|-------------------------|------------|
|RF-001| Permitir o cadastro de clientes no sistema | ALTA |
|RF-002| Permitir o agendamento de atendimentos | ALTA |
|RF-003| Permitir alterar ou cancelar um agendamento | MÉDIA |
|RF-004| Registrar os serviços realizados e seus valores | ALTA |
|RF-005| Permitir consultar o histórico de atendimentos de um cliente | MÉDIA |
|RF-006| Gerar relatório de faturamento diário ou mensal | MÉDIA |
|RF-007| Registrar avaliação do cliente sobre o atendimento | BAIXA |
|RF-008| Permitir que colaboradores visualizem sua agenda | ALTA |
|RF-009| Enviar confirmação de agendamento para o cliente | MÉDIA |

### Requisitos Não Funcionais

|ID     | Descrição do Requisito | Prioridade |
|------|------------------------|------------|
|RNF-001| O sistema deve ser responsivo para funcionar em dispositivos móveis| ALTA |
|RNF-002| O sistema deve apresentar bom tempo de resposta nas operações| MÉDIA  |
|RNF-003| O sistema deve garantir segurança no acesso por meio de autenticação de usuário | ALTA |
|RNF-004| O sistema deve possuir interface simples e fácil de usar | ALTA |
|RNF-005| O sistema deve manter os dados armazenados de forma segura | ALTA |

---

## Restrições

|ID| Restrição |
|--|-----------|
|01| O projeto deverá ser desenvolvido e entregue até o final do semestre letivo |
|02| O sistema deverá ser desenvolvido utilizando tecnologias web |
|03| O projeto será desenvolvido por uma equipe com recursos limitados |
|04| O escopo do sistema será limitado às funcionalidades principais de gestão de clientes, agendamentos e controle financeiro|

