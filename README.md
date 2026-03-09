# Repo-lens.com - Guide de Déploiement VPS

Ce guide explique comment auto-héberger l'application sur votre propre serveur (VPS).

## 1. Prérequis
- Node.js 18 ou supérieur
- NPM ou Yarn
- Un compte Firebase (pour Firestore et Auth)
- Un compte AWS (pour Claude 4.6 Opus via Bedrock)

## 2. Configuration de l'environnement
Créez un fichier `.env` à la racine de votre projet sur le VPS :

```env
# AWS Bedrock
AWS_REGION=votre-region
AWS_ACCESS_KEY_ID=votre-access-key
AWS_SECRET_ACCESS_KEY=votre-secret-key

# Firebase (Copiez les valeurs depuis votre console Firebase)
NEXT_PUBLIC_FIREBASE_API_KEY=...
NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN=...
NEXT_PUBLIC_FIREBASE_PROJECT_ID=...
NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET=...
NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID=...
NEXT_PUBLIC_FIREBASE_APP_ID=...
```

## 3. Installation et Build
```bash
# Installer les dépendances
npm install

# Générer le build de production
npm run build
```

## 4. Lancement avec PM2
Il est recommandé d'utiliser PM2 pour garder l'application active en arrière-plan :
```bash
# Installer PM2 globalement si besoin
npm install -g pm2

# Lancer l'application
pm2 start npm --name "repo-lens" -- start
```

## 5. Configuration Nginx (Reverse Proxy)
Configurez Nginx pour rediriger le trafic vers le port 3000 de Next.js :
```nginx
server {
    listen 80;
    server_name votre-domaine.com;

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

## Architecture
- **Frontend/Backend** : Hébergé sur votre VPS via Next.js.
- **Base de données/Auth** : Restent gérés par Firebase (Cloud).
- **IA** : Appels API vers AWS Bedrock pour Claude 4.6 Opus.
