# BeautyFlow

`Sistemas de Informação`

`Trabalho Interdisciplinar: Aplicações para Processos de Negócios`

`Semestre: 1/2026`

O projeto consiste no desenvolvimento do BeautyFlow, um sistema de gestão para salões de manicure e pedicure. A ideia é substituir controles feitos em papel, como agenda, registro de atendimentos e anotações financeiras, que muitas vezes geram erros e dificultam a organização do salão.

Com o sistema, será possível cadastrar clientes, agendar serviços, registrar atendimentos e controlar o financeiro em um único lugar. Além disso, o BeautyFlow permitirá consultar o histórico de serviços, registrar avaliações dos clientes e gerar relatórios, ajudando o proprietário a organizar melhor o negócio e acompanhar os resultados.

## Integrantes

* Alan Severiano Dias de Lima
* Gabriel Santos da Silva
* Gabriel Vitor Samuel Costa de Matos
* Giulia Lavinia Barbosa
* Maria Eduarda Martins Rodrigues

## Orientador

* Cléia Márcia Gomes Amaral

## Instruções de utilização

**Pre-requisitos**

Antes de rodar o projeto, voce precisa ter instalado:

- [XAMPP](https://www.apachefriends.org/pt_br/index.html) (versao 8.0 ou superior)
- [MySQL Workbench](https://dev.mysql.com/downloads/workbench/) (opcional, para visualizar o banco)
- Navegador web (Google Chrome, Firefox, Edge etc.)




**Como rodar o projeto**

1. Instale e inicie o XAMPP

1. Abra o **XAMPP Control Panel**
2. Clique em **Start** nos modulos **Apache** e **MySQL**
3. Aguarde ate os dois ficarem verdes

2. Copie a pasta do projeto

1. Baixe ou clone este repositorio
2. Copie os arquivos da pasta `src/` para dentro de:
   ```
   C:\xampp\htdocs\BeautyFlow\
   ```
   O resultado deve ficar assim:
   ```
   C:\xampp\htdocs\BeautyFlow\index.html
   C:\xampp\htdocs\BeautyFlow\conexao.php
   ...
   ```

3. Importe o banco de dados

1. Abra o navegador e acesse: [http://localhost/phpmyadmin](http://localhost/phpmyadmin)
2. Clique em **Novo** (no painel esquerdo) para criar um banco de dados
3. No campo **Nome do banco de dados**, digite exatamente:
   ```
   beautyflow
   ```
4. Clique em **Criar**
5. Com o banco `beautyflow` selecionado, clique na aba **Importar**
6. Clique em **Escolher arquivo** e selecione o arquivo `Dump20260617.sql`
7. Clique em **Importar** (botao no final da pagina)
8. Aguarde a mensagem de sucesso

4. Acesse o sistema

Abra o navegador e acesse:

```
http://localhost/BeautyFlow/
```

Usuario de teste

Use as credenciais abaixo para entrar no sistema:

| Campo | Valor |
|-------|-------|
| **E-mail** | fernanda@beautyflow.com |
| **Senha** | 123456 |


**Configuracao do banco de dados**

O arquivo `conexao.php` ja esta configurado com as credenciais padrao do XAMPP. **Nenhuma alteracao e necessaria.**

```
Host:     localhost
Usuario:  root
Senha:    root
Banco:    beautyflow
```

> Caso o seu XAMPP tenha uma senha diferente para o MySQL, edite o arquivo `conexao.php` e ajuste o campo `$senha`.


**Estrutura do projeto**

```
src/
├── index.html                        # Tela principal do sistema
├── style.css                         # Estilos da aplicacao
├── script.js                         # Logica do front-end
├── conexao.php                       # Configuracao da conexao com o banco
├── login.php                         # Autenticacao de usuarios internos
├── login_cliente.php                 # Autenticacao de clientes
├── cadastrar_cliente.php             # Cadastro de clientes
├── listar_clientes.php               # Listagem de clientes
├── listar_profissionais.php          # Listagem de profissionais
├── listar_servicos.php               # Listagem de servicos
├── listar_agendamentos.php           # Listagem de agendamentos
├── salvar_agendamento.php            # Criacao/edicao de agendamentos
├── gestao_agendamentos.php           # Gestao de agendamentos
├── atualizar_status_agendamento.php  # Atualizacao de status
├── salvar_atendimento.php            # Registro de atendimentos
├── salvar_lancamento.php             # Lancamentos financeiros
├── listar_financeiro.php             # Listagem financeira
├── dashboard_kpis.php                # Dados do dashboard
└── Dump20260617.sql                  # Arquivo do banco de dados
```


**Problemas comuns**

Pagina em branco ou erro de conexao:
Verifique se o Apache e o MySQL estao rodando no XAMPP Control Panel.
Erro "Unknown database beautyflow": O banco nao foi criado ou importado corretamente. Repita o passo 3.


Também existe um protótipo estático (sem backend), apenas para visualização rápida da interface, em [`src/interface-beautyflow.html`](src/interface-beautyflow.html).

# Documentação

<ol>
<li><a href="docs/1-Contexto.md"> Documentação de Contexto</a></li>
<li><a href="docs/2-Especificação.md"> Especificação do Projeto</a></li>
<li><a href="docs/3-Modelagem-Processos-Negócio.md"> Modelagem dos Processos de Negocio</a></li>
<li><a href="docs/4-Projeto-Solucao.md"> Projeto da solução</a></li>
<li><a href="docs/5-Planejamento-Projeto.md"> Gerenciamento do Projeto</a></li>
<li><a href="docs/6-Interface-Sistema.md"> Interface do Sistema</a></li>
<li><a href="docs/7-Conclusão.md"> Conclusão</a></li>
<li><a href="docs/8-Referências.md"> Referências</a></li>
<li><a href="docs/9-Indicadores-Relatorios.md"> Indicadores de Desempenho e Relatórios</a></li>
</ol>

# Código

<li><a href="src/README.md"> Código Fonte</a></li>

# Apresentação

<li><a href="presentation/README.md"> Apresentação da solução</a></li>


## Histórico de versões

* 0.1.1
    * CHANGE: Atualização das documentações. Código permaneceu inalterado.
* 0.1.0
    * Implementação da funcionalidade X pertencente ao processo P.
* 0.0.1
    * Trabalhando na modelagem do processo de negócio.

