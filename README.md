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

O BeautyFlow possui uma aplicação completa (frontend + backend + banco de dados) na pasta [`backend/`](backend/).

1. Crie o banco com `mysql -u root -p < src/db/beautyflow.sql`
2. Ajuste as credenciais em `backend/src/main/resources/application.properties`, se necessário
3. Execute `mvn spring-boot:run` dentro de `backend/`
4. Acesse **http://localhost:8080** — a interface e a API ficam disponíveis no mesmo endereço

Instruções completas, endpoints da API e estrutura do projeto em [`backend/README.md`](backend/README.md).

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

