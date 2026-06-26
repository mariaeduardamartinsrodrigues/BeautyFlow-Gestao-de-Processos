### 3.3.2 Processo 2 – Agendamento de Atendimento

### Descrição do Processo:
O processo de Agendamento de Atendimento tem como objetivo permitir que clientes realizem o agendamento de serviços de forma estruturada, digital e integrada por meio do sistema BeautyFlow.

O processo inicia quando o cliente acessa o sistema para solicitar um agendamento. Para dar continuidade, é necessário que o cliente esteja autenticado; caso não possua cadastro, ele é redirecionado para o processo de Cadastro de Clientes. Após a autenticação, o cliente informa os dados necessários para o agendamento, como o serviço desejado e a data.

Em seguida, o sistema apresenta os horários disponíveis, permitindo que o cliente selecione a melhor opção. Alternativamente, o agendamento também pode ser realizado com o auxílio de um atendente, que recebe a solicitação por canais externos (como telefone ou WhatsApp) e insere as informações no sistema.

Após a seleção do horário, o atendente realiza a verificação da disponibilidade. Caso o horário esteja indisponível, o cliente deverá selecionar uma nova opção. Caso esteja disponível, o agendamento é registrado no sistema.

Por fim, o sistema atualiza automaticamente a agenda e envia uma confirmação do agendamento ao cliente, garantindo organização, confiabilidade das informações e melhor experiência no atendimento.

### Oportunidades de melhoria:
- Automatização do processo de agendamento por meio de plataforma digital integrada
- Redução de conflitos de horários com validação automática de disponibilidade
- Centralização das solicitações de agendamento em um único sistema
- Integração com o cadastro de clientes, evitando retrabalho e duplicidade de dados
- Possibilidade de agendamento por múltiplos canais (sistema, telefone, WhatsApp)
- Atualização da agenda em tempo real, garantindo maior confiabilidade das informações
- Envio automático de confirmação de agendamento ao cliente
- Padronização das informações registradas no processo de agendamento
- Redução de erros operacionais causados por controles manuais
- Melhoria na experiência do cliente com maior agilidade no atendimento
- Apoio à organização da agenda dos profissionais
- Base de dados estruturada para futuras análises e tomada de decisão
<img width="1672" height="940" alt="image" src="https://github.com/user-attachments/assets/244ac6e9-b1bf-4e6d-bcb0-a7bee60e7d07" />





#### Detalhamento das atividades

#### Atividade 1: Acessar o sistema (Login)
📌 Tipo: Usuário 👤


| **Campo** | **Tipo**         | **Restrições**                  | **Valor default** |
|-----------|------------------|--------------------------------|-------------------|
| E-mail    | Caixa de texto   | obrigatório, formato válido    | —                 |
| Senha     | Caixa de texto   | obrigatório, mínimo 6 caracteres | —               |

| **Comando**   | **Destino**                           | **Tipo** |
|---------------|----------------------------------------|----------|
| Entrar        | Verificar cadastro do cliente          | default  |
| Cadastre-se   | Processo 1 – Cadastro de Clientes      | default  |



#### Atividade 2: Verificar cadastro do cliente 
📌 Tipo: Sistema ⚙️(Gateway)

Regras:
- Se cliente não cadastrado → Processo 1 – Cadastro de Clientes - Cliente 👤, que realiza o agendamento pelo sistema
- Se cliente cadastrado → Informar dados do agendamento - Atendente 👩‍💼, que registra a solicitação recebida por canais externos



#### Atividade 3: Informar dados do agendamento
📌 Tipo: Usuário 👤 

| **Campo**            | **Tipo**          | **Restrições**     | **Valor default** |
|---------------------|------------------|-------------------|-------------------|
| Serviço             | Seleção única    | obrigatório       | —                 |
| Profissional        | Seleção única    | opcional          | —                 |
| Data desejada       | Data             | data futura       | —                 |

| **Comando**   | **Destino**                         | **Tipo** |
|---------------|------------------------------------|----------|
| Continuar     | Selecionar canal de agendamento    | default  |
| Cancelar      | Tela inicial do sistema            | cancel   |



#### Atividade 4: Selecionar canal de agendamento
📌 Tipo: Usuário 👤 

| **Campo** | **Tipo**        | **Restrições** | **Valor default** |
|-----------|----------------|---------------|-------------------|
| Canal     | Seleção única  | obrigatório   | Sistema           |

| **Comando**   | **Destino**                          | **Tipo** |
|---------------|--------------------------------------|----------|
| Continuar     | Exibir horários disponíveis      | default  |



#### Atividade 5: Exibir horários disponíveis
📌 Tipo: Sistema ⚙️

| **Campo**               | **Tipo**          | **Restrições**        | **Valor default** |
|------------------------|------------------|----------------------|-------------------|
| Lista de horários      | Seleção única    | apenas disponíveis   | —                 |

| **Comando**   | **Destino**             | **Tipo** |
|---------------|--------------------------|----------|
| Selecionar    | Selecionar horário       | default  |
| Voltar        | Informar dados           | cancel   |



#### Atividade 6: Selecionar horário

| **Campo**      | **Tipo**          | **Restrições** | **Valor default** |
|----------------|------------------|---------------|-------------------|
| Horário        | Seleção única    | obrigatório   | —                 |

| **Comando**   | **Destino**                       | **Tipo** |
|---------------|----------------------------------|----------|
| Confirmar     | Verificar disponibilidade        | default  |
| Voltar        | Exibir horários                  | cancel   |



#### Atividade 7: Verificar disponibilidade 
📌 Tipo: Sistema ⚙️(Gateway)

Sem campos

Regras:
- Se não disponível → Informar indisponibilidade
- Se disponível → Registrar agendamento



#### Atividade 8: Informar indisponibilidade
📌 Tipo: Sistema ⚙️

| **Campo**         | **Tipo**          | **Restrições** | **Valor default** |
|------------------|------------------|---------------|-------------------|
| Mensagem         | Área de texto    | automático    | Horário indisponível |
| Sugestões        | Seleção múltipla | opcional      | —                 |

| **Comando**   | **Destino**               | **Tipo** |
|---------------|----------------------------|----------|
| Selecionar novo horário | Selecionar horário | default  |



#### Atividade 9: Registrar agendamento
Atividade 4: Selecionar canal de agendament
📌 Tipo: Usuário 👤 

| **Campo**       | **Tipo**        | **Restrições** | **Valor default** |
|----------------|----------------|---------------|-------------------|
| Cliente        | Caixa de texto | automático    | preenchido        |
| Serviço        | Caixa de texto | obrigatório   | —                 |
| Data/Hora      | Data e Hora    | obrigatório   | —                 |

| **Comando**   | **Destino**                  | **Tipo** |
|---------------|------------------------------|----------|
| Confirmar     | Atualizar agenda             | default  |



#### Atividade 10: Atualizar agenda
📌 Tipo: Sistema ⚙️



#### Atividade 11: Enviar confirmação automática
📌 Tipo: Sistema ⚙️

| **Campo**        | **Tipo**          | **Restrições** | **Valor default** |
|-----------------|------------------|---------------|-------------------|
| Mensagem        | Área de texto    | automático    | padrão            |
| Canal           | Seleção única    | obrigatório   | WhatsApp          |

| **Comando**   | **Destino**          | **Tipo** |
|---------------|----------------------|----------|
| Finalizar     | Cliente (fim do processo)     | default  |

<img width="1536" height="1024" alt="image" src="https://github.com/user-attachments/assets/b8e7ceb2-03e1-4f9c-a7ba-cf0c02a3d9f1" />




