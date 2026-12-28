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

// satori can't read WOFF2, so it uses the static WOFF files from @fontsource/space-grotesk.
const fontPath = (weight: number) => `node_modules/@fontsource/space-grotesk/files/space-grotesk-latin-${weight}-normal.woff`;

const div = (style: Record<string, unknown>, children: unknown) => ({ type: 'div', props: { style: { display: 'flex', ...style }, children } });

export const GET: APIRoute = async () => {
  const [bold, regular] = await Promise.all([readFile(fontPath(700)), readFile(fontPath(400))]);

  const svg = await satori(
    div(
      { width: '1200px', height: '630px', boxSizing: 'border-box', flexDirection: 'column', justifyContent: 'space-between', padding: '80px', background: '#ffffff', color: '#0a0a0b', fontFamily: 'Space Grotesk' },
      [
        div({ justifyContent: 'space-between', alignItems: 'flex-start' }, [
          div({ flexDirection: 'column', fontSize: '136px', fontWeight: 700, lineHeight: 1, letterSpacing: '-6px' }, [
            div({}, 'Hi, I’m'),
            div({}, person.firstName),
          ]),
          div(
            { width: '200px', height: '200px', borderRadius: '100px', alignItems: 'center', justifyContent: 'center', background: '#0a0a0b', color: '#ffffff', fontSize: '100px', fontWeight: 700 },
            person.firstName[0],
          ),
        ]),
        div({ flexDirection: 'column', fontSize: '36px', lineHeight: 1.4 }, [
          div({ fontWeight: 700 }, person.role),
          div({ color: '#5f5f68' }, person.pitch),
        ]),
      ],
    ) as Parameters<typeof satori>[0],
    {
      width: 1200,
      height: 630,
      fonts: [
        { name: 'Space Grotesk', data: bold, weight: 700, style: 'normal' },
        { name: 'Space Grotesk', data: regular, weight: 400, style: 'normal' },
      ],
    },
  );

  const png = new Resvg(svg).render().asPng();
  return new Response(new Uint8Array(png), { headers: { 'Content-Type': 'image/png' } });
};
