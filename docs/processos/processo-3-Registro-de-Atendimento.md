###  3.3.3 Processo 3 - Registro de Atendimento
### Descrição do Processo 

O processo de registro de atendimento tem como objetivo garantir o armazenamento estruturado, padronizado e centralizado das informações referentes aos serviços realizados no salão, assegurando o vínculo direto entre a cliente atendida, o serviço prestado e o valor correspondente, além de alimentar automaticamente o controle financeiro do sistema.

Na situação atual (AS-IS), o registro dos atendimentos é realizado de forma manual, com anotações em cadernos ou folhas avulsas, sem padronização e sem vínculo com o cadastro de clientes, o que dificulta o controle dos serviços realizados, a consulta de histórico e a organização das informações.

No modelo proposto (TO-BE), o processo inicia-se após a realização do atendimento no salão. A profissional acessa o sistema BeautyFlow e seleciona a cliente previamente cadastrada. Caso a cliente ainda não esteja registrada, o sistema permite a realização do cadastro antes de prosseguir com o registro do atendimento.

Após a seleção da cliente, a profissional escolhe o serviço realizado a partir de uma lista previamente cadastrada no sistema. Nesse momento, o sistema associa automaticamente o valor correspondente ao serviço, eliminando a necessidade de registros manuais e reduzindo a ocorrência de erros.

Em seguida, a profissional pode, opcionalmente, adicionar observações relevantes sobre o atendimento, como preferências da cliente ou detalhes específicos do serviço prestado. Após a conferência das informações, o registro é confirmado.

Com a confirmação, o sistema armazena o atendimento de forma centralizada, vinculando-o ao histórico da cliente e permitindo consultas futuras de maneira rápida e organizada. Simultaneamente, o valor do serviço é automaticamente integrado ao módulo financeiro, contribuindo para a atualização do faturamento do salão em tempo real.

Dessa forma, o processo proposto elimina a descentralização das informações, garante a padronização dos registros, estabelece o vínculo entre cliente e serviço e possibilita a criação de um histórico estruturado, contribuindo para um melhor controle das atividades e para a tomada de decisões gerenciais.

<img width="1750" height="734" alt="BPMN 24 de abr  de 2026, 10_44_07" src="https://github.com/user-attachments/assets/56bf48e3-3614-4368-83f7-f2522f9e4f40" />

### Wireframes (versão atualizada)

<img width="1536" height="1024" alt="Wireframes 24 de abr  de 2026, 11_14_22" src="https://github.com/user-attachments/assets/f83b82c0-fc8d-4eb5-a47e-ce721bdbd76f" />

# Detalhamento das Atividades 

---

## 1. Acessar sistema BeautyFlow
👤 Tarefa do Usuário

**Descrição:**  
A profissional acessa o sistema BeautyFlow para iniciar o registro do atendimento realizado.

### Campos

| Campo            | Tipo   | Obrigatório | Descrição                           |
|------------------|--------|------------|-------------------------------------|
| E-mail/Login     | Texto  | Sim        | Identificação da profissional       |
| Senha            | Senha  | Sim        | Credencial de acesso                |
| Perfil de acesso | Automático | Sim   | Define permissões da usuária        |

### Comandos

| Comando               | Ação                                 |
|------------------------|--------------------------------------|
| Entrar                | Valida login e senha                |
| Esqueci minha senha   | Inicia recuperação de acesso        |

---

## 2. Selecionar cliente
👤 Tarefa do Usuário

**Descrição:**  
A profissional busca e seleciona a cliente atendida. Caso a cliente não esteja cadastrada, poderá realizar o cadastro.

### Campos

| Campo               | Tipo   | Obrigatório | Descrição                                 |
|---------------------|--------|------------|-------------------------------------------|
| Buscar cliente      | Texto  | Sim        | Pesquisa por nome, telefone ou CPF        |
| Cliente selecionada | Seleção| Sim        | Cliente vinculada ao atendimento          |

### Comandos

| Comando         | Ação                              |
|-----------------|----------------------------------|
| Pesquisar       | Busca cliente cadastrada         |
| Selecionar      | Vincula cliente ao atendimento   |
| Nova cliente    | Abre tela de cadastro            |

---

## 3. Realizar cadastro da cliente
👤 Tarefa do Usuário

**Descrição:**  
Caso a cliente ainda não exista no sistema, a profissional realiza o cadastro antes de continuar.

### Campos

| Campo                  | Tipo         | Obrigatório | Descrição                           |
|------------------------|--------------|------------|-------------------------------------|
| Nome completo          | Texto        | Sim        | Nome da cliente                     |
| Telefone               | Texto        | Sim        | Contato principal                   |
| CPF                    | Texto        | Não        | Identificação da cliente            |
| Data de nascimento     | Data         | Não        | Informação complementar             |
| E-mail                 | Texto        | Não        | Contato eletrônico                  |
| Observações da cliente | Texto longo  | Não        | Preferências gerais da cliente      |

