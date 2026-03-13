# Especificações do Projeto

<span style="color:red">Pré-requisitos: <a href="01-Documentação de Contexto.md"> Documentação de Contexto</a></span>

## Personas

### Persona 1 — **Carla, a Proprietária, Gestora e Profissional do Salão**
- **Idade:** 38 anos
- **Profissão:** Manicure, pedicure, proprietária e gestora do salão.
- **Objetivos:** Organizar melhor os atendimentos do salão, registrar clientes e controlar os valores recebidos diariamente.
- **Dores:** Atualmente utiliza agenda de papel e anotações em cadernos, o que dificulta acompanhar o histórico das clientes, controlar pagamentos e analisar os resultados do negócio.
- **Comportamento:** Agenda atendimentos principalmente por WhatsApp e redes sociais. Como é responsável por todas as atividades do salão, precisa organizar horários, registrar serviços e controlar o financeiro do salão.
- **Tecnologias:** Utiliza principalmente smartphone para comunicação com clientes e redes sociais, e eventualmente computador para tarefas simples.

---

## Histórias de Usuários

|EU COMO... `PERSONA`| QUERO/PRECISO ... `FUNCIONALIDADE` |PARA ... `MOTIVO/VALOR`|
|--------------------|------------------------------------|------------------------|
|Carla, proprietária do salão| Cadastrar e gerenciar clientes | Manter um histórico organizado de atendimentos |
|Mariana, profissional autônoma| Registrar e visualizar agendamentos | Organizar meus horários de atendimento |
|Patrícia, gestora do salão| Visualizar relatórios financeiros | Acompanhar o desempenho do negócio |

---

## Requisitos

### Requisitos Funcionais

|ID    | Descrição do Requisito  | Prioridade |
|------|-------------------------|------------|
|RF-001| Permitir o cadastro de clientes no sistema | ALTA |
|RF-002| Permitir o registro de agendamentos de serviços | ALTA |
|RF-003| Permitir a visualização da agenda de atendimentos | ALTA |
|RF-004| Permitir o registro de pagamentos dos serviços realizados | ALTA |
|RF-005| Permitir a consulta do histórico de clientes | MÉDIA |
|RF-006| Permitir a visualização de relatórios financeiros | MÉDIA |
|RF-007| Permitir o gerenciamento de usuários do sistema | BAIXA |

### Requisitos Não Funcionais

|ID     | Descrição do Requisito | Prioridade |
|------|------------------------|------------|
|RNF-001| O sistema deve possuir interface simples e intuitiva | ALTA |
|RNF-002| O sistema deve permitir acesso por dispositivos móveis e computadores | ALTA |
|RNF-003| O sistema deve garantir segurança no acesso por meio de autenticação de usuário | ALTA |
|RNF-004| O sistema deve apresentar bom tempo de resposta nas operações | MÉDIA |
|RNF-005| O sistema deve manter os dados armazenados de forma segura | ALTA |

---

## Restrições

|ID| Restrição |
|--|-----------|
|01| O projeto deverá ser desenvolvido e entregue até o final do semestre letivo |
|02| O sistema deverá ser desenvolvido utilizando tecnologias web |
|03| O projeto será desenvolvido por uma equipe com recursos limitados |
|04| O sistema deverá funcionar em navegadores modernos |
|05| O escopo do sistema será limitado às funcionalidades principais de gestão de clientes, agendamentos e controle financeiro |
