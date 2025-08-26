# 🚀 Guide de Déploiement

Ce guide vous explique comment déployer le **Markdown Playground** sur différentes plateformes.

## 📋 Table des Matières

- [GitHub Pages](#github-pages)
- [Netlify](#netlify)
- [Vercel](#vercel)
- [Serveur Local](#serveur-local)
- [Docker](#docker)

## 🌐 GitHub Pages

### Déploiement Automatique

1. **Fork le repository** sur GitHub
2. **Activer GitHub Pages** :
   - Aller dans Settings > Pages
   - Source : Deploy from a branch
   - Branch : `gh-pages` ou `main`
   - Folder : `/ (root)` ou `/markdown-playground`

3. **Le déploiement se fait automatiquement** via GitHub Actions

### Déploiement Manuel

```bash
# Cloner le repository
git clone https://github.com/username/markdown-playground.git
cd markdown-playground

# Créer la branche gh-pages
git checkout -b gh-pages

# Copier les fichiers de build
cp -r markdown-playground/* .

# Commiter et pousser
git add .
git commit -m "Deploy to GitHub Pages"
git push origin gh-pages
```

## ☁️ Netlify

### Déploiement via Git

1. **Connecter le repository** sur Netlify
2. **Configuration** :
   - Build command : `echo "No build needed"`
   - Publish directory : `markdown-playground`
   - Base directory : `/`

### Déploiement Manuel

```bash
# Installer Netlify CLI
npm install -g netlify-cli

# Déployer
netlify deploy --dir=markdown-playground --prod
```

## ⚡ Vercel

### Déploiement via Git

1. **Importer le projet** sur Vercel
2. **Configuration** :
   - Framework Preset : Other
   - Root Directory : `markdown-playground`
   - Build Command : `echo "No build needed"`
   - Output Directory : `.`

### Déploiement Manuel

```bash
# Installer Vercel CLI
npm install -g vercel

# Déployer
vercel markdown-playground --prod
```

## 🖥️ Serveur Local

### Python

```bash
# Python 3
cd markdown-playground
python -m http.server 8000

# Python 2
cd markdown-playground
python -m SimpleHTTPServer 8000
```

### Node.js

```bash
# Installer http-server
npm install -g http-server

# Démarrer le serveur
cd markdown-playground
http-server -p 8000 -o
```

### PHP

```bash
cd markdown-playground
php -S localhost:8000
```

### Ruby

```bash
cd markdown-playground
ruby -run -e httpd . -p 8000
```

## 🐳 Docker

### Dockerfile

```dockerfile
FROM nginx:alpine

COPY markdown-playground /usr/share/nginx/html

EXPOSE 80

CMD ["nginx", "-g", "daemon off;"]
```

### Déploiement Docker

```bash
# Construire l'image
docker build -t markdown-playground .

# Lancer le conteneur
docker run -p 80:80 markdown-playground
```

### Docker Compose

```yaml
version: '3.8'
services:
  markdown-playground:
    build: .
    ports:
      - "80:80"
    restart: unless-stopped
```

## 🔧 Configuration Avancée

### Variables d'Environnement

```bash
# Production
NODE_ENV=production
BASE_URL=https://your-domain.com

# Développement
NODE_ENV=development
BASE_URL=http://localhost:8000
```

### Headers de Sécurité

```nginx
# Nginx configuration
add_header X-Frame-Options "SAMEORIGIN";
add_header X-Content-Type-Options "nosniff";
add_header X-XSS-Protection "1; mode=block";
add_header Referrer-Policy "strict-origin-when-cross-origin";
```

### Cache et Performance

```nginx
# Cache statique
location ~* \.(css|js|png|jpg|jpeg|gif|ico|svg)$ {
    expires 1y;
    add_header Cache-Control "public, immutable";
}
```

## 📊 Monitoring

### Google Analytics

```html
<!-- Ajouter dans index.html -->
<script async src="https://www.googletagmanager.com/gtag/js?id=GA_MEASUREMENT_ID"></script>
<script>
  window.dataLayer = window.dataLayer || [];
  function gtag(){dataLayer.push(arguments);}
  gtag('js', new Date());
  gtag('config', 'GA_MEASUREMENT_ID');
</script>
```

### Sentry (Gestion d'Erreurs)

```html
<!-- Ajouter dans index.html -->
<script src="https://browser.sentry-cdn.com/7.x.x/bundle.min.js"></script>
<script>
  Sentry.init({
    dsn: "YOUR_SENTRY_DSN",
    environment: "production"
  });
</script>
```

## 🔒 Sécurité

### HTTPS

- **GitHub Pages** : HTTPS automatique
- **Netlify** : HTTPS automatique
- **Vercel** : HTTPS automatique
- **Serveur local** : Configurer SSL/TLS

### Headers de Sécurité

```html
<!-- Ajouter dans index.html -->
<meta http-equiv="Content-Security-Policy" content="default-src 'self'; script-src 'self' 'unsafe-inline' https://cdn.jsdelivr.net; style-src 'self' 'unsafe-inline' https://cdn.jsdelivr.net;">
```

## 📱 PWA (Progressive Web App)

### Manifest

```json
{
  "name": "Markdown Playground",
  "short_name": "MD Playground",
  "description": "Interactive Markdown editor",
  "start_url": "/",
  "display": "standalone",
  "background_color": "#667eea",
  "theme_color": "#667eea",
  "icons": [
    {
      "src": "icon-192.png",
      "sizes": "192x192",
      "type": "image/png"
    }
  ]
}
```

### Service Worker

```javascript
// sw.js
self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open('v1').then((cache) => {
      return cache.addAll([
        '/',
        '/index.html',
        '/css/styles.css',
        '/js/app.js'
      ]);
    })
  );
});
```

## 🚀 Checklist de Déploiement

- [ ] ✅ Tests passent
- [ ] ✅ Build réussi
- [ ] ✅ Variables d'environnement configurées
- [ ] ✅ HTTPS activé
- [ ] ✅ Headers de sécurité configurés
- [ ] ✅ Monitoring configuré
- [ ] ✅ Backup configuré
- [ ] ✅ Documentation mise à jour

## 📞 Support

Pour toute question sur le déploiement :
- Ouvrez une issue sur GitHub
- Consultez la documentation de la plateforme
- Contactez l'équipe de maintenance

---

**Bon déploiement ! 🚀**
