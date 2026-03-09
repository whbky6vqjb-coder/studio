
# Repo-lens.com - Guide de Déploiement VPS

Ce guide explique comment auto-héberger l'application sur votre propre serveur (VPS) en mars 2026.

## 1. Prérequis
- Node.js 18 ou supérieur
- NPM ou Yarn
- Un compte Firebase (pour Firestore et Auth)
- Une clé d'API Google AI (pour Gemini 2.0 Flash via Genkit)

## 2. Configuration de l'environnement
Créez un fichier `.env` à la racine de votre projet sur le VPS :

```env
# Google AI API Key (Gemini 2.0 Flash)
GOOGLE_GENAI_API_KEY=votre_cle_api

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
```bash
# Installer PM2 globalement si besoin
npm install -g pm2

# Lancer l'application
pm2 start npm --name "repo-lens" -- start
```

## 5. Architecture
- **IA** : Appels API via Genkit vers Gemini 2.0 Flash (standard 2026).
- **Frontend/Backend** : Next.js 15+ hébergé sur votre infrastructure.
- **Base de données/Auth** : Gérés par Firebase.
