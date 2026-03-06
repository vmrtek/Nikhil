# Nikhil Yadav — Portfolio

A professional multi-page portfolio for Nikhil Yadav (Tandem Developer), built with Next.js (App Router), Tailwind CSS, and Framer Motion.

## Run locally

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Changing content

All copy, skills, experience, projects, and contact info live in a **single data file**:

- **`src/data/portfolio.js`**

Edit that file to update:

- **Profile**: name, title, summary, photo path, highlight stats
- **Contact**: email, phone, LinkedIn, GitHub
- **Projects**: titles, descriptions, business problem, technical solution, your contribution, outcomes, technologies
- **About**: narrative and experience bullets (rephrased from resume)
- **Education**: degree, school, dates
- **Skills**: grouped by category

No need to search through multiple components; change content in one place and it updates across the site.

## Photo

To show your photo on the Home page:

1. Add your image to the **`public/`** folder.
2. Name it **`photo.jpg`** (or update the `photo` field in `src/data/portfolio.js` to match your filename, e.g. `'/my-photo.jpeg'`).

If no image is found, the site shows your initials in a styled block instead.

## Build for production

```bash
npm run build
npm start
```

## Tech stack

- **Next.js 14** (App Router)
- **Tailwind CSS**
- **Framer Motion** (animations)
- **JavaScript** (no TypeScript)

## Routes

| Route | Description |
|-------|-------------|
| `/` | Home — hero, summary, highlight cards, CTAs |
| `/projects` | Grid of project tiles (each links to a detail page) |
| `/projects/[id]` | Project detail — business problem, solution, contribution, outcomes, tech |
| `/about` | About me narrative + professional experience + education |
| `/skills` | Skills grouped by category |
| `/contact` | Email, phone, LinkedIn (clickable mailto/tel/links) |
