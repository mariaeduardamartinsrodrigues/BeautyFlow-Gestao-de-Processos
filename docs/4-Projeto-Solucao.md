## 4. Projeto da Solução

<span style="color:red">Pré-requisitos: <a href="3-Modelagem-Processos-Negócio.md"> Modelagem do Processo de Negocio</a></span>

## 4.1. Arquitetura da solução

A arquitetura da solução do sistema BeautyFlow foi projetada seguindo o modelo de aplicação web em camadas, separando as responsabilidades entre interface do usuário, regras de negócio e armazenamento de dados. O sistema conta com um front-end desenvolvido utilizando HTML, CSS e JavaScript, responsável pela interação entre o usuário e a plataforma, permitindo acesso às funcionalidades de cadastro, login, agendamento e gerenciamento dos serviços. O desenvolvimento foi realizado utilizando o Visual Studio Code como ambiente de desenvolvimento. Para o processamento das requisições e execução das regras de negócio, a aplicação utiliza PHP em conjunto com o servidor local XAMPP, que integra o Apache e o MySQL em um único ambiente, viabilizando a comunicação entre o front-end e o banco de dados durante o desenvolvimento. Para o armazenamento dos dados é utilizado o SGBD MySQL, gerenciado por meio do MySQL Workbench, responsável por armazenar informações como usuários, agendamentos, serviços, profissionais e pagamentos. A comunicação entre as camadas ocorre por meio de requisições HTTP, nas quais o front-end envia solicitações ao servidor Apache configurado no XAMPP, que processa as informações via PHP e realiza as operações necessárias no banco de dados MySQL, retornando a resposta ao usuário.



A arquitetura da solução do sistema BeautyFlow foi projetada seguindo o modelo de aplicação web em camadas, separando as responsabilidades entre interface do usuário, regras de negócio e armazenamento de dados.

O sistema contará com um front-end desenvolvido utilizando HTML, CSS e JavaScript, responsável pela interação entre o usuário e a plataforma, permitindo acesso às funcionalidades de cadastro, login, agendamento e gerenciamento dos serviços.

O back-end será desenvolvido utilizando Java com o framework Spring Boot, responsável pelo processamento das regras de negócio, autenticação dos usuários, integração com o banco de dados e gerenciamento das informações do sistema.

Para o armazenamento dos dados será utilizado o SGBD MySQL, responsável por armazenar informações como usuários, agendamentos, serviços, profissionais e pagamentos.

O versionamento do projeto será realizado através do GitHub, permitindo o gerenciamento colaborativo do desenvolvimento da aplicação. A solução poderá ser disponibilizada futuramente em ambiente web através de serviços de deploy e hospedagem.

A comunicação entre as camadas ocorrerá através de requisições HTTP, nas quais o front-end enviará solicitações ao back-end, que processará as informações e realizará operações no banco de dados antes de retornar uma resposta ao usuário.

 **Exemplo do diagrama de Arquitetura**:
 
 <img width="1564" height="1006" alt="image" src="https://github.com/user-attachments/assets/3bf5a1b1-8c29-47fa-ab44-4fcdce37b27b" />

 
O diagrama apresentado demonstra a estrutura da solução proposta para o sistema BeautyFlow. O usuário acessa a aplicação através da interface web desenvolvida em HTML, CSS e JavaScript. As ações realizadas pelo usuário são enviadas ao back-end por meio de requisições HTTP.

O back-end, desenvolvido em Java Spring Boot, é responsável por validar os dados, executar as regras de negócio e realizar operações de cadastro, consulta, edição e exclusão das informações do sistema.

Após o processamento das solicitações, o sistema se comunica com o banco de dados MySQL, responsável pelo armazenamento persistente das informações da aplicação. Em seguida, a resposta é retornada ao front-end e exibida ao usuário.

