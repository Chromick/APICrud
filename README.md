# API de Autenticação e CRUD com Node.js, MongoDB e JWT

Uma API REST completa que implementa autenticação JWT com access e refresh tokens, e um CRUD de todos protegido por autenticação.

## 🚀 Funcionalidades

- **Autenticação JWT**: Sistema completo com access tokens (15min) e refresh tokens (7 dias)
- **CRUD de Todos**: Gerenciamento completo de tarefas associadas ao usuário
- **Validação**: Validação de entrada com Zod
- **Segurança**: Senhas criptografadas com bcrypt, rotas protegidas
- **MongoDB**: Persistência de dados com Mongoose

## 📋 Pré-requisitos

- Node.js 18+
- MongoDB rodando localmente ou na nuvem
- npm ou yarn

## 🛠️ Instalação

1. **Clone o repositório**
```bash
git clone https://github.com/Chromick/APICrud.git
cd APICrud
```

2. **Instale as dependências**
```bash
npm install
```

3. **Configure as variáveis de ambiente**
```bash
cp env.example .env
```
Edite o arquivo `.env` com suas configurações:
- `MONGODB_URI`: URI de conexão com MongoDB
- `JWT_ACCESS_SECRET`: Chave secreta para access tokens
- `JWT_REFRESH_SECRET`: Chave secreta para refresh tokens

4. **Inicie o servidor**
```bash
# Desenvolvimento (com nodemon)
npm run dev

# Produção
npm start
```

## 🔐 Endpoints de Autenticação

### POST /auth/register
Cria um novo usuário.

**Body:**
```json
{
  "name": "João Silva",
  "email": "joao@email.com",
  "password": "123456"
}
```

**Response (201):**
```json
{
  "accessToken": "eyJhbGciOiJIUzI1NiIs...",
  "refreshToken": "eyJhbGciOiJIUzI1NiIs...",
  "user": {
    "id": "64f1a2b3c4d5e6f7g8h9i0j1",
    "name": "João Silva",
    "email": "joao@email.com"
  }
}
```

### POST /auth/login
Autentica um usuário existente.

**Body:**
```json
{
  "email": "joao@email.com",
  "password": "123456"
}
```

**Response (200):**
```json
{
  "accessToken": "eyJhbGciOiJIUzI1NiIs...",
  "refreshToken": "eyJhbGciOiJIUzI1NiIs...",
  "user": {
    "id": "64f1a2b3c4d5e6f7g8h9i0j1",
    "name": "João Silva",
    "email": "joao@email.com"
  }
}
```

### POST /auth/refresh
Renova os tokens usando um refresh token válido.

**Body:**
```json
{
  "refreshToken": "eyJhbGciOiJIUzI1NiIs..."
}
```

**Response (200):**
```json
{
  "accessToken": "eyJhbGciOiJIUzI1NiIs...",
  "refreshToken": "eyJhbGciOiJIUzI1NiIs..."
}
```

### GET /auth/me
Retorna dados do usuário autenticado.

**Headers:**
```
Authorization: Bearer <accessToken>
```

**Response (200):**
```json
{
  "id": "64f1a2b3c4d5e6f7g8h9i0j1",
  "name": "João Silva",
  "email": "joao@email.com",
  "createdAt": "2023-09-01T10:00:00.000Z",
  "updatedAt": "2023-09-01T10:00:00.000Z"
}
```

## 📝 Endpoints de Todos

**Todos os endpoints de todos requerem autenticação:**
```
Authorization: Bearer <accessToken>
```

### POST /todos
Cria uma nova tarefa.

**Body:**
```json
{
  "title": "Estudar Node.js",
  "done": false
}
```

**Response (201):**
```json
{
  "id": "64f1a2b3c4d5e6f7g8h9i0j1",
  "title": "Estudar Node.js",
  "done": false,
  "owner": "64f1a2b3c4d5e6f7g8h9i0j1",
  "createdAt": "2023-09-01T10:00:00.000Z",
  "updatedAt": "2023-09-01T10:00:00.000Z"
}
```

