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

:smile: :heart: :thumbsup: :rocket: :star: :check: :warning: :x:`,

    math: `# Mathematical Expressions

## Inline Math

The quadratic formula is: $x = \\frac{-b \\pm \\sqrt{b^2 - 4ac}}{2a}$

## Block Math

The Pythagorean theorem states:

$$a^2 + b^2 = c^2$$

## Complex Equations

The Euler's identity:

$$e^{i\\pi} + 1 = 0$$

## Matrix

$$
\\begin{pmatrix}
a & b \\\\
c & d
\\end{pmatrix}
$$

## Summation

$$\\sum_{i=1}^{n} x_i = x_1 + x_2 + \\cdots + x_n$$

## Integration

$$\\int_{a}^{b} f(x) dx = F(b) - F(a)$$`,

    resume: `# Professional Resume Template

## John Doe
**Software Engineer** | john.doe@email.com | +1 (555) 123-4567

---

## Professional Summary
Experienced software engineer with 5+ years developing scalable web applications using modern technologies.

## Skills
- **Programming Languages**: JavaScript, Python, Java, C++
- **Frameworks**: React, Node.js, Django, Spring Boot
- **Databases**: PostgreSQL, MongoDB, Redis
- **Tools**: Git, Docker, AWS, Jenkins

## Work Experience

### Senior Software Engineer | Tech Corp | 2021-Present
- Led development of microservices architecture
- Mentored junior developers
- Improved system performance by 40%

### Software Engineer | Startup Inc | 2019-2021
- Developed RESTful APIs
- Implemented CI/CD pipelines
- Collaborated with cross-functional teams

## Education
**Bachelor of Science in Computer Science**  
University of Technology | 2015-2019

## Certifications
- AWS Certified Solutions Architect
- Google Cloud Professional Developer
- Certified Scrum Master (CSM)`,

    blog: `# My First Blog Post

*Published on August 26, 2024*

## Introduction

Welcome to my blog! Today I want to share my thoughts on modern web development and the tools that make it exciting.

## The Rise of Modern Frameworks

In recent years, we've seen an explosion of JavaScript frameworks. Each one promises to solve different problems:

### React
- **Pros**: Large ecosystem, great documentation
- **Cons**: Learning curve, frequent updates

### Vue.js
- **Pros**: Gentle learning curve, excellent documentation
- **Cons**: Smaller ecosystem compared to React

### Angular
- **Pros**: Full-featured, enterprise-ready
- **Cons**: Steep learning curve, opinionated

## Code Example

Here's a simple React component:

