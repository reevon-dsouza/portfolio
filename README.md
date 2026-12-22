# Reevon Dsouza: portfolio

A one-page, minimal portfolio with light and dark modes. Static HTML built with [Astro](https://astro.build),
styled with [Tailwind CSS](https://tailwindcss.com), deployed on Netlify.

- Very little JavaScript: fade-ins, the snow, the scroll bar at the top, the light/dark switch and the cat. The page works without it.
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

- **New job:** copy an object in the `experience` list and change the fields.
- **New project:** copy an object in `projects`. `pipeline` is the "A → B → C" line under "How it works".
  To add a GitHub or demo link, add `links: [{ label: 'Code', href: 'https://…' }]`.
- **Intro under your name:** `role` and `pitch` in `person`.
- **Picture in the circle:** `public/avatar.svg`. To use a photo, put a square one in `public/` and change
  the `src` of the `<img>` near the top of `src/pages/index.astro`.
- **Skills:** the `skills` list. Logos in the moving strip are matched by name; a skill with no logo is
  just listed below it. If a logo has a different name, add it to `aliases` in `src/components/LogoStrip.astro`.
- **School logo:** put a square image in `public/` and set `logo` on the school.
- **New profile link:** add it to `socials`, and its icon to `icons` in `src/components/Dock.astro`.
- **Page title and Google snippet:** `seoTitle` and `seoDescription` in `person`.

If you mistype a field name, `npm run build` stops with an error that names the line.

**Never put your phone number, home address or date of birth in this file.** It's public.

### Where the other things live

| File                           | What it is                                                                     |
| ------------------------------ | ------------------------------------------------------------------------------ |
| `src/pages/index.astro`        | The page: intro, sections and footer                                           |
| `src/components/Dock.astro`    | The floating icon bar and the light/dark switch                                |
| `src/components/LogoStrip.astro` | The two moving rows of skill logos                                           |
| `src/components/Snow.astro`    | The winter sky and falling snowflakes                                          |
| `src/components/SnowCap.astro` | The snow resting on cards and the icon bar                                     |
| `src/components/Forest.astro`  | The snowy hills and pines at the bottom                                        |
| `src/components/ScrollProgress.astro` | The gradient line at the top that fills as you scroll                   |
| `src/components/Section.astro` | Section wrapper: heading and spacing                                           |
| `src/components/Row.astro`     | One job or school line                                                         |
| `src/components/Tags.astro`    | The small rounded tags                                                         |
| `src/components/PixelArt.astro`| The cat at the end of the page                                                 |
| `src/layouts/Base.astro`       | `<head>`: title, description, social-share tags, JSON-LD                       |
| `src/styles/global.css`        | Colours (light and dark), fonts, winter sky, fade-ins                     |
| `public/theme.js`              | Applies a saved light/dark choice before the page shows                        |
| `src/pages/og.png.ts`          | Draws the share image (`/og.png`) at build time                                |
| `astro.config.mjs`             | Site URL, fonts, Content-Security-Policy                                       |
| `public/_headers`              | Security headers Netlify sends                                                 |

### Colours

They live at the top of `src/styles/global.css`, written as `light-dark(light, dark)`. The page follows
the visitor's system setting until they use the switch in the icon bar.

### Snow theme

To end the winter look, delete the `<Snow />`, `<SnowCap />` and `<Forest />` lines in
`src/pages/index.astro` and `src/components/Dock.astro`. The icy colours are the tokens at the top of
`src/styles/global.css`, the portrait is `public/avatar.svg`, and the cat's scarf is the `R` pixels in
`src/components/PixelArt.astro`.

### The résumé download

The document icon in the bar opens `public/Reevon-Dsouza-Resume.pdf`. It's made from your LaTeX
resume with **the phone number removed**. Never copy a resume PDF into `public/` by hand: your real
PDFs contain your phone number.

When your resume changes, run this from the `portfolio` folder (needs MiKTeX, which you have):

```bash
npm run resume -- ../latest/reevon_dsouza.tex
```

Then commit and push.
The script refuses to publish if anything that looks like a phone number is still in the file.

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

1. In Netlify: **Site configuration → Change site name**. `reev0n` gives you
   `https://reev0n.netlify.app`, which is what `astro.config.mjs` already expects.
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
npx lighthouse https://reev0n.netlify.app --view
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

- Skill logos are from [Simple Icons](https://simpleicons.org) (CC0). Brand and college logos remain
  trademarks of their owners.
- [Space Grotesk](https://fonts.google.com/specimen/Space+Grotesk) and
  [Inter](https://rsms.me/inter/), both under the SIL Open Font License.
  They are installed from npm (`@fontsource-variable/*`) and served from this site.
