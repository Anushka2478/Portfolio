// sitemap.xml — every indexable page, with its key images, generated at build time.
// Submit https://anushka2478.github.io/Portfolio/sitemap.xml in Google Search Console.
import type { APIRoute } from 'astro';
import { stories } from '../data/stories';
import { ARCHIVED } from '../data/site';
import { url, hasAsset } from '../lib/asset';

const esc = (s: string) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

export const GET: APIRoute = ({ site }) => {
  const abs = (p: string) => new URL(url(p), site).toString();
  const today = new Date().toISOString().slice(0, 10);
  const img = (p: string, title: string) => (hasAsset(p) ? [{ loc: abs(p), title }] : []);
  const pages: { path: string; priority: string; images: { loc: string; title: string }[] }[] = [
    { path: '', priority: '1.0', images: [...img('assets/photo/anushka-640.webp', 'Anushka Srivastava, UI/UX Designer'), ...img('assets/habot/h-dashboard.webp', 'HRMS employee dashboard designed by Anushka Srivastava')] },
    { path: 'work/habot-connect/', priority: '0.9', images: [
      ...img('assets/habot/h-dashboard.webp', 'HABOT CONNECT HRMS dashboard — desktop'),
      ...img('assets/habot/h-m-home.webp', 'HABOT CONNECT HRMS dashboard — mobile'),
      ...img('assets/habot/u-teamdash.webp', 'UDF team dashboard for a team lead'),
      ...img('assets/habot/u-kit.webp', 'UDF mobile component kit'),
    ] },
    ...stories.filter((s) => !ARCHIVED.includes(s.slug)).map((s) => {
      const hero = s.heroShots[0].replace(/^[@%]/, '');
      return { path: `work/${s.slug}/`, priority: '0.8', images: [...img(`assets/${s.slug}/${hero}.webp`, `${s.name} — ${s.type} concept by Anushka Srivastava`), ...img(`assets/${s.slug}/foundations.webp`, `${s.name} design-system foundations`)] };
    }),
    { path: 'design-systems/', priority: '0.7', images: [...img('assets/habot/ds-colors.webp', 'HABOT CONNECT colour tokens'), ...img('assets/habot/ds-shared.webp', 'HABOT CONNECT shared component masters')] },
  ];
  const body = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:image="http://www.google.com/schemas/sitemap-image/1.1">
${pages.map((p) => `  <url>
    <loc>${abs(p.path)}</loc>
    <lastmod>${today}</lastmod>
    <priority>${p.priority}</priority>
${p.images.map((i) => `    <image:image><image:loc>${esc(i.loc)}</image:loc></image:image>`).join('\n')}
  </url>`).join('\n')}
</urlset>
`;
  return new Response(body, { headers: { 'Content-Type': 'application/xml; charset=utf-8' } });
};
