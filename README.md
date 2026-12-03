# Dinky Jindal — UX/UI Design Portfolio

**Live site → https://dinky-jindal.vercel.app/**

Built with [Astro](https://astro.build), hosted free on [Vercel](https://vercel.com), and edited with forms in [Pages CMS](https://app.pagescms.org) — **no code needed**.

---

## How to edit the website (no code)

1. Go to **https://app.pagescms.org** and click **Sign in with GitHub**.
2. Choose **ux-design-portfolio**.
3. In the left menu you'll see:
   - **Case studies** — add or edit projects
   - **Medium articles** — add your blog posts
   - **Site settings & homepage text** — name, email, links, photo, résumé, headline, About text
   - **Experience, education & skills**
   - **Media** — upload images and your résumé PDF
4. Change what you want in the boxes and click **Save**.
5. Wait about a minute and refresh your website. That's it.

### Add a new case study
1. **Case studies → Add an entry.**
2. Fill in the boxes at the top (name, headline, summary, cover image, role…).
3. Under **Story sections**, click **Add an entry** for each chapter (e.g. *The problem*, *Research*, *Final design*). Each section can have text, images, big numbers, quotes, cards, decisions and an evidence box — leave anything you don't need empty.
4. Untick **Draft** when you're ready to publish, then **Save**.

### Change your photo or résumé
**Site settings** → click the photo or résumé box → upload a new file → **Save**.

### Add a Medium article
**Medium articles → Add an entry** → paste the title, description and link → **Save**. The Writing section appears on the homepage automatically.

### If something looks wrong
Open your project on [vercel.com](https://vercel.com) → **Deployments**. A red **Error** means the last save broke something — open it to see the message, or undo by editing the same item again.

---

## Where things live (for developers)

```
.pages.yml                  ← the editor's form definitions
src/data/site.json          ← site settings & homepage text
src/data/profile.json       ← experience, education, skills
src/content/projects/*.md   ← one file per case study (file name = URL)
src/content/writing/*.md    ← one file per Medium article
src/assets/                 ← images (photo, project images)
public/resume/              ← résumé PDF
```

```bash
npm install && npm run dev   # local preview at http://localhost:4321
```
