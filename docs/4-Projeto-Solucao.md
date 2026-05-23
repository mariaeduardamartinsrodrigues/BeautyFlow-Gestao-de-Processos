## 4. Projeto da Solução

<span style="color:red">Pré-requisitos: <a href="03-Modelagem do Processo de Negocio.md"> Modelagem do Processo de Negocio</a></span>

## 4.1. Arquitetura da solução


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

 

### 4.2. Protótipos de telas

Visão geral da interação do usuário pelas telas do sistema e protótipo interativo das telas com as funcionalidades que fazem parte do sistema (wireframes).
Apresente as principais interfaces da plataforma. Discuta como ela foi elaborada de forma a atender os requisitos funcionais, não funcionais e histórias de usuário abordados nas <a href="02-Especificação do Projeto.md"> Especificação do Projeto</a>.
A partir das atividades de usuário identificadas na seção anterior, elabore o protótipo de tela de cada uma delas.
![Exemplo de Wireframe](images/wireframe-example.png)

<img width="400" height="500" alt="image" src="https://github.com/user-attachments/assets/3ffbdb9f-dee0-48a0-b58a-1cbfb3f39391" />
<img width="400" height="677" alt="image" src="https://github.com/user-attachments/assets/25469cc7-6b35-43ca-a425-820f2e408bc9" />
<img width="400" height="528" alt="image" src="https://github.com/user-attachments/assets/a0f97d25-97ad-4290-bf30-f83423d77983" />
<img width="1536" height="1024" alt="image" src="https://github.com/user-attachments/assets/5efe4e9c-c0e7-4d27-a12d-7cd54f9fd5f3" />
<img width="1536" height="1024" alt="image" src="https://github.com/user-attachments/assets/a6254c62-9af9-4333-b7ea-79474d329e11" />
<img width="1738" height="905" alt="image" src="https://github.com/user-attachments/assets/419cba34-697a-440d-8d02-c920bdde15ea" />







São protótipos usados em design de interface para sugerir a estrutura de um site web e seu relacionamentos entre suas páginas. Um wireframe web é uma ilustração semelhante do layout de elementos fundamentais na interface.
 
