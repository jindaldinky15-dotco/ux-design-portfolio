/**
 * Your details live in src/data/site.json and src/data/profile.json.
 * Edit them with the visual editor (Pages CMS) — see README.md.
 */
import { marked } from 'marked';
import siteData from '../data/site.json';
import profileData from '../data/profile.json';

export const site = siteData;
export const profile = profileData;

/** Builds a link that works whether the site lives at / or /repo-name/ */
export function url(path = '') {
  const base = import.meta.env.BASE_URL.replace(/\/$/, '');
  const clean = path.replace(/^\//, '');
  return `${base}/${clean}`;
}

/** Turns text typed in the editor (Markdown or HTML) into HTML. */
export function md(text?: string | null) {
  if (!text) return '';
  return marked.parse(text, { async: false }) as string;
}

/** Same as md() but without the surrounding <p> — for short one-line text. */
export function mdInline(text?: string | null) {
  if (!text) return '';
  return marked.parseInline(text, { async: false }) as string;
}

/** "The problem" -> "the-problem" for in-page links */
export function slugify(text: string) {
  return text
    .toLowerCase()
    .replace(/<[^>]+>/g, '')
    .replace(/[^\p{L}\p{N}]+/gu, '-')
    .replace(/^-+|-+$/g, '');
}
