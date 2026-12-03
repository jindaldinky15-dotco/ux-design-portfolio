# Dinky Jindal — UX/UI Design Portfolio

**Live site → https://dinky-jindal.vercel.app/**

The source code of my portfolio website. It is built with [Astro](https://astro.build) and hosted for free on [Vercel](https://vercel.com). Every time a change is saved to the `main` branch, Vercel rebuilds and publishes the site in under a minute.

---

## Where things live

```
src/
  config/site.ts            ← your name, email, LinkedIn, Medium, résumé file
  data/profile.ts           ← About, experience, education, skills, tools
  content/
    projects/
      tracto/               ← one folder per case study
        index.md            ← the case study text + details
        cover.webp …        ← its images
    writing/                ← one small .md file per Medium article
  pages/                    ← page layouts (you rarely need to touch these)
  styles/                   ← colours, fonts, spacing (the design system)
public/
  resume/Dinky-Jindal-Resume.pdf   ← the résumé people download
templates/
  case-study-template.md    ← copy this for every new project
```

---

## Add a new case study (no coding needed)

You can do all of this on the GitHub website.

1. **Export your images** from Figma as PNG or JPG (2x is fine — the site resizes them automatically). Name them simply, e.g. `cover.png`, `final-home.png`.
2. Open the repository on GitHub → go to `src/content/projects/`.
3. Click **Add file → Create new file**. In the name box type
   `your-project-name/index.md` (the `/` creates the folder).
4. Open `templates/case-study-template.md` in another tab, copy everything, and paste it in.
5. Fill in the details at the top (title, summary, role, type…) and write your story underneath.
   Set `draft: false` when you're ready. Click **Commit changes**.
6. Go into your new folder and click **Add file → Upload files**. Drag in your images. Click **Commit changes**.
7. Wait ~2 minutes. The project now appears on the homepage and has its own page at
   `…/work/your-project-name/`.

Use `order:` to choose its position on the homepage (1 = first).

### Writing tips for case studies
- Images: `![what the image shows](./file.png "caption")`
- Two or three images **on the same line** appear side by side.
- Copy-paste blocks (big numbers, insight cards, decisions, evidence labels) are in the template.
- Label honestly: `research`, `assumption` or `planned` notes keep you credible.

---

## Add a Medium article

1. Go to `src/content/writing/`, open `_example-article.md`, and copy its contents.
2. **Add file → Create new file**, name it e.g. `my-article.md`, paste, and fill in the title, description, link, date and read time.
3. Set `draft: false` and commit. The **Writing** section appears on the homepage automatically.

## Update your résumé

Upload the new PDF to `public/resume/` with **exactly** the name `Dinky-Jindal-Resume.pdf` (GitHub will replace the old one). If your experience changed, also update `src/data/profile.ts`.

## Change your photo

Upload a new photo to `src/assets/` with **exactly** the name `dinky-jindal.jpg` (JPG, portrait, at least 800 px wide looks best). It's cropped to a 4:5 frame automatically.

## Update contact details or links

Edit `src/config/site.ts`. Paste your LinkedIn or Medium address between the quotes. A link left empty (`''`) is hidden automatically.

---

## How publishing works

- **GitHub** stores the code. **Vercel** watches the `main` branch and publishes every change automatically.
- To check a deploy: open your project at [vercel.com](https://vercel.com) → **Deployments**, or look for the green tick next to the latest commit on GitHub. A red cross means something in the last change broke the build — open it to see which file and line.
- `.github/workflows/deploy.yml` is a backup copy on GitHub Pages; it can be removed if you only want Vercel.
- No database, no server, no API keys, no monthly cost.

## Working on your own computer (optional)

Requires [Node.js](https://nodejs.org) (LTS).

```bash
npm install        # once
npm run dev        # preview at http://localhost:4321 — updates as you save
npm run build      # build the final site into /dist
```
