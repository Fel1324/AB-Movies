# 🎬 AB Movies

Uma aplicação web para explorar, cadastrar, avaliar e favoritar filmes.

O projeto reúne um **frontend desenvolvido em Angular 21** e uma **API REST em Node.js + Express** disponibilizada pela Rocketseat, com autenticação por JWT e persistência local em arquivos JSON.

> Projeto desenvolvido na Formação Angular da Rocketseat para estudos de desenvolvimento front-end, Angular moderno, autenticação e integração com API REST.

<br>

## 🖥️ Algumas Telas do Projeto

<div style="display: grid; grid-template-columns: 1fr 1fr; gap: .5rem">
  <img width="100%" height="100%" src=".github/login-preview.png" alt="Imagem da tela de login">
  <img width="100%" height="100%" src=".github/explore-preview.png" alt="Imagem da tela inicial">
  <img width="100%" height="100%" src=".github/details-preview.png" alt="Imagem da tela de detalhes do filme">
  <img width="100%" height="100%" src=".github/create-preview.png" alt="Imagem da tela de criar filme">
</div>

<br>

## ✨ Funcionalidades

- 🆕 Cadastro e autenticação de usuários
- 🔐 Proteção de rotas no frontend e na API com JWT
- 🎞️ Lista de filmes disponíveis
- 🔎 Pesquisa por título e categoria
- ➕ Cadastro de novos filmes com imagem
- 📖 Visualização dos detalhes de um filme
- ⭐ Avaliação de filmes com notas de 1 a 5
- ❤️ Adição e remoção de filmes favoritos

<br>

## 🛠️ Tecnologias

### Frontend

- Angular 21
- TypeScript
- RxJS
- Angular Router
- Angular HttpClient
- Tailwind CSS 4
- Signals e `rxResource`

### Backend

- Node.js
- Express 5
- TypeScript
- JSON Web Token (JWT)
- Multer para upload de imagens
- CORS
- Persistência em arquivos JSON

<br>

## 🔌 API

| Método | Rota | Proteção | Descrição |
| --- | --- | --- | --- |
| `POST` | `/users` | Pública | Cria um usuário |
| `POST` | `/users/login` | Pública | Faz login e retorna o JWT |
| `GET` | `/users/validate-token` | JWT | Valida o token atual |
| `GET` | `/movies` | JWT | Lista os filmes |
| `GET` | `/movies/:id` | JWT | Obtém um filme pelo ID |
| `POST` | `/movies` | JWT | Cadastra um filme com imagem |
| `POST` | `/movies/:id/rate` | JWT | Avalia um filme |
| `GET` | `/favorites` | JWT | Lista os favoritos do usuário |
| `POST` | `/favorites/:movieId` | JWT | Adiciona um filme aos favoritos |
| `DELETE` | `/favorites/:movieId` | JWT | Remove um filme dos favoritos |

<br>

## 🚀 Como executar

### Pré-requisitos

- Node.js 20 ou superior
- npm 10 ou superior
- Angular CLI

### 1. Clone o repositório

```bash
git clone https://github.com/Fel1324/AB-Movies.git
cd AB-Movies
```

### 2. Instale as dependências do frontend

Na raiz do projeto:

```bash
npm install
```

### 3. Inicie o backend

Em outro terminal:

```bash
cd server
npm install
npm run build
npm start
```

A API será iniciada em `http://localhost:3000`.

### 4. Inicie o frontend

No terminal da raiz:

```bash
ng serve
```

A aplicação estará disponível em `http://localhost:4200`.

<br>

## 💾 Persistência

Os dados do projeto são armazenados em arquivos JSON dentro de `server/data/`:

- `users.json` — usuários
- `movies.json` — filmes e avaliações
- `favorites.json` — favoritos associados a cada usuário

Os arquivos enviados pelo Multer são mantidos em `server/public/uploads/`.

<br>

## 🧭 Fluxo de autenticação

1. O usuário faz cadastro ou login.
2. A API gera um token JWT com validade de uma hora.
3. O Angular salva o token no `localStorage`.
4. O interceptor adiciona o token ao cabeçalho `Authorization`.
5. Os guards impedem o acesso a páginas sem uma sessão válida.

<br>

## 📄 Licença

Este projeto está sob a licença MIT. Consulte o arquivo [`LICENSE`](LICENSE) para mais detalhes.

<br>

Desenvolvido com ❤️ como parte da Formação Angular da Rocketseat.

> Feito com ♥ by Rocketseat :wave: [Participe da nossa comunidade!](https://discord.gg/rocketseat)
