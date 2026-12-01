# Capstone Draft Portfolio: Lilo & Stitch Edition 🌺🌊

### Student & Developer Information
* **Name:** MaryAnn Duman
* **GitHub:** [@mduman31](https://github.com)
* **Location:** New Castle, Delaware (19720)
* **Course:** Introduction to Information Technology — Capstone Workshop & Peer Review
* **Date:** December 2026

---

## 🌐 Live Demo
View the live portfolio here: **`https://github.io`** *(update URL if hosted under a different repository name)*

---

## 📋 Project Overview
This capstone draft brings together all major coursework and milestones from my Introduction to Information Technology studies into a single, responsive, and accessible portfolio website. 

Designed with a **Lilo & Stitch tropical ocean and island aesthetic**, the site reflects the spirit of *Ohana* while highlighting my personal background, gaming hobbies, and career goal of becoming a **Network Systems Administrator & Engineer**.

---

## 🗺️ Site Map & Page Architecture

```text
capstone-portfolio/
├── index.html      # Semantic HTML5 structure, project cards, contact form, and footer
├── style.css       # Lilo & Stitch tropical theme, CSS Grid layouts, and WCAG focus styles
├── script.js       # Live New Castle, DE weather API, project filter, and form handler
└── README.md       # Project documentation and site map (this file)
```

### Page Navigation Flow
1. **Header & Primary Navigation (`<header>`, `<nav>`)**
   * Displays developer branding (`MaryAnn Duman`) and quick jump links to `#about`, `#projects`, and `#contact`.
2. **Hero & Ohana Bio Section (`#about`)**
   * **Personal Story:** Mom of 6 kids (4 girls ages 14, 11, 8, and 5; 2 boys ages 6 and 2) and fiancée & stepmom to 4 boys.
   * **Hobbies:** PS5 *Fortnite* player.
   * **Career Goal:** Network Systems Administration & Engineering.
3. **Coursework & Milestones Showcase (`#projects`)**
   * Interactive category filter buttons (`All Work (6)`, `Homeworks`, `Milestones & Web`).
   * Responsive CSS Grid displaying all six repositories:
     * **My First Website** (`myfirstwebsite`) — Live Demo + GitHub Repo
     * **Homework 2: Styling Your Page** (`Homework2`) — Live Demo + GitHub Repo
     * **Homework 3: Responsive Grid Layout** (`Homework3`) — GitHub Repo
     * **Homework 4: Accessibility Audit & Fix** (`Homework4`) — GitHub Repo
     * **Capstone Milestone 1** (`MileStone1`) — GitHub Repo
     * **Capstone Milestone 3** (`MileStone3`) — GitHub Repo
4. **Contact Section (`#contact`)**
   * Accessible contact form with explicit `<label>` associations and live status confirmation (`role="status"`).
5. **Footer & Live Weather Widget (`<footer>`, `<aside>`)**
   * Features the *Ohana* quote, GitHub profile link, a **Back to Top** anchor (`#top`), and a real-time **New Castle, DE (19720)** weather widget.

---

## ♿ Accessibility & Technical Highlights (WCAG 2.1 AA)
Building directly on my **Homework 4 Accessibility Audit**, this capstone draft implements:
* **Semantic Landmarks:** Uses `<header>`, `<nav>`, `<main>`, `<section>`, `<article>`, `<aside>`, and `<footer>` with a logical `<h1>`–`<h3>` heading hierarchy.
* **High-Contrast Color Palette:** Combines deep ocean teal (`#073b4c`), Stitch blue (`#1b6ca8`), hibiscus red (`#c1121f`), and sunset gold (`#ffbe0b`) against crisp light-sand cards (`#fffdf7`) to maintain strong text readability.
* **Keyboard Navigation:** Includes high-visibility `:focus-visible` outlines on all links, buttons, and form inputs, plus full keyboard support for the project filter buttons (`aria-pressed`).
* **Screen Reader Support:** Decorative elements use `aria-hidden="true"`, external links include descriptive `aria-label` attributes, and dynamic updates use `aria-live="polite"`.
* **Live Weather Integration (`script.js`):** Uses an isolated IIFE `(function() { ... })()` and the asynchronous `fetch()` API to pull real-time temperature, "feels like" temperature, sky conditions, and wind speed for **New Castle, Delaware (`39.6620, -75.5663`)** from Open-Meteo.
# Capstone
