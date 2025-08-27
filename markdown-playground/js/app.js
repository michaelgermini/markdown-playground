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

*Bon voyage! 🇫🇷✨*`,

    meeting: `# Meeting Notes: Project Kickoff

**Date**: August 26, 2024  
**Time**: 2:00 PM - 3:30 PM  
**Location**: Conference Room A / Zoom  
**Attendees**: John (PM), Sarah (Dev), Mike (Design), Lisa (QA)

---

## 📋 Agenda

### 1. Project Overview (15 min)
- [x] Review project scope
- [x] Define success metrics
- [x] Timeline discussion

### 2. Technical Architecture (20 min)
- [x] Frontend framework selection
- [x] Backend API design
- [x] Database schema review

### 3. Design System (15 min)
- [x] UI/UX guidelines
- [x] Component library
- [x] Brand consistency

### 4. Next Steps (10 min)
- [ ] Assign tasks
- [ ] Set milestones
- [ ] Schedule follow-up

---

## 💡 Key Decisions

### Frontend Framework
- **Decision**: React with TypeScript
- **Reason**: Team expertise, strong ecosystem
- **Alternatives considered**: Vue.js, Angular

### Database Choice
- **Decision**: PostgreSQL
- **Reason**: ACID compliance, JSON support
- **Alternatives considered**: MongoDB, MySQL

---

## 🎯 Action Items

| Task | Owner | Due Date | Priority |
|------|-------|----------|----------|
| Set up development environment | Sarah | Aug 28 | High |
| Create design mockups | Mike | Aug 30 | High |
| Define API endpoints | John | Aug 29 | Medium |
| Set up CI/CD pipeline | Sarah | Sep 2 | Medium |

---

## 📝 Notes

> **John**: "We need to ensure mobile-first design approach"

> **Sarah**: "Consider implementing feature flags for gradual rollout"

> **Mike**: "Design system should support dark mode from day one"

---

## 🔄 Follow-up

- **Next meeting**: September 2, 2024 at 10:00 AM
- **Focus**: Sprint planning and technical deep-dive
- **Preparation**: Review API documentation and design mockups

---

*Meeting adjourned at 3:25 PM*`,

    newsletter: `# 📧 Weekly Tech Newsletter

*Issue #42 | August 26, 2024*

---

## 🚀 This Week's Highlights

### AI Breakthroughs
- **OpenAI** releases GPT-5 with improved reasoning capabilities
- **Google** announces new quantum computing milestone
- **Meta** introduces advanced computer vision models

### Web Development Trends
- **React 19** beta released with concurrent features
- **Vue 4** roadmap announced
- **WebAssembly** adoption increases 40% this quarter

---

## 💻 Code Corner

