# 📦 Guia de Deploy - Sistema de Gerenciamento de Usuários

Este documento contém instruções detalhadas para deploy do sistema em produção.

## 🎯 Checklist de Deploy

### Backend (Laravel) ✅

- [ ] Servidor com PHP 8.2+ instalado
- [ ] MySQL instalado e configurado
- [ ] Apache/Nginx configurado
- [ ] Composer instalado
- [ ] Permissões de arquivos corretas (storage, bootstrap/cache)
- [ ] Variáveis de ambiente configuradas (.env)
- [ ] SSL configurado (HTTPS)

### Frontend (React Native) ✅

- [ ] APK gerado e testado
- [ ] URL da API atualizada no código
- [ ] Build configurado com EAS ou Expo
- [ ] Permissões de aplicativo verificadas

## 🖥️ Deploy do Backend

### Opção 1: Deploy em Servidor Compartilhado

#### Via FTP/SFTP:

1. **Configure o .env:**

```env
APP_NAME="Tabs Info"
APP_ENV=production
APP_KEY=base64:SUA_CHAVE_AQUI
APP_DEBUG=false
APP_URL=https://seudominio.com

DB_CONNECTION=mysql
DB_HOST=localhost
DB_PORT=3306
DB_DATABASE=seu_banco
DB_USERNAME=seu_usuario
DB_PASSWORD=sua_senha
```

2. **Upload dos arquivos:**

```bash
# Compacte a pasta backend
tar -czf backend.tar.gz backend/

# Ou use scp
scp -r backend/* usuario@servidor:/public_html/
```

3. **Configure o servidor web:**

- Crie um VirtualHost apontando para `public/`
- Configure o DocumentRoot corretamente

4. **Execute no servidor:**

```bash
cd /caminho/para/backend

# Instale dependências
composer install --no-dev --optimize-autoloader

# Execute migrações
php artisan migrate --force

# Configure cache
php artisan config:cache
php artisan route:cache
php artisan view:cache

# Configure permissões
chmod -R 755 storage bootstrap/cache
chown -R www-data:www-data storage bootstrap/cache
```

### Opção 2: Deploy usando Digital Ocean / AWS / Heroku

#### Heroku (Mais Simples):

```bash
# Instale o Heroku CLI
heroku login

# Crie o app
heroku create tabs-info-backend

# Configure o banco de dados
heroku addons:create heroku-postgresql:hobby-dev

# Configure variáveis
heroku config:set APP_ENV=production
heroku config:set APP_DEBUG=false

# Deploy
git push heroku main

# Execute migrações
heroku run php artisan migrate --force
heroku run php artisan db:seed --force
```

#### Digital Ocean:

```bash
# Crie uma droplet Ubuntu
# Conecte via SSH
ssh root@SEU_IP

# Instale dependências
apt update
apt install nginx mysql-server php8.2-fpm php8.2-mysql composer

# Clone o projeto
cd /var/www
git clone https://github.com/seu-usuario/tabs-info.git

# Configure nginx
nano /etc/nginx/sites-available/tabs-info

# Conteúdo:
server {
    listen 80;
    server_name SEU_DOMINIO;
    root /var/www/tabs-info/backend/public;

    add_header X-Frame-Options "SAMEORIGIN";
    add_header X-Content-Type-Options "nosniff";

    index index.php;

    charset utf-8;

    location / {
        try_files $uri $uri/ /index.php?$query_string;
    }

    location ~ \.php$ {
        fastcgi_pass unix:/var/run/php/php8.2-fpm.sock;
        fastcgi_param SCRIPT_FILENAME $realpath_root$fastcgi_script_name;
        include fastcgi_params;
    }

    location ~ /\.(?!well-known).* {
        deny all;
    }
}

# Habilite o site
ln -s /etc/nginx/sites-available/tabs-info /etc/nginx/sites-enabled/
nginx -t
systemctl reload nginx

# Configure o Laravel
cd /var/www/tabs-info/backend
cp .env.example .env
nano .env
php artisan key:generate
php artisan migrate --force
chmod -R 755 storage bootstrap/cache
```

