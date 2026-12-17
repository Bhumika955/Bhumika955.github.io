# Bhumika Banke — Portfolio

Live: [bhumika955.github.io/portfolio-new](https://bhumika955.github.io/portfolio-new/)

Multi-page MERN / Full Stack developer portfolio built with Next.js (static export), Tailwind CSS and Framer Motion.

## Pages
- `/` Home
- `/about` About
- `/projects` All projects (filterable)
- `/projects/[slug]` Case studies: rentless, interviewiq, talentai-nexus, ai-spend-audit, labellift, store-rating-app, amazon-clone, home-renovation-marketplace
- `/experience` Experience timeline
- `/skills` Skills, with where each one was used
- `/contact` Contact

## Edit content
Everything (profile, links, experience, projects, skills) lives in `lib/content.ts`.

- New project: add an object to `projects` (copy an existing one). Its page is created automatically. Add a matching sketch in `components/Screens.tsx`.
- Live demo: set `live: "https://..."` on the project.
- Link an experience to a case study: set `project: "slug"` on the job.
- Real screenshots: put images in `public/projects/` and set `screenshots: ["/projects/name-1.png"]`. They replace the illustrative sketches.
- Colours: `tailwind.config.js` (ivory, sage, lav, rose, sky, peach).

## Run locally
```bash
npm install
npm run dev
```
Open `http://localhost:3000/portfolio-new/` (the site uses `basePath: "/portfolio-new"`).

## Deploy (GitHub Pages with GitHub Actions)
The site is built and deployed automatically on every push to `main`. No need to copy the `out/` folder.

### First-time setup
1. Create a new **public** repository named `portfolio-new` on GitHub (no README, no .gitignore).
2. Push this project to it:
   ```bash
   git init
   git add .
   git commit -m "New portfolio"
   git branch -M main
   git remote add origin https://github.com/Bhumika955/portfolio-new.git
   git push -u origin main
   ```
   Or use **Add file → Upload files** on GitHub and drag in the project files (including the `.github` folder).
3. Go to **Settings → Pages → Source** and select **GitHub Actions**.
4. Open the **Actions** tab. The `Deploy` workflow takes 2-3 minutes. When it is green, the site is live at `https://bhumika955.github.io/portfolio-new/`.

### Every update after that
```bash
git add .
git commit -m "update portfolio"
git push origin main
```

### Use it as the main site (`bhumika955.github.io`)
1. In `next.config.mjs`, remove the `basePath` line.
2. In `lib/content.ts`, change `resume` to `"/Bhumika_Banke_Full_Stack_Developer_Resume.pdf"`.
3. Push the project to the `bhumika955.github.io` repository with the same `.github/workflows/deploy.yml`, and set **Settings → Pages → Source** to **GitHub Actions**.