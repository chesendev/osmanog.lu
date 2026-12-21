export const langs = ['ku', 'tr', 'en'] as const;
export type Lang = (typeof langs)[number];
export const names: Record<Lang, string> = { ku: 'Kurdî', tr: 'Türkçe', en: 'English' };
export const codes: Record<Lang, string> = { ku: 'KU', tr: 'TR', en: 'EN' };
export const home = (l: Lang) => (l === 'ku' ? '/' : `/${l}/`);

// site.json records which languages have been approved for publication.
export const t = {
  ku: {
    bio: [
      'Ez li Îzmîrê, li Zanîngeha Dokuz Eylülê, zanista kombersê dixwînim. Min di îlona 2025an de dest pê kir; li gorî planê ez ê di pûşpera 2030an de biqedînim.',
      'Ez hînî endezyariya paşxaneyê dibim. Teknolojiya darayî û dîroka wê bala min dikişînin.',
      'Ez di amadekirina çalakiyên ji bo xwendekar û pêşdebiran de alîkariyê dikim. Herwiha dixwînim, wêneyan dikişînim û bala xwe didim şiklê tîpan.',
    ],
    software: ['Nermalavên min li ', ' in. Ev malper ji bo her tiştê din e.'],
    write: 'Ji min re binivîse: ', open: 'vekirî', done: 'qediyayî', gloss: ['', ''], learning: 'hîn dibim', language: 'Ziman', today: 'îro',
    mark: 'Tîpa ğ ya di paşnavê min de bêdeng e; ew dengê o yê berî xwe dirêj dike. Di kurdî de kumik vî karî dike: ê, î, û.',
    inLang: { ku: 'bi kurdî', tr: 'bi tirkî', en: 'bi îngilîzî' }, read: 'Bi kurdî bixwîne',
    description: 'Mehdi Osmanoğlu li Îzmîrê zanista kombersê dixwîne.', lost: 'Ev rûpel tune.', back: 'Vegere destpêkê',
    dil: { alt: 'Peyva dil du caran û dîl carekê', rows: [['tirkî', 'ziman'], ['kurdî', 'qelb'], ['kurdî', 'girtî']] }, sir: ['şîr', 'şêr', 'şûr'], welat: 'Bê … ez kî me? Cihê peyva welat vala ye.',
  },
  tr: {
    bio: [
      'İzmir’de, Dokuz Eylül Üniversitesi’nde bilgisayar bilimleri okuyorum. Eylül 2025’te başladım; planım Haziran 2030’da bitirmek.',
      'Backend mühendisliği öğreniyorum. Finansal teknoloji ve onun tarihi ilgimi çekiyor.',
      'Öğrenciler ve geliştiriciler için etkinlik hazırlanmasına yardım ediyorum. Okuyorum, fotoğraf çekiyorum, harflerin nasıl çizildiğine bakıyorum.',
    ],
    software: ['Yazılımlarım ', '’de. Bu site geri kalan her şey için.'],
    write: 'Bana yaz: ', open: 'açık', done: 'bitmiş', gloss: ['açık', 'bitmiş'], learning: 'öğreniyorum', language: 'Dil', today: 'bugün',
    mark: 'Soyadımdaki ğ okunmaz; kendinden önceki o’yu uzatır. Kürtçede bu işi şapka yapar: ê, î, û.',
    inLang: { ku: 'Kürtçe', tr: 'Türkçe', en: 'İngilizce' }, read: 'Türkçe oku',
    description: 'Mehdi Osmanoğlu İzmir’de bilgisayar bilimleri okuyor.', lost: 'Bu sayfa yok.', back: 'Ana sayfaya dön',
    dil: { alt: 'İki kez dil, bir kez dîl kelimesi', rows: [['Türkçe', 'lisan'], ['Kürtçe', 'yürek'], ['Kürtçe', 'tutsak']] }, sir: ['şîr, süt', 'şêr, aslan', 'şûr, kılıç'], welat: 'Bê … ez kî me? welat kelimesinin yeri boş.',
  },
  en: {
    bio: [
      'I study computer science at Dokuz Eylül University in İzmir. I started in September 2025 and expect to finish in June 2030.',
      'I am learning backend engineering. I am interested in financial technology and in the history behind it.',
      'I help organise events for students and developers. I also read, take photographs, and care about how letters are drawn.',
    ],
    software: ['My software is at ', '. This site is for everything else.'],
    write: 'Write to ', open: 'still open', done: 'finished', gloss: ['open', 'finished'], learning: 'currently learning', language: 'Language', today: 'today',
    mark: 'The ğ in my surname is silent; it makes the o before it longer. In Kurdish a hat does that work: ê, î, û.',
    inLang: { ku: 'in Kurdish', tr: 'in Turkish', en: 'in English' }, read: 'Read this in English',
    description: 'Mehdi Osmanoğlu studies computer science in İzmir.', lost: 'There is no page here.', back: 'Back to the start',
    dil: { alt: 'The word dil twice and dîl once', rows: [['Turkish', 'tongue'], ['Kurdish', 'heart'], ['Kurdish', 'captive']] }, sir: ['şîr, milk', 'şêr, lion', 'şûr, sword'], welat: 'Bê … ez kî me? The place of the word welat is empty.',
  },
} satisfies Record<Lang, unknown>;

/** Colours the circumflexes of a Kurmancî heading. Each word stays in one piece: a coloured letter would otherwise allow a line break before it. */
export const hats = (s: string) =>
  s.replace(/\S*[êîû]\S*/g, (word) => `<span class="word">${word.replace(/[êîû]/g, (c) => `<span class="hat${c === 'î' ? ' hat-i' : ''}">${c}</span>`)}</span>`);
