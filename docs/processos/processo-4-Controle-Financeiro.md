# 3.3.4 Processo 4 - Controle Financeiro

## Descrição do Processo

O processo de controle financeiro tem como objetivo garantir o registro estruturado, automatizado e confiável das receitas geradas pelos atendimentos realizados no salão, permitindo o acompanhamento do faturamento diário, mensal e por categoria de serviço, além de apoiar a tomada de decisões gerenciais.

Na situação atual (AS-IS), o controle financeiro é realizado de forma manual. Ao final do dia, a profissional soma os valores recebidos dos atendimentos e registra o total em cadernos ou planilhas simples. Não há categorização detalhada dos serviços prestados, o que dificulta a identificação das fontes de receita. Além disso, o controle mensal depende de cálculos manuais, aumentando o risco de inconsistências e erros.

Dentre os principais desafios identificados estão o alto risco de erros nos cálculos, a ausência de relatórios automatizados e a dificuldade de análise do desempenho financeiro do salão.

No modelo proposto (TO-BE), o processo financeiro passa a ser automatizado e integrado ao sistema BeautyFlow. A cada atendimento registrado, o valor do serviço é automaticamente enviado ao módulo financeiro, eliminando a necessidade de somas manuais.

Os registros financeiros passam a ser armazenados de forma estruturada, contendo informações como data, valor, forma de pagamento, profissional responsável e categoria do serviço. Isso permite a categorização automática das receitas e uma visão mais detalhada do faturamento.

O sistema possibilita a visualização do faturamento diário em tempo real, além de consolidar automaticamente os dados para geração de relatórios mensais. Dessa forma, elimina-se a dependência de cálculos manuais e reduz-se significativamente o risco de erros.

Além disso, o BeautyFlow oferece relatórios e indicadores financeiros, permitindo análises sobre os serviços mais lucrativos, desempenho das profissionais e evolução do faturamento ao longo do tempo.

Dessa forma, o processo proposto garante maior confiabilidade dos dados, automatização do controle financeiro, padronização das informações e suporte à tomada de decisões estratégicas, contribuindo para a melhoria da gestão do salão.

<img width="1851" height="706" alt="BPMN 4 Image 24 de abr  de 2026, 11_18_26" src="https://github.com/user-attachments/assets/48689b56-61da-41cc-bc56-2b41162f04f9" />

### Wireframes

<img width="1738" height="905" alt="Wireframes 4 24 de abr  de 2026, 11_34_50" src="https://github.com/user-attachments/assets/83936511-dc10-4c84-a1bf-97d02c090682" />

# Detalhamento das Atividades 

---

## 1. Acessar módulo financeiro
👤 Tarefa do Usuário

**Descrição:**  
A profissional acessa o módulo financeiro do sistema BeautyFlow para visualizar e gerenciar os lançamentos do dia.

### Campos

| Visualizar            | Tipo   | Obrigatório | Descrição                           |
|------------------|--------|------------|-------------------------------------|
| E-mail/Login     | Texto  | Sim        | Identificação da profissional       |
| Senha            | Senha  | Sim        | Credencial de acesso                |

### Comandos

| Comando | Ação                          |
|--------|-------------------------------|
| Entrar | Valida login e acessa o módulo |

---

## 2. Visualizar lançamentos automáticos do dia
⚙️ Tarefa de Sistema

**Descrição:**  
O sistema exibe automaticamente os lançamentos financeiros gerados a partir dos atendimentos registrados.

### Campos

| Visualizar                | Tipo   | Obrigatório | Descrição                                  |
|----------------------|--------|------------|----------------------------------------------|
| Data                 | Data   | Sim        | Data dos lançamentos                         |
| Lista de lançamentos | Lista  | Sim        | Atendimentos registrados no dia              |
| Faturamento bruto    | Moeda  | Sim        | Soma total dos serviços                      |
| Descontos            | Moeda  | Não        | Total de descontos aplicados                 |
| Total do dia         | Moeda  | Sim        | Valor final após descontos                   |

### Comandos

| Comando                 | Ação                                   |
|--------------------------|----------------------------------------|
| Ver detalhes            | Exibe informações do lançamento         |
| Novo lançamento manual  | Permite adicionar lançamento manual     |
| Ver relatórios          | Acessa relatórios financeiros           |

