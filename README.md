# Newsletter API avec Resend

API serverless pour gérer les inscriptions à la newsletter en utilisant Resend.

## Déploiement sur Vercel

### 1. Installer Vercel CLI
```bash
npm install -g vercel
```

### 2. Se connecter à Vercel
```bash
vercel login
```

### 3. Configurer les variables d'environnement
```bash
vercel env add RESEND_API_KEY
# Entrez votre clé API: re_D1fTtNvC_AdMCe8rqCNxvY2r7LVjzzHUV
```

### 4. Déployer
```bash
vercel --prod
```

### 5. Récupérer l'URL de l'API
L'URL sera quelque chose comme: `https://votre-projet.vercel.app/api/newsletter`

## Configuration dans le projet HTML

Une fois déployé, mettez à jour `ayoub/config.js`:

```javascript
window.NEWSLETTER_ENDPOINT_URL = "https://votre-projet.vercel.app/api/newsletter";
```

## Test

L'API accepte les requêtes POST avec:
```json
{
  "email": "test@example.com",
  "source": "blogger-site"
}
```

Et renvoie:
```json
{
  "success": true,
  "message": "Confirmation email sent successfully",
  "email": "test@example.com",
  "id": "email-id-from-resend"
}
```
