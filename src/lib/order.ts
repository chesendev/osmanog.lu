/**
 * The home page is read from top to bottom as one story: who is writing; the language, and the people who wrote in it;
 * its letters; its poems and songs; the country; and today. An entry that is not named here comes last.
 */
export const chapters = [
  ['qeyda-demeke', 'mehdi'],
  ['hawar', 'bira-qedere', 'mehmed-uzun', 'dut-agaci', 'gavur-mahallesi'],
  ['dil-u-dil', 'sir-ser-sur', 'xal-u-kevan'],
  ['gulbaxe-ireme', 'gulfiros', 'bilbil', 'dilber', 'bade-nobehari', 'li-qamislo', 'delale'],
  ['selahaddin', 'leyla-qasim', 'els-segadors', 'be-welat'],
  ['destpeka-serdeme'],
];
const story = chapters.flat();
const place = (slug: string) => (story.includes(slug) ? story.indexOf(slug) : story.length);
export const inOrder = (a: { slug: string }, b: { slug: string }) => place(a.slug) - place(b.slug);
/** The first entry of every chapter but the first: a little air goes above it. */
export const opens = (slug: string) => chapters.slice(1).some((c) => c[0] === slug);
