/**
 * Generates /og.png (the preview card shown when the site link is shared)
 * at build time. Nothing here runs in the visitor's browser.
 *
 * satori turns a layout description into an SVG; resvg turns the SVG into a PNG.
 */
import type { APIRoute } from 'astro';
import { readFile } from 'node:fs/promises';
import satori from 'satori';
import { Resvg } from '@resvg/resvg-js';
import { person } from '../data/resume';

// satori can't read WOFF2, so it uses the static WOFF files from @fontsource/archivo.
const fontPath = (weight: number) => `node_modules/@fontsource/archivo/files/archivo-latin-${weight}-normal.woff`;

const ink = '#111111';
const box = (bg: string, extra: Record<string, unknown> = {}) => ({
  background: bg,
  border: `6px solid ${ink}`,
  boxShadow: `12px 12px 0 0 ${ink}`,
  ...extra,
});

export const GET: APIRoute = async () => {
  const [black, medium] = await Promise.all([readFile(fontPath(900)), readFile(fontPath(500))]);

  const svg = await satori(
    {
      type: 'div',
      props: {
        style: {
          width: '1200px',
          height: '630px',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'flex-start',
          padding: '64px',
          background: '#f6f1e7',
          fontFamily: 'Archivo',
          color: ink,
        },
        children: [
          {
            type: 'div',
            props: {
              style: { display: 'flex', gap: '20px' },
              children: person.stickers.map((text, i) => ({
                type: 'div',
                props: {
                  style: box(i ? '#2ec27e' : '#ff6b9a', {
                    padding: '8px 18px',
                    fontSize: '30px',
                    fontWeight: 500,
                    transform: `rotate(${i ? 2 : -2}deg)`,
                    boxShadow: `6px 6px 0 0 ${ink}`,
                  }),
                  children: text,
                },
              })),
            },
          },
          {
            type: 'div',
            props: {
              style: { display: 'flex', flexDirection: 'column', marginTop: '48px', fontSize: '140px', fontWeight: 900, lineHeight: 1, letterSpacing: '-4px' },
              children: [person.firstName.toUpperCase(), person.lastName.toUpperCase()].map((t) => ({
                type: 'div',
                props: { children: t },
              })),
            },
          },
          {
            type: 'div',
            props: {
              style: box('#ffd23f', { display: 'flex', alignSelf: 'flex-start', marginTop: '40px', padding: '12px 26px', fontSize: '44px', fontWeight: 900, lineHeight: 1 }),
              children: person.role,
            },
          },
        ],
      },
    },
    {
      width: 1200,
      height: 630,
      fonts: [
        { name: 'Archivo', data: black, weight: 900, style: 'normal' },
        { name: 'Archivo', data: medium, weight: 500, style: 'normal' },
      ],
    },
  );

  const png = new Resvg(svg).render().asPng();
  return new Response(new Uint8Array(png), { headers: { 'Content-Type': 'image/png' } });
};