## 📱 Gerar APK do Android

### Método 1: EAS Build (Recomendado - Gratuito)

```bash
cd frontend

# Instale EAS CLI
npm install -g eas-cli

# Login
eas login

# Configure
eas build:configure

# Gere o APK
eas build --platform android --profile preview

# Aguarde o build ser concluído
# Baixe o APK do link fornecido
```

### Método 2: Build Local (Android Studio)

```bash
cd frontend

# Gere um projeto Android puro
npx expo prebuild --platform android

# Abra o Android Studio
# File > Open > frontend/android

# Build > Generate Signed Bundle / APK
# Selecione APK
# Siga as instruções do Android Studio
```

### Método 3: Expo Build Service (Simples)

```bash
cd frontend

# Configure o app.json
nano app.json

# Adicione:
{
  "expo": {
    "name": "Tabs Info",
    "slug": "tabs-info",
    "version": "1.0.0",
    "android": {
      "package": "com.tabsinfo.app",
      "versionCode": 1
    }
  }
}

# Crie a build
expo build:android -t apk

# Aguarde e baixe o APK
```

## ⚙️ Configurações Importantes

### 1. Atualizar URL da API no Frontend

Edite `frontend/services/api.ts`:

```typescript
export const api = axios.create({
  baseURL: "https://seu-dominio.com/api",
  // ...
});
```

### 2. Configurar CORS no Backend

O arquivo `backend/bootstrap/app.php` já está configurado:

```php
->withMiddleware(function (Middleware $middleware) {
    $middleware->statefulApi();
})
```

### 3. Variáveis de Ambiente

**Backend (.env):**

```env
APP_ENV=production
APP_DEBUG=false
APP_URL=https://seu-dominio.com

DB_HOST=localhost
DB_DATABASE=seu_banco
DB_USERNAME=seu_usuario
DB_PASSWORD=sua_senha
```

### 4. Permissões do Laravel

```bash
chmod -R 755 storage
chmod -R 755 bootstrap/cache
chown -R www-data:www-data storage bootstrap/cache
```

## 🔐 Segurança

### Checklist de Segurança:

- [ ] APP_DEBUG=false em produção
- [ ] APP_ENV=production
- [ ] HTTPS habilitado
- [ ] Senhas fortes para banco de dados
- [ ] Firewall configurado
- [ ] Backup automático do banco de dados
- [ ] Logs de erro configurados
- [ ] Rate limiting configurado

## 📊 Monitoramento

### Logs do Laravel:

```bash
# Visualizar logs
tail -f storage/logs/laravel.log
```

### Performance:

```bash
# Cache de otimização
php artisan config:cache
php artisan route:cache
php artisan view:cache
php artisan event:cache
```

## 🧪 Testes Pós-Deploy

1. Acesse a API: `https://seu-dominio.com/api/test`
2. Teste login: `POST /api/login`
3. Teste CRUD de usuários
4. Teste paginação
5. Teste autenticação

## 📞 Troubleshooting

### Erro 500:

- Verifique logs: `tail -f storage/logs/laravel.log`
- Execute: `php artisan config:clear`

### Erro de CORS:

- Verifique `bootstrap/app.php`
- Verifique middleware de CORS

### Erro de permissões:

```bash
chmod -R 755 storage bootstrap/cache
chown -R www-data:www-data storage bootstrap/cache
```

## 📦 Checklist Final

- [ ] Backend deployado e funcionando
- [ ] Banco de dados configurado
- [ ] Migrações executadas
- [ ] Seeders executados
- [ ] APK gerado e testado
- [ ] URL da API atualizada
- [ ] HTTPS configurado
- [ ] Backup configurado
- [ ] Logs monitorados

## ✅ Entrega

A entrega deve conter:

1. ✅ Código-fonte completo (GitHub/zip)
2. ✅ Instruções de deploy (este arquivo)
3. ✅ APK funcional (arquivo .apk)
4. ✅ Credenciais de acesso
5. ✅ README com instruções

## 📧 Suporte

Para dúvidas: oficialsteffens@hotmail.com
