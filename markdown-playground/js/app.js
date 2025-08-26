// ===== CONFIGURATION =====
marked.setOptions({
    breaks: true,
    gfm: true
});

// ===== ÉLÉMENTS DOM =====
const editor = document.getElementById('editor');
const preview = document.getElementById('preview');
const themeSelector = document.getElementById('theme');
const fontSizeSelector = document.getElementById('font-size');

// ===== EXEMPLES MARKDOWN =====
const examples = {
    basic: `# Welcome to the Markdown Playground!

## Basic Formatting

This is **bold text** and this is *italic text*.

You can also use ~~strikethrough text~~.

## Lists

### Unordered List
- First item
- Second item
  - Sub-item
- Third item

### Ordered List
1. First item
2. Second item
3. Third item

## Blockquotes

> This is a blockquote. It's perfect for highlighting important information.

## Code

Inline code: \`console.log('Hello world!');\`

Code block:
\`\`\`javascript
function greet(name) {
    return 'Hello, ' + name + '!';
}
\`\`\``,

    tables: `# Tables in Markdown

## Basic Table

| Name | Age | City |
|------|-----|------|
| John | 25 | New York |
| Mary | 30 | London |
| Peter | 35 | Paris |

## Aligned Table

| Left | Center | Right |
|:-----|:------:|------:|
| Text | Text | Text |
| More | More | More |`,

    code: `# Code Examples

## JavaScript

\`\`\`javascript
function factorial(n) {
    if (n <= 1) return 1;
    return n * factorial(n - 1);
}

console.log(factorial(5)); // 120
\`\`\`

## Python

\`\`\`python
def fibonacci(n):
    """Calculate the nth Fibonacci number."""
    if n <= 1:
        return n
    return fibonacci(n-1) + fibonacci(n-2)

# Test the function
for i in range(10):
    print(f"F({i}) = {fibonacci(i)}")
\`\`\``,

    links: `# Links and Images

## External Links

- [Google](https://www.google.com) - Search engine
- [GitHub](https://github.com) - Code hosting platform
- [Stack Overflow](https://stackoverflow.com) - Q&A for developers

## Images

![Markdown Logo](https://markdown-here.com/img/icon256.png)

## Images with Links

[![GitHub](https://github.githubassets.com/images/modules/logos_page/GitHub-Mark.png)](https://github.com)`,

    lists: `# Lists in Markdown

## Unordered Lists

### Basic
- Apple
- Banana
- Orange

### With different markers
* Item 1
* Item 2
* Item 3

### Nested lists
- Fruits
  - Apple
  - Banana
  - Orange
- Vegetables
  - Carrot
  - Broccoli
  - Spinach

## Ordered Lists

### Basic
1. First item
2. Second item
3. Third item

### Nested
1. Main item
   1. Sub-item 1
   2. Sub-item 2
2. Another main item
   1. Another sub-item

## Task Lists (GitHub Flavored Markdown)

- [x] Completed task
- [ ] Pending task
- [x] Another completed task
- [ ] Another pending task`,

    github: `# GitHub Flavored Markdown (GFM)

## Task Lists

- [x] Basic functionality implemented
- [x] Documentation created
- [ ] ~~Unit tests~~ *(replaced by integration tests)*
- [ ] Performance optimization
- [ ] User interface

## Strikethrough Text

~~This text is strikethrough~~

## Automatic Links

https://github.com
<user@example.com>

## Code Blocks with Syntax Highlighting

\`\`\`javascript
function example() {
    return "Hello world";
}
\`\`\`

## Tables

| Feature | Status |
|---------|--------|
| Login | ✅ |
| Search | 🚧 |
| Export | ❌ |

## Emojis

:smile: :heart: :thumbsup: :rocket: :star: :check: :warning: :x:`
};

// ===== FONCTIONS PRINCIPALES =====

/**
 * Met à jour la preview en temps réel
 */
function updatePreview() {
    const markdown = editor.value;
    const html = marked.parse(markdown);
    preview.innerHTML = html;
    
    // Coloration syntaxique
    if (typeof Prism !== 'undefined') {
        Prism.highlightAllUnder(preview);
    }
}

/**
 * Met à jour les statistiques
 */
