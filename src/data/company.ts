export const company = {
  name: 'Urban And Rural Protection Services',
  legalName: 'Urban And Rural Protection Services Private Limited',
  short: 'URPS',
  url: 'https://urps.in',
  email: 'urps.pvt.ltd@gmail.com',
  phones: [
    { label: '+91 90449 08563', tel: '+919044908563' },
    { label: '+91 95652 93096', tel: '+919565293096' },
  ],
  whatsapp: 'https://wa.me/919044908563',
  address: 'G-40, Keshav Complex, Faizabad Road, Sanjay Gandhi Puram, Lucknow, Uttar Pradesh 226016',
  directions:
    'https://www.google.com/maps?daddr=G-40,+Keshav+Complex,+Faizabad+Road,+Sanjay+Gandhi+Puram,+Lucknow,+226016',
};

// Add `number` when you have it and it appears on the site.
export const registrations: { name: string; covers: string; number?: string }[] = [
  { name: 'PSARA licence', covers: 'Private security agency' },
  { name: 'ISO 9001:2015', covers: 'Quality management' },
  { name: 'Company registration (CIN)', covers: 'Private limited company', number: 'U93090UP2020PTC130139' },
  { name: 'EPFO', covers: 'Provident fund for staff' },
  { name: 'ESIC', covers: 'Health insurance for staff' },
  { name: 'GST', covers: 'Tax registration' },
  { name: 'MSME / Udyam', covers: 'Enterprise registration' },
];

export const faqs = [
  {
    q: 'Are your guards PSARA-certified and verified?',
    a: 'Yes. URPS operates under PSARA licensing and deploys guards with KYC and police verification.',
  },
  {
    q: 'What locations do you cover?',
    a: 'We primarily serve Lucknow and sites across Uttar Pradesh, and can support projects in nearby regions.',
  },
  {
    q: 'How fast can you replace a guard?',
    a: 'We commit to quick replacement. For critical sites we can coordinate a replacement within the same day.',
  },
  {
    q: 'Do you provide manpower beyond security?',
    a: 'Yes. We supply trained manpower for operations, housekeeping, loading, machine operation and admin work.',
  },
];
