export const site = {
  name: 'Transwest Express',
  url: 'https://transwestexpress.ca',
  email: 'dispatch@transwestexpress.ca',
  location: 'Edmonton, Alberta',
  affiliation: 'Part of Guardium Group of Companies',
  description: 'Edmonton-based warehousing, long-haul trucking, refrigerated freight and specialized transportation for businesses.',
};

export const navigation = [
  { href: '/', label: 'Home' },
  { href: '/about', label: 'About Us' },
  { href: '/services', label: 'Services' },
  { href: '/news', label: 'News' },
  { href: '/contact', label: 'Contact' },
];

export const news = [
  {
    slug: 'transwest-express-joins-guardium-group',
    title: 'Transwest Express joins Guardium Group of Companies',
    category: 'Company News',
    summary: 'Edmonton-based Transwest Express is now part of Guardium Group of Companies.',
    image: '/images/hero.webp',
    alt: 'A semi-truck outside an industrial warehouse',
    paragraphs: [
      'Transwest Express is pleased to announce that we are now part of Guardium Group of Companies.',
      'Based in Edmonton, Alberta, Transwest Express provides warehousing, long-haul trucking, refrigerated freight and specialized transportation for businesses.',
      'Customers can reach our dispatch team for quotes and questions about storage, freight or transportation requirements.',
    ],
  },
] as const;
