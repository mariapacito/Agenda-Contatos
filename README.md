# 📒 Agenda de Contatos

Aplicação web full stack para gerenciar contatos pessoais e profissionais: cadastrar, listar, consultar, buscar, editar e excluir.

- **Tema (PTAC4):** Agenda de Contatos, que gerencia contatos e usa o recurso `/contatos` da API Express deste mesmo repositório (pasta `backend`).
- **Integrante:** Maria Clara Pacito Seleguim
- **Disciplinas:** PTAC4 (front-end) e PTAS3 (API)
- **Professor:** André L. Violino

## Sobre o projeto

Muitas pessoas têm dificuldade em organizar seus contatos, que ficam espalhados entre agendas físicas, aplicativos de mensagens e listas desorganizadas. A Agenda de Contatos centraliza essas informações em uma aplicação digital, com API REST (backend) e interface React (frontend).

**Funcionalidades:** cadastrar contato, listar, consultar por ID, buscar pelo nome, editar, excluir (soft delete na API) e validar os dados enviados.

## Tecnologias

- **Backend:** Node.js, Express, Zod, Prisma ORM, MongoDB Atlas, CORS, dotenv
- **Frontend:** React 18, Vite, JavaScript, CSS puro
- **Testes (frontend):** Vitest, React Testing Library, jest-dom, jsdom

## Estrutura

```
Agenda-Contatos/
├── backend/            API Express (porta 3000)
│   ├── prisma/         schema.prisma e seed.js
│   ├── src/
│   │   ├── routes/ controllers/ services/ models/
│   │   ├── schemas/ middlewares/ dtos/ errors/
│   │   ├── db.js
│   │   └── server.js
│   ├── .env.example
│   └── package.json
├── frontend/           Interface React + Vite (porta 5173)
│   ├── src/
│   │   ├── api.js      único arquivo com fetch
│   │   ├── utils/      funções puras (filtrar, validar, formatar)
│   │   ├── components/ Busca, FormularioContato, ListaContatos, ContatoItem
│   │   └── App.jsx
│   └── package.json
└── README.md
```

## Pré-requisitos

- Node.js 18 ou superior e npm
- Uma conta no MongoDB Atlas (cluster gratuito)

## Como rodar

Use **dois terminais**.

### 1. Backend (Pasta `backend`)

```bash
cp .env.example .env        # no Windows: copy .env.example .env  (depois edite o .env)
npm install
npx prisma db push
npx prisma generate
npm run seed                # cria 12 contatos no banco
npm start                   # http://localhost:3000
```

Variáveis do `.env` (o `.env` real **nunca** é commitado; o modelo é o `.env.example`):

| Variável | Para quê |
|---|---|
| `DATABASE_URL` | string de conexão do MongoDB Atlas, com o nome do banco `agenda_contatos` |
| `PORT` | porta da API (padrão 3000) |
| `CORS_ORIGIN` | origem liberada no CORS (padrão `http://localhost:5173`) |

### 2. Frontend (Pasta `frontend`)

```bash
npm install
npm run dev                 # http://localhost:5173
```

### Endereços

- Frontend: http://localhost:5173
- API: http://localhost:3000
- Contatos: http://localhost:3000/api/v1/contatos

## Acesso ao MongoDB Atlas (para correção)

- Usuário do banco: `COLOQUE_AQUI_O_USUARIO_DO_PROFESSOR`
- Senha: `COLOQUE_AQUI_A_SENHA`
- String de conexão: `mongodb+srv://USUARIO:SENHA@cluster0.xxxxx.mongodb.net/agenda_contatos?retryWrites=true&w=majority`
- Banco: `agenda_contatos` · Coleção: `contatos`
- IP do professor liberado em Network Access.

Este usuário foi criado somente para a correção e tem permissão apenas neste banco.

## Contrato da API

**Base:** `http://localhost:3000/api/v1` · **Recurso:** `/contatos`

Campos de um contato: `_id` (ObjectId, 24 hex), `nome`, `telefone`, `email`, `categoria` (`Pessoal`, `Profissional`, `Família` ou `Outros`).

| Verbo | Rota | Corpo | Resposta de sucesso | Erros |
|---|---|---|---|---|
| GET | `/contatos` | - | 200 `{ data: [...], meta: { total, page, limit, totalPages } }` | 400 (query inválida) |
| GET | `/contatos/:id` | - | 200 contato | 400 (id inválido), 404 |
| POST | `/contatos` | `{ nome, telefone, email, categoria }` | 201 contato criado | 400 |
| PUT | `/contatos/:id` | `{ nome, telefone, email, categoria }` | 200 contato atualizado | 400, 404 |
| DELETE | `/contatos/:id` | - | 204 sem corpo (soft delete) | 400, 404 |

