# Repo-lens.com - Guide de Déploiement VPS (Mars 2026)

Ce guide explique comment auto-héberger l'application sur votre propre serveur (VPS).

## 1. Prérequis
- Node.js 22+ (Standard 2026)
- Un compte Firebase (Firestore & Auth)
- Une clé d'API Google AI (pour Gemini 2.0 Flash via Genkit)

## 2. Configuration de l'environnement
Créez un fichier `.env` à la racine de votre projet sur le VPS :

```env
# Google AI API Key
GOOGLE_GENAI_API_KEY=votre_cle_api_gemini

# Firebase (Copiez les valeurs depuis votre console Firebase)
NEXT_PUBLIC_FIREBASE_API_KEY=...
NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN=...
NEXT_PUBLIC_FIREBASE_PROJECT_ID=...
NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET=...
NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID=...
NEXT_PUBLIC_FIREBASE_APP_ID=...
```

## 3. Installation et Lancement
```bash
# Installer les dépendances
npm install

# Build de production
npm run build

# Lancement avec PM2
npm install -g pm2
pm2 start npm --name "repo-lens" -- start
```

## 4. Architecture
- **IA** : Gemini 2.0 Flash via Genkit.
- **Backend/Frontend** : Next.js 15+ hébergé sur votre VPS.
- **Base de données** : Firestore (Firebase).
