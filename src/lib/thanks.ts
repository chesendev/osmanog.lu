import type { Lang } from './i18n';
type Word = string | Record<Lang, string>;
/** The people and studios the owner thanks, chosen by the owner. One word each: what to look for in their work, or where it was done. */
export const thanks: { title: Record<Lang, string>; people: [name: string, word: Word][] }[] = [
  { title: { ku: 'nîgarkêşî', tr: 'illüstrasyon', en: 'illustration' }, people: [
    ['Christoph Niemann', { ku: 'têgeh', tr: 'kavram', en: 'concept' }],
    ['Noma Bar', { ku: 'valahî', tr: 'negatif alan', en: 'negative space' }],
    ['Malika Favre', 'op art'],
    ['Olimpia Zagnoli', { ku: 'reng', tr: 'renk', en: 'colour' }],
    ['Emiliano Ponzi', { ku: 'metafor', tr: 'metafor', en: 'metaphor' }],
    ['Adrian Johnson', { ku: 'xwerû', tr: 'sadelik', en: 'simplicity' }],
    ['Tatsuro Kiuchi', { ku: 'atmosfer', tr: 'atmosfer', en: 'atmosphere' }],
  ] },
  { title: { ku: 'grafîk û tîpografî', tr: 'grafik ve tipografi', en: 'graphics and type' }, people: [
    ['Karel Martens', { ku: 'qat', tr: 'katman', en: 'layers' }],
    ['Hey Studio', { ku: 'geometrî', tr: 'geometri', en: 'geometry' }],
    ['Josef Müller-Brockmann', 'grid'],
    ['Armin Hofmann', { ku: 'kontrast', tr: 'kontrast', en: 'contrast' }],
    ['Emil Ruder', { ku: 'rîtm', tr: 'ritim', en: 'rhythm' }],
    ['Wolfgang Weingart', 'New Wave'],
    ['Max Bill', { ku: 'bîrkarî', tr: 'matematik', en: 'mathematics' }],
    ['Karl Gerstner', { ku: 'sîstem', tr: 'sistem', en: 'systems' }],
    ['Studio Feixen', { ku: 'cerb', tr: 'deney', en: 'experiment' }],
    ['Experimental Jetset', 'Helvetica'],
    ['Grilli Type', { ku: 'font', tr: 'font', en: 'typefaces' }],
  ] },
  { title: { ku: 'teknolojî', tr: 'teknoloji', en: 'technology' }, people: [
    ['Greg Brockman', 'OpenAI'],
    ['Sam Altman', 'OpenAI'],
    ['Dario Amodei', 'Anthropic'],
    ['Paul Graham', 'Y Combinator'],
    ['Andrej Karpathy', 'Anthropic'],
    ['Patrick Collison', 'Stripe'],
    ['Nat Friedman', 'GitHub'],
    ['Gwern', { ku: 'gotar', tr: 'deneme', en: 'essays' }],
    ['Bret Victor', { ku: 'navrû', tr: 'arayüz', en: 'interfaces' }],
  ] },
];
