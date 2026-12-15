// Converts raw PNG/JPG exports in ./assets-src/<app>/<key>.png to optimised WebP in ./public/assets/<app>/.
//
//   <key>.webp        main image, max 1600 px wide
//   <key>.w800.webp   800 px copy for phones and small cards (only when the main image is wider than 1000 px)
//
// Name a source <key>.full.png for design-system boards and flow maps: those are kept up to 2400 px for the
// full-size viewer and get a small corner ownership mark. Foundations boards and flow maps (foundations.png,
// flow.png) get the same mark. Every file carries EXIF + XMP copyright metadata.
//
// Run with `npm run images`. Sources in ./assets-src are git-ignored on purpose: only web-sized copies are published.
import fs from 'node:fs';
import path from 'node:path';
import sharp from 'sharp';

const SRC = path.resolve('assets-src');
const OUT = path.resolve('public/assets');
const OWNER = 'Anushka Srivastava';
const SITE = 'https://anushka2478.github.io/Portfolio/';
const YEAR = new Date().getFullYear();
const RIGHTS = `© ${YEAR} ${OWNER}. All rights reserved. Shown for portfolio review only; not for reuse.`;
const xmp = `<?xpacket begin="" id="W5M0MpCehiHzreSzNTczkc9d"?>
<x:xmpmeta xmlns:x="adobe:ns:meta/"><rdf:RDF xmlns:rdf="http://www.w3.org/1999/02/22-rdf-syntax-ns#">
<rdf:Description rdf:about="" xmlns:dc="http://purl.org/dc/elements/1.1/" xmlns:xmpRights="http://ns.adobe.com/xap/1.0/rights/"
 xmlns:plus="http://ns.useplus.org/ldf/xmp/1.0/" xmlns:photoshop="http://ns.adobe.com/photoshop/1.0/">
<dc:creator><rdf:Seq><rdf:li>${OWNER}</rdf:li></rdf:Seq></dc:creator>
<dc:rights><rdf:Alt><rdf:li xml:lang="x-default">${RIGHTS}</rdf:li></rdf:Alt></dc:rights>
<xmpRights:Marked>True</xmpRights:Marked><xmpRights:WebStatement>${SITE}</xmpRights:WebStatement>
<photoshop:Credit>${OWNER}</photoshop:Credit><plus:Licensor><rdf:Seq><rdf:li rdf:parseType="Resource"><plus:LicensorURL>${SITE}</plus:LicensorURL></rdf:li></rdf:Seq></plus:Licensor>
</rdf:Description></rdf:RDF></x:xmpmeta><?xpacket end="w"?>`;
const exif = { IFD0: { Artist: OWNER, Copyright: RIGHTS } };

/** Small, semi-transparent ownership mark for the bottom-right corner. */
const mark = (w) => {
  // Small and low-contrast: a credit, not a stamp. Narrow (phone) screens get the short form.
  const fs_ = Math.max(11, Math.round(w * 0.009));
  const text = w < 1000 ? `© ${OWNER}` : `© ${OWNER} · anushka2478.github.io/Portfolio`;
  const tw = Math.round(text.length * fs_ * 0.56) + fs_ * 2, th = Math.round(fs_ * 2.1);
  return { tw, th, svg: Buffer.from(`<svg xmlns="http://www.w3.org/2000/svg" width="${tw}" height="${th}"><rect width="100%" height="100%" rx="${th / 2}" fill="#1c1f26" fill-opacity="0.38"/><text x="50%" y="52%" dominant-baseline="middle" text-anchor="middle" font-family="DejaVu Sans, Arial, sans-serif" font-size="${fs_}" fill="#ffffff" fill-opacity="0.92">${text}</text></svg>`) };
};

const write = (img, out) => img.withExif(exif).withXmp(xmp).webp({ quality: 82, effort: 6 }).toFile(out);

let n = 0;
for (const app of fs.existsSync(SRC) ? fs.readdirSync(SRC) : []) {
  const dir = path.join(SRC, app);
  if (!fs.statSync(dir).isDirectory()) continue;
  fs.mkdirSync(path.join(OUT, app), { recursive: true });
  for (const f of fs.readdirSync(dir)) {
    if (!/\.(png|jpe?g)$/i.test(f)) continue;
    const key = f.replace(/(\.full)?\.(png|jpe?g)$/i, '');
    const full = /\.full\.(png|jpe?g)$/i.test(f);
    // Every published image carries a small corner credit, so a saved copy still says whose work it is.
    const marked = true;
    const max = full ? 2400 : 1600;
    let buf = await sharp(path.join(dir, f)).resize({ width: max, withoutEnlargement: true }).png().toBuffer();
    const { width, height } = await sharp(buf).metadata();
    if (marked) {
      const m = mark(width);
      const pad = Math.round(m.th * 0.6);
      buf = await sharp(buf).composite([{ input: m.svg, left: Math.max(0, width - m.tw - pad), top: Math.max(0, height - m.th - pad) }]).png().toBuffer();
    }
    await write(sharp(buf), path.join(OUT, app, `${key}.webp`));
    n++;
    const small = path.join(OUT, app, `${key}.w800.webp`);
    if (width > 1000) { await write(sharp(buf).resize({ width: 800 }), small); n++; }
    else if (fs.existsSync(small)) fs.rmSync(small);
    // 400 px copy for thumbnails and small cards, so a 120–200 px slot never downloads an 800+ px file.
    const tiny = path.join(OUT, app, `${key}.w400.webp`);
    if (width > 600) { await write(sharp(buf).resize({ width: 400 }), tiny); n++; }
    else if (fs.existsSync(tiny)) fs.rmSync(tiny);
  }
}
// The avatar is kept as two hand-picked sizes; refresh its metadata from the source.
const avatar = path.join(SRC, 'character-anushka-3d-source.png');
if (fs.existsSync(avatar)) {
  fs.mkdirSync(path.join(OUT, 'character'), { recursive: true });
  for (const w of [400, 800]) { await sharp(avatar).resize({ width: w }).withExif(exif).withXmp(xmp).webp({ quality: 86, effort: 6 }).toFile(path.join(OUT, 'character', `anushka-3d-${w}.webp`)); n++; }
}
console.log(`Converted ${n} images → public/assets`);
