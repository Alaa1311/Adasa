# 📸 Adasa | عدسة

An Arabic, RTL photography blog built with Angular and Bootstrap. Adasa provides a modern platform for exploring photography articles, discovering practical techniques, and learning from experienced photographers.

## Overview

Adasa is a front-end project focused on responsive design, reusable Angular components, client-side routing, and dynamic content rendering from local JSON data. The interface combines a dark theme with orange gradients and Arabic typography.

## Features

- **Home:** Hero section, featured articles, photography categories, and statistics.
- **Blog:** Dynamic article cards, category filtering, and client-side pagination using `ngx-pagination`.
- **About:** Mission, core values, and a dynamic author directory extracted from article data without duplicate authors.
- **Navigation:** Angular Router and active navigation links.
- **Reusable components:** Shared hero, statistic cards, navbar, and footer.
- **Responsive design:** Bootstrap grid layouts for mobile, tablet, and desktop screens.
- **UI effects:** Image zoom on hover, smooth CSS transitions, and gradient styling.
- **Arabic interface:** Right-to-left (RTL) layout.

## Technologies Used

| Technology | Purpose |
| --- | --- |
| Angular 21 | Front-end framework and standalone components |
| TypeScript | Application logic and data models |
| HTML5 & CSS3 | Structure, styling, and animations |
| Bootstrap 5 | Responsive layouts and UI utilities |
| Font Awesome | Interface icons |
| ngx-pagination | Client-side pagination |
| JSON | Local article and author data |
| Angular Router | Client-side navigation |

## Getting Started

### Prerequisites

- A Node.js version compatible with Angular 21
- npm
- Git (optional, for cloning the repository)

### Installation

Clone this repository using its GitHub clone URL, then open the project directory in your terminal.

Install dependencies:

```bash
npm install
```

Start the development server:

```bash
npm start
```

Alternatively:

```bash
npx ng serve
```

Open [http://localhost:4200](http://localhost:4200) in your browser.

### Production Build

```bash
npx ng build
```

The production build is generated in the configured `dist/` output directory.

## Application Routes

| Page | Route |
| --- | --- |
| Home | `/` |
| Blog | `/blog` |
| About | `/about` |

## Data Handling

Articles are loaded from a local `posts.json` file. Each article includes information such as its title, category, excerpt, content, cover image, publication date, reading time, and author details.

The application uses JavaScript array methods such as `map()`, `filter()`, and `findIndex()` to transform article data, filter categories, and extract unique authors. Pagination is handled on the client side.

## Learning Objectives

- Build applications using Angular standalone components.
- Practice component composition and reusable UI design.
- Work with component inputs, data binding, and event binding.
- Use Angular control flow (`@for` and `@if`).
- Implement routing, category filtering, and pagination.
- Create responsive Arabic interfaces using Bootstrap and CSS.

## Future Improvements

- Complete article search and combined filtering.
- Add dedicated article details pages.
- Connect the application to a backend API.
- Add bookmarks and author profile pages.

## Design Reference

Inspired by the [Adasa photography website](https://adasa-psi.vercel.app/).

This project is an educational front-end implementation created to practice Angular and modern web development.

---

Built with Angular and a passion for learning. 📷