\`\`\`jsx
function Welcome({ name }) {
  return <h1>Hello, {name}!</h1>;
}
\`\`\`

## Conclusion

The choice of framework depends on your specific needs. Don't get caught up in the hype - choose what works best for your project.

---

*What's your favorite framework? Let me know in the comments!*`,

    documentation: `# API Documentation

## Overview
This API provides endpoints for managing user data and authentication.

## Base URL
\`https://api.example.com/v1\`

## Authentication
All requests require an API key in the header:
\`\`\`
Authorization: Bearer YOUR_API_KEY
\`\`\`

## Endpoints

### Get Users
\`\`\`http
GET /users
\`\`\`

**Response:**
\`\`\`json
{
  "users": [
    {
      "id": 1,
      "name": "John Doe",
      "email": "john@example.com"
    }
  ]
}
\`\`\`

### Create User
\`\`\`http
POST /users
Content-Type: application/json

{
  "name": "Jane Doe",
  "email": "jane@example.com"
}
\`\`\`

## Error Codes
| Code | Description |
|------|-------------|
| 400 | Bad Request |
| 401 | Unauthorized |
| 404 | Not Found |
| 500 | Internal Server Error |

## Rate Limiting
- 100 requests per minute
- 1000 requests per hour`,

    presentation: `# Presentation: Modern Web Development

---

## Slide 1: Introduction

### What We'll Cover
- Modern JavaScript features
- Frontend frameworks
- Backend technologies
- Deployment strategies

---

## Slide 2: JavaScript Evolution

### ES6+ Features
- **Arrow Functions**: \`const add = (a, b) => a + b\`
- **Destructuring**: \`const { name, age } = user\`
- **Template Literals**: \`Hello \${name}!\`
- **Async/Await**: Modern promise handling

---

## Slide 3: Frontend Frameworks

### Popular Choices
1. **React** - Facebook's library
2. **Vue** - Progressive framework
3. **Angular** - Google's platform

### Why Use Frameworks?
- Component reusability
- State management
- Performance optimization

---

## Slide 4: Backend Technologies

### Node.js Ecosystem
- Express.js for APIs
- MongoDB for data
- Redis for caching

### Alternative Stacks
- Python (Django/Flask)
- Ruby (Rails)
- Java (Spring)

---

## Slide 5: Deployment

### Modern Options
- **Vercel** - Frontend deployment
- **Netlify** - Static sites
- **Heroku** - Full-stack apps
- **AWS** - Enterprise solutions

---

## Thank You!

### Questions?
Contact: developer@example.com

*Slides available at: github.com/username/presentation*`,

    recipe: `# Grandma's Chocolate Chip Cookies

*Preparation time: 30 minutes | Cooking time: 12 minutes | Servings: 24 cookies*

## Ingredients

### Dry Ingredients
- 2 1/4 cups all-purpose flour
- 1 tsp baking soda
- 1 tsp salt
- 1 cup (2 sticks) butter, softened
- 3/4 cup granulated sugar
- 3/4 cup packed brown sugar

### Wet Ingredients
- 2 large eggs
- 2 tsp vanilla extract
- 2 cups chocolate chips

## Instructions

### Step 1: Preheat Oven
1. Preheat oven to **375°F (190°C)**
2. Line baking sheets with parchment paper

### Step 2: Mix Dry Ingredients
1. In a medium bowl, whisk together:
   - Flour
   - Baking soda
   - Salt

### Step 3: Cream Butter and Sugars
1. In a large bowl, beat butter until creamy
2. Add granulated and brown sugars
3. Beat until light and fluffy

### Step 4: Add Wet Ingredients
1. Beat in eggs one at a time
2. Stir in vanilla extract
3. Gradually mix in dry ingredients
4. Fold in chocolate chips

### Step 5: Bake
1. Drop rounded tablespoons onto baking sheets
2. Bake for **10-12 minutes** until golden brown
3. Cool on baking sheets for 2 minutes
4. Transfer to wire racks

## Tips
> 💡 **Pro tip**: For chewier cookies, refrigerate the dough for 24 hours before baking!

## Nutrition Facts
| Serving Size | Calories | Fat | Carbs | Protein |
|-------------|----------|-----|-------|---------|
| 1 cookie | 150 | 8g | 18g | 2g |

## Storage
Store in an airtight container at room temperature for up to **1 week**.

---

*Enjoy with a glass of cold milk! 🥛🍪*`,

    travel: `# Travel Guide: Paris, France

*Last updated: August 2024*

## 🗺️ Overview
Paris, the City of Light, offers an unforgettable blend of history, culture, and romance.

## 🏛️ Must-See Attractions

### Eiffel Tower
- **Location**: Champ de Mars
- **Best time**: Sunset for golden hour photos
- **Tip**: Book tickets online to avoid queues
- **Cost**: €26 for adults

### Louvre Museum
- **Highlights**: Mona Lisa, Venus de Milo
- **Opening hours**: 9 AM - 6 PM (closed Tuesdays)
- **Free entry**: First Sunday of each month

### Notre-Dame Cathedral
- **Status**: Currently under restoration
- **Architecture**: Gothic masterpiece
- **History**: Built between 1163-1345

## 🍽️ Food & Dining

### Traditional French Cuisine
1. **Croissants** - Best at local bakeries
2. **Escargots** - Try at L'Escargot Montorgueil
3. **Coq au Vin** - Classic French dish
4. **Macarons** - Ladurée is famous

### Budget Eats
- **Street crepes**: €3-5
- **Baguette sandwiches**: €4-6
- **Market food**: Fresh and affordable

## 🚇 Getting Around

### Public Transportation
- **Metro**: €1.90 per ticket
- **Bus**: Same ticket as metro
- **RER**: For airport and suburbs

### Walking
> 💡 **Pro tip**: Paris is best explored on foot! Most attractions are within walking distance.

## 🏨 Accommodation

### Budget Options
- **Hostels**: €25-40/night
- **Budget hotels**: €60-100/night

### Mid-Range
- **Boutique hotels**: €150-250/night
- **Airbnb**: €80-150/night

## 📸 Photo Spots
1. **Trocadéro** - Best Eiffel Tower view
2. **Montmartre** - Artistic neighborhood
3. **Seine River** - Romantic walks
4. **Champs-Élysées** - Famous avenue

## 💰 Budget Planning
| Category | Daily Budget |
|----------|-------------|
| Accommodation | €80-150 |
| Food | €30-60 |
| Transportation | €10-15 |
| Attractions | €20-40 |
| **Total** | **€140-265** |

---

*Bon voyage! 🇫🇷✨*`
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
