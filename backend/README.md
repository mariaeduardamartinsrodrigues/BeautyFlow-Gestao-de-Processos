# BeautyFlow — Backend (Java + Spring Boot + MySQL)

Esta pasta contém a aplicação **real** do BeautyFlow: uma API REST em **Java 17 + Spring Boot 3** que persiste os dados em **MySQL**, e a interface web (HTML/CSS/JS) servida pelo próprio backend em `src/main/resources/static/index.html`.

Diferente do protótipo estático em `src/interface-beautyflow.html` (que usa dados fixos em JavaScript apenas para demonstração visual), esta aplicação lê e grava dados de verdade no banco, implementando os 4 processos do sistema de forma integrada.

## Pré-requisitos

- **Java 17** ou superior
- **Maven 3.8+**
- **MySQL 8** em execução localmente (porta padrão 3306)

## 1. Criar o banco de dados

Execute o script SQL do projeto para criar o banco `beautyflow`, as 7 tabelas e a carga inicial de dados:

```bash
mysql -u root -p < ../src/db/beautyflow.sql
```

> O script já contém `CREATE DATABASE beautyflow` e `USE beautyflow`, além de 63 registros de exemplo (clientes, serviços, agendamentos, atendimentos e lançamentos financeiros).

## 2. Configurar o acesso ao banco

Edite `src/main/resources/application.properties` caso o usuário/senha do seu MySQL sejam diferentes de `root` / `root`:

```properties
spring.datasource.url=jdbc:mysql://localhost:3306/beautyflow?useSSL=false&serverTimezone=America/Sao_Paulo&allowPublicKeyRetrieval=true
spring.datasource.username=root
spring.datasource.password=root
```

## 3. Executar a aplicação

Na pasta `backend/`:

```bash
mvn spring-boot:run
```

A aplicação inicia em **http://localhost:8080**. Abra esse endereço no navegador — a interface completa (Início, Cadastro, Agenda, Atendimento e Financeiro) é servida na raiz e já consome a API automaticamente.

Para gerar um `.jar` executável:

```bash
mvn clean package
java -jar target/beautyflow.jar
```

## Endpoints da API

| Método | Endpoint | Descrição |
| --- | --- | --- |
| GET | `/api/clientes?busca=` | Lista/busca clientes (Processo 1 e 3) |
| POST | `/api/clientes` | Cadastra cliente (Processo 1) |
| GET | `/api/servicos` | Catálogo de serviços (Processo 3) |
| GET | `/api/usuarios?perfil=PROFISSIONAL` | Lista profissionais |
| GET | `/api/agendamentos` | Próximos agendamentos |
| GET | `/api/agendamentos/horarios?data=YYYY-MM-DD` | Horários ocupados na data (Processo 2) |
| POST | `/api/agendamentos` | Cria agendamento + confirmação automática (Processo 2) |
| GET | `/api/atendimentos` | Lista atendimentos |
| POST | `/api/atendimentos` | Registra atendimento + gera lançamento financeiro (Processo 3 → 4) |
| GET | `/api/financeiro` | Lista lançamentos financeiros (Processo 4) |
| POST | `/api/financeiro` | Lançamento manual (Processo 4) |
| GET | `/api/dashboard/resumo` | KPIs e gráficos da Tela Início/Financeiro |
| GET | `/api/dashboard/indicadores` | Indicadores formais descritos no Doc 9 |

## Estrutura do projeto

```
backend/
├── pom.xml
└── src/main/
    ├── java/com/beautyflow/
    │   ├── BeautyflowApplication.java
    │   ├── config/CorsConfig.java
    │   ├── model/        # Entidades JPA (mapeiam as 7 tabelas do beautyflow.sql)
    │   ├── repository/    # Repositórios Spring Data JPA
    │   ├── service/       # Regras de negócio e integração entre processos
    │   ├── dto/            # Objetos de requisição/resposta da API
    │   └── controller/    # Endpoints REST
    └── resources/
        ├── application.properties
        └── static/index.html   # Interface web (consome a API)
```

## Integração entre processos

- **Processo 2 → Confirmação**: ao criar um agendamento (`POST /api/agendamentos`), o sistema grava automaticamente um registro em `confirmacao_agendamento`.
- **Processo 3 → Processo 4**: ao registrar um atendimento (`POST /api/atendimentos`), o sistema gera automaticamente o lançamento de receita correspondente em `financeiro`, e marca o agendamento de origem (se houver) como `FINALIZADO`.
