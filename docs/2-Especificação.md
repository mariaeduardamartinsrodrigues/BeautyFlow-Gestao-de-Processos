# Especificações do Projeto

<span style="color:red">Pré-requisitos: <a href="01-Documentação de Contexto.md"> Documentação de Contexto</a></span>

## Personas

### Persona 1 — **Carla, a Proprietária do Salão**
- **Idade:** 38 anos
- **Profissão:** Manicure, pedicure e proprietária de salão
- **Objetivos:** Organizar melhor os atendimentos do salão, registrar clientes e controlar os valores recebidos diariamente.
- **Dores:** Atualmente utiliza agenda de papel e anotações em caderno, o que dificulta acompanhar o histórico das clientes e controlar os pagamentos realizados.
- **Comportamento:** Agenda atendimentos por mensagens no celular e redes sociais. Muitas vezes precisa procurar informações antigas em anotações espalhadas.
- **Tecnologias:** Utiliza principalmente smartphone para comunicação com clientes e redes sociais, e eventualmente computador para tarefas simples.

### Persona 2 — **Mariana, a Profissional Autônoma**
- **Idade:** 27 anos
- **Profissão:** Manicure autônoma
- **Objetivos:** Organizar sua agenda de atendimentos e manter um histórico de clientes e serviços realizados.
- **Dores:** Tem dificuldade em lembrar detalhes de atendimentos anteriores e controlar quanto ganhou no final do dia.
- **Comportamento:** Marca atendimentos por WhatsApp e faz anotações rápidas no celular ou em cadernos. Muitas vezes esquece de registrar algum atendimento ou pagamento.
- **Tecnologias:** Usa smartphone o tempo todo para comunicação com clientes, redes sociais e organização básica de compromissos.

### Persona 3 — **Patrícia, o a Gestora do Negócio**
- **Idade:** 42 anos
- **Profissão:** Proprietária de pequeno salão de beleza
- **Objetivos:** Acompanhar o funcionamento do salão, controlar o faturamento e identificar quais serviços são mais procurados pelas clientes.
- **Dores:** Falta de organização nas informações financeiras e dificuldade para analisar o desempenho do salão ao longo do tempo.
- **Comportamento:** Procura registrar receitas e despesas manualmente e revisar anotações no final do dia para entender quanto o salão faturou.
- **Tecnologias:** Utiliza computador e celular para atividades administrativas simples e comunicação com clientes.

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
