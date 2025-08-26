# 📋 Markdown Quick Reference Cheatsheet

## 📝 Text Formatting

| Element | Syntax | Example | Result |
|---------|--------|---------|--------|
| **Bold** | `**text**` | `**Hello**` | **Hello** |
| *Italic* | `*text*` | `*World*` | *World* |
| ~~Strikethrough~~ | `~~text~~` | `~~Old~~` | ~~Old~~ |
| `Inline Code` | `` `code` `` | `` `console.log()` `` | `console.log()` |
| <sub>Subscript</sub> | `<sub>text</sub>` | `<sub>H2O</sub>` | <sub>H2O</sub> |
| <sup>Superscript</sup> | `<sup>text</sup>` | `<sup>E=mc²</sup>` | <sup>E=mc²</sup> |

---

## 📚 Headings

```md
# Heading 1
## Heading 2
### Heading 3
#### Heading 4
##### Heading 5
###### Heading 6
```

---

## 📋 Lists

### Unordered Lists
```md
- Item 1
- Item 2
  - Nested item
- Item 3

* Alternative marker
* Another item
```

### Ordered Lists
```md
1. First item
2. Second item
3. Third item
   1. Nested item
   2. Another nested item
```

### Task Lists (GitHub Flavored)
```md
- [x] Completed task
- [ ] Pending task
- [ ] Another task
```

---

## 🔗 Links and Images

### Links
```md
[Link Text](https://example.com)
[Link with Title](https://example.com "Title")
[Internal Link](#section-name)
```

### Images
```md
![Alt Text](image.jpg)
![Alt Text](image.jpg "Title")
[![Linked Image](image.jpg)](https://example.com)
```

### Reference Links
```md
[Link Text][reference]
[reference]: https://example.com "Optional Title"
```

---

## 💻 Code

### Inline Code
```md
Use `console.log()` for debugging.
```

### Code Blocks
````md
```javascript
function hello() {
    console.log("Hello, World!");
}
```
````

### Syntax Highlighting
````md
```python
def greet(name):
    return f"Hello, {name}!"
```

```html
<div class="container">
    <h1>Hello World</h1>
</div>
```

```css
body {
    font-family: Arial, sans-serif;
}
```
````

---

## 📊 Tables

### Basic Table
```md
| Header 1 | Header 2 | Header 3 |
|----------|----------|----------|
| Cell 1   | Cell 2   | Cell 3   |
| Cell 4   | Cell 5   | Cell 6   |
```

### Aligned Table
```md
| Left     | Center   | Right    |
|:---------|:--------:|---------:|
| Text     | Text     | Text     |
| More     | More     | More     |
```

### Table with Emojis
```md
| Feature | Status | Priority |
|---------|--------|----------|
| Login   | ✅     | High     |
| Search  | 🚧     | Medium   |
| Export  | ❌     | Low      |
```

---

## 💬 Blockquotes

```md
> This is a blockquote.
> 
> It can span multiple lines.
> 
> > Nested blockquotes are also possible.
```

---

## 📏 Horizontal Rules

```md
---
***
___
```

---

## 🏷️ Escaping Characters

| Character | Escape | Example |
|-----------|--------|---------|
| `*` | `\*` | `\*not italic\*` |
| `_` | `\_` | `\_not italic\_` |
| `` ` `` | `\`` | `\`not code\`` |
| `[` | `\[` | `\[not link\]` |
| `]` | `\]` | `\[not link\]` |
| `(` | `\(` | `\(not link\)` |
| `)` | `\)` | `\(not link\)` |
| `#` | `\#` | `\#not heading` |
| `+` | `\+` | `\+not list` |
| `-` | `\-` | `\-not list` |
| `.` | `\.` | `\.not end` |
| `!` | `\!` | `\!not image` |

---

## 🎯 GitHub Flavored Markdown (GFM)

### Strikethrough
```md
~~This text is strikethrough~~
```

### Task Lists
```md
- [x] Completed task
- [ ] Pending task
- [ ] Another task
```

### Tables
```md
| Feature | Status |
|---------|--------|
| Login   | ✅     |
| Search  | 🚧     |
```

### Fenced Code Blocks
````md
```javascript
function example() {
    return "Hello World";
}
```
````

### Autolinks
```md
https://github.com
<user@example.com>
```

---

## 📝 Advanced Features

### Definition Lists (MultiMarkdown)
```md
Term 1
: Definition 1

Term 2
: Definition 2
```

### Footnotes
```md
Here's a sentence with a footnote[^1].

[^1]: This is the footnote.
```

### Abbreviations
```md
*[HTML]: HyperText Markup Language
*[CSS]: Cascading Style Sheets

The HTML and CSS are used for web development.
```

---

## 🎨 HTML in Markdown

### Basic HTML
```md
<strong>Bold text</strong>
<em>Italic text</em>
<code>Inline code</code>
```

### HTML Comments
```md
<!-- This is a comment -->
```

### HTML Tables
```md
<table>
<tr><th>Header</th></tr>
<tr><td>Cell</td></tr>
</table>
```

---

## 📱 Emojis

### Common Emojis
```md
:smile: :heart: :thumbsup: :rocket: :star: :check: :warning: :x:
```

### Unicode Emojis
```md
😀 ❤️ 👍 🚀 ⭐ ✅ ⚠️ ❌
```

---

## 🔧 Pandoc Extensions

### Math (LaTeX)
```md
Inline math: $E = mc^2$

Block math:
$$
\int_{-\infty}^{\infty} e^{-x^2} dx = \sqrt{\pi}
$$
```

### Citations
```md
Here's a citation [@smith2020].

@smith2020 Smith, J. (2020). Title. Journal.
```

---

## 📋 Best Practices

### ✅ Do's
- Use descriptive link text
- Keep line length under 80 characters
- Use consistent formatting
- Add alt text to images
- Use meaningful commit messages

### ❌ Don'ts
- Don't use HTML when Markdown will do
- Don't forget to escape special characters
- Don't use too many heading levels
- Don't mix different list markers
- Don't forget to close code blocks

---

## 🚀 Quick Tips

1. **Preview**: Use `Ctrl+Shift+V` in VS Code
2. **Extensions**: Install Markdown All in One
3. **Linting**: Use markdownlint for consistency
4. **Tables**: Use online table generators
5. **Images**: Optimize images before embedding

---

## 📚 Common Use Cases

### README Files
```md
# Project Name

Brief description

## Installation
```bash
npm install
```

## Usage
```javascript
const example = require('example');
```

## Contributing
Pull requests welcome!
```

### Documentation
```md
# API Reference

## GET /users

Returns a list of users.

### Parameters
| Name | Type | Required | Description |
|------|------|----------|-------------|
| page | number | No | Page number |

### Response
```json
{
  "users": []
}
```
```

### Blog Posts
```md
# My Blog Post

*Published on December 15, 2024*

## Introduction
Start with an engaging introduction...

## Main Content
Add your main content here...

## Conclusion
Wrap up your thoughts...

---
**Tags:** #markdown #blog #tutorial
```

---

*💡 This cheatsheet covers the most commonly used Markdown syntax. For more advanced features, refer to the full guide!*
