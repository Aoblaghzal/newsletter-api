# 🚀 Déploiement via GitHub + Vercel

## Étape 1 : Créer un Repository GitHub

### 1. Aller sur GitHub
- Allez sur [github.com](https://github.com)
- Connectez-vous ou créez un compte

### 2. Créer un nouveau repository
- Cliquez le bouton vert "New" ou "+" → "New repository"
- **Repository name**: `newsletter-api`
- **Description**: `API serverless pour newsletter avec Resend`
- **Public** (gratuit)
- **Ne pas** initialiser avec README (nous avons déjà les fichiers)
- Cliquez "Create repository"

### 3. Uploader les fichiers
GitHub vous montrera des instructions. Utilisez ces commandes :

```bash
# Dans le dossier newsletter-api
git init
git add .
git commit -m "Initial commit: Newsletter API with Resend"
git branch -M main
git remote add origin https://github.com/VOTRE_USERNAME/newsletter-api.git
git push -u origin main
```

## Étape 2 : Déployer sur Vercel

### 1. Retourner sur Vercel
- Allez sur [vercel.com](https://vercel.com)
- Connectez-vous

### 2. Importer depuis GitHub
- Cliquez "New Project"
- Dans la section "Import Git Repository"
- Cliquez "Continue with GitHub"
- Sélectionnez votre repository `newsletter-api`
- Cliquez "Import"

### 3. Configurer le projet
- **Project Name**: `newsletter-api` (ou laissez le nom par défaut)
- **Framework Preset**: `Node.js`
- **Root Directory**: `./` (laissez vide)
- Cliquez "Deploy"

### 4. Configurer les variables d'environnement
Une fois déployé :
1. Dans votre projet Vercel, allez dans "Settings"
2. Cliquez "Environment Variables"
3. Ajoutez :
   - **Name**: `RESEND_API_KEY`
   - **Value**: `re_D1fTtNvC_AdMCe8rqCNxvY2r7LVjzzHUV`
   - **Environment**: ✅ Production, ✅ Preview, ✅ Development
4. Cliquez "Save"

### 5. Redéployer
- Vercel redéploiera automatiquement
- Votre API sera disponible à : `https://votre-projet.vercel.app/api/newsletter`

## Étape 3 : Tester

1. Ouvrez `test-api.html` dans votre navigateur
2. Entrez l'URL de votre API
3. Testez avec un email
4. Vérifiez que vous recevez l'email de confirmation

## Étape 4 : Configurer le projet HTML

Modifiez `ayoub/config.js` :
```javascript
window.NEWSLETTER_ENDPOINT_URL = "https://votre-projet.vercel.app/api/newsletter";
```
