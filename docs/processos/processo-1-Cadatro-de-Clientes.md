## 3.3.1 Processo 1 – Cadastro de Clientes (TO BE)

### Descrição do Processo:

O processo de cadastro de clientes representa o ponto de entrada do sistema BeautyFlow. A proposta visa centralizar e padronizar o registro das informações das clientes, substituindo anotações manuais por um cadastro digital estruturado, que servirá de base para todos os demais processos do sistema.

### Oportunidades de melhoria:

- Centralização e padronização dos dados das clientes
- Eliminação de registros manuais e informais
- Facilidade de consulta e atualização das informações
- Criação automática de histórico por cliente
- Base de dados organizada para apoiar os demais processos do sistema
  

<img width="1129" height="746" alt="Captura de tela 2026-04-16 124923" src="https://github.com/user-attachments/assets/60da3b2b-a3dd-422d-862e-1c7cbc7ae205" />

---


### Detalhamento das atividades:


#### Atividade 1: Acessar o sistema

| Campo            | Tipo           | Restrições                        | Valor default |
| ---------------- | -------------- | --------------------------------- | ------------- |
| E-mail           | Caixa de texto | obrigatório, formato válido       | —             |
| Senha            | Caixa de texto | obrigatório, mínimo 6 caracteres  | —             |


| Comando     | Destino                           | Tipo    |
| ----------- | --------------------------------- | ------- |
| Entrar      | Verificar perfil do usuário       | default |
| Cadastre-se | Preencher formulário de cadastro  | default |


<img width="400" height="500" alt="wireframe-tela1-login" src="https://github.com/user-attachments/assets/59bb00b3-a076-447f-834b-a2fdd11e4522" />

---

#### Atividade 2: Verificar perfil do usuário (Gateway)

Se cliente nova → Exibir formulário de cadastro de cliente

Se cliente já cadastrada → Informar que já possui cadastro e redirecionar para a tela inicial

Se profissional → Exibir painel administrativo com opção de cadastrar cliente

---

### Atividade 3: Preencher formulário de cadastro

| Campo               | Tipo           | Restrições                  | Valor default |
| --------------------| -------------  | --------------------------- | ------------- |
| Nome Completo       | Caixa de texto | obrigatório                 | —             |
| Telefone            | Caixa de texto | obrigatório, formato válido | —             |
| E-mail              | Caixa de texto | obrigatório, formato válido | —             |
| Data de nascimento  | Data           | obrigatório                 | —             |
| Observações         | Área de texto  | opcional                    | —             |


| Comando   | Destino         | Tipo    |
| --------- | ----------------| ------- |
| Salvar    | Validar dados   | default |
| Cancelar  | Fim do processo | cancel  |


<img width="400" height="677" alt="wireframe-tela2-formulario" src="https://github.com/user-attachments/assets/39d3ffdf-0432-4529-aa67-9989514b3db9" />

---

### Atividade 4: Validar dados (Gateway)

Se dados válidos → Salvar cadastro

Se dados inválidos → Retornar para preenchimento do formulário com mensagem de erro

---

### Atividade 5: Salvar cadastro

| Campo              | Tipo     | Restrições  | Valor default |
| ------------------ | -------- | ----------- | ------------- |
| Dados do cliente   | —        | automático  | preenchido    |

| Comando    | Destino                        | Tipo    |
| -----------| -----------------------------  | ------- |
| Confirmar  | Exibir confirmação de cadastro | default |

---

### Atividade 6: Exibir confirmação de cadastro

| Campo               | Tipo           | Restrições  | Valor default                     |
| ------------------- | -------------- | ----------- | --------------------------------- |
| Mensagem de sucesso | Área de texto  | automático  | "Cadastro realizado com sucesso!" |
| Nome do cliente     | Caixa de texto | automático  | preenchido                        |

| Comando          | Destino                  | Tipo    |
| ---------------- | ------------------------ | ------- |
| Agendar serviço  | Solicitar agendamento    | default |
| Voltar ao início | Tela inicial do sistema  | cancel  |


<img width="400" height="528" alt="wireframe-tela3-confirmacao" src="https://github.com/user-attachments/assets/d528ce78-342f-41f0-9f72-d564e46df76c" />


