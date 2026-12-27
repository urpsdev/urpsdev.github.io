import { company } from '../data/company';

const paths = [
  '/',
  '/services.html',
  '/clients.html',
  '/compliance.html',
  '/about.html',
  '/careers.html',
  '/contact.html',
  '/privacy.html',
  '/terms.html',
];

export const GET = () =>
  new Response(
    `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${paths.map((p) => `  <url><loc>${company.url}${p}</loc></url>`).join('\n')}
</urlset>
`,
    { headers: { 'Content-Type': 'application/xml' } },
  );
