# Bhumika Banke — Portfolio

**MERN / Full Stack Developer**

🔗 **Live site:** [bhumika955.github.io](https://bhumika955.github.io/)

[LinkedIn](https://www.linkedin.com/in/bhumika-banke-bb72b6262/) · [GitHub](https://github.com/Bhumika955) · [Email](mailto:bhumikabanke2509@gmail.com) · [Resume](https://bhumika955.github.io/Bhumika_Banke_Full_Stack_Developer_Resume.pdf)

---

## About

A multi-page portfolio with a case study for each project, an experience timeline and a skills page that shows where each skill was used. Built with Next.js (static export), TypeScript, Tailwind CSS and Framer Motion, and hosted on GitHub Pages.

## Pages

| Page | Link |
|---|---|
| Home | [bhumika955.github.io](https://bhumika955.github.io/) |
| About | [/about](https://bhumika955.github.io/about/) |
| Projects | [/projects](https://bhumika955.github.io/projects/) |
| Experience | [/experience](https://bhumika955.github.io/experience/) |
| Skills | [/skills](https://bhumika955.github.io/skills/) |
| Contact | [/contact](https://bhumika955.github.io/contact/) |

## Projects

| Project | What it is | Case study | Live | Code |
|---|---|---|---|---|
| RentLESS | Rental property platform with Landlord, Tenant and Admin portals (Quest Digiflex) | [Read](https://bhumika955.github.io/projects/rentless/) | [Live](https://rentless.questdigiflex.com/) | Private (company) |
| InterviewIQ | AI interview preparation report from a resume and job description | [Read](https://bhumika955.github.io/projects/interviewiq/) | [Live](https://genai-fullstack-app.vercel.app/) | [GitHub](https://github.com/Bhumika955/Genai-fullstack-app) |
| TalentAI-Nexus | Scam job post detection and AI mock interviews | [Read](https://bhumika955.github.io/projects/talentai-nexus/) | — | [GitHub](https://github.com/Bhumika955/TalentAI-Nexus) |
| AI Spend Audit | Free tool that audits a team's AI tool spending | [Read](https://bhumika955.github.io/projects/ai-spend-audit/) | [Live](https://ai-spend-audit-five.vercel.app/) | [GitHub](https://github.com/Bhumika955/ai-spend-audit) |
| LabelLift | Dashboard, wallet and transaction screens for a music distribution platform (internship) | [Read](https://bhumika955.github.io/projects/labellift/) | [Live](https://labellift.in/) | Private (company) |
| Store Rating App | Store rating platform with Admin, Store Owner and User roles | [Read](https://bhumika955.github.io/projects/store-rating-app/) | [Live](https://store-rating-app-delta-roan.vercel.app) | [GitHub](https://github.com/Bhumika955/Store-rating-app) |
| Amazon Clone | Amazon-inspired storefront with a persistent cart | [Read](https://bhumika955.github.io/projects/amazon-clone/) | [Live](https://amazon-clone-sooty-iota.vercel.app) | [GitHub](https://github.com/Bhumika955/Amazon-clone) |
| Home Renovation Marketplace | Decentralized renovation services marketplace on Stellar (Rust, Soroban) | [Read](https://bhumika955.github.io/projects/home-renovation-marketplace/) | — | [GitHub](https://github.com/Bhumika955/Home-Renovation-Service-Marketplace-soroban) |

## Experience

- **MERN Full Stack Developer Intern**, Quest Digiflex Private Limited (Oct 2026 – Present)
- **Software Development Engineer Intern**, LabelLift (Oct 2025 – Mar 2026)
- **Web Developer Intern**, Hackveda Solutions Pvt. Ltd. (Jun 2025 – Sep 2025)

## Tech stack

Next.js (App Router, static export) · TypeScript · Tailwind CSS · Framer Motion · lucide-react · GitHub Actions · GitHub Pages

## Project structure

```
.github/workflows/deploy.yml   Auto-deploy to GitHub Pages
app/                           Pages (each folder is a route)
components/                    Reusable UI components
lib/content.ts                 All content: profile, experience, projects, skills
lib/tints.ts                   Pastel colour classes
public/                        Static files, including the resume PDF
next.config.mjs                Next.js config (static export)
tailwind.config.js             Colours, fonts and shadows
```

## Run locally

Requires Node.js 20 or newer.

```bash
git clone https://github.com/Bhumika955/bhumika955.github.io.git
cd bhumika955.github.io
npm install
npm run dev
```

Open http://localhost:3000

Production build:

```bash
npm run build
```

## Edit content

Everything lives in `lib/content.ts`.

- **New project:** add an object to `projects`. Its page is created automatically. Add a matching sketch in `components/Screens.tsx`.
- **Live demo link:** set `live: "https://..."` on the project.
- **Link an experience to a case study:** set `project: "slug"` on the job.
- **Real screenshots:** put images in `public/projects/` and set `screenshots: ["/projects/name-1.png"]`.
- **Resume:** replace the PDF in `public/` and keep the same file name.
- **Colours:** `tailwind.config.js`.

## Deploy

The site deploys automatically with GitHub Actions on every push to `main`.

One-time setup: **Settings → Pages → Build and deployment → Source → GitHub Actions**.

To update the site:

```bash
git checkout -b my-change
git add .
git commit -m "update portfolio"
git push -u origin my-change
```

Open a pull request into `main` and merge it. The **Deploy** workflow in the **Actions** tab publishes the site in a few minutes.

## Contact

- Email: [bhumikabanke2509@gmail.com](mailto:bhumikabanke2509@gmail.com)
- LinkedIn: [bhumika-banke](https://www.linkedin.com/in/bhumika-banke-bb72b6262/)
- GitHub: [@Bhumika955](https://github.com/Bhumika955)

Open to full-time Full Stack / MERN roles.