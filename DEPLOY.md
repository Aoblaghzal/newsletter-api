# 🚀 Déploiement Simplifié sur Vercel

## Option 1 : Déploiement via Interface Web (Recommandé)

### 1. Préparer le projet
- Créez un nouveau repository GitHub avec les fichiers du dossier `newsletter-api`
- Ou utilisez directement les fichiers locaux

### 2. Déployer sur Vercel
1. Allez sur [vercel.com](https://vercel.com) et connectez-vous
2. Cliquez "New Project"
3. Importez votre repository GitHub ou faites un "Upload" des fichiers
4. Cliquez "Deploy"

### 3. Configurer les variables d'environnement
1. Dans votre projet Vercel, allez dans "Settings" → "Environment Variables"
2. Ajoutez :
   - **Name**: `RESEND_API_KEY`
   - **Value**: `re_D1fTtNvC_AdMCe8rqCNxvY2r7LVjzzHUV`
   - **Environment**: Production, Preview, Development
3. Cliquez "Save"

### 4. Redéployer
- Vercel redéploiera automatiquement avec la nouvelle variable

### 5. Récupérer l'URL
- L'URL sera : `https://votre-projet.vercel.app/api/newsletter`

## Option 2 : Déploiement via CLI (Alternative)

```bash
# Dans le dossier newsletter-api
npx vercel login
npx vercel env add RESEND_API_KEY
# Entrez: re_D1fTtNvC_AdMCe8rqCNxvY2r7LVjzzHUV
npx vercel --prod
```

## Test de l'API

Une fois déployé, testez avec :
```bash
curl -X POST https://votre-projet.vercel.app/api/newsletter \
  -H "Content-Type: application/json" \
  -d '{"email":"test@example.com"}'
```
