# Laravel API - User Management System

API RESTful desenvolvida com Laravel para gerenciamento de usuários, com autenticação segura e CRUD completo.

## Requisitos

-   PHP >= 8.2
-   Composer
-   MySQL
-   Extensões PHP necessárias: BCMath, Ctype, cURL, DOM, Fileinfo, JSON, Mbstring, OpenSSL, PCRE, PDO, Tokenizer, XML

## Instalação

1. Clone o repositório ou navegue até o diretório `backend`:

```bash
cd backend
```

2. Instale as dependências:

```bash
composer install
```

3. Configure o arquivo `.env`:

```bash
cp .env.example .env
```

4. Edite o arquivo `.env` e configure as seguintes variáveis:

```env
APP_NAME="User Management API"
APP_ENV=local
APP_KEY=
APP_DEBUG=true
APP_TIMEZONE=UTC
APP_URL=http://localhost:8000

DB_CONNECTION=mysql
DB_HOST=seu_host_mysql
DB_PORT=3306
DB_DATABASE=nome_do_banco
DB_USERNAME=seu_usuario
DB_PASSWORD=sua_senha

MAIL_MAILER=smtp
MAIL_HOST=smtp.gmail.com
MAIL_PORT=587
MAIL_USERNAME=seu_email@gmail.com
MAIL_PASSWORD=sua_senha
MAIL_ENCRYPTION=tls
MAIL_FROM_ADDRESS=seu_email@gmail.com
MAIL_FROM_NAME="${APP_NAME}"
```

5. Gere a chave da aplicação:

```bash
php artisan key:generate
```

6. Execute as migrations:

```bash
php artisan migrate
```

## Estrutura de Banco de Dados

A tabela `users` contém os seguintes campos:

-   `id` - ID do usuário
-   `name` - Nome do usuário
-   `email` - Email do usuário (único)
-   `email_verified_at` - Data de verificação do email
-   `password` - Senha (hash)
-   `birth_date` - Data de nascimento (nullable)
-   `role` - Perfil do usuário (admin, user)
-   `observation` - Observações sobre o usuário (nullable)
-   `created_by` - ID do usuário que criou este usuário (nullable)
-   `remember_token` - Token de lembrar
-   `created_at` - Data de criação
-   `updated_at` - Data de atualização

## Endpoints da API

### Rotas Públicas

#### Registrar Usuário

```
POST /api/register
Content-Type: application/json

{
    "name": "João Silva",
    "email": "joao@example.com",
    "password": "senha123",
    "password_confirmation": "senha123",
    "birth_date": "1990-01-01",
    "role": "user"
}
```

#### Login

```
POST /api/login
Content-Type: application/json

{
    "email": "joao@example.com",
    "password": "senha123"
}
```

#### Recuperar Senha

```
POST /api/forgot-password
Content-Type: application/json

{
    "email": "joao@example.com"
}
```

#### Redefinir Senha

```
POST /api/reset-password
Content-Type: application/json

{
    "token": "token_recebido_por_email",
    "email": "joao@example.com",
    "password": "nova_senha123",
    "password_confirmation": "nova_senha123"
}
```

### Rotas Protegidas (requerem autenticação Bearer Token)

#### Logout

```
POST /api/logout
Headers: Authorization: Bearer {token}
```

#### Obter Usuário Autenticado

```
GET /api/me
Headers: Authorization: Bearer {token}
```

#### Listar Usuários

```
GET /api/users?page=1
Headers: Authorization: Bearer {token}
```

#### Criar Usuário

```
POST /api/users
Headers: Authorization: Bearer {token}

{
    "name": "Maria Santos",
    "email": "maria@example.com",
    "password": "senha456",
    "birth_date": "1992-05-15",
    "role": "user",
    "observation": "Usuária criada pelo admin"
}
```

#### Visualizar Usuário

```
GET /api/users/{id}
Headers: Authorization: Bearer {token}
```

#### Atualizar Usuário

```
PUT /api/users/{id}
Headers: Authorization: Bearer {token}

{
    "name": "Maria Santos Silva",
    "email": "maria.silva@example.com",
    "password": "nova_senha789",
    "birth_date": "1992-05-15",
    "role": "admin",
    "observation": "Promovida a admin"
}
```

#### Deletar Usuário

```
DELETE /api/users/{id}
Headers: Authorization: Bearer {token}
```

## Executando o Servidor

Para iniciar o servidor de desenvolvimento:

```bash
php artisan serve
```

O servidor estará disponível em `http://localhost:8000`

Para usar em um host específico:

```bash
php artisan serve --host=192.168.0.10 --port=8000
```

## Autenticação

A API usa Laravel Sanctum para autenticação via tokens. Após o login, o usuário recebe um token que deve ser enviado no header `Authorization: Bearer {token}` em todas as requisições protegidas.

## Recuperação de Senha

A funcionalidade de recuperação de senha requer configuração adequada do serviço de email no arquivo `.env`. Após enviar o email de recuperação, o usuário receberá um token que deve ser usado para redefinir a senha.

## Testes

Execute os testes:

```bash
php artisan test
```

## Segurança

-   Senhas são criptografadas com bcrypt
-   Tokens de autenticação são armazenados de forma segura
-   Validação de dados em todas as requisições
-   Proteção CSRF ativada para rotas web
-   CORS configurado para permitir requisições do frontend

## Notas Importantes

-   O primeiro usuário criado via registro não terá o campo `created_by` definido
-   Usuários criados via API terão o `created_by` definido como o ID do usuário autenticado que os criou
-   Um usuário não pode deletar a si mesmo (proteção implementada)
-   A role padrão para novos usuários é 'user'
-   Campos opcionais podem ser omitidos nas requisições

## Estrutura de Resposta

### Sucesso

```json
{
    "message": "Operation successful",
    "user": { ... },
    "token": "..." // apenas em login/register
}
```

### Erro

```json
{
    "message": "Error message",
    "errors": {
        "field": ["Error details"]
    }
}
```

## Desenvolvedor

Desenvolvido como parte do projeto de teste de desenvolvedor PHP.
