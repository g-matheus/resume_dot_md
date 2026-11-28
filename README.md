# RESUME.md

Site de apresentação de uma ferramenta para organizar um currículo em Markdown
e criar versões direcionadas a oportunidades. O projeto também inclui cadastro
local de usuários para a área administrativa, usando apenas HTML, CSS e JavaScript
nativo.

## Funcionalidades

- Página inicial com apresentação do fluxo e da estrutura Markdown.
- Cadastro com cinco campos e navegação para a página de login.
- Área Admin para cadastrar usuários (nome e e-mail), registrar data, pesquisar,
  excluir um usuário ou limpar todos os registros.
- Persistência dos registros administrativos em uma única chave JSON do
  `localStorage` do navegador.
- Currículo de Matheus em HTML, acessível pelo rodapé da página inicial, com layout responsivo e impressão em A4.

Os dados do Admin ficam apenas no navegador usado para cadastrar e não são
compartilhados entre dispositivos nem enviados a um servidor.

## Estrutura

```text
.
├── admin.html
├── cadastro.html
├── curriculo.html
├── curriculo.css
├── editor.html
├── index.html
├── login.html
├── styles.css
└── src/
    ├── admin.js
    └── domain/
        ├── resume-md-tags.enums.js
        └── user.entity.js
```

## Como executar

Abra a pasta do projeto em um servidor local estático e acesse `index.html`.
Por exemplo, use a extensão Live Server no Visual Studio Code. O `localStorage`
funciona por origem; os registros persistem no mesmo navegador e endereço local.

## Integrantes

- Grupo 11
- Matheus Augusto da Cruz Grossi

## Publicação
