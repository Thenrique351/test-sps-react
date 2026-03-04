# SPS React Test

## Descrição

Projeto de teste técnico para criação de um sistema de autenticação e gerenciamento de usuários com React.

## Requisitos

- Node.js (versão 14 ou superior)
- NPM ou Yarn
- Backend (test-sps-server) rodando na porta 3001

## Instalação

```bash
# Instalar dependências
npm install
# ou
yarn install
```

## Configuração

O projeto usa variáveis de ambiente. Configure no arquivo `.env`:

```env
REACT_APP_SERVER_URL=http://localhost:3001
```

## Executando o Projeto

### Development

```bash
npm run dev
# ou
yarn dev
```

O projeto estará disponível em: http://localhost:3000

### Production Build

```bash
npm run build
```

## Credenciais de Teste

Use as credenciais do backend para login:

- **Email:** admin@spsgroup.com.br
- **Senha:** 1234

## Funcionalidades

- ✅ Login com autenticação JWT
- ✅ Lista de usuários (apenas para usuários autenticados)
- ✅ Criar novo usuário
- ✅ Editar usuário existente
- ✅ Excluir usuário
- ✅ Proteção de rotas
- ✅ Toast notifications
- ✅ Interface responsiva

## Estrutura de Pastas

```
src/
├── components/         # Componentes reutilizáveis
│   └── ProtectedRoute.js
├── pages/             # Páginas da aplicação
│   ├── Home.js
│   ├── SignIn.jsx
│   ├── UserEdit.js
│   └── Users.js
├── services/          # Serviços e API
│   ├── AuthService.jsx
│   ├── ToastService.js
│   └── UserService.js
├── routes.js          # Configuração de rotas
└── index.js           # Entry point
```

## API Endpoints

O projeto consome a API do backend (test-sps-server):

- `POST /auth/login` - Autenticação
- `GET /users` - Listar usuários
- `GET /users/:id` - Detalhes do usuário
- `POST /users` - Criar usuário
- `PUT /users/:id` - Atualizar usuário
- `DELETE /users/:id` - Excluir usuário