function updateStats() {
    const text = editor.value;
    const words = text.trim() ? text.trim().split(/\s+/).length : 0;
    const chars = text.length;
    const lines = text.split('\n').length;
    const headings = (text.match(/^#{1,6}\s/gm) || []).length;

    document.getElementById('word-count').textContent = words;
    document.getElementById('char-count').textContent = chars;
    document.getElementById('line-count').textContent = lines;
    document.getElementById('heading-count').textContent = headings;
}

/**
 * Charge un exemple Markdown
 * @param {string} type - Type d'exemple à charger
 */
function loadExample(type) {
    if (examples[type]) {
        editor.value = examples[type];
        updatePreview();
        updateStats();
        showNotification(`Exemple "${type}" chargé avec succès`, 'success');
    } else {
        showNotification(`Exemple "${type}" non trouvé`, 'error');
    }
}

/**
 * Efface le contenu de l'éditeur
 */
function clearEditor() {
    if (confirm('Êtes-vous sûr de vouloir effacer tout le contenu ?')) {
        editor.value = '';
        updatePreview();
        updateStats();
        showNotification('Contenu effacé', 'info');
    }
}

/**
 * Télécharge le contenu en fichier Markdown
 */
function downloadMarkdown() {
    const content = editor.value;
    if (!content) {
        showNotification('Aucun contenu à télécharger !', 'error');
        return;
    }
    
    const blob = new Blob([content], { type: 'text/markdown' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'document.md';
    a.click();
    URL.revokeObjectURL(url);
    showNotification('Fichier Markdown téléchargé !', 'success');
}

/**
 * Télécharge le contenu en fichier HTML
 */
function downloadHTML() {
    const markdown = editor.value;
    if (!markdown) {
        showNotification('Aucun contenu à télécharger !', 'error');
        return;
    }
    
    try {
        const html = marked.parse(markdown);
        const css = 'body{font-family:-apple-system,BlinkMacSystemFont,"Segoe UI",Roboto,sans-serif;line-height:1.6;max-width:800px;margin:0 auto;padding:20px;background:#f8f9fa;}.content{background:white;padding:30px;border-radius:10px;box-shadow:0 2px 10px rgba(0,0,0,0.1);}h1,h2,h3,h4,h5,h6{color:#2c3e50;}h1{border-bottom:3px solid #667eea;padding-bottom:10px;}h2{border-bottom:1px solid #ecf0f1;padding-bottom:5px;}code{background-color:#f8f9fa;padding:2px 4px;border-radius:3px;font-family:"Courier New",monospace;}pre{background-color:#2c3e50;color:#ecf0f1;padding:20px;border-radius:8px;overflow-x:auto;margin:20px 0;}pre code{background:none;padding:0;}blockquote{border-left:4px solid #667eea;margin:20px 0;padding-left:20px;color:#7f8c8d;font-style:italic;}table{border-collapse:collapse;width:100%;margin:20px 0;}th,td{border:1px solid #ddd;padding:12px;text-align:left;}th{background-color:#667eea;color:white;font-weight:bold;}tr:nth-child(even){background-color:#f8f9fa;}img{max-width:100%;height:auto;border-radius:5px;box-shadow:0 2px 5px rgba(0,0,0,0.1);}a{color:#667eea;text-decoration:none;}a:hover{text-decoration:underline;}.footer{text-align:center;margin-top:40px;color:#7f8c8d;font-size:0.9em;}';
        
        const fullHtml = '<!DOCTYPE html>' +
            '<html lang="en">' +
            '<head>' +
            '<meta charset="UTF-8">' +
            '<meta name="viewport" content="width=device-width, initial-scale=1.0">' +
            '<title>Document Markdown</title>' +
            '<link rel="stylesheet" href="https://cdn.jsdelivr.net/npm/prismjs@1/themes/prism-tomorrow.min.css">' +
            '<script src="https://cdn.jsdelivr.net/npm/prismjs@1/prism.min.js"></script>' +
            '<style>' + css + '</style>' +
            '</head>' +
            '<body>' +
            '<div class="content">' + html + '</div>' +
            '<div class="footer">' +
            'Generated with Markdown Playground - ' + new Date().toLocaleDateString() +
            '</div>' +
            '<script>' +
            'if (typeof Prism !== "undefined") { Prism.highlightAll(); }' +
            '</script>' +
            '</body>' +
            '</html>';
        
        const blob = new Blob([fullHtml], { type: 'text/html' });
        const url = URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = 'document.html';
        a.click();
        URL.revokeObjectURL(url);
        showNotification('Fichier HTML téléchargé !', 'success');
        
    } catch (error) {
        console.error('Erreur lors du téléchargement HTML:', error);
        showNotification('Erreur lors du téléchargement', 'error');
    }
}

/**
 * Change le thème de l'application
 */
function changeTheme() {
    const theme = themeSelector.value;
    document.body.className = theme === 'dark' ? 'theme-dark' : '';
    showNotification(`Thème ${theme} activé`, 'info');
}

/**
 * Change la taille de la police
 */
function changeFontSize() {
    const size = fontSizeSelector.value;
    editor.style.fontSize = size + 'px';
    showNotification(`Taille de police: ${size}px`, 'info');
}

/**
 * Affiche une notification
 * @param {string} message - Message à afficher
 * @param {string} type - Type de notification (success, error, info)
 */
function showNotification(message, type = 'info') {
    const notification = document.createElement('div');
    notification.className = `notification notification-${type}`;
    notification.textContent = message;
    notification.setAttribute('role', 'alert');
    
    document.body.appendChild(notification);
    
    setTimeout(() => {
        notification.style.animation = 'slideOut 0.3s ease';
        setTimeout(() => {
            if (document.body.contains(notification)) {
                document.body.removeChild(notification);
            }
        }, 300);
    }, 3000);
}

/**
 * Valide le contenu Markdown
 */
function validateMarkdown() {
    const content = editor.value;
    const errors = [];
    const warnings = [];

    // Vérifier les liens cassés
    const linkRegex = /\[([^\]]+)\]\(([^)]+)\)/g;
    let match;
    while ((match = linkRegex.exec(content)) !== null) {
        const url = match[2];
        if (!url.startsWith('http') && !url.startsWith('mailto:') && !url.startsWith('#')) {
            warnings.push(`Lien potentiellement cassé: ${match[1]} -> ${url}`);
        }
    }

    // Vérifier la structure des titres
    const lines = content.split('\n');
    let previousLevel = 0;
    for (let i = 0; i < lines.length; i++) {
        const line = lines[i];
        const headingMatch = line.match(/^(#{1,6})\s/);
        if (headingMatch) {
            const level = headingMatch[1].length;
            if (level > previousLevel + 1) {
                warnings.push(`Niveau de titre sauté à la ligne ${i + 1}: ${line.trim()}`);
            }
            previousLevel = level;
        }
    }

    // Afficher les résultats
    if (errors.length === 0 && warnings.length === 0) {
        showNotification('Validation Markdown réussie !', 'success');
    } else {
        const message = `Validation: ${errors.length} erreurs, ${warnings.length} avertissements`;
        showNotification(message, warnings.length > 0 ? 'error' : 'error');
        console.log('Détails de validation:', { errors, warnings });
    }
}

// ===== ÉVÉNEMENTS =====

// Mise à jour en temps réel
editor.addEventListener('input', () => {
    updatePreview();
    updateStats();
});

// Changement de thème
themeSelector.addEventListener('change', changeTheme);

// Changement de taille de police
fontSizeSelector.addEventListener('change', changeFontSize);

// Raccourcis clavier
editor.addEventListener('keydown', (e) => {
    if (e.ctrlKey || e.metaKey) {
        switch(e.key) {
            case 's':
                e.preventDefault();
                downloadMarkdown();
                break;
            case 'b':
                e.preventDefault();
                insertAtCursor('**bold text**');
                break;
            case 'i':
                e.preventDefault();
                insertAtCursor('*italic text*');
                break;
            case 'k':
                e.preventDefault();
                insertAtCursor('[link text](url)');
                break;
        }
    }
});

/**
 * Insère du texte à la position du curseur
 * @param {string} text - Texte à insérer
 */
function insertAtCursor(text) {
    const start = editor.selectionStart;
    const end = editor.selectionEnd;
    const selectedText = editor.value.substring(start, end);
    
    if (selectedText) {
        editor.value = editor.value.substring(0, start) + text.replace('text', selectedText) + editor.value.substring(end);
    } else {
        editor.value = editor.value.substring(0, start) + text + editor.value.substring(end);
    }
    
    editor.setSelectionRange(start + text.length, start + text.length);
    editor.focus();
    updatePreview();
    updateStats();
}

// ===== INITIALISATION =====
document.addEventListener('DOMContentLoaded', () => {
    // Charger l'exemple de base
    loadExample('basic');
    
    // Focus sur l'éditeur
    editor.focus();
    
    console.log('Markdown Playground initialisé avec succès !');
});