**Query da listagem:** `page` (padrão 1), `limit` (1 a 100, padrão 10), `nome` (contém, sem diferenciar maiúsculas), `categoria`, `sort` (`nome`, `categoria`, `createdAt`), `order` (`asc` ou `desc`).

**Formato único de erro:** `{ "type": "...", "message": "...", "details": [...] }` (`details` só aparece quando há problemas por campo).
Tipos: `VALIDATION_ERROR` (400), `INVALID_JSON` (400), `NOT_FOUND` (404), `INTERNAL_ERROR` (500).

**Garantias do contrato:**

- CORS liberado para `http://localhost:5173`.
- Envelope `{ data, meta }` nas listas.
- DTO na saída: `deletedAt`, `createdAt` e `updatedAt` não são expostos.
- `_id` do MongoDB como identificador.
- Versionamento em `/api/v1`.
- Soft delete: o DELETE marca `deletedAt` e o GET não devolve mais o item.

### Exemplos de curl

```bash
# Listar (página 1, 5 itens, buscando "ana")
curl "http://localhost:3000/api/v1/contatos?page=1&limit=5&nome=ana"

# Cadastrar
curl -X POST http://localhost:3000/api/v1/contatos \
  -H "Content-Type: application/json" \
  -d '{"nome":"Beatriz Costa","telefone":"(67) 96666-5555","email":"beatriz@email.com","categoria":"Profissional"}'

# Excluir (soft delete)
curl -X DELETE http://localhost:3000/api/v1/contatos/672a1f9c8e4b3d2a1c0b9e77
```

No PowerShell use `curl.exe` (e não `curl`) e coloque o JSON do POST em um arquivo: `curl.exe -X POST URL -H "Content-Type: application/json" -d "@contato.json"`.

## Como o front consome a API

O front usa a base `http://localhost:3000/api/v1` e o recurso `/contatos`, tudo centralizado em `frontend/src/api.js` (único arquivo com `fetch`, com as funções `apiObter`, `apiPost`, `apiPut` e `apiExcluir`).

- Na listagem ele pede `/contatos?limit=100` e lê o array em `resposta.data` do envelope `{ data, meta }`.
- Usa o `_id` do contato na URL do PUT e do DELETE e como `key` na lista.
- Mostra na tela o campo `message` dos erros (e as mensagens de `details`, quando há).
- Depois de cadastrar, editar ou excluir, atualiza a lista pelo estado (`map` e `filter`), sem refazer o GET.
- A busca pelo nome filtra no cliente, com função pura, sem nova requisição.

## Arquitetura do backend

`routes → controllers → services → models (Prisma)`

- **routes:** define os caminhos e liga cada um ao controller (e à validação).
- **controllers:** recebe `req`, chama o service e responde com o status certo.
- **services:** regras de negócio (id inválido, contato inexistente, envelope e meta, DTO).
- **models:** único arquivo que conhece o Prisma e o MongoDB (inclui o soft delete).
- **schemas e middlewares:** validação com Zod (POST, PUT e query), logger e handler de erros centralizado (`AppError` + `errorHandler`).

## Testes (frontend)

Na pasta `frontend`:

```bash
npm test          # Vitest + React Testing Library
npm run build
```

São 6 testes de funções puras (Vitest, incluindo um com `toThrow`) e 4 testes de componentes (React Testing Library), nenhum chamando a API.

## NoSQL vs SQL

Documento real devolvido pela API:

```json
{
  "_id": "672a1f9c8e4b3d2a1c0b9e77",
  "nome": "Ana Silva",
  "telefone": "(67) 99999-9999",
  "email": "ana@email.com",
  "categoria": "Pessoal"
}
```

No MongoDB (NoSQL), os dados ficam em **coleções** de **documentos JSON**, e cada documento pode ter campos diferentes. No SQL os dados ficam em **tabelas** com linhas e colunas fixas, definidas antes pelo esquema. Aqui, a coleção `contatos` guarda cada contato como um documento, sem precisar de tabela nem de JOIN para uma agenda simples.

O `_id` do MongoDB é um ObjectId de **24 caracteres hexadecimais**, gerado pelo próprio banco e usado na URL do PUT e do DELETE. Já no SQL (ou no JSONPlaceholder) o `id` costuma ser um **número inteiro sequencial** (1, 2, 3...) criado por auto incremento. Por isso o front usa `contato._id` como `key` e na URL, em vez de um `id` numérico.
