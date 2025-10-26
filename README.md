# Sistema de Gerenciamento de Usuários

Sistema completo desenvolvido com Laravel (Backend) e React Native (Frontend) para gerenciamento de usuários com autenticação segura e CRUD completo.

## 📋 Funcionalidades

- ✅ Autenticação segura com tokens (Laravel Sanctum)
- ✅ Registro de usuários com validações
- ✅ Login e Logout
- ✅ Dashboard protegida
- ✅ CRUD completo de usuários
- ✅ Paginação com scroll infinito (10 itens por página)
- ✅ Validação e segurança em todas as rotas
- ✅ Mensagens de erro em português brasileiro
- ✅ Interface moderna com NativeBase
- ✅ Formatação automática de datas (DD/MM/YYYY)
- ✅ Modal de confirmação para exclusão
- ✅ Loading states e feedback visual

## 🛠️ Tecnologias

### Backend

- Laravel 11.x
- Laravel Sanctum (Autenticação)
- MySQL
- Eloquent ORM

### Frontend

- React Native
- Expo
- NativeBase (UI Components)
- TypeScript
- Axios
- AsyncStorage

## 📁 Estrutura do Projeto

```
tabs-info/
├── backend/              # API Laravel
│   ├── app/
│   │   ├── Http/
│   │   │   ├── Controllers/
│   │   │   ├── Requests/
│   │   │   ├── Resources/
│   │   │   └── Services/
│   │   └── Models/
│   └── database/
│       ├── migrations/
│       └── seeders/
│
├── frontend/             # App React Native
│   ├── app/
│   ├── components/
│   ├── services/
│   └── utils/
│
└── README.md
```

## 🚀 Como Executar o Projeto

### Pré-requisitos

- PHP 8.2+
- Composer
- Node.js 18+
- MySQL
- Expo CLI

### 1️⃣ Backend (Laravel)

```bash
# Entre no diretório do backend
cd backend

# Instale as dependências
composer install

# Configure o arquivo .env
cp .env.example .env

# Configure as credenciais do banco de dados no .env
DB_CONNECTION=mysql
DB_HOST=127.0.0.1
DB_PORT=3306
DB_DATABASE=seu_banco
DB_USERNAME=seu_usuario
DB_PASSWORD=sua_senha

# Gere a chave de aplicação
php artisan key:generate

# Execute as migrações e seeders
php artisan migrate:fresh --seed

# Inicie o servidor
php artisan serve --port=9999
```

O backend estará rodando em: `http://127.0.0.1:9999`

### 2️⃣ Frontend (React Native)

```bash
# Entre no diretório do frontend
cd frontend

# Instale as dependências
npm install

# Inicie o Expo
npx expo start
```

Escaneie o QR code com o Expo Go (iOS) ou Expo Go (Android)

## 🔐 Credenciais de Acesso

Após executar os seeders, você poderá acessar com:

- **Email:** oficialsteffens@hotmail.com
- **Senha:** 123123123
- **Role:** admin

## 📱 Gerar APK para Android

### Opção 1: Gerar APK Localmente (Recomendado)

```bash
# No diretório frontend
cd frontend

# Instale o EAS CLI globalmente
npm install -g eas-cli

# Faça login na sua conta Expo
eas login

# Configure o projeto para build
eas build:configure

# Gere o APK de desenvolvimento
eas build --platform android --profile preview

# Ou gere o APK de produção
eas build --platform android --profile production
```

### Opção 2: Usar Expo Build Service (Gratuito)

```bash
cd frontend

# Faça build online
expo build:android -t apk
```

### Após o Build:

1. Baixe o APK do link fornecido
2. Instale no dispositivo Android
3. O APK estará pronto para uso

## 🌐 Configuração para Produção

### Backend - Deploy

1. **Configure o servidor:**

```bash
# Clone o repositório
git clone <seu-repo>
cd tabs-info/backend

# Instale as dependências
composer install --no-dev --optimize-autoloader

# Configure o .env de produção
cp .env.example .env

# Configure o banco de dados de produção
nano .env

# Gere a chave
php artisan key:generate

# Execute as migrações
php artisan migrate --force

# Otimize
php artisan config:cache
php artisan route:cache
php artisan view:cache
```

2. **Configure o servidor web (Apache/Nginx):**

```apache
# Exemplo Apache
<VirtualHost *:80>
    ServerName seu-dominio.com
    DocumentRoot /caminho/para/tabs-info/backend/public

    <Directory /caminho/para/tabs-info/backend/public>
        AllowOverride All
        Require all granted
    </Directory>
</VirtualHost>
```

3. **Configure CORS (já configurado no código):**

- O arquivo `bootstrap/app.php` já está configurado para aceitar requisições do frontend

### Frontend - Configurar URL da API

Edite o arquivo `frontend/services/api.ts`:

```typescript
export const api = axios.create({
  baseURL: "https://seu-dominio.com/api", // Altere aqui
  headers: {
    Accept: "application/json",
    "Content-Type": "application/json",
  },
});
```

## 📊 Estrutura do Banco de Dados

### Tabela: users

| Campo       | Tipo         | Descrição                     |
| ----------- | ------------ | ----------------------------- |
| id          | bigint       | Primary Key                   |
| name        | varchar(255) | Nome do usuário               |
| email       | varchar(255) | Email (único)                 |
| password    | varchar(255) | Senha hasheada                |
| birth_date  | date         | Data de nascimento (nullable) |
| role        | enum         | admin ou user                 |
| observation | text         | Observações (nullable)        |
| created_by  | bigint       | ID do criador (nullable)      |
| created_at  | timestamp    | Data de criação               |
| updated_at  | timestamp    | Data de atualização           |

### Relacionamentos

- `users.created_by` → `users.id` (auto-referência)
- Um usuário pode criar outros usuários
- Usuários só veem seus próprios usuários criados

## 🧪 Testes

### Backend

```bash
cd backend
php artisan test
```

### Dados de Teste

O seeder cria:

- 1 usuário admin principal
- 50 usuários criados pelo admin principal
- 20 usuários sem criador

## 📝 API Endpoints

### Públicas (sem autenticação)

- `POST /api/register` - Registrar usuário
- `POST /api/login` - Fazer login
- `POST /api/forgot-password` - Solicitar recuperação de senha
- `POST /api/reset-password` - Redefinir senha

### Protegidas (requer autenticação)

- `GET /api/me` - Obter dados do usuário logado
- `POST /api/logout` - Fazer logout
- `GET /api/users` - Listar usuários (com paginação)
- `POST /api/users` - Criar usuário
- `GET /api/users/{id}` - Obter usuário específico
- `PUT /api/users/{id}` - Atualizar usuário
- `DELETE /api/users/{id}` - Deletar usuário

## 🔒 Segurança

- ✅ Laravel Sanctum para autenticação por token
- ✅ Validação em todas as requisições
- ✅ Senhas hash com bcrypt
- ✅ Proteção CSRF
- ✅ Sanitização de inputs
- ✅ Rate limiting
- ✅ Controle de acesso (usuários só veem seus próprios dados criados)

## 📞 Suporte

Para dúvidas ou problemas, entre em contato:

- Email: oficialsteffens@hotmail.com

## 📄 Licença

Este projeto foi desenvolvido para teste de avaliação técnica.