> **Status da implementação:** a arquitetura descrita acima já está implementada no diretório [`backend/`](../backend/) — uma aplicação Java Spring Boot 3 que expõe uma API REST (`/api/...`), persiste os dados em MySQL (esquema em [`src/db/beautyflow.sql`](../src/db/beautyflow.sql)) e serve a interface web integrada em `backend/src/main/resources/static/index.html`. Instruções de execução em [`backend/README.md`](../backend/README.md).



### 4.2. Protótipos de telas

Visão geral da interação do usuário pelas telas do sistema e protótipo interativo das telas com as funcionalidades que fazem parte do sistema (wireframes).
Apresente as principais interfaces da plataforma. Discuta como ela foi elaborada de forma a atender os requisitos funcionais, não funcionais e histórias de usuário abordados nas <a href="2-Especificação.md"> Especificação do Projeto</a>.
A partir das atividades de usuário identificadas na seção anterior, elabore o protótipo de tela de cada uma delas.

<img width="400" height="500" alt="image" src="https://github.com/user-attachments/assets/3ffbdb9f-dee0-48a0-b58a-1cbfb3f39391" />
<img width="400" height="677" alt="image" src="https://github.com/user-attachments/assets/25469cc7-6b35-43ca-a425-820f2e408bc9" />
<img width="400" height="528" alt="image" src="https://github.com/user-attachments/assets/a0f97d25-97ad-4290-bf30-f83423d77983" />
<img width="1536" height="1024" alt="image" src="https://github.com/user-attachments/assets/5efe4e9c-c0e7-4d27-a12d-7cd54f9fd5f3" />
<img width="1536" height="1024" alt="image" src="https://github.com/user-attachments/assets/a6254c62-9af9-4333-b7ea-79474d329e11" />
<img width="1738" height="905" alt="image" src="https://github.com/user-attachments/assets/419cba34-697a-440d-8d02-c920bdde15ea" />

## Diagrama de Classes

O diagrama de classes ilustra graficamente como será a estrutura do software, e como cada uma das classes da sua estrutura estarão interligadas. Essas classes servem de modelo para materializar os objetos que executarão na memória.

As referências abaixo irão auxiliá-lo na geração do artefato “Diagrama de Classes”.

> - [Diagramas de Classes - Documentação da IBM](https://www.ibm.com/docs/pt-br/rational-soft-arch/9.6.1?topic=diagrams-class)
> - [O que é um diagrama de classe UML? | Lucidchart](https://www.lucidchart.com/pages/pt/o-que-e-diagrama-de-classe-uml)

<img width="1144" height="733" alt="image" src="https://github.com/user-attachments/assets/c3e06f3c-9867-48f1-b059-c82069a42b67" />



## Modelo ER

O Modelo ER representa através de um diagrama como as entidades (coisas, objetos) se relacionam entre si na aplicação interativa.]


### 4.3. Modelo de dados

O desenvolvimento da solução proposta requer a existência de bases de dados que permitam efetuar os cadastros de dados e controles associados aos processos identificados, assim como recuperações.
Utilizando a notação do DER (Diagrama Entidade e Relacionamento), elaborem um modelo, na ferramenta visual indicada na disciplina, que contemple todas as entidades e atributos associados às atividades dos processos identificados. Deve ser gerado um único DER que suporte todos os processos escolhidos, visando, assim, uma base de dados integrada. O modelo deve contemplar, também, o controle de acesso de usuários (partes interessadas dos processos) de acordo com os papéis definidos nos modelos do processo de negócio.
_Apresente o modelo de dados por meio de um modelo relacional que contemple todos os conceitos e atributos apresentados na modelagem dos processos._

#### 4.3.1 Modelo ER

O Modelo ER representa através de um diagrama como as entidades (coisas, objetos) se relacionam entre si na aplicação interativa.]

<img width="1536" height="1024" alt="2478c06f-e324-4fe4-bafe-d1a023470c50" src="https://github.com/user-attachments/assets/36cbde68-c8f5-4dfb-90e2-45125493c817" />


