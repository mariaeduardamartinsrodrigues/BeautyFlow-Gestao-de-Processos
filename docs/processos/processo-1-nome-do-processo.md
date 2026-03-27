### 3.3.1 Processo 1 – Gestão do Salão (TO BE)

Descrição do Processo?

O processo TO BE representa a integração dos fluxos de agendamento, atendimento e controle financeiro, utilizando o sistema BeautyFlow. A proposta visa automatizar atividades, reduzir erros operacionais e centralizar informações, garantindo maior eficiência e confiabilidade na gestão do salão.


Oportunidades de melhoria:

-Integração dos processos operacionais em uma única plataforma
-Redução de erros manuais no registro de informações
-Automatização do agendamento e confirmação de atendimentos
-Atualização da agenda em tempo real
-Criação de histórico de atendimentos por cliente
-Automatização do controle financeiro
-Geração automática de relatórios
-Apoio à tomada de decisão

<img width="1536" height="1024" alt="307de2dd-393e-471e-8869-ee50e75e08a0" src="https://github.com/user-attachments/assets/6f94f82b-9fe2-4354-aed0-a5a5b2c7bdb2" />


#### Detalhamento das atividades

Atividade 1: Solicitar agendamento
| Campo            | Tipo           | Restrições        | Valor default |
| ---------------- | -------------- | ----------------- | ------------- |
| Nome do cliente  | Caixa de texto | obrigatório       | —             |
| Telefone         | Caixa de texto | formato válido    | —             |
| Serviço desejado | Seleção única  | lista de serviços | —             |
| Data desejada    | Data           | futura            | —             |

| Comando   | Destino                     | Tipo    |
| --------- | --------------------------- | ------- |
| Continuar | Exibir horários disponíveis | default |
| Cancelar  | Fim do processo             | cancel  |



Atividade 2: Exibir horários disponíveis
| Campo                | Tipo          | Restrições             | Valor default |
| -------------------- | ------------- | ---------------------- | ------------- |
| Horários disponíveis | Seleção única | apenas horários livres | —             |

| Comando    | Destino               | Tipo    |
| ---------- | --------------------- | ------- |
| Selecionar | Selecionar horário    | default |
| Voltar     | Solicitar agendamento | cancel  |


Atividade 3: Selecionar horário
| Campo   | Tipo          | Restrições  | Valor default |
| ------- | ------------- | ----------- | ------------- |
| Horário | Seleção única | obrigatório | —             |

| Comando   | Destino                   | Tipo    |
| --------- | ------------------------- | ------- |
| Confirmar | Verificar disponibilidade | default |


Atividade 4: Verificar disponibilidade (Gateway)
Se disponível → Registrar agendamento
Se não disponível → Retornar para seleção


Atividade 5: Registrar agendamento
| Campo     | Tipo           | Restrições  | Valor default |
| --------- | -------------- | ----------- | ------------- |
| Cliente   | Caixa de texto | obrigatório | —             |
| Serviço   | Caixa de texto | obrigatório | —             |
| Data/Hora | Data e Hora    | obrigatório | —             |

| Comando | Destino                       | Tipo    |
| ------- | ----------------------------- | ------- |
| Salvar  | Enviar confirmação automática | default |



Atividade 6: Enviar confirmação automática
| Campo         | Tipo          | Restrições  | Valor default |
| ------------- | ------------- | ----------- | ------------- |
| Mensagem      | Área de texto | automático  | padrão        |
| Meio de envio | Seleção única | obrigatório | WhatsApp      |

| Comando   | Destino              | Tipo    |
| --------- | -------------------- | ------- |
| Finalizar | Realizar atendimento | default |


Atividade 7: Realizar atendimento
| Campo   | Tipo           | Restrições  | Valor default |
| ------- | -------------- | ----------- | ------------- |
| Cliente | Caixa de texto | obrigatório | —             |
| Serviço | Caixa de texto | obrigatório | —             |

| Comando  | Destino                     | Tipo    |
| -------- | --------------------------- | ------- |
| Concluir | Registrar serviço realizado | default |


Atividade 8: Registrar serviço realizado
| Campo             | Tipo           | Restrições  | Valor default |
| ----------------- | -------------- | ----------- | ------------- |
| Serviço realizado | Caixa de texto | obrigatório | —             |
| Valor             | Número         | > 0         | —             |

| Comando | Destino                        | Tipo    |
| ------- | ------------------------------ | ------- |
| Salvar  | Associar valor automaticamente | default |


Atividade 9: Associar valor automaticamente
| Campo | Tipo   | Restrições | Valor default |
| ----- | ------ | ---------- | ------------- |
| Valor | Número | automático | calculado     |

| Comando   | Destino               | Tipo    |
| --------- | --------------------- | ------- |
| Continuar | Atualizar faturamento | default |


Atividade 10: Atualizar faturamento
| Campo        | Tipo   | Restrições | Valor default |
| ------------ | ------ | ---------- | ------------- |
| Total diário | Número | automático | acumulado     |

| Comando | Destino          | Tipo    |
| ------- | ---------------- | ------- |
| Gerar   | Gerar relatórios | default |


Atividade 11: Gerar relatórios
| Campo          | Tipo          | Restrições  | Valor default |
| -------------- | ------------- | ----------- | ------------- |
| Tipo relatório | Seleção única | obrigatório | diário        |

| Comando   | Destino         | Tipo    |
| --------- | --------------- | ------- |
| Finalizar | Fim do processo | default |



