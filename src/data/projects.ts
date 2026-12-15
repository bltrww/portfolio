export type MediaItem = {
  label: string;
  ratio: `${number}/${number}`;
  accent?: 'light' | 'dark' | 'color';
  src: string;
  width: number;
  height: number;
  alt: string;
};

export type Project = {
  slug: string;
  title: string;
  cardTitle: string;
  client: string;
  year: string;
  tags: string[];
  summary: string[];
  media: MediaItem[];
  span: 'wide' | 'large' | 'small';
  art: string;
  draftCopy?: boolean;
};

export const projects: Project[] = [
  {
    slug: 'yandex-kids-fest',
    title: 'Yandex Kids Fest',
    cardTitle: 'Yandex Kids Fest',
    client: 'Yandex',
    year: '2026',
    tags: ['Art Direction', 'Branding', 'Event'],
    span: 'wide',
    art: 'kids',
    summary: [
      'Kids Fest is a family edutainment festival by Yandex for employees’ children and their parents. In 2026, the festival took place in 12 cities. The project’s goal was to strengthen the educational part of the event and show children what their parents actually do at work.',
      'The communication focused on the professional value of parents. The programme included sessions with Yandex experts, educational workshops, career-oriented activities, and formats that introduced children to different professions inside the company.',
      'I developed the visual style, key visual, and usage guidelines, and led adaptations across wayfinding, digital materials, venue decoration, activities, and communications for multiple cities.',
    ],
    media: [
      { label: 'Festival photography and environmental graphics', ratio: '16/9', src: '/assets/cases/yandex-kids-fest/01.png', width: 2688, height: 1515, alt: 'Children exploring the Yandex Kids Fest venue' },
      { label: 'Key visual system', ratio: '1344/367', src: '/assets/cases/yandex-kids-fest/02.png', width: 2688, height: 734, alt: 'Yandex Kids Fest key visual variations' },
      { label: 'Wayfinding and activities', ratio: '16/9', src: '/assets/cases/yandex-kids-fest/03.png', width: 2688, height: 1515, alt: 'Festival wayfinding and activity materials' },
      { label: 'Character-led campaign materials', ratio: '1344/367', src: '/assets/cases/yandex-kids-fest/04.png', width: 2688, height: 734, alt: 'Yandex Kids Fest character campaign artwork' },
      { label: 'Event documentation', ratio: '16/9', src: '/assets/cases/yandex-kids-fest/05.png', width: 2688, height: 1515, alt: 'Families participating in the festival programme' },
      { label: 'Festival campaign applications', ratio: '1344/367', src: '/assets/cases/yandex-kids-fest/06.png', width: 2688, height: 734, alt: 'Yandex Kids Fest campaign applications' },
    ],
  },
  {
    slug: 'tech-community',
    title: 'Tech Community inside Yandex',
    cardTitle: 'Tech Community inside Yandex',
    client: 'Yandex',
    year: '2026',
    tags: ['Art Direction', 'Branding', 'Event'],
    span: 'small',
    art: 'tech',
    summary: [
      'Lab Co-Lab is a creative space where employees can experiment, learn new skills, and explore ideas beyond their everyday work. Created with the MISIS University FabLab, it brings workshops, events, installations, and communication into one recognisable visual system.',
    ],
    media: [
      { label: 'Community identity', ratio: '16/9', src: '/assets/cases/tech-community/01.png', width: 2688, height: 1512, alt: 'Tech community identity system' },
      { label: 'Workshop communications', ratio: '16/9', src: '/assets/cases/tech-community/02.png', width: 2688, height: 1512, alt: 'Workshop communication layouts' },
      { label: 'Event graphics', ratio: '16/9', src: '/assets/cases/tech-community/03.png', width: 2688, height: 1512, alt: 'Event graphics for the internal tech community' },
      { label: 'Programme materials', ratio: '16/9', src: '/assets/cases/tech-community/04.png', width: 2688, height: 1512, alt: 'Programme and wayfinding materials' },
      { label: 'Digital campaign', ratio: '16/9', src: '/assets/cases/tech-community/05.png', width: 2688, height: 1512, alt: 'Digital campaign graphics' },
    ],
  },
  {
    slug: 'auto-day',
    title: 'Auto Day',
    cardTitle: 'Auto Day',
    client: 'Yandex',
    year: '2025',
    tags: ['Art Direction', 'Event'],
    span: 'large',
    art: 'auto',
    summary: [
      'Auto Day is an industry conference organised by Yandex Ads for automotive professionals. It brings together experts, manufacturers, dealers, and marketers to explore market trends, consumer behaviour, and new advertising solutions.',
      'I led the overall art direction, briefing designers and production partners and maintaining visual consistency from concept development through final production.',
    ],
    media: [
      { label: 'Conference key visual', ratio: '16/9', src: '/assets/cases/auto-day/01.png', width: 2688, height: 1515, alt: 'Auto Day conference key visual' },
      { label: 'Event communications', ratio: '1344/367', src: '/assets/cases/auto-day/02.png', width: 2688, height: 734, alt: 'Auto Day event communication materials' },
      { label: 'Venue identity', ratio: '16/9', src: '/assets/cases/auto-day/03.png', width: 2688, height: 1515, alt: 'Auto Day venue identity' },
      { label: 'Digital touchpoints', ratio: '1344/486', src: '/assets/cases/auto-day/04.png', width: 2688, height: 973, alt: 'Auto Day digital touchpoints' },
      { label: 'Conference environment', ratio: '16/9', src: '/assets/cases/auto-day/05.png', width: 2688, height: 1515, alt: 'Auto Day conference environment' },
    ],
  },
  {
    slug: 'common-cause',
    title: 'Common Cause',
    cardTitle: 'Common Cause',
    client: 'Yandex',
    year: '2026',
    tags: ['Art Direction', 'AI'],
    span: 'large',
    art: 'cause',
    summary: [
      'Common Cause is an internal recognition programme that celebrates employees’ contributions and supports people who go beyond what is expected of them.',
      'Employees earn points that can be exchanged for items in the Common Cause Store, making contribution visible and tangible while reinforcing a sense of shared achievement.',
    ],
    media: [
      { label: 'Campaign cover', ratio: '16/9', src: '/assets/cases/common-cause/01.png', width: 2688, height: 1512, alt: 'Common Cause campaign cover' },
      { label: 'Promotional communication guide', ratio: '1344/366', src: '/assets/cases/common-cause/02.png', width: 2688, height: 733, alt: 'Common Cause promotional communication guide' },
      { label: 'Store launch materials', ratio: '16/9', src: '/assets/cases/common-cause/03.png', width: 2688, height: 1512, alt: 'Common Cause store launch materials' },
      { label: 'Photography', ratio: '1343/324', src: '/assets/cases/common-cause/04.png', width: 2686, height: 649, alt: 'Common Cause campaign photography' },
    ],
  },
  {
    slug: 'event-for-lawyers',
    title: 'Event for Lawyers',
    cardTitle: 'NDA, Event for Lawyers',
    client: 'NDA Bank',
    year: '2025',
    tags: ['Art Direction', 'Branding', 'Event'],
    span: 'small',
    art: 'law',
    summary: [
      'An immersive event for legal professionals, organised by a major bank and built around a detective mystery. Guests stepped into the roles of investigators and worked together to solve a fictional case.',
      'I developed the event’s visual concept and identity, created the illustrations, and art-directed the layouts and event materials.',
    ],
    media: [
      { label: 'Detective quest identity', ratio: '16/9', src: '/assets/cases/event-for-lawyers/01.png', width: 2688, height: 1512, alt: 'Detective quest identity for legal professionals' },
      { label: 'Event photography', ratio: '1344/434', src: '/assets/cases/event-for-lawyers/02.png', width: 2688, height: 869, alt: 'Guests taking part in the legal detective event' },
      { label: 'Campaign artwork', ratio: '16/9', src: '/assets/cases/event-for-lawyers/03.png', width: 2688, height: 1512, alt: 'Campaign artwork for the legal event' },
    ],
  },
  {
    slug: 'igromir',
    title: 'Igromir',
    cardTitle: 'Igromir',
    client: 'Yandex',
    year: '2026',
    tags: ['Art Direction', 'AI', 'Event'],
    span: 'large',
    art: 'igromir',
    summary: [
      'For Comic Con Igromir, we created the Yandex Communities Garden — an interactive booth bringing together Ya.Esports, Dungeons & Yandex, and CO-LAB.',
      'I developed the creative concept and led the art direction of the visual identity, exhibition booth, and supporting materials. The experience extended across the festival through a shared quest connecting multiple Yandex service booths.',
    ],
    media: [
      { label: 'Yandex Communities Garden', ratio: '1344/829', src: '/assets/cases/igromir/01.png', width: 2688, height: 1658, alt: 'Yandex Communities Garden exhibition booth' },
      { label: 'Booth activities', ratio: '1344/368', src: '/assets/cases/igromir/02.png', width: 2688, height: 736, alt: 'Activities inside the Yandex community booth' },
      { label: 'Goose Sensei character', ratio: '3/4', src: '/assets/cases/igromir/03.png', width: 1594, height: 2124, alt: 'Goose Sensei character at Comic Con Igromir' },
      { label: 'Event photography', ratio: '16/9', src: '/assets/cases/igromir/04.png', width: 2688, height: 1512, alt: 'Visitors at the Igromir booth' },
      { label: 'Festival quest', ratio: '1341/755', src: '/assets/cases/igromir/05.png', width: 2682, height: 1510, alt: 'Festival-wide quest materials' },
    ],
  },
  {
    slug: 'delo-v-reklame',
    title: 'Delo v Reklame',
    cardTitle: 'Delo v Reklame',
    client: 'Yandex',
    year: '2024–2025',
    tags: ['Art Direction', 'Branding', 'Event'],
    span: 'small',
    art: 'delo',
    summary: [
      'Delo v Reklame is a series of Yandex Direct conferences focused on digital advertising and business growth. Across 18 months, the series included online and offline events around Russia, each with its own creative concept and visual identity.',
      'I led art direction across the series, covering visual concepts, stage and exhibition design, broadcast graphics, communication materials, and coordination with designers and production partners.',
    ],
    media: [
      { label: 'Conference identity', ratio: '16/9', src: '/assets/cases/delo-v-reklame/01.png', width: 2688, height: 1512, alt: 'Delo v Reklame conference identity' },
      { label: 'Event photography', ratio: '1344/818', src: '/assets/cases/delo-v-reklame/02.png', width: 2688, height: 1636, alt: 'Delo v Reklame conference photography' },
      { label: 'Stage and broadcast design', ratio: '1344/717', src: '/assets/cases/delo-v-reklame/03.png', width: 2688, height: 1434, alt: 'Stage and broadcast design' },
      { label: 'Regional editions', ratio: '1344/545', src: '/assets/cases/delo-v-reklame/04.png', width: 2688, height: 1090, alt: 'Regional Delo v Reklame editions' },
      { label: 'Digital communications', ratio: '1344/795', src: '/assets/cases/delo-v-reklame/05.png', width: 2688, height: 1590, alt: 'Digital communication materials' },
      { label: 'Campaign system', ratio: '1344/545', src: '/assets/cases/delo-v-reklame/06.png', width: 2688, height: 1090, alt: 'Delo v Reklame campaign system' },
      { label: 'Event collateral', ratio: '1344/343', src: '/assets/cases/delo-v-reklame/07.png', width: 2688, height: 687, alt: 'Event collateral and signage' },
      { label: 'Conference documentation', ratio: '16/9', src: '/assets/cases/delo-v-reklame/08.png', width: 2688, height: 1512, alt: 'Conference documentation' },
      { label: 'Conference campaign application', ratio: '1344/517', src: '/assets/cases/delo-v-reklame/09.png', width: 2688, height: 1034, alt: 'Delo v Reklame conference campaign application' },
      { label: 'Conference photography selection', ratio: '1344/522', src: '/assets/cases/delo-v-reklame/10.png', width: 2688, height: 1044, alt: 'Delo v Reklame conference photography selection' },
    ],
  },
  {
    slug: 'china-joy',
    title: 'China Joy',
    cardTitle: 'China Joy',
    client: 'Yandex Ads',
    year: '2024',
    tags: ['Art Direction', 'Booth Design'],
    span: 'wide',
    art: 'china',
    summary: [
      'For China Joy, we created Boost Shop — a gaming-inspired exhibition booth where visitors could explore power-ups for their mobile apps, from acquisition to engagement.',
      'The concept turned advertising metrics into virtual products in a futuristic retail environment. I developed the creative concept, designed the booth, and led the art direction across the project.',
    ],
    media: [
      { label: 'Boost Shop exhibition booth', ratio: '1344/897', src: '/assets/cases/china-joy/01.png', width: 2688, height: 1794, alt: 'Boost Shop exhibition booth at China Joy' },
      { label: 'Retail-inspired environment', ratio: '1344/635', src: '/assets/cases/china-joy/02.png', width: 2688, height: 1271, alt: 'Retail-inspired booth environment' },
      { label: 'Visitor experience', ratio: '1344/897', src: '/assets/cases/china-joy/03.png', width: 2688, height: 1794, alt: 'Visitors exploring the Yandex Ads booth' },
      { label: 'Product communication', ratio: '1344/438', src: '/assets/cases/china-joy/04.png', width: 2688, height: 876, alt: 'Product communication inside the booth' },
      { label: 'Event documentation', ratio: '1343/896', src: '/assets/cases/china-joy/05.png', width: 2686, height: 1792, alt: 'China Joy booth event documentation' },
    ],
  },
  {
    slug: 'nova',
    title: 'SMM and Event Design for Web3',
    cardTitle: 'SMM and Event Design for Web3',
    client: 'Nova Wallet',
    year: '2025–2026',
    tags: ['Art Direction', 'SMM', 'Event'],
    span: 'wide',
    art: 'nova',
    draftCopy: true,
    summary: [
      'An ongoing art-direction and social design practice for Nova Wallet, spanning product updates, ecosystem announcements, event communications, and esports activations.',
      'I developed visual concepts and campaign assets that translate technical Web3 subjects into clear, high-impact stories across social and event formats.',
    ],
    media: [
      { label: 'Nova Wallet staking update', ratio: '16/9', src: '/assets/cases/nova/01.png', width: 2688, height: 1512, alt: 'Nova Wallet staking update campaign' },
      { label: 'Product announcements', ratio: '1344/366', src: '/assets/cases/nova/02.png', width: 2688, height: 733, alt: 'Nova Wallet product announcement graphics' },
      { label: 'Novasama 2025', ratio: '16/9', src: '/assets/cases/nova/03.png', width: 2688, height: 1512, alt: 'Novasama 2025 event identity' },
      { label: 'Esports campaign', ratio: '1344/366', src: '/assets/cases/nova/04.png', width: 2688, height: 733, alt: 'Nova Wallet esports campaign' },
      { label: 'Nova Shots Malta', ratio: '16/9', src: '/assets/cases/nova/05.png', width: 2688, height: 1512, alt: 'Nova Shots Malta campaign' },
      { label: 'Annual recap', ratio: '16/9', src: '/assets/cases/nova/06.png', width: 2688, height: 1512, alt: 'Nova Wallet annual recap campaign' },
    ],
  },
];

export const getProject = (slug: string) => projects.find((project) => project.slug === slug);

export const getNextProject = (slug: string) => {
  const index = projects.findIndex((project) => project.slug === slug);
  return projects[(index + 1) % projects.length];
};
