# 🚀 Configuração da API APICrud

## 📋 Passos para Configurar e Executar

### 1. **Configurar Variáveis de Ambiente**

Copie o arquivo de exemplo e configure suas variáveis:

```bash
cp env.example .env
```

Edite o arquivo `.env` com suas configurações:

```env
# Configurações do MongoDB
MONGODB_URI=mongodb://localhost:27017/apicrud

# Configurações JWT (IMPORTANTE: Use chaves seguras em produção!)
JWT_ACCESS_SECRET=sua_chave_secreta_access_token_muito_segura
JWT_REFRESH_SECRET=sua_chave_secreta_refresh_token_muito_segura

# Tempo de expiração dos tokens
ACCESS_TOKEN_TTL=15m
REFRESH_TOKEN_TTL=7d

# Configurações do servidor
PORT=3000
CORS_ORIGIN=*

# Configurações de ambiente
NODE_ENV=development
```

### 2. **Configurar MongoDB**

#### Opção A: MongoDB Local
1. Instale o MongoDB em sua máquina
2. Inicie o serviço MongoDB
3. Crie um banco chamado `apicrud` (ou use o que configurou no MONGODB_URI)

#### Opção B: MongoDB Atlas (Recomendado para produção)
1. Acesse [MongoDB Atlas](https://www.mongodb.com/atlas)
2. Crie uma conta gratuita
3. Crie um cluster
4. Obtenha a string de conexão
5. Substitua no `.env`:
   ```env
   MONGODB_URI=mongodb+srv://usuario:senha@cluster.mongodb.net/apicrud
   ```

### 3. **Instalar Dependências**

```bash
npm install
```

### 4. **Executar a API**

#### Desenvolvimento (com auto-reload):
```bash
npm run dev
```

#### Produção:
```bash
npm start
```

### 5. **Verificar se está funcionando**

Acesse: `http://localhost:3000`

Deve retornar: `{"ok": true}`

## 🧪 Testando a API

### **Opção 1: Script de Teste Automático**
```bash
node test-api.js
```

### **Opção 2: Postman/Insomnia**
Importe o arquivo `APICrud.postman_collection.json`

### **Opção 3: cURL**

#### Registrar usuário:
```bash
curl -X POST http://localhost:3000/auth/register \
  -H "Content-Type: application/json" \
  -d '{"name":"João","email":"joao@email.com","password":"123456"}'
```

#### Fazer login:
```bash
curl -X POST http://localhost:3000/auth/login \
  -H "Content-Type: application/json" \
  -d '{"email":"joao@email.com","password":"123456"}'
```

#### Criar todo (use o access token retornado):
```bash
curl -X POST http://localhost:3000/todos \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer SEU_ACCESS_TOKEN_AQUI" \
  -d '{"title":"Estudar Node.js","done":false}'
```

## 🔧 Solução de Problemas

### **Erro: "MONGODB_URI não definido"**
- Verifique se o arquivo `.env` existe
- Verifique se a variável `MONGODB_URI` está definida
- Reinicie o servidor após alterar o `.env`

### **Erro: "MongoDB conectado" não aparece**
- Verifique se o MongoDB está rodando
- Verifique se a URI de conexão está correta
- Verifique se há firewall bloqueando a conexão

### **Erro: "JWT_ACCESS_SECRET não definido"**
- Verifique se as variáveis JWT estão definidas no `.env`
- Use chaves seguras e únicas

### **Erro de CORS**
- Verifique se a variável `CORS_ORIGIN` está configurada
- Para desenvolvimento, pode usar `*`
- Para produção, especifique domínios específicos

## 📊 Estrutura do Banco de Dados

A API criará automaticamente as seguintes coleções:

### **users**
```json
{
  "_id": "ObjectId",
  "name": "String",
  "email": "String (único)",
  "password": "String (hash bcrypt)",
  "createdAt": "Date",
  "updatedAt": "Date"
}
```

### **refreshtokens**
```json
{
  "_id": "ObjectId",
  "user": "ObjectId (ref: users)",
  "jti": "String (único)",
  "isRevoked": "Boolean",
  "expiresAt": "Date",
  "replacedBy": "String",
  "createdAt": "Date",
  "updatedAt": "Date"
}
```

### **todos**
```json
{
  "_id": "ObjectId",
  "title": "String",
  "done": "Boolean",
  "owner": "ObjectId (ref: users)",
  "createdAt": "Date",
  "updatedAt": "Date"
}
```

## 🚀 Deploy em Produção

### **1. Configurar Variáveis de Produção**
```env
NODE_ENV=production
MONGODB_URI=sua_uri_de_producao
JWT_ACCESS_SECRET=chave_muito_segura_e_unica
JWT_REFRESH_SECRET=outra_chave_muito_segura_e_unica
CORS_ORIGIN=https://seudominio.com
```

### **2. Usar Process Manager (PM2)**
```bash
npm install -g pm2
pm2 start src/server.js --name "apicrud"
pm2 startup
pm2 save
```

### **3. Configurar Proxy Reverso (nginx)**
```nginx
server {
    listen 80;
    server_name seudominio.com;
    
    location / {
        proxy_pass http://localhost:3000;
        proxy_http_version 1.1;
        proxy_set_header Upgrade $http_upgrade;
        proxy_set_header Connection 'upgrade';
        proxy_set_header Host $host;
        proxy_cache_bypass $http_upgrade;
    }
}
```

## 📚 Recursos Adicionais

- **Documentação da API**: Veja o `README.md`
- **Collection Postman**: Importe `APICrud.postman_collection.json`
- **Script de Teste**: Execute `node test-api.js`
- **Logs**: Monitore o console para erros e informações

## 🆘 Suporte

Se encontrar problemas:

1. Verifique os logs no console
2. Confirme se todas as variáveis de ambiente estão configuradas
3. Teste a conexão com MongoDB separadamente
4. Verifique se as portas não estão sendo usadas por outros serviços