> **Links Úteis**:
> - [Protótipos vs Wireframes](https://www.nngroup.com/videos/prototypes-vs-wireframes-ux-projects/)
> - [Ferramentas de Wireframes](https://rockcontent.com/blog/wireframes/)
> - [MarvelApp](https://marvelapp.com/developers/documentation/tutorials/)
> - [Figma](https://www.figma.com/)
> - [Adobe XD](https://www.adobe.com/br/products/xd.html#scroll)
> - [Axure](https://www.axure.com/edu) (Licença Educacional)
> - [InvisionApp](https://www.invisionapp.com/) (Licença Educacional)


## Diagrama de Classes

O diagrama de classes ilustra graficamente como será a estrutura do software, e como cada uma das classes da sua estrutura estarão interligadas. Essas classes servem de modelo para materializar os objetos que executarão na memória.

As referências abaixo irão auxiliá-lo na geração do artefato “Diagrama de Classes”.

> - [Diagramas de Classes - Documentação da IBM](https://www.ibm.com/docs/pt-br/rational-soft-arch/9.6.1?topic=diagrams-class)
> - [O que é um diagrama de classe UML? | Lucidchart](https://www.lucidchart.com/pages/pt/o-que-e-diagrama-de-classe-uml)

## Modelo ER

O Modelo ER representa através de um diagrama como as entidades (coisas, objetos) se relacionam entre si na aplicação interativa.]

As referências abaixo irão auxiliá-lo na geração do artefato “Modelo ER”.

> - [Como fazer um diagrama entidade relacionamento | Lucidchart](https://www.lucidchart.com/pages/pt/como-fazer-um-diagrama-entidade-relacionamento)
>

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

O Esquema Relacional corresponde à representação dos dados em tabelas juntamente com as restrições de integridade e chave primária.
 
<img width="1601" height="728" alt="Captura de tela 2026-05-22 114620" src="https://github.com/user-attachments/assets/d13596ef-8044-4c42-8309-6222e2d96206" />


---


#### 4.3.3 Modelo Físico

<code>

```sql
CREATE DATABASE beautyflow;
USE beautyflow;

-- TABELA DE USUÁRIOS / PROFISSIONAIS
CREATE TABLE usuario (
    id_usuario INT PRIMARY KEY AUTO_INCREMENT,
    nome VARCHAR(100) NOT NULL,
    email VARCHAR(100) NOT NULL UNIQUE,
    senha VARCHAR(255) NOT NULL,
    telefone VARCHAR(20),
    perfil ENUM('ADMIN', 'PROFISSIONAL', 'ATENDENTE') DEFAULT 'PROFISSIONAL',
    data_cadastro TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- TABELA DE CLIENTES
CREATE TABLE cliente (
    id_cliente INT PRIMARY KEY AUTO_INCREMENT,
    nome_completo VARCHAR(150) NOT NULL,
    telefone VARCHAR(20) NOT NULL,
    email VARCHAR(100),
    cpf VARCHAR(14),
    data_nascimento DATE,
    observacoes TEXT,
    data_cadastro TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- TABELA DE CATEGORIAS DE SERVIÇOS
CREATE TABLE categoria_servico (
    id_categoria INT PRIMARY KEY AUTO_INCREMENT,
    nome_categoria VARCHAR(100) NOT NULL,
    descricao TEXT
);

-- TABELA DE SERVIÇOS
CREATE TABLE servico (
    id_servico INT PRIMARY KEY AUTO_INCREMENT,
    nome_servico VARCHAR(100) NOT NULL,
    descricao TEXT,
    valor DECIMAL(10,2) NOT NULL,
    duracao_minutos INT,
    id_categoria INT,

    CONSTRAINT fk_servico_categoria
        FOREIGN KEY (id_categoria)
        REFERENCES categoria_servico(id_categoria)
);

-- TABELA DE AGENDAMENTOS
CREATE TABLE agendamento (
    id_agendamento INT PRIMARY KEY AUTO_INCREMENT,
    id_cliente INT NOT NULL,
    id_servico INT NOT NULL,
    id_profissional INT,
    data_agendamento DATE NOT NULL,
    horario TIME NOT NULL,
    canal_agendamento ENUM('SISTEMA', 'WHATSAPP', 'TELEFONE', 'PRESENCIAL') DEFAULT 'SISTEMA',
    status_agendamento ENUM('PENDENTE', 'CONFIRMADO', 'CANCELADO', 'FINALIZADO') DEFAULT 'PENDENTE',
    observacoes TEXT,
    data_criacao TIMESTAMP DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT fk_agendamento_cliente
        FOREIGN KEY (id_cliente)
        REFERENCES cliente(id_cliente),

    CONSTRAINT fk_agendamento_servico
        FOREIGN KEY (id_servico)
        REFERENCES servico(id_servico),

    CONSTRAINT fk_agendamento_profissional
        FOREIGN KEY (id_profissional)
        REFERENCES usuario(id_usuario)
);

-- TABELA DE ATENDIMENTOS
CREATE TABLE atendimento (
    id_atendimento INT PRIMARY KEY AUTO_INCREMENT,
    id_cliente INT NOT NULL,
    id_servico INT NOT NULL,
    id_profissional INT NOT NULL,
    id_agendamento INT,
    valor_servico DECIMAL(10,2) NOT NULL,
    desconto DECIMAL(10,2) DEFAULT 0,
    valor_final DECIMAL(10,2) NOT NULL,
    forma_pagamento ENUM('DINHEIRO', 'PIX', 'CARTAO_CREDITO', 'CARTAO_DEBITO') NOT NULL,
    observacoes TEXT,
    data_atendimento TIMESTAMP DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT fk_atendimento_cliente
        FOREIGN KEY (id_cliente)
        REFERENCES cliente(id_cliente),

    CONSTRAINT fk_atendimento_servico
        FOREIGN KEY (id_servico)
        REFERENCES servico(id_servico),

    CONSTRAINT fk_atendimento_profissional
        FOREIGN KEY (id_profissional)
        REFERENCES usuario(id_usuario),

    CONSTRAINT fk_atendimento_agendamento
        FOREIGN KEY (id_agendamento)
        REFERENCES agendamento(id_agendamento)
);

-- TABELA FINANCEIRA
CREATE TABLE financeiro (
    id_lancamento INT PRIMARY KEY AUTO_INCREMENT,
    id_atendimento INT,
    descricao VARCHAR(255) NOT NULL,
    categoria VARCHAR(100) NOT NULL,
    forma_pagamento ENUM('DINHEIRO', 'PIX', 'CARTAO_CREDITO', 'CARTAO_DEBITO') NOT NULL,
    valor DECIMAL(10,2) NOT NULL,
    data_lancamento TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    tipo_lancamento ENUM('RECEITA', 'DESPESA') DEFAULT 'RECEITA',
    observacoes TEXT,

    CONSTRAINT fk_financeiro_atendimento
        FOREIGN KEY (id_atendimento)
        REFERENCES atendimento(id_atendimento)
);

-- TABELA DE CONFIRMAÇÕES DE AGENDAMENTO
CREATE TABLE confirmacao_agendamento (
    id_confirmacao INT PRIMARY KEY AUTO_INCREMENT,
    id_agendamento INT NOT NULL,
    canal_envio ENUM('WHATSAPP', 'EMAIL', 'SMS') DEFAULT 'WHATSAPP',
    mensagem TEXT,
    data_envio TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    status_envio ENUM('ENVIADO', 'PENDENTE', 'ERRO') DEFAULT 'ENVIADO',

    CONSTRAINT fk_confirmacao_agendamento
        FOREIGN KEY (id_agendamento)
        REFERENCES agendamento(id_agendamento)
);

```

## Explicação do Modelo Físico

O modelo físico do sistema BeautyFlow foi desenvolvido utilizando o SGBD MySQL e contempla todas as entidades necessárias para o funcionamento da aplicação.

A tabela `cliente` armazena os dados cadastrais das clientes do salão. A tabela `usuario` representa as profissionais e usuários do sistema.

Os serviços disponíveis são cadastrados na tabela `servico`, que possui relacionamento com a tabela `categoria_servico`, permitindo organizar os serviços por categorias.

A tabela `agendamento` controla os horários marcados pelas clientes, vinculando cliente, serviço e profissional responsável.

A tabela `atendimento` registra os serviços efetivamente realizados, armazenando informações financeiras, forma de pagamento e observações.

O módulo financeiro é representado pela tabela `financeiro`, responsável pelo controle automatizado das receitas geradas pelos atendimentos.

Por fim, a tabela `confirmacao_agendamento` permite registrar o envio de confirmações automáticas aos clientes.

Todas as tabelas utilizam chaves primárias e estrangeiras para garantir a integridade e o relacionamento adequado entre os dados do sistema.


</code>

Este script deverá ser incluído em um arquivo .sql na pasta src\bd.




### 4.4. Tecnologias

_Descreva qual(is) tecnologias você vai usar para resolver o seu problema, ou seja, implementar a sua solução. Liste todas as tecnologias envolvidas, linguagens a serem utilizadas, serviços web, frameworks, bibliotecas, IDEs de desenvolvimento, e ferramentas._

Apresente também uma figura explicando como as tecnologias estão relacionadas ou como uma interação do usuário com o sistema vai ser conduzida, por onde ela passa até retornar uma resposta ao usuário.


| **Dimensão**   | **Tecnologia**  |
| ---            | ---             |
| SGBD           | MySQL           |
| Front end      | HTML+CSS+JS     |
| Back end       | Java SpringBoot |
| Deploy         | Github Pages    |

