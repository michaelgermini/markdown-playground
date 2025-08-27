# 🎮 Markdown Playground

Un éditeur Markdown interactif et moderne pour tester et expérimenter avec la syntaxe Markdown.

## ✨ Fonctionnalités

- **Éditeur en temps réel** avec preview instantanée
- **20 exemples prêts à l'emploi** (Basic, Tables, Code, Links, Lists, GitHub GFM, Math, Resume, Blog, API Docs, Presentation, Recipe, Travel Guide, Meeting Notes, Newsletter, Portfolio, Tutorial, Changelog)
- **Thèmes** : Mode clair et sombre
- **Taille de police** ajustable
- **Statistiques en temps réel** (mots, caractères, lignes, titres)
- **Téléchargement** en format Markdown (.md) et HTML (.html)
- **Validation Markdown** avec détection d'erreurs
- **Coloration syntaxique** avec Prism.js
- **Design responsive** pour mobile et desktop
- **Raccourcis clavier** (Ctrl+S, Ctrl+B, Ctrl+I, Ctrl+K)

## 🚀 Installation

1. Clonez ou téléchargez ce projet
2. Ouvrez `index.html` dans votre navigateur
3. C'est tout ! Aucune installation requise

## 📁 Structure du Projet

```
markdown-playground/
├── index.html          # Page principale
├── css/
│   └── styles.css      # Styles CSS
├── js/
│   └── app.js          # Logique JavaScript
├── assets/             # Ressources (images, etc.)
└── README.md           # Documentation
```

## 🎯 Utilisation

### Interface
- **Éditeur** : Zone de saisie pour votre Markdown
- **Preview** : Aperçu en temps réel du rendu
- **Exemples** : Boutons pour charger des exemples prêts à l'emploi
- **Contrôles** : Thème et taille de police
- **Statistiques** : Métriques en temps réel

### Raccourcis Clavier
- `Ctrl+S` : Télécharger en Markdown
- `Ctrl+B` : Insérer du texte en gras
- `Ctrl+I` : Insérer du texte en italique
- `Ctrl+K` : Insérer un lien

### Exemples Disponibles
1. **Basic Formatting** : Titres, gras, italique, listes
2. **Tables** : Tableaux simples et alignés
3. **Code Blocks** : Blocs de code avec coloration syntaxique
4. **Links & Images** : Liens et images
5. **Lists** : Listes ordonnées, non ordonnées et de tâches
6. **GitHub GFM** : Extensions GitHub Flavored Markdown
7. **Math Equations** : Expressions mathématiques (LaTeX)
8. **Resume Template** : Template de CV professionnel
9. **Blog Post** : Article de blog avec structure
10. **API Docs** : Documentation d'API complète
11. **Presentation** : Slides de présentation
12. **Recipe** : Recette de cuisine avec instructions
13. **Travel Guide** : Guide de voyage détaillé
14. **Meeting Notes** : Notes de réunion avec action items
15. **Newsletter** : Newsletter technique avec sections variées
16. **Portfolio** : Portfolio développeur professionnel
17. **Tutorial** : Tutoriel complet avec code et explications
18. **Changelog** : Changelog détaillé avec versions

## 🛠️ Technologies Utilisées

- **HTML5** : Structure sémantique
- **CSS3** : Styles modernes avec Grid et Flexbox
- **JavaScript ES6+** : Logique interactive
- **Marked.js** : Parser Markdown
- **Prism.js** : Coloration syntaxique
- **CDN** : Bibliothèques externes

## 🎨 Personnalisation

### Ajouter un Nouvel Exemple
Dans `js/app.js`, ajoutez un nouvel exemple dans l'objet `examples` :

```javascript
const examples = {
    // ... exemples existants
    monExemple: `# Mon Nouvel Exemple

## Contenu personnalisé

Voici mon contenu Markdown...`
};
```

### Modifier les Styles
Éditez `css/styles.css` pour personnaliser l'apparence :

```css
/* Changer les couleurs principales */
:root {
    --primary-color: #667eea;
    --secondary-color: #764ba2;
}
```

## 📱 Responsive Design

Le playground s'adapte automatiquement aux différentes tailles d'écran :
- **Desktop** : Layout en 2 colonnes
- **Tablet** : Layout adaptatif
- **Mobile** : Layout en 1 colonne

## 🔧 Développement

### Structure Modulaire
- **HTML** : Structure et contenu
- **CSS** : Présentation et animations
- **JavaScript** : Logique et interactions

### Bonnes Pratiques
- Code commenté et documenté
- Fonctions modulaires
- Gestion d'erreurs robuste
- Accessibilité (ARIA, navigation clavier)

## 🐛 Dépannage

### Problèmes Courants

1. **Preview ne se met pas à jour**
   - Vérifiez que Marked.js est chargé
   - Ouvrez la console pour voir les erreurs

2. **Coloration syntaxique ne fonctionne pas**
   - Vérifiez que Prism.js est chargé
   - Assurez-vous que les langages sont supportés

3. **Téléchargement ne fonctionne pas**
   - Vérifiez les permissions du navigateur
   - Testez avec un autre navigateur

## 📄 Licence

Ce projet est open source et disponible sous licence MIT.

## 🤝 Contribution

Les contributions sont les bienvenues ! N'hésitez pas à :
- Signaler des bugs
- Proposer des améliorations
- Ajouter de nouvelles fonctionnalités

## 📞 Support

Pour toute question ou problème :
1. Consultez la documentation
2. Vérifiez les issues existantes
3. Créez une nouvelle issue si nécessaire

---

**Développé avec ❤️ pour la communauté Markdown**
