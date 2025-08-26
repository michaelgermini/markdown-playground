# 🤝 Guide de Contribution

Merci de votre intérêt pour contribuer au **Markdown Playground** ! Ce document vous guidera dans le processus de contribution.

## 📋 Table des Matières

- [Comment Contribuer](#comment-contribuer)
- [Structure du Projet](#structure-du-projet)
- [Standards de Code](#standards-de-code)
- [Processus de Pull Request](#processus-de-pull-request)
- [Signaler un Bug](#signaler-un-bug)
- [Proposer une Fonctionnalité](#proposer-une-fonctionnalité)

## 🚀 Comment Contribuer

### Prérequis

- Connaissance de base en HTML, CSS et JavaScript
- Git installé sur votre machine
- Un éditeur de code (VS Code recommandé)

### Installation Locale

1. **Fork le projet**
   ```bash
   # Cloner votre fork
   git clone https://github.com/votre-username/markdown-playground.git
   cd markdown-playground
   ```

2. **Ouvrir le projet**
   ```bash
   # Ouvrir index.html dans votre navigateur
   open index.html
   ```

3. **Créer une branche**
   ```bash
   git checkout -b feature/ma-nouvelle-fonctionnalite
   ```

## 📁 Structure du Projet

```
markdown-playground/
├── index.html          # Page principale
├── css/
│   └── styles.css      # Styles CSS
├── js/
│   └── app.js          # Logique JavaScript
├── assets/             # Ressources (images, etc.)
├── README.md           # Documentation
├── LICENSE             # Licence MIT
├── .gitignore          # Fichiers ignorés par Git
└── CONTRIBUTING.md     # Ce fichier
```

## 📝 Standards de Code

### HTML
- Utiliser une structure sémantique
- Inclure les attributs d'accessibilité (ARIA)
- Valider le HTML avec un validateur

### CSS
- Utiliser des noms de classes descriptifs
- Organiser le CSS par sections
- Commenter les parties complexes
- Utiliser des variables CSS quand c'est possible

### JavaScript
- Utiliser ES6+ quand c'est possible
- Commenter les fonctions avec JSDoc
- Gérer les erreurs proprement
- Utiliser des noms de variables/fonctions descriptifs

### Exemple de Commentaire JSDoc
```javascript
/**
 * Met à jour la preview en temps réel
 * @param {string} markdown - Le contenu Markdown à parser
 * @returns {void}
 */
function updatePreview(markdown) {
    // Code ici
}
```

## 🔄 Processus de Pull Request

### 1. Préparer votre Contribution

- Assurez-vous que votre code fonctionne
- Testez sur différents navigateurs
- Vérifiez que le design est responsive
- Ajoutez des tests si nécessaire

### 2. Créer la Pull Request

1. **Pousser vos changements**
   ```bash
   git add .
   git commit -m "feat: ajouter une nouvelle fonctionnalité"
   git push origin feature/ma-nouvelle-fonctionnalite
   ```

2. **Créer la PR sur GitHub**
   - Utilisez un titre descriptif
   - Décrivez les changements en détail
   - Mentionnez les issues liées

### 3. Template de Pull Request

```markdown
## 📝 Description
Brève description des changements apportés.

## 🔧 Type de Changement
- [ ] Bug fix
- [ ] Nouvelle fonctionnalité
- [ ] Amélioration de l'interface
- [ ] Documentation
- [ ] Autre

## 🧪 Tests
- [ ] Testé sur Chrome
- [ ] Testé sur Firefox
- [ ] Testé sur Safari
- [ ] Testé sur mobile

## 📸 Captures d'écran (si applicable)
Ajoutez des captures d'écran pour les changements visuels.

## ✅ Checklist
- [ ] Mon code suit les standards du projet
- [ ] J'ai testé mes changements
- [ ] J'ai mis à jour la documentation si nécessaire
- [ ] Mes changements ne génèrent pas de nouveaux warnings
```

## 🐛 Signaler un Bug

### Avant de Signaler

1. Vérifiez que le bug n'a pas déjà été signalé
2. Testez sur la dernière version
3. Essayez de reproduire le bug

### Template de Bug Report

```markdown
## 🐛 Description du Bug
Description claire et concise du bug.

## 🔄 Étapes pour Reproduire
1. Aller à '...'
2. Cliquer sur '...'
3. Faire défiler jusqu'à '...'
4. Voir l'erreur

## ✅ Comportement Attendu
Ce qui devrait se passer.

## ❌ Comportement Actuel
Ce qui se passe actuellement.

## 📱 Informations Système
- OS: [ex: Windows 10]
- Navigateur: [ex: Chrome 91.0]
- Version: [ex: 1.0.0]

## 📸 Captures d'écran
Ajoutez des captures d'écran si applicable.

## 📋 Informations Supplémentaires
Toute autre information pertinente.
```

## 💡 Proposer une Fonctionnalité

### Template de Feature Request

```markdown
## 💡 Description de la Fonctionnalité
Description claire de la fonctionnalité souhaitée.

## 🎯 Problème Résolu
Expliquez le problème que cette fonctionnalité résoudrait.

## 💭 Solutions Alternatives
Avez-vous considéré d'autres solutions ?

## 📋 Informations Supplémentaires
Captures d'écran, maquettes, etc.
```

## 🏷️ Types de Contributions

### 🐛 Bug Fixes
- Corriger des erreurs JavaScript
- Résoudre des problèmes de CSS
- Améliorer la compatibilité navigateur

### ✨ Nouvelles Fonctionnalités
- Ajouter de nouveaux exemples Markdown
- Implémenter de nouvelles options de thème
- Ajouter des raccourcis clavier

### 🎨 Améliorations UI/UX
- Améliorer le design responsive
- Ajouter des animations
- Optimiser l'accessibilité

### 📚 Documentation
- Améliorer le README
- Ajouter des commentaires de code
- Créer des guides d'utilisation

## 🎯 Priorités Actuelles

- [ ] Améliorer l'accessibilité
- [ ] Ajouter plus d'exemples Markdown
- [ ] Optimiser les performances
- [ ] Ajouter des tests automatisés
- [ ] Support pour plus de thèmes

## 📞 Besoin d'Aide ?

- Ouvrez une issue pour les questions générales
- Utilisez les discussions GitHub pour les débats
- Contactez les mainteneurs pour les questions urgentes

## 🙏 Remerciements

Merci à tous les contributeurs qui rendent ce projet meilleur !

---

**N'oubliez pas : Chaque contribution, même petite, est appréciée !** 🎉
