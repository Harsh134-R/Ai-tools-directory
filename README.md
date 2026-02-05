# AI Tools Directory

A modern, SEO-ready AI tools directory built with Next.js App Router and Tailwind CSS.  
The project showcases programmatic page generation, static site generation, filtering, and clean UI design.

---

## 🚀 Live Demo
https://ai-tools-directory-97xb8gzg4-harshs-projects-d45962b0.vercel.app/
---

## 📂 Dataset

**Type:** AI Tools Catalog  
**Source:**
- There’s An AI For That
- Product Hunt (AI category)
- Manually curated & cleaned using AI tools

Each tool includes:
- Name
- Category
- Pricing model
- Description
- Website
- Tags

Data is stored as a static JSON file (`data/tools.json`).

---

## 🛠 Tech Stack

- **Next.js 14+ (App Router)**
- **TypeScript**
- **Tailwind CSS v4**
- **next-themes** (dark mode)
- **Static Generation + ISR**
- **Vercel** (deployment)

No backend or database is used.

---

## 🎨 Design Inspiration

- SaaS directory layouts from **Dribbble**
- Clean, minimal UI inspired by modern product directories  
- Focus on readability, spacing, and usability (not pixel-perfect copying)

---

## 🔍 Features

- Home page describing the dataset
- AI tools listing with:
  - Search
  - Category filter
  - Pricing filter
- Programmatic detail pages for each tool
- Category-based pages (e.g. Writing, Design, Coding)
- Dark mode toggle
- SEO metadata per page
- Auto-generated sitemap
- Fully responsive design

---

## 🤖 AI Tools Used

AI tools were intentionally used to speed up development:

### Example prompts:
1. _"Generate a JSON dataset of 40 AI tools with categories, pricing, and descriptions."_
2. _"Create a clean Tailwind CSS card layout for a SaaS directory."_
3. _"Refactor Next.js App Router pages for static generation and SEO."_

AI was used as an accelerator, not a replacement for understanding.

---

## 🧠 What I’d Improve With 2 More Days

- Advanced sorting (popularity, newest)
- Tag-based browsing
- Tool submission form
- Analytics (page views per tool)
- Better accessibility polish

---

## 🎥 Loom Walkthrough

A short Loom video explaining:
- Project structure
- Dataset approach
- Programmatic routing
- SEO and sitemap setup

(Submitted along with this repository)

---

## 📦 Setup Locally

```bash
npm install
npm run dev
