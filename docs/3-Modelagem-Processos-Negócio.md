## 3. Modelagem dos Processos de Negócio

> **Links Úteis**:
> - [Modelagem de Processos AS-IS x TO-BE](https://dheka.com.br/modelagem-as-is-to-be/)
> - [20 Dicas Práticas de Modelagem de Processos](https://dheka.com.br/20-dicas-praticas-de-modelagem-de-processos/)

### 3.1. Modelagem da situação atual (Modelagem AS IS)

Atualmente, pequenos salões de manicure e pedicure, como o público-alvo do sistema BeautyFlow, realizam a maior parte de seus processos de forma manual ou com o apoio de ferramentas não especializadas, como agendas físicas, cadernos e aplicativos de mensagens, evidenciando a ausência de um sistema integrado de gestão.

#### **Processo 1: Agendamento de Atendimento**

O processo de agendamento ocorre da seguinte forma:

1. A cliente entra em contato com o salão, geralmente por WhatsApp ou redes sociais;
2. A profissional verifica manualmente sua agenda física ou anotações;
3. Caso haja disponibilidade, informa os horários possíveis;
4. A cliente escolhe um horário;
5. A profissional registra o agendamento manualmente (em papel ou caderno);
6. Não há confirmação automática, dependendo de mensagens informais;
7. Em alguns casos, ocorrem esquecimentos ou conflitos de horário.

**Desafios identificados:**

- Falta de centralização das informações
- Risco de erros e conflitos de agenda
- Tempo elevado para resposta ao cliente
- Ausência de confirmação automática

#### **Processo 2: Registro de Atendimento**

1. Após o atendimento, a profissional anota o serviço realizado;
2. O valor cobrado é registrado manualmente;
3. Essas informações podem ser registradas em diferentes locais (caderno, folhas avulsas);
4. Não há padronização no registro.

**Desafios identificados:**

- Informações descentralizadas
- Dificuldade de controle dos serviços realizados
- Falta de histórico organizado por cliente

#### **Processo 3: Controle Financeiro**

1. Ao final do dia, a profissional soma manualmente os valores recebidos;
2. Registra o total em caderno ou planilha simples;
3. Não há categorização detalhada dos serviços;
4. O controle mensal depende de cálculos manuais.
  
**Desafios identificados:**

- Alto risco de erros nos cálculos
- Falta de relatórios automatizados
- Dificuldade de análise do desempenho financeiro

#### **Conclusão da Situação Atual**

Os processos atuais são predominantemente manuais, pouco estruturados e altamente suscetíveis a erros, além de dependerem diretamente da disciplina e organização do profissional responsável. Esse modelo de gestão favorece a ocorrência de retrabalho, perda de informações relevantes e inconsistências no controle das atividades, impactando negativamente a eficiência operacional do salão, a tomada de decisões e a qualidade do atendimento ao cliente.

---

### 3.2. Descrição geral da proposta (Modelagem TO BE)

Com base na análise dos processos atuais (AS-IS), foram identificados diversos gargalos relacionados à ausência de padronização, falta de centralização das informações e elevada dependência de controles manuais. Diante desse cenário, propõe-se a implementação do sistema BeautyFlow, com o objetivo de promover a automação e integração dos processos de gestão do salão, proporcionando maior eficiência, organização e confiabilidade das informações.

A solução proposta consiste em uma plataforma web que permitirá o gerenciamento integrado de clientes, agendamentos e controle financeiro. A introdução da tecnologia visa reduzir falhas operacionais, otimizar o tempo de execução das atividades e melhorar a experiência tanto dos profissionais quanto dos clientes.

#### **Processo 1: Agendamento de Atendimento**

No modelo proposto, o processo de agendamento passa a ser realizado de forma digital e centralizada, por meio do sistema:

1. A cliente solicita o agendamento pelo sistema ou com auxílio da profissional;
2. O sistema apresenta automaticamente os horários disponíveis;
3. O horário é selecionado e registrado na plataforma;
4. O sistema envia uma confirmação automática do agendamento;
5. A agenda é atualizada em tempo real, evitando conflitos.

**Oportunidades de melhoria:**

- Eliminação de conflitos de horários
- Redução do tempo de resposta ao cliente
- Centralização das informações
- Automatização da confirmação de agendamentos
- Maior organização da agenda

#### **Processo 2: Registro de Atendimento**

O registro dos atendimentos passa a ser realizado de forma padronizada e digital:

1. Após o atendimento, a profissional acessa o sistema;
2. Seleciona o cliente atendido;
3. Registra o serviço realizado;
4. O valor é automaticamente associado ao serviço;
5. O sistema armazena o histórico do cliente.

**Oportunidades de melhoria:**

- Padronização dos registros
- Criação de histórico organizado por cliente
- Facilidade de consulta das informações
- Redução da perda de dados
- Melhor controle dos serviços realizados

#### **Processo 3: Controle Financeiro**

O controle financeiro passa a ser automatizado e integrado aos demais processos do sistema:

1. Cada atendimento registrado já contém o valor do serviço;
2. O sistema acumula automaticamente os valores ao longo do dia;
3. A profissional pode acompanhar o faturamento em tempo real;
4. O sistema gera relatórios financeiros diários e mensais;
5. O fechamento de caixa é realizado automaticamente.
  
**Oportunidades de melhoria:**

- Redução de erros de cálculo
- Automatização do controle financeiro
- Disponibilização de relatórios gerenciais
- Melhoria na análise do desempenho do negócio
- Apoio à tomada de decisões

**Considerações da Proposta, Limites e Oportunidades de Melhoria**

A proposta do sistema BeautyFlow consiste no desenvolvimento de uma plataforma web para automatizar e integrar os processos de agendamento, registro de atendimentos e controle financeiro em pequenos salões. A solução visa substituir práticas manuais por um sistema digital centralizado, promovendo maior organização, redução de erros e aumento da eficiência operacional.

Como limitações, destacam-se a dependência de acesso à internet, a necessidade de adaptação dos usuários ao sistema e o escopo inicial reduzido, que não contempla funcionalidades mais avançadas. Ainda assim, a proposta está alinhada aos objetivos do negócio, pois contribui para melhorar a organização, aumentar a produtividade e proporcionar maior controle das atividades.

Entre as principais oportunidades de melhoria, destacam-se a centralização das informações, a redução de retrabalho, a melhoria no controle financeiro e o apoio à tomada de decisões, além da possibilidade de expansão futura do sistema com novas funcionalidades.

---

### 3.3. Modelagem dos processos

[PROCESSO 1 - Nome do Processo](./processos/processo-1-nome-do-processo.md "Detalhamento do Processo 1.")

[PROCESSO 2 - Nome do Processo](./processos/processo-2-nome-do-processo.md "Detalhamento do Processo 2.")