### Comandos

| Comando        | Ação                                   |
|----------------|----------------------------------------|
| Salvar cliente | Registra a cliente no sistema         |
| Cancelar       | Retorna à seleção de cliente          |

---

## 4. Selecionar serviço realizado
👤 Tarefa do Usuário

**Descrição:**  
A profissional escolhe o serviço prestado a partir da lista cadastrada no BeautyFlow.

### Campos

| Campo                     | Tipo               | Obrigatório | Descrição                           |
|---------------------------|--------------------|------------|-------------------------------------|
| Serviço realizado         | Lista suspensa     | Sim        | Serviço executado no atendimento    |
| Categoria do serviço      | Automático         | Não        | Ex: cabelo, unha, estética          |
| Profissional responsável  | Automático/Seleção | Sim        | Quem realizou o atendimento         |

### Comandos

| Comando             | Ação                                |
|---------------------|-------------------------------------|
| Selecionar serviço  | Vincula o serviço ao atendimento    |
| Limpar seleção      | Remove o serviço escolhido          |

---

## 5. Associar valor automaticamente ao serviço
⚙️ Tarefa de Sistema

**Descrição:**  
Após a seleção do serviço, o sistema busca automaticamente o valor cadastrado e associa ao atendimento.

### Campos

| Campo              | Tipo       | Obrigatório | Descrição                          |
|--------------------|------------|------------|------------------------------------|
| Valor do serviço   | Moeda      | Sim        | Preenchido automaticamente         |
| Forma de pagamento | Lista      | Sim        | Ex: dinheiro, pix, cartão          |
| Desconto           | Moeda/%    | Não        | Caso permitido pelo salão          |
| Valor final        | Moeda      | Sim        | Calculado automaticamente          |

### Comandos

| Comando           | Ação                          |
|-------------------|-------------------------------|
| Recalcular        | Atualiza valor final          |
| Aplicar desconto  | Aplica desconto informado     |

---

## 6. Adicionar observações
👤 Tarefa do Usuário

**Descrição:**  
A profissional pode registrar informações adicionais sobre o atendimento.

### Campos

| Campo                      | Tipo         | Obrigatório | Descrição                        |
|----------------------------|--------------|------------|----------------------------------|
| Observações do atendimento | Texto longo  | Não        | Detalhes do serviço realizado    |

### Comandos

| Comando             | Ação                                  |
|---------------------|---------------------------------------|
| Adicionar observação| Insere observação ao registro         |
| Pular               | Continua sem observação               |

---

## 7. Confirmar registro do atendimento
👤 Tarefa do Usuário

**Descrição:**  
A profissional confere os dados preenchidos e confirma o registro.

### Campos exibidos

| Informação        | Descrição                          |
|------------------|------------------------------------|
| Cliente          | Cliente selecionada                |
| Serviço          | Serviço realizado                  |
| Valor            | Valor associado                    |
| Forma de pagamento | Meio utilizado                  |
| Observações      | Informações adicionais             |

### Comandos

| Comando                  | Ação                                  |
|--------------------------|---------------------------------------|
| Confirmar atendimento   | Finaliza e salva o registro           |
| Editar                  | Retorna para ajuste dos dados         |
| Cancelar                | Cancela o registro                    |

---

## 8. Armazenar no histórico da cliente
⚙️ Tarefa de Sistema

**Descrição:**  
O sistema salva automaticamente o atendimento no histórico da cliente.

### Campos gerados

| Campo                  | Descrição                     |
|------------------------|------------------------------|
| Data do atendimento    | Data atual                   |
| Código do atendimento  | Identificador único          |
| Cliente vinculada      | Cliente selecionada          |
| Serviço realizado      | Serviço escolhido            |
| Valor registrado       | Valor final                  |

### Comandos

| Comando             | Ação                                  |
|---------------------|---------------------------------------|
| Consultar histórico | Visualiza atendimentos anteriores      |

---

## 9. Atualizar módulo financeiro
⚙️ Tarefa de Sistema

**Descrição:**  
O sistema atualiza automaticamente o financeiro do salão.

### Campos gerados

| Campo                  | Descrição                     |
|------------------------|------------------------------|
| Receita do atendimento | Valor final do serviço       |
| Data de lançamento     | Data do registro             |
| Categoria financeira   | Receita de serviços          |
| Forma de pagamento     | Meio informado               |

### Comandos

| Comando               | Ação                               |
|-----------------------|------------------------------------|
| Visualizar financeiro | Acessa o faturamento atualizado    |