---

## 3. Adicionar ou ajustar lançamento manual
👤 Tarefa do Usuário

**Descrição:**  
Caso necessário, a profissional pode inserir ou corrigir lançamentos manualmente.

### Campos

| Visualizar              | Tipo            | Obrigatório | Descrição                         |
|--------------------|-----------------|------------|-----------------------------------|
| Descrição          | Texto           | Sim        | Descrição do lançamento           |
| Categoria          | Lista suspensa  | Sim        | Tipo de serviço ou receita        |
| Forma de pagamento | Lista suspensa  | Sim        | Ex: dinheiro, pix, cartão         |
| Valor              | Moeda           | Sim        | Valor do lançamento               |
| Data               | Data            | Sim        | Data do lançamento                |
| Observações        | Texto longo     | Não        | Informações adicionais            |

### Comandos

| Comando            | Ação                                 |
|--------------------|--------------------------------------|
| Salvar lançamento  | Registra o lançamento manual         |
| Cancelar           | Cancela a operação                   |

---

## 4. Classificar por categoria e forma de pagamento
⚙️ Tarefa de Sistema

**Descrição:**  
O sistema organiza automaticamente os lançamentos por categoria de serviço e forma de pagamento.

### Campos

| Visualizar                    | Tipo            | Obrigatório | Descrição                         |
|--------------------------|-----------------|------------|-----------------------------------|
| Categoria do serviço     | Lista suspensa  | Sim        | Ex: cabelo, unha, estética        |
| Forma de pagamento       | Lista suspensa  | Sim        | Ex: pix, cartão, dinheiro         |
| Profissional responsável | Lista           | Sim        | Profissional vinculada            |
| Lançamento selecionado   | Automático      | Sim        | Dados do lançamento               |

### Comandos

| Comando               | Ação                                 |
|-----------------------|--------------------------------------|
| Salvar classificação  | Confirma categorização               |
| Cancelar              | Cancela a ação                       |

---

## 5. Confirmar e salvar lançamentos
👤 Tarefa do Usuário

**Descrição:**  
Após a validação dos dados, os lançamentos são confirmados e armazenados no sistema.

### Campos gerados

| Visualizar                  | Descrição                     |
|------------------------|------------------------------|
| Data do lançamento     | Data registrada              |
| Valor final            | Valor consolidado            |
| Categoria              | Classificação do serviço     |
| Forma de pagamento     | Meio utilizado               |

### Comandos

| Comando             | Ação                              |
|---------------------|-----------------------------------|
| Confirmar           | Salva os lançamentos              |
| Editar              | Permite ajustes                   |

---

## 6. Gerar relatórios financeiros
⚙️ Tarefa de Sistema

**Descrição:**  
O sistema gera relatórios automáticos com base nos dados financeiros registrados.

### Campos

| Visualizar                 | Tipo  | Obrigatório | Descrição                        |
|-----------------------|-------|------------|----------------------------------|
|Data inicial              | Data  | Sim        | Início do período do relatório           |
|Data final              | Data  | Sim        | Fim do período do relatório           |
| Faturamento bruto     | Moeda | Sim        | Total de receitas                |
| Descontos             | Moeda | Não        | Total de descontos               |
| Total líquido         | Moeda | Sim        | Receita final                    |

### Comandos

| Comando             | Ação                               |
|---------------------|------------------------------------|
| Ver relatório       | Exibe relatório completo           |
| Exportar (PDF)      | Gera arquivo para download         |

---

## 7. Analisar desempenho financeiro
⚙️ Tarefa de Sistema

**Descrição:**  
O sistema apresenta indicadores financeiros para análise estratégica.

### Campos

| Visualizar                    | Tipo   | Descrição                          |
|--------------------------|--------|-----------------------------------|
| Total de atendimentos    | Número | Quantidade no período             |
| Ticket médio             | Moeda  | Média de valor por atendimento    |
| Crescimento              | %      | Evolução do faturamento           |
| Desempenho por profissional | Lista | Receita por profissional       |

### Comandos

| Comando                | Ação                                |
|------------------------|-------------------------------------|
| Ver análises detalhadas | Exibe indicadores completos         |
| Exportar (PDF)         | Exporta relatório                   |

