import { getCollection, type CollectionEntry } from 'astro:content';
import { home, langs, type Lang } from './i18n';

export type Version = CollectionEntry<'entries'>;
export interface Entry { slug: string; versions: Partial<Record<Lang, Version>>; opened: string; closed?: string }
/** One entry as a page in language `l` lists it. `lang` is the language it is actually written in. */
export interface Row { slug: string; title: string; short?: string; lang: Lang; titleLang: string; href?: string; opened: string; closed?: string; art?: string }

export const review = import.meta.env.DEV || import.meta.env.MODE === 'review';
/** Something to show on a page of its own: words, or a drawing that stands without them. */
export const hasPage = (v?: Version) => Boolean(v?.body?.trim() || v?.data.art);
export const href = (slug: string, l: Lang) => `${home(l)}${slug}/`;

export async function entries(): Promise<Entry[]> {
  const all = await getCollection('entries', (e) => review || !e.data.draft);
  const map = new Map<string, Entry>();
  for (const v of all) {
    const [slug, l] = v.id.split('/') as [string, Lang];
    const e = map.get(slug) ?? { slug, versions: {}, opened: v.data.opened, closed: v.data.closed };
    if (e.opened !== v.data.opened || e.closed !== v.data.closed) throw new Error(`${slug}: every language version needs the same dates`);
    e.versions[l] = v;
    map.set(slug, e);
  }
  return [...map.values()];
}

/** Open entries first, newest first; then finished ones, most recently finished first. */
export const rows = (list: Entry[], l: Lang): Row[] =>
  list.map((e) => {
    const lang = e.versions[l] ? l : langs.find((x) => e.versions[x])!;
    const v = e.versions[lang]!;
    return { slug: e.slug, title: v.data.title, short: v.data.short, lang, titleLang: v.data.titleLang ?? lang, href: hasPage(v) ? href(e.slug, lang) : undefined, opened: e.opened, closed: e.closed, art: v.data.art };
  }).sort((a, b) => Number(Boolean(a.closed)) - Number(Boolean(b.closed)) || (b.closed ?? '').localeCompare(a.closed ?? '') || b.opened.localeCompare(a.opened));

export const years = (e: { opened: string; closed?: string }) => {
  const a = e.opened.slice(0, 4), z = e.closed?.slice(0, 4);
  return !z ? `${a}–` : a === z ? a : `${a}–${z.slice(2)}`;
};
/** 11–12.2026: numbers, because Kurmancî has no single agreed set of month names. */
export const months = (e: { opened: string; closed?: string }) => {
  const f = (s: string) => `${s.slice(5, 7)}.${s.slice(0, 4)}`;
  if (!e.closed) return `${f(e.opened)}–`;
  if (f(e.opened) === f(e.closed)) return f(e.opened);
  return e.opened.slice(0, 4) === e.closed.slice(0, 4) ? `${e.opened.slice(5, 7)}–${f(e.closed)}` : `${f(e.opened)}–${f(e.closed)}`;
};
