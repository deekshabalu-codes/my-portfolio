# Deeksha Balakrishnan — Personal Portfolio

An editorial, high-contrast personal portfolio built with **React 18**, **Vite**, **Tailwind CSS**, **Framer Motion**, and **Lenis**.

## Getting Started

```bash
npm install
npm run dev
```

To create a production build in `dist/`:

```bash
npm run build
npm run preview
```

## Project Structure

```text
public/
  favicon.svg
  resume.pdf          # Replace with your final resume PDF
  robots.txt
  sitemap.xml
src/
  assets/
    photo.jpg         # Portrait photo used in About, Navbar, and Footer
  components/         # Reusable UI primitives (Section, Reveal, Card, Tag, ThemeToggle, Typewriter, etc.)
  data/               # All portfolio text & structured content lives here
    profile.js
    experience.js
    projects.js
    certifications.js
    education.js
    writing.js
    socials.js
  hooks/              # Custom hooks (useTypewriter, useTheme, useScrollSpy, useReducedMotion)
  sections/           # Page sections (Hero, About, Experience, Projects, Certifications, Education, Writing, Contact, Footer)
```

## Editing Content (`src/data/*.js`)

You can update every role, project, certification, skill, or article without touching component code:

- **Bio, Stats, Skills & Languages**: `src/data/profile.js`
- **Experience & Earlier Internships**: `src/data/experience.js`
- **Projects & Case Studies**: `src/data/projects.js` (populate `githubUrl` or `liveUrl` to show action buttons on a project card/modal; leave empty `""` to hide them)
- **Certifications & Achievements**: `src/data/certifications.js`
- **Education**: `src/data/education.js`
- **Writing & SEO Blog Posts**: `src/data/writing.js`
- **Social Links & Email**: `src/data/socials.js`

## Swapping Photo & Resume PDF

1. **Photo**: Replace `src/assets/photo.jpg` with a high-resolution portrait (3:4 aspect ratio recommended). The About section, Navbar avatar, and Footer avatar all read from this file.
2. **Resume PDF**: Replace `public/resume.pdf` with your latest resume PDF. The "Download Resume" button in the Hero links directly to `/resume.pdf`.

## Contact Form Setup

The contact form delivers submissions to `deekshabalu.workspace@gmail.com` using **Formspree**.

1. Create a free form at [formspree.io](https://formspree.io) connected to `deekshabalu.workspace@gmail.com`.
2. Copy `.env.example` to `.env`:
   ```bash
   cp .env.example .env
   ```
3. Set your Formspree ID in `.env`:
   ```env
   VITE_FORMSPREE_ID=your_actual_form_id
   ```
   *(If `VITE_FORMSPREE_ID` is left as the placeholder, submitting the form gracefully opens a pre-filled `mailto:` draft.)*

## Deploying Static Build (`dist/`)

Run `npm run build` to generate the static `dist/` directory:

- **Vercel**: Connect the repository or run `vercel --prod` (Framework preset: Vite, Output directory: `dist`).
- **Netlify**: Set build command `npm run build` and publish directory `dist`.
- **Hostinger**: Run `npm run build` locally and upload the contents of `dist/` to `public_html/`.
