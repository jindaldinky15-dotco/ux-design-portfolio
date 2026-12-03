/**
 * ─────────────────────────────────────────────────────────────
 *  YOUR DETAILS — edit this file to change your contact info.
 *  Leave a link as '' (empty) and it is hidden everywhere.
 * ─────────────────────────────────────────────────────────────
 */
export const site = {
  name: 'Dinky Jindal',
  role: 'UI/UX & Product Designer',
  location: 'Mysuru, India',
  availability: 'Open to UI/UX and product design roles',

  email: 'jindaldinky15@gmail.com',
  linkedin: 'https://www.linkedin.com/in/dinky-jindal-ux-designer/',
  medium: '', // e.g. 'https://medium.com/@your-name'
  behance: '',
  dribbble: '',

  // The résumé PDF lives in /public/resume/. Replace that file to update it.
  resume: 'resume/Dinky-Jindal-Resume.pdf',

  // Used for search results and link previews (LinkedIn, WhatsApp…)
  title: 'Dinky Jindal — UI/UX & Product Designer',
  description:
    'UI/UX and product designer with a background in radiology and clinical teaching. I design products that turn complex health data and workflows into a clear next step.',
};

/** Builds a link that works whether the site lives at / or /repo-name/ */
export function url(path = '') {
  const base = import.meta.env.BASE_URL.replace(/\/$/, '');
  const clean = path.replace(/^\//, '');
  return `${base}/${clean}`;
}
