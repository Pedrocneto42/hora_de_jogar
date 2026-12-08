# Hora de Jogar

## Sobre o projeto

O Hora de Jogar é um catálogo interativo de jogos, desenvolvido como projeto final da disciplina de Front-End II, do curso de Tecnologia em Sistemas para Internet do Instituto Federal do Piauí (IFPI).

O projeto tem como objetivo aplicar os conhecimentos adquiridos durante a disciplina, utilizando HTML, CSS, JavaScript e Bootstrap para desenvolver uma interface responsiva e interativa.

## Integrantes

- Pedro de Castro Ribeiro Neto
- Carlos Augusto de Sousa Ferreira Junior

## Informações acadêmicas

- Instituição: Instituto Federal do Piauí (IFPI)
- Campus: São Raimundo Nonato
- Curso: Tecnologia em Sistemas para Internet
- Disciplina: Front-End II
- Professor: Igor Bezerra Reis
- Tema 09: Hora de Jogar
- Ano: 2026

## Tecnologias utilizadas

- HTML5
- CSS3
- JavaScript
- Bootstrap 5
- Git
- GitHub

## Funcionalidades

- Exibição dinâmica dos produtos em cards.
- Cadastro de novos produtos.
- Edição de produtos existentes.
- Exclusão de produtos com modal de confirmação.
- Pesquisa dinâmica pelo nome.
- Filtro por categoria.
- Combinação de pesquisa e filtro.
- Validação dos campos do formulário.
- Cálculo automático do preço com desconto.
- Formatação monetária em reais.
- Contadores atualizados dinamicamente.
- Exibição e ocultação do formulário.
- Mensagens de sucesso e de validação.
- Layout responsivo.

## Categorias dos produtos

- Quebra-cabeças
- Tabuleiro
- Cartas

## Características específicas do tema

O catálogo possui o campo específico de faixa etária (`faixaEtaria`), utilizado para informar a idade recomendada de cada jogo.

Além disso, o sistema apresenta três contadores:

- Total de produtos cadastrados.
- Total de produtos exibidos.
- Total de quebra-cabeças cadastrados.

## Operações CRUD

O sistema implementa as quatro operações básicas de um CRUD:

| Operação | Funcionalidade |
|----------|----------------|
| Create | Cadastro de produtos |
| Read | Exibição dos produtos |
| Update | Edição de produtos |
| Delete | Exclusão de produtos |

## Aplicação do Bootstrap

O Bootstrap 5 foi utilizado para auxiliar na construção da interface, na organização dos elementos e na responsividade do projeto.

Principais recursos utilizados:

- Navbar.
- Sistema de grid.
- Containers.
- Cards.
- Formulários.
- Botões.
- Alerts.
- Modal de confirmação.
- Classes utilitárias de espaçamento e exibição.

O JavaScript foi utilizado para implementar a lógica e o comportamento dinâmico do sistema.

## Estrutura do projeto

```text
hora-de-jogar/
├── index.html
├── css/
│   └── style.css
├── js/
│   └── script.js
└── README.md
```

## Como executar

1. Baixe ou clone este repositório.
2. Abra a pasta do projeto.
3. Abra o arquivo `index.html` no navegador.
4. Utilize as funcionalidades disponíveis no catálogo.

Não é necessário instalar um servidor ou banco de dados.

A conexão com a internet é necessária para carregar o Bootstrap caso suas dependências estejam configuradas por CDN.

## Versionamento

O Git foi utilizado para registrar as alterações realizadas no projeto, enquanto o GitHub foi utilizado para armazenar e compartilhar o código-fonte entre os integrantes.

## Participação dos integrantes

- Pedro de Castro Ribeiro Neto: Responsável por HTML/CSS.
- Carlos Augusto de Sousa Ferreira Junior: Responsável pelo JS/BOOTSTRAP.

## Limitações

O projeto possui finalidade acadêmica e funciona exclusivamente no front-end.

Os dados são armazenados temporariamente em um array JavaScript. Ao atualizar a página, o catálogo retorna aos dados iniciais.

O sistema não possui banco de dados, autenticação, integração com APIs ou processamento de pagamentos.

## Repositório

https://github.com/Pedrocneto42/hora_de_jogar

---

Projeto acadêmico desenvolvido para a disciplina de Front-End II — IFPI, 2026.