### Modern JavaScript Tip
\`\`\`javascript
// Before: Traditional async/await
async function fetchData() {
    try {
        const response = await fetch('/api/data');
        const data = await response.json();
        return data;
    } catch (error) {
        console.error('Error:', error);
    }
}

// After: Modern error handling
async function fetchData() {
    const response = await fetch('/api/data').catch(console.error);
    if (!response?.ok) return null;
    return response.json();
}
\`\`\`

### CSS Grid Trick
\`\`\`css
/* Responsive grid with auto-fit */
.grid {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
    gap: 1rem;
}
\`\`\`

---

## 📚 Learning Resources

### Free Courses
- [Advanced React Patterns](https://example.com/react-patterns) - 4 hours
- [CSS Grid Mastery](https://example.com/css-grid) - 2 hours
- [TypeScript Fundamentals](https://example.com/typescript) - 6 hours

### Books
- **"Clean Code"** by Robert C. Martin - Essential reading
- **"Designing Data-Intensive Applications"** by Martin Kleppmann
- **"The Pragmatic Programmer"** by Andrew Hunt & David Thomas

---

## 🛠️ Tools & Libraries

### New Releases
- **Vite 5.0** - Lightning fast build tool
- **Tailwind CSS 4.0** - Utility-first CSS framework
- **Prisma 5.0** - Database toolkit

### Developer Tools
- **VS Code** - New AI-powered IntelliSense
- **Chrome DevTools** - Enhanced performance profiling
- **Postman** - API testing improvements

---

## 🎯 Community Spotlight

### Featured Project
**[Markdown Playground](https://github.com/username/markdown-playground)** - Interactive Markdown editor with real-time preview, syntax highlighting, and 14+ examples.

### Developer of the Week
**Sarah Chen** - Open source contributor who maintains 5 popular React libraries with over 10k stars combined.

---

## 📊 Industry Insights

### Salary Trends
| Role | Average Salary | Growth |
|------|---------------|--------|
| Frontend Developer | $85,000 | +12% |
| Backend Developer | $95,000 | +8% |
| DevOps Engineer | $110,000 | +15% |
| Data Scientist | $120,000 | +20% |

### Technology Adoption
- **TypeScript**: 78% of developers use it
- **React**: 65% market share in frontend
- **Node.js**: 55% of backend projects
- **Docker**: 70% deployment adoption

---

## 🎉 Events & Conferences

### Upcoming
- **React Summit** - September 15-16, 2024
- **DevOps Days** - October 5-6, 2024
- **Web Development Conference** - November 12-14, 2024

### Call for Papers
- **JSConf** - Deadline: September 30, 2024
- **CSS Conf** - Deadline: October 15, 2024

---

## 💡 Quote of the Week

> "The best code is no code at all. The second best is readable code."  
> — *Unknown*

---

## 📞 Stay Connected

- **Website**: [technewsletter.com](https://technewsletter.com)
- **Twitter**: [@technewsletter](https://twitter.com/technewsletter)
- **LinkedIn**: [Tech Newsletter](https://linkedin.com/company/technewsletter)
- **GitHub**: [github.com/technewsletter](https://github.com/technewsletter)

---

*Subscribe to get this newsletter delivered to your inbox every Monday! 📧*`,

    portfolio: `# 👨‍💻 John Developer - Portfolio

*Full-Stack Developer | UI/UX Enthusiast | Open Source Contributor*

---

## 🎯 About Me

Passionate developer with 5+ years of experience building scalable web applications. I specialize in modern JavaScript frameworks, cloud architecture, and creating intuitive user experiences.

### Core Skills
- **Frontend**: React, Vue.js, TypeScript, CSS3/Sass
- **Backend**: Node.js, Python, PostgreSQL, MongoDB
- **DevOps**: Docker, AWS, CI/CD, Kubernetes
- **Design**: Figma, Adobe XD, Responsive Design

---

## 🚀 Featured Projects

### E-Commerce Platform
**Tech Stack**: React, Node.js, PostgreSQL, Stripe  
**Duration**: 6 months  
**Team Size**: 4 developers

> Built a full-featured e-commerce platform with real-time inventory management, payment processing, and admin dashboard.

**Key Features:**
- 🛒 Shopping cart with real-time updates
- 💳 Secure payment integration
- 📊 Analytics dashboard
- 📱 Mobile-first responsive design

**Results:**
- 40% increase in conversion rate
- 99.9% uptime achieved
- 50% reduction in cart abandonment

[View Project →](https://github.com/johndev/ecommerce)

---

### Task Management App
**Tech Stack**: Vue.js, Firebase, PWA  
**Duration**: 3 months  
**Solo Project**

> Developed a progressive web app for team collaboration with real-time updates and offline capabilities.

**Key Features:**
- ✅ Drag-and-drop task management
- 🔄 Real-time collaboration
- 📱 Offline functionality
- 🎨 Customizable themes

**Results:**
- 10,000+ active users
- 4.8/5 App Store rating
- 60% increase in team productivity

[View Project →](https://github.com/johndev/taskapp)

---

## 💼 Work Experience

### Senior Frontend Developer
**TechCorp Inc.** | *2022 - Present*

- Led development of 3 major web applications
- Mentored 5 junior developers
- Improved application performance by 60%
- Implemented CI/CD pipeline reducing deployment time by 80%

### Full-Stack Developer
**StartupXYZ** | *2020 - 2022*

- Built MVP for SaaS platform
- Managed AWS infrastructure
- Collaborated with design team on UX improvements
- Achieved 99.9% test coverage

---

## 🎓 Education

### Bachelor of Computer Science
**University of Technology** | *2016 - 2020*

- **GPA**: 3.8/4.0
- **Relevant Courses**: Data Structures, Algorithms, Web Development, Database Systems
- **Projects**: Built a social media platform as capstone project

### Certifications
- AWS Certified Solutions Architect
- Google Cloud Professional Developer
- Certified Scrum Master (CSM)

---

## 🏆 Achievements

### Awards
- **Best Developer** - TechCorp Annual Awards 2023
- **Innovation Award** - StartupXYZ Hackathon 2021
- **Open Source Contributor** - GitHub Recognition 2022

### Publications
- [Modern React Patterns](https://example.com/react-patterns) - Dev.to
- [Building Scalable APIs](https://example.com/api-design) - Medium
- [CSS Grid Mastery](https://example.com/css-grid) - CSS-Tricks

---

## 🛠️ Technical Skills

### Programming Languages
| Language | Proficiency | Years |
|----------|-------------|-------|
| JavaScript | Expert | 5+ |
| TypeScript | Advanced | 3+ |
| Python | Intermediate | 2+ |
| SQL | Advanced | 4+ |

### Frameworks & Libraries
- **Frontend**: React, Vue.js, Angular, Svelte
- **Backend**: Express.js, FastAPI, Django
- **Styling**: Tailwind CSS, Styled Components, Sass
- **Testing**: Jest, Cypress, Playwright

---

## 📊 GitHub Stats

![GitHub Stats](https://github-readme-stats.vercel.app/api?username=johndev&show_icons=true&theme=radical)

### Top Languages
![Top Languages](https://github-readme-stats.vercel.app/api/top-langs/?username=johndev&layout=compact&theme=radical)

---

## 📞 Contact

- **Email**: john.developer@email.com
- **LinkedIn**: [linkedin.com/in/johndev](https://linkedin.com/in/johndev)
- **GitHub**: [github.com/johndev](https://github.com/johndev)
- **Twitter**: [@johndev](https://twitter.com/johndev)
- **Portfolio**: [johndev.com](https://johndev.com)

---

## 🎯 Available For

- **Full-time positions** in product companies
- **Freelance projects** (20 hours/week)
- **Technical consulting** and architecture reviews
- **Open source contributions** and mentoring

---

*Let's build something amazing together! 🚀*`,

    tutorial: `# 🎓 Complete React Tutorial

*Learn React from scratch to advanced concepts*

---

## 📋 Table of Contents

1. [Getting Started](#getting-started)
2. [Components & Props](#components--props)
3. [State & Lifecycle](#state--lifecycle)
4. [Hooks](#hooks)
5. [Routing](#routing)
6. [State Management](#state-management)
7. [Testing](#testing)
8. [Deployment](#deployment)

---

## 🚀 Getting Started

### Prerequisites
- Basic JavaScript knowledge
- Node.js installed (v16+)
- Code editor (VS Code recommended)

### Installation
\`\`\`bash
# Create a new React app
npx create-react-app my-app
cd my-app

# Start development server
npm start
\`\`\`

### Project Structure
\`\`\`
my-app/
├── public/
│   ├── index.html
│   └── favicon.ico
├── src/
│   ├── App.js
│   ├── index.js
│   └── components/
├── package.json
└── README.md
\`\`\`

---

## 🧩 Components & Props

### Functional Component
\`\`\`jsx
function Welcome(props) {
  return <h1>Hello, {props.name}!</h1>;
}

// Usage
<Welcome name="John" />
\`\`\`

### Class Component
\`\`\`jsx
class Welcome extends React.Component {
  render() {
    return <h1>Hello, {this.props.name}!</h1>;
  }
}
\`\`\`

### Props Destructuring
\`\`\`jsx
function UserCard({ name, email, avatar }) {
  return (
    <div className="user-card">
      <img src={avatar} alt={name} />
      <h3>{name}</h3>
      <p>{email}</p>
    </div>
  );
}
\`\`\`

---

## 🔄 State & Lifecycle

### Class Component State
\`\`\`jsx
class Counter extends React.Component {
  constructor(props) {
    super(props);
    this.state = { count: 0 };
  }

  increment = () => {
    this.setState(prevState => ({
      count: prevState.count + 1
    }));
  }

  render() {
    return (
      <div>
        <p>Count: {this.state.count}</p>
        <button onClick={this.increment}>Increment</button>
      </div>
    );
  }
}
\`\`\`

### Lifecycle Methods
\`\`\`jsx
class UserProfile extends React.Component {
  componentDidMount() {
    // Fetch user data
    this.fetchUserData();
  }

  componentDidUpdate(prevProps) {
    if (prevProps.userId !== this.props.userId) {
      this.fetchUserData();
    }
  }

  componentWillUnmount() {
    // Cleanup
    this.cancelRequest();
  }
}
\`\`\`

---

## 🎣 Hooks

### useState Hook
\`\`\`jsx
import React, { useState } from 'react';

function Counter() {
  const [count, setCount] = useState(0);

  return (
    <div>
      <p>Count: {count}</p>
      <button onClick={() => setCount(count + 1)}>
        Increment
      </button>
    </div>
  );
}
\`\`\`

### useEffect Hook
\`\`\`jsx
import React, { useState, useEffect } from 'react';

function UserProfile({ userId }) {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchUser() {
      try {
        const response = await fetch(\`/api/users/\${userId}\`);
        const userData = await response.json();
        setUser(userData);
      } catch (error) {
        console.error('Error fetching user:', error);
      } finally {
        setLoading(false);
      }
    }

    fetchUser();
  }, [userId]);

  if (loading) return <div>Loading...</div>;
  if (!user) return <div>User not found</div>;

  return (
    <div>
      <h2>{user.name}</h2>
      <p>{user.email}</p>
    </div>
  );
}
\`\`\`

### Custom Hooks
\`\`\`jsx
function useLocalStorage(key, initialValue) {
  const [storedValue, setStoredValue] = useState(() => {
    try {
      const item = window.localStorage.getItem(key);
      return item ? JSON.parse(item) : initialValue;
    } catch (error) {
      return initialValue;
    }
  });

  const setValue = value => {
    try {
      setStoredValue(value);
      window.localStorage.setItem(key, JSON.stringify(value));
    } catch (error) {
      console.error(error);
    }
  };

  return [storedValue, setValue];
}

// Usage
function App() {
  const [theme, setTheme] = useLocalStorage('theme', 'light');
  
  return (
    <div className={\`app \${theme}\`}>
      <button onClick={() => setTheme(theme === 'light' ? 'dark' : 'light')}>
        Toggle Theme
      </button>
    </div>
  );
}
\`\`\`

---

## 🛣️ Routing

### React Router Setup
\`\`\`jsx
import { BrowserRouter, Routes, Route } from 'react-router-dom';

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/users/:id" element={<UserProfile />} />
        <Route path="*" element={<NotFound />} />
      </Routes>
    </BrowserRouter>
  );
}
\`\`\`

### Navigation
\`\`\`jsx
import { Link, useNavigate } from 'react-router-dom';

function Navigation() {
  const navigate = useNavigate();

  return (
    <nav>
      <Link to="/">Home</Link>
      <Link to="/about">About</Link>
      <button onClick={() => navigate('/users/123')}>
        Go to User
      </button>
    </nav>
  );
}
\`\`\`

---

## 📊 State Management

### Context API
\`\`\`jsx
// Create context
const ThemeContext = React.createContext();

// Provider component
function ThemeProvider({ children }) {
  const [theme, setTheme] = useState('light');

  return (
    <ThemeContext.Provider value={{ theme, setTheme }}>
      {children}
    </ThemeContext.Provider>
  );
}

// Consumer component
function ThemedButton() {
  const { theme, setTheme } = useContext(ThemeContext);
  
  return (
    <button onClick={() => setTheme(theme === 'light' ? 'dark' : 'light')}>
      Current theme: {theme}
    </button>
  );
}
\`\`\`

### Redux Toolkit
\`\`\`jsx
import { createSlice, configureStore } from '@reduxjs/toolkit';

// Slice
const counterSlice = createSlice({
  name: 'counter',
  initialState: { value: 0 },
  reducers: {
    increment: state => {
      state.value += 1;
    },
    decrement: state => {
      state.value -= 1;
    }
  }
});

// Store
const store = configureStore({
  reducer: {
    counter: counterSlice.reducer
  }
});

// Usage in component
function Counter() {
  const count = useSelector(state => state.counter.value);
  const dispatch = useDispatch();

  return (
    <div>
      <span>{count}</span>
      <button onClick={() => dispatch(increment())}>+</button>
      <button onClick={() => dispatch(decrement())}>-</button>
    </div>
  );
}
\`\`\`

---

## 🧪 Testing

### Unit Testing with Jest
\`\`\`jsx
import { render, screen, fireEvent } from '@testing-library/react';
import Counter from './Counter';

test('renders counter with initial value', () => {
  render(<Counter />);
  expect(screen.getByText(/count: 0/i)).toBeInTheDocument();
});

test('increments counter when button is clicked', () => {
  render(<Counter />);
  const button = screen.getByText(/increment/i);
  fireEvent.click(button);
  expect(screen.getByText(/count: 1/i)).toBeInTheDocument();
});
\`\`\`

### Integration Testing
\`\`\`jsx
import { render, screen, waitFor } from '@testing-library/react';
import UserProfile from './UserProfile';

test('loads and displays user data', async () => {
  render(<UserProfile userId="123" />);
  
  expect(screen.getByText(/loading/i)).toBeInTheDocument();
  
  await waitFor(() => {
    expect(screen.getByText(/john doe/i)).toBeInTheDocument();
  });
});
\`\`\`

---

## 🚀 Deployment

### Build for Production
\`\`\`bash
npm run build
\`\`\`

### Deploy to Vercel
\`\`\`bash
# Install Vercel CLI
npm i -g vercel

# Deploy
vercel
\`\`\`

### Environment Variables
\`\`\`bash
# .env.local
REACT_APP_API_URL=https://api.example.com
REACT_APP_GA_ID=GA-123456789
\`\`\`

---

## 📚 Additional Resources

### Official Documentation
- [React Documentation](https://react.dev)
- [Create React App](https://create-react-app.dev)
- [React Router](https://reactrouter.com)

### Community Resources
- [React Patterns](https://reactpatterns.com)
- [React Cheat Sheet](https://reactcheatsheet.com)
- [Awesome React](https://github.com/enaqx/awesome-react)

---

## 🎯 Next Steps

1. **Build a real project** using the concepts learned
2. **Contribute to open source** React projects
3. **Learn advanced patterns** like render props and HOCs
4. **Explore the ecosystem** (Next.js, Gatsby, etc.)

---

*Happy coding! 🚀*`,

    changelog: `# 📝 Changelog - My Awesome App

*All notable changes to this project will be documented in this file.*

---

## [Unreleased]

### Added
- New user onboarding flow
- Dark mode support
- Mobile app (iOS/Android)

### Changed
- Improved performance by 40%
- Updated UI design system
- Enhanced accessibility features

### Fixed
- Bug with user authentication
- Memory leak in data processing
- Responsive design issues on tablets

---

## [2.1.0] - 2024-08-20

### Added ✨
- **Advanced search functionality** with filters
- **Real-time notifications** using WebSocket
- **Export to PDF** feature for reports
- **Multi-language support** (EN, FR, ES, DE)
- **Keyboard shortcuts** for power users

### Changed 🔄
- **UI redesign** with modern Material Design
- **Performance optimization** - 50% faster loading
- **Database schema** improvements for scalability
- **API response format** standardization

### Deprecated ⚠️
- Old authentication system (will be removed in v3.0)
- Legacy API endpoints (migration guide available)

### Removed 🗑️
- Internet Explorer support
- Deprecated jQuery dependencies
- Old admin panel interface

### Fixed 🐛
- **Critical**: Security vulnerability in user input validation
- **High**: Data loss issue during bulk operations
- **Medium**: Incorrect date formatting in reports
- **Low**: Typo in error messages

### Security 🔒
- Updated all dependencies to latest versions
- Implemented rate limiting for API endpoints
- Added CSRF protection for forms

---

## [2.0.0] - 2024-07-15

### Breaking Changes ⚠️
- **New authentication system** - requires user re-registration
- **API v2** - incompatible with v1 endpoints
- **Database migration** required for existing users

### Added ✨
- **Complete rewrite** with modern architecture
- **Progressive Web App** (PWA) features
- **Offline functionality** with service workers
- **Advanced analytics** dashboard
- **Team collaboration** features
- **API documentation** with Swagger

### Technical Improvements
- **Frontend**: React 18 with TypeScript
- **Backend**: Node.js with Express and TypeScript
- **Database**: PostgreSQL with Redis caching
- **Deployment**: Docker containers with Kubernetes

---

## [1.5.0] - 2024-06-01

### Added
- User profile customization
- Email notifications
- Basic reporting features

### Changed
- Improved mobile responsiveness
- Updated color scheme
- Enhanced error handling

### Fixed
- Login issues on Safari
- Data synchronization problems
- Performance issues with large datasets

---

## [1.4.0] - 2024-05-15

### Added
- Dark mode toggle
- Keyboard shortcuts
- Bulk operations

### Fixed
- Memory usage optimization
- Cross-browser compatibility
- API timeout issues

---

## [1.3.0] - 2024-04-20

### Added
- User authentication system
- Basic CRUD operations
- Responsive design

### Changed
- Complete UI overhaul
- Performance improvements

---

## [1.2.0] - 2024-03-10

### Added
- Core functionality
- Basic styling
- Documentation

### Fixed
- Initial bugs and issues

---

## [1.1.0] - 2024-02-15

### Added
- Project initialization
- Basic structure
- README documentation

---

## [1.0.0] - 2024-01-01

### Added
- Initial release
- Core features
- Basic documentation

---

## 📋 Types of Changes

- **Added** : New features
- **Changed** : Changes in existing functionality
- **Deprecated** : Features that will be removed
- **Removed** : Removed features
- **Fixed** : Bug fixes
- **Security** : Security improvements

## 🔗 Links

- [GitHub Repository](https://github.com/username/my-awesome-app)
- [Live Demo](https://my-awesome-app.com)
- [Documentation](https://docs.my-awesome-app.com)
- [API Reference](https://api.my-awesome-app.com)

---

*This changelog follows [Keep a Changelog](https://keepachangelog.com/) format and [Semantic Versioning](https://semver.org/).*`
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
