# Reevon Dsouza: portfolio

A one-page, neo-brutalist portfolio. Static HTML built with [Astro](https://astro.build),
styled with [Tailwind CSS](https://tailwindcss.com), deployed on Netlify.

- About 2 KB of JavaScript in total (the "route me" box). Everything else is plain HTML and CSS.
- Fonts are self-hosted. No Google Fonts, analytics, cookies or third-party scripts.
- Strict security headers (see `public/_headers`).

## Run it on your computer

You need [Node.js](https://nodejs.org) 22.23 or newer (`node -v` shows your version).

```bash
npm install        # once, downloads the packages listed in package.json
npm run dev        # starts a live-reloading preview at http://localhost:4321
```

Other commands:

| Command           | What it does                                                         |
| ----------------- | -------------------------------------------------------------------- |
| `npm run build`   | Type-checks, then builds the finished site into `dist/`              |
| `npm run preview` | Serves the built `dist/` folder so you can check it before deploying |
| `npm run check`   | Type-checks only                                                     |

Astro sends anonymous usage stats by default. To switch that off on your machine:
`npx astro telemetry disable`.

## Update your content

**Everything the site says is in one file: [`src/data/resume.ts`](src/data/resume.ts).**
Open it, edit the text, save. If `npm run dev` is running, the browser updates instantly.

- **New job:** copy an object in the `experience` list and change the fields. `id` becomes the
  link target (`#your-id`), so keep it lowercase with dashes.
- **New project:** copy an object in `projects`. `pipeline` is the row of connected boxes.
  To add a GitHub or demo button, add `links: [{ label: 'Code', href: 'https://…' }]`.
- **Big numbers in About:** the `stats` list.
- **Hero headline and fact strip:** `headline` and `heroFacts` in `person`.
- **The "route me" box:** the `routes` list at the bottom. Each `pattern` is a regular
  expression; the first one that matches what the visitor typed wins.
- **Page title and Google snippet:** `seoTitle` and `seoDescription` in `person`.

If you mistype a field name, `npm run build` stops with an error that names the line.

**Never put your phone number, home address or date of birth in this file.** It's public.

### Where the other things live

| File                           | What it is                                                                     |
| ------------------------------ | ------------------------------------------------------------------------------ |
| `src/pages/index.astro`        | The page layout: arranges the sections                                         |
| `src/components/Nav.astro`     | The sticky top bar                                                             |
| `src/components/Hero.astro`    | The first screen                                                               |
| `src/components/Section.astro` | Section wrapper: numbered label, thick rule, big heading                       |
| `src/components/RouteBox.astro`| The "route me" search box and section links                                    |
| `src/layouts/Base.astro`       | `<head>`: title, description, social-share tags, JSON-LD                       |
| `src/styles/global.css`        | Colours, fonts, shadows, the button "press" effect                             |
| `src/pages/og.png.ts`          | Draws the share image (`/og.png`) at build time                                |
| `astro.config.mjs`             | Site URL, fonts, Content-Security-Policy                                       |
| `public/_headers`              | Security headers Netlify sends                                                 |

### Colours (all pass WCAG AA)

Red does almost all the accent work. Yellow and blue appear in one or two places each.

| Name   | Hex       | Where it's used                  | Contrast                                         |
| ------ | --------- | -------------------------------- | ------------------------------------------------ |
| paper  | `#F3EFE6` | background                       | ink on paper 16.3:1                              |
| ink    | `#141210` | text, borders, shadows           |                                                  |
| red    | `#C8261B` | labels, buttons, bullets, dates  | red text on paper 4.9:1, white on red 5.6:1      |
| yellow | `#FFD23F` | "Go" button, text selection      | ink on yellow 12.9:1 (never yellow text)         |
| blue   | `#3A5BFF` | focus ring, "Product Owner" tag  | **white text only**, 5.1:1 (ink fails at 3.7:1)  |

If you change the red, keep it dark enough to pass 4.5:1 as text on the paper.

## Deploy to Netlify

### 1. Put the code on GitHub

1. Create a new **empty** repository on [github.com/new](https://github.com/new), e.g. `portfolio`.
   Don't tick "Add a README".
2. In this folder, run (replace the URL with yours):

   ```bash
   git remote add origin https://github.com/reevon-dsouza/portfolio.git
   git push -u origin main
   ```

### 2. Connect Netlify

1. Sign in at [app.netlify.com](https://app.netlify.com) (you can sign in with GitHub).
2. **Add new site → Import an existing project → GitHub**, then pick your repository.
3. Netlify reads `netlify.toml`, so the settings fill themselves in:
   build command `npm run build`, publish directory `dist`. Click **Deploy**.
4. After a minute you get a URL like `https://random-name-123.netlify.app`.

### 3. Set the site name and URL

1. In Netlify: **Site configuration → Change site name**. `reevon-dsouza` gives you
   `https://reevon-dsouza.netlify.app`, which is what `astro.config.mjs` already expects.
2. If you picked a different name, change `SITE` at the top of `astro.config.mjs` to match,
   then commit and push. The canonical link, sitemap and share image all use it.

From now on, every `git push` to `main` redeploys the site automatically.

### Custom domain (optional)

1. In Netlify: **Domain management → Add a domain** and follow its DNS steps. Netlify turns on
   HTTPS for you.
2. Change `SITE` in `astro.config.mjs` to the new domain, commit, push.

### 4. Check it's live and secure

- Open the site and view the source: you should see `<meta http-equiv="content-security-policy" …>`.
- Paste your URL into [securityheaders.com](https://securityheaders.com). Expect an A or A+.
- Paste your URL into [opengraph.xyz](https://www.opengraph.xyz) to see the share preview.

## Check performance (Lighthouse)

On your live site, in Chrome:

1. Open the page, press `F12` to open DevTools, then go to the **Lighthouse** tab.
2. Select **Mobile** and all four categories, then click **Analyze page load**.

Or from the terminal (uses your installed Chrome):

```bash
npx lighthouse https://reevon-dsouza.netlify.app --view
```

## Keeping it healthy

```bash
npm audit          # lists known security problems in packages
npm outdated       # lists packages with newer versions
```

`package.json` pins `fflate` to 0.8.3 under `overrides`. That's because the share-image library
(`satori`) asks for an older version with a known bug. It only runs at build time, on our own
font files, but the override keeps `npm audit` clean. Remove it once `satori` updates.

## Fonts and licences

- [Archivo](https://fonts.google.com/specimen/Archivo) and
  [JetBrains Mono](https://www.jetbrains.com/lp/mono/), both under the SIL Open Font License.
  They are installed from npm (`@fontsource-variable/*`) and served from this site.
