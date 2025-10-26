# 📱 Como Gerar o APK do Android

Este guia explica passo a passo como gerar o arquivo APK para Android.

## 🚀 Método Rápido: EAS Build (Recomendado)

### Passo 1: Instalar EAS CLI

```bash
npm install -g eas-cli
```

### Passo 2: Login na Conta Expo

```bash
eas login
```

Se não tiver conta, crie em: https://expo.dev

### Passo 3: Configurar o Projeto

```bash
cd frontend
eas build:configure
```

Isso criará o arquivo `eas.json`.

### Passo 4: Gerar o APK

```bash
# APK de desenvolvimento
eas build --platform android --profile preview

# Ou APK de produção
eas build --platform android --profile production
```

### Passo 5: Aguardar e Baixar

- Aguarde alguns minutos (build na nuvem)
- Você receberá um link para download
- Baixe o arquivo `.apk`
- Instale no dispositivo Android

## 🔧 Método Alternativo: Build Local

### Pré-requisitos:

- Android Studio instalado
- Java JDK 17+
- Android SDK

### Passo 1: Configurar Android Studio

```bash
cd frontend

# Gerar projeto Android nativo
npx expo prebuild --platform android
```

### Passo 2: Abrir no Android Studio

1. Abra o Android Studio
2. File > Open > `frontend/android`
3. Aguarde sincronização

### Passo 3: Gerar o APK

1. **Build > Generate Signed Bundle / APK**
2. Selecione **APK**
3. Clique **Create new...** para criar uma keystore (ou use existente)
4. Preencha os dados:
   - Alias: `tabsinfo`
   - Password: (escolha uma senha)
   - Valid for: 25 years
5. Clique **Next**
6. Selecione **release**
7. Clique **Finish**

O APK estará em: `frontend/android/app/release/app-release.apk`

## 📱 Instalar o APK

### Em Dispositivo:

1. Transfira o APK para o dispositivo
2. Ative "Permitir instalação de fontes desconhecidas"
3. Toque no arquivo APK
4. Siga as instruções

### Via ADB:

```bash
adb install app-release.apk
```

## ⚠️ Importante: Atualizar URL da API

Antes de gerar o APK de produção, atualize a URL da API:

**Arquivo:** `frontend/services/api.ts`

```typescript
export const api = axios.create({
  baseURL: "https://seu-dominio.com/api", // Altere para sua URL de produção
  headers: {
    Accept: "application/json",
    "Content-Type": "application/json",
  },
});
```

## 📋 Configuração do app.json

Edite `frontend/app.json`:

```json
{
  "expo": {
    "name": "Tabs Info",
    "slug": "tabs-info",
    "version": "1.0.0",
    "orientation": "portrait",
    "icon": "./assets/icon.png",
    "userInterfaceStyle": "light",
    "splash": {
      "image": "./assets/splash.png",
      "resizeMode": "contain",
      "backgroundColor": "#ffffff"
    },
    "assetBundlePatterns": ["**/*"],
    "ios": {
      "supportsTablet": true
    },
    "android": {
      "adaptiveIcon": {
        "foregroundImage": "./assets/adaptive-icon.png",
        "backgroundColor": "#ffffff"
      },
      "package": "com.tabsinfo.app"
    },
    "web": {
      "favicon": "./assets/favicon.png"
    }
  }
}
```

## 🎯 Teste o APK

Após gerar, teste:

1. Instale o APK
2. Abra o aplicativo
3. Faça login
4. Teste todas as funcionalidades:
   - Listar usuários
   - Criar usuário
   - Editar usuário
   - Deletar usuário
   - Scroll infinito
   - Logout

## 🐛 Troubleshooting

### Erro: "Unable to resolve module"

```bash
cd frontend
rm -rf node_modules
npm install
npx expo start -c
```

### Erro: "Build failed"

```bash
# Limpe o cache
eas build:clear-cache
# Tente novamente
eas build --platform android
```

### Erro de permissão

- Verifique se tem conta Expo
- Verifique internet estável
- Aguarde mais tempo (build pode demorar)

## ✅ Checklist Final

- [ ] URL da API atualizada
- [ ] Build gerado com sucesso
- [ ] APK baixado
- [ ] APK instalado no dispositivo
- [ ] Login funcionando
- [ ] CRUD de usuários funcionando
- [ ] APK pronto para entrega

## 📦 Entrega do APK

O arquivo APK geralmente tem formato:

- `app-release.apk` (local)
- Ou link de download do EAS

Após gerar, coloque o APK na pasta raiz do projeto para entrega.

## 🎉 Pronto!

Seu APK está pronto para uso em dispositivos Android!