As referências abaixo irão auxiliá-lo na geração do artefato “Modelo ER”.

> - [Como fazer um diagrama entidade relacionamento | Lucidchart](https://www.lucidchart.com/pages/pt/como-fazer-um-diagrama-entidade-relacionamento)

#### 4.3.2 Esquema Relacional

<img width="653" height="824" alt="image" src="https://github.com/user-attachments/assets/78273ccb-6f5f-440d-bdb4-6112eb90e335" />

---


#### 4.3.3 Modelo Físico

<code>

```sql
CREATE DATABASE beautyflow;
USE beautyflow;

-- TABELA DE USUÁRIOS
CREATE TABLE usuario (
    id_usuario INT AUTO_INCREMENT PRIMARY KEY,
    nome VARCHAR(100) NOT NULL,
    email VARCHAR(100) NOT NULL UNIQUE,
    senha VARCHAR(255) NOT NULL,
    telefone VARCHAR(20),
    perfil ENUM('ADMIN','PROFISSIONAL','ATENDENTE') DEFAULT 'PROFISSIONAL',
    data_cadastro TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- TABELA DE CLIENTES
CREATE TABLE cliente (
    id_cliente INT AUTO_INCREMENT PRIMARY KEY,
    nome_completo VARCHAR(150) NOT NULL,
    telefone VARCHAR(20) NOT NULL,
    email VARCHAR(100) UNIQUE,
    senha VARCHAR(255),
    cpf VARCHAR(14) UNIQUE,
    data_nascimento DATE,
    observacoes TEXT,
    data_cadastro TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- TABELA DE SERVIÇOS
CREATE TABLE servico (
    id_servico INT AUTO_INCREMENT PRIMARY KEY,
    nome_servico VARCHAR(100) NOT NULL,
    categoria ENUM('MANICURE','PEDICURE','ESTETICA') NOT NULL,
    descricao TEXT,
    valor DECIMAL(10,2) NOT NULL,
    duracao_minutos INT NOT NULL,
    ativo BOOLEAN DEFAULT TRUE,
    UNIQUE (nome_servico, categoria)
);

-- TABELA DE AGENDAMENTOS
CREATE TABLE agendamento (
    id_agendamento INT AUTO_INCREMENT PRIMARY KEY,
    id_cliente INT NOT NULL,
    id_servico INT NOT NULL,
    id_profissional INT,
    data_agendamento DATE NOT NULL,
    horario TIME NOT NULL,
    canal_agendamento ENUM('SISTEMA','WHATSAPP','TELEFONE','PRESENCIAL') DEFAULT 'SISTEMA',
    status_agendamento ENUM('PENDENTE','CONFIRMADO','CANCELADO','FINALIZADO') DEFAULT 'PENDENTE',
    observacoes TEXT,
    data_criacao TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    CONSTRAINT fk_agendamento_cliente FOREIGN KEY (id_cliente) REFERENCES cliente(id_cliente),
    CONSTRAINT fk_agendamento_servico FOREIGN KEY (id_servico) REFERENCES servico(id_servico),
    CONSTRAINT fk_agendamento_profissional FOREIGN KEY (id_profissional) REFERENCES usuario(id_usuario)
);

-- TABELA DE ATENDIMENTOS
CREATE TABLE atendimento (
    id_atendimento INT AUTO_INCREMENT PRIMARY KEY,
    id_cliente INT NOT NULL,
    id_servico INT NOT NULL,
    id_profissional INT NOT NULL,
    id_agendamento INT,
    desconto DECIMAL(10,2) DEFAULT 0,
    valor_original DECIMAL(10,2) NOT NULL,
    valor_final DECIMAL(10,2) NOT NULL,
    forma_pagamento ENUM('DINHEIRO','PIX','CARTAO_CREDITO','CARTAO_DEBITO') NOT NULL,
    observacoes TEXT,
    data_atendimento TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    CONSTRAINT fk_atendimento_cliente FOREIGN KEY (id_cliente) REFERENCES cliente(id_cliente),
    CONSTRAINT fk_atendimento_servico FOREIGN KEY (id_servico) REFERENCES servico(id_servico),
    CONSTRAINT fk_atendimento_profissional FOREIGN KEY (id_profissional) REFERENCES usuario(id_usuario),
    CONSTRAINT fk_atendimento_agendamento FOREIGN KEY (id_agendamento) REFERENCES agendamento(id_agendamento)
);

-- TABELA FINANCEIRA
CREATE TABLE financeiro (
    id_lancamento INT AUTO_INCREMENT PRIMARY KEY,
    id_atendimento INT,
    id_profissional INT,
    descricao VARCHAR(255) NOT NULL,
    categoria VARCHAR(100) NOT NULL,
    forma_pagamento ENUM('DINHEIRO','PIX','CARTAO_CREDITO','CARTAO_DEBITO') NOT NULL,
    tipo_lancamento ENUM('RECEITA','DESPESA') NOT NULL,
    valor DECIMAL(10,2) NOT NULL,
    observacoes TEXT,
    data_lancamento TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    CONSTRAINT fk_financeiro_atendimento FOREIGN KEY (id_atendimento) REFERENCES atendimento(id_atendimento),
    CONSTRAINT fk_financeiro_profissional FOREIGN KEY (id_profissional) REFERENCES usuario(id_usuario)
);


```

## Explicação do Modelo Físico

O modelo físico do banco de dados BeautyFlow foi implementado em MySQL e é composto por seis tabelas que representam as entidades principais do sistema de gerenciamento de um salão de beleza. A tabela usuario armazena os profissionais, atendentes e administradores do sistema, contendo informações como nome, e-mail, senha e perfil de acesso, sendo o e-mail definido como único para evitar duplicidade de cadastro. A tabela cliente registra os dados dos clientes do salão, como nome completo, telefone, CPF e data de nascimento, com restrições de unicidade aplicadas ao e-mail e ao CPF. A tabela servico contém o catálogo de serviços oferecidos, classificados por categoria entre Manicure, Pedicure e Estética, com controle de valor, duração e disponibilidade do serviço. A tabela agendamento registra as solicitações de agendamento feitas pelos clientes, referenciando o cliente, o serviço e o profissional responsável por meio de chaves estrangeiras, além de controlar o canal de origem e o status do agendamento. A tabela atendimento representa o serviço efetivamente realizado, armazenando os valores original e final cobrados, o desconto aplicado e a forma de pagamento utilizada, podendo estar vinculada a um agendamento previamente cadastrado. Por fim, a tabela financeiro centraliza os lançamentos financeiros do estabelecimento, registrando tanto receitas quanto despesas, e referencia o atendimento que originou o lançamento e o profissional envolvido, garantindo rastreabilidade completa das movimentações do salão.

</code>

Este script deverá ser incluído em um arquivo .sql na pasta src\bd.



### 4.4. Tecnologias

A arquitetura do sistema BeautyFlow é composta por três camadas principais: front-end, back-end e banco de dados. O usuário acessa o sistema através da interface web desenvolvida em HTML, CSS e JavaScript. As requisições realizadas pelo usuário são processadas pelo back-end desenvolvido em Java Spring Boot, responsável pelas regras de negócio e integração com o banco de dados MySQL. Após o processamento das informações, os dados retornam ao usuário através da interface do sistema, permitindo o gerenciamento eficiente dos serviços oferecidos pelo salão de beleza.


| **Dimensão**   | **Tecnologia**  |
| ---            | ---             |
| SGBD           | MySQL           |
| Front end      | HTML+CSS+JS     |
| Back end       | Java SpringBoot |
| Versionamento  | GitHub          |
| Execução       | Local (`mvn spring-boot:run`), conforme [`backend/README.md`](../backend/README.md) |