### GET /todos
Lista todas as tarefas do usuário autenticado.

**Response (200):**
```json
[
  {
    "id": "64f1a2b3c4d5e6f7g8h9i0j1",
    "title": "Estudar Node.js",
    "done": false,
    "owner": "64f1a2b3c4d5e6f7g8h9i0j1",
    "createdAt": "2023-09-01T10:00:00.000Z",
    "updatedAt": "2023-09-01T10:00:00.000Z"
  }
]
```

### GET /todos/:id
Busca uma tarefa específica.

**Response (200):**
```json
{
  "id": "64f1a2b3c4d5e6f7g8h9i0j1",
  "title": "Estudar Node.js",
  "done": false,
  "owner": "64f1a2b3c4d5e6f7g8h9i0j1",
  "createdAt": "2023-09-01T10:00:00.000Z",
  "updatedAt": "2023-09-01T10:00:00.000Z"
}
```

### PUT /todos/:id
Atualiza uma tarefa existente.

**Body:**
```json
{
  "title": "Estudar Node.js e MongoDB",
  "done": true
}
```

**Response (200):**
```json
{
  "id": "64f1a2b3c4d5e6f7g8h9i0j1",
  "title": "Estudar Node.js e MongoDB",
  "done": true,
  "owner": "64f1a2b3c4d5e6f7g8h9i0j1",
  "createdAt": "2023-09-01T10:00:00.000Z",
  "updatedAt": "2023-09-01T10:05:00.000Z"
}
```

### DELETE /todos/:id
Remove uma tarefa.

**Response (200):**
```json
{
  "message": "Todo deletado com sucesso"
}
```

## 🔒 Segurança

- **Senhas**: Criptografadas com bcrypt (salt rounds: 10)
- **JWT**: Access tokens expiram em 15 minutos, refresh tokens em 7 dias
- **Rotas protegidas**: Todas as rotas de todos e `/me` requerem autenticação
- **CORS**: Habilitado para desenvolvimento
- **Validação**: Entrada validada com Zod

## 📁 Estrutura do Projeto

```
src/
├── app.js              # Configuração do Express
├── server.js           # Servidor HTTP
├── config/
│   └── db.js          # Conexão com MongoDB
├── controllers/        # Controladores (se necessário)
├── middlewares/
│   └── auth.js        # Middleware de autenticação
├── models/
│   ├── Users.js       # Modelo de usuário
│   ├── RefreshToken.js # Modelo de refresh token
│   └── Todo.js        # Modelo de todo
├── routes/
│   ├── auth.js        # Rotas de autenticação
│   └── todos.js       # Rotas de todos
├── utils/
│   └── jwt.js         # Utilitários JWT
└── validations/
    └── authSchemas.js # Schemas de validação
```

## 🧪 Testando a API

### 1. Registrar usuário
```bash
curl -X POST http://localhost:3000/auth/register \
  -H "Content-Type: application/json" \
  -d '{"name":"Teste","email":"teste@email.com","password":"123456"}'
```

### 2. Fazer login
```bash
curl -X POST http://localhost:3000/auth/login \
  -H "Content-Type: application/json" \
  -d '{"email":"teste@email.com","password":"123456"}'
```

### 3. Criar todo (usar access token do login)
```bash
curl -X POST http://localhost:3000/todos \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer SEU_ACCESS_TOKEN" \
  -d '{"title":"Teste todo","done":false}'
```

### 4. Listar todos
```bash
curl -X GET http://localhost:3000/todos \
  -H "Authorization: Bearer SEU_ACCESS_TOKEN"
```

## 🚀 Deploy

Para fazer deploy em produção:

1. Configure as variáveis de ambiente adequadamente
2. Use `NODE_ENV=production`
3. Configure um MongoDB de produção
4. Use um processo manager como PM2
5. Configure um proxy reverso (nginx/Apache)

## 📝 Licença

Este projeto está sob a licença ISC.

## 🤝 Contribuição

1. Fork o projeto
2. Crie uma branch para sua feature
3. Commit suas mudanças
4. Push para a branch
5. Abra um Pull Request
