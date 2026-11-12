// @ts-check
import { defineConfig, fontProviders } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import tailwindcss from '@tailwindcss/vite';

// Your live URL. Used for canonical links, the sitemap and social-share previews.
// Change this to your real domain once you have one (see README → "Custom domain").
const SITE = 'https://reevon-dsouza.netlify.app';

export default defineConfig({
  site: SITE,
  // Static HTML only: no server code, nothing to hack at runtime.
  output: 'static',
  integrations: [sitemap()],
  // No Markdown code blocks on this site. Turning the highlighter off avoids its
  // inline styles, which a strict Content-Security-Policy would block.
  markdown: { syntaxHighlight: false },

  // Self-hosted variable fonts. Astro copies the files into the build, writes the
  // @font-face rules and creates size-matched fallback fonts so text doesn't jump
  // when the real font arrives (that jump is what "layout shift" / CLS measures).
  fonts: [
    {
      provider: fontProviders.local(),
      name: 'Archivo',
      cssVariable: '--font-archivo',
      fallbacks: ['Arial', 'sans-serif'],
      options: {
        variants: [
          {
            // This file has both a weight axis (100–900) and a width axis (62–125%).
            src: ['@fontsource-variable/archivo/files/archivo-latin-wdth-normal.woff2'],
            weight: '100 900',
            stretch: '62% 125%',
            style: 'normal',
          },
        ],
      },
    },
    {
      provider: fontProviders.local(),
      name: 'JetBrains Mono',
      cssVariable: '--font-jetbrains',
      fallbacks: ['ui-monospace', 'monospace'],
      options: {
        variants: [
          {
            src: ['@fontsource-variable/jetbrains-mono/files/jetbrains-mono-latin-wght-normal.woff2'],
            weight: '100 800',
            style: 'normal',
          },
        ],
      },
    },
  ],

  // Content-Security-Policy, part 1 of 2. Astro hashes every inline script and style
  // it outputs and puts them in a <meta> tag, so we never need 'unsafe-inline'.
  // Part 2 (frame-ancestors, HSTS, etc.) lives in public/_headers, because those
  // rules only work as real HTTP headers.
  security: {
    csp: {
      directives: [
        "default-src 'self'",
        "img-src 'self'",
        "font-src 'self'",
        "connect-src 'self'",
        "object-src 'none'",
        "base-uri 'none'",
        "form-action 'none'",
      ],
      scriptDirective: { resources: ["'self'"] },
      styleDirective: { resources: ["'self'"] },
    },
  },

  vite: {
    plugins: [tailwindcss()],
  },
});
