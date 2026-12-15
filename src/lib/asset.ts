import fs from 'node:fs';
import path from 'node:path';

const base = import.meta.env.BASE_URL.replace(/\/$/, '');

/** Public URL for a file in /public, respecting the GitHub Pages base path. */
export const url = (p: string) => `${base}/${p.replace(/^\//, '')}`;

/** True when an exported screen exists, so pages can show a tidy placeholder instead of a broken image. */
export const hasAsset = (p: string) => fs.existsSync(path.join(process.cwd(), 'public', p.replace(/^\//, '')));

/** Parse an image key: "@x" = browser frame, "%x" = website on a phone, plain = platform default. */
export const parseShot = (key: string, platform: 'phone' | 'browser') => {
  if (key.startsWith('@')) return { kind: 'browser' as const, key: key.slice(1) };
  if (key.startsWith('%')) return { kind: 'phoneweb' as const, key: key.slice(1) };
  return { kind: platform === 'phone' ? ('phone' as const) : ('browser' as const), key };
};

/** Pixel size of a WebP in /public, read from its header (VP8, VP8L or VP8X). */
export const webpSize = (p: string): [number, number] | null => {
  try {
    const b = fs.readFileSync(path.join(process.cwd(), 'public', p.replace(/^\//, '')));
    const kind = b.toString('ascii', 12, 16);
    if (kind === 'VP8X') return [1 + b.readUIntLE(24, 3), 1 + b.readUIntLE(27, 3)];
    if (kind === 'VP8 ') return [b.readUInt16LE(26) & 0x3fff, b.readUInt16LE(28) & 0x3fff];
    if (kind === 'VP8L') { const v = b.readUInt32LE(21); return [1 + (v & 0x3fff), 1 + ((v >> 14) & 0x3fff)]; }
  } catch {}
  return null;
};
export const webpWidth = (p: string) => webpSize(p)?.[0] ?? null;

/** srcset for an image that has an 800 px sibling (<key>.w800.webp), else undefined. */
export const srcsetFor = (p: string): string | undefined => {
  const small = p.replace(/\.webp$/, '.w800.webp');
  const tiny = p.replace(/\.webp$/, '.w400.webp');
  const w = webpWidth(p) ?? 1600;
  const parts = [hasAsset(tiny) && `${url(tiny)} 400w`, hasAsset(small) && `${url(small)} 800w`].filter(Boolean) as string[];
  if (!parts.length) return undefined;
  return [...parts, `${url(p)} ${w}w`].join(', ');
};
