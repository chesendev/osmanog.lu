import rss from '@astrojs/rss';
import { entries, hasPage, href } from './entries';
import { home, t, type Lang } from './i18n';
const date = (s: string) => new Date(s.length === 7 ? `${s}-01` : s);
export async function feed(l: Lang) {
  const list = (await entries()).filter((e) => hasPage(e.versions[l]));
  return rss({
    title: 'Mehdi Osmanoğlu', description: t[l].description, site: new URL(home(l), 'https://osmanog.lu').href, customData: `<language>${l}</language>`,
    items: list.map((e) => ({ title: e.versions[l]!.data.title, description: e.versions[l]!.data.summary, link: `https://osmanog.lu${href(e.slug, l)}`, pubDate: date(e.closed ?? e.opened) })).sort((a, b) => +b.pubDate - +a.pubDate),
  });
}
