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

Accents are only ever background fills, never text colour on the paper background.

| Name   | Hex       | Text on it                                 |
| ------ | --------- | ------------------------------------------ |
| paper  | `#F6F1E7` | ink `#111111`, 16.8:1                      |
| yellow | `#FFD23F` | ink, 13.1:1                                |
| green  | `#2EC27E` | ink, 8.2:1                                 |
| pink   | `#FF6B9A` | ink, 7.0:1                                 |
| blue   | `#3A5BFF` | **white only**, 5.1:1 (ink fails at 3.7:1) |

### The résumé download

The site has a "Résumé ↓" button in the hero, a Résumé section with a preview of the page,
and a `resume` command in the terminal. They all use two files:

- `public/Reevon-Dsouza-Resume.pdf`: the PDF visitors download
- `src/assets/resume-preview.png`: the picture of page one (Astro turns it into small AVIF/WebP files)

Both are made from your LaTeX resume with **the phone number removed**. Never copy a resume
PDF into `public/` by hand: your real PDFs contain your phone number.

When your resume changes, run this from the `portfolio` folder (needs MiKTeX, which you have):

```bash
npm run resume -- ../latest/reevon_dsouza.tex
```

Then update `resume.updated` in `src/data/resume.ts` (e.g. `'Dec 2026'`), commit and push.
The script refuses to publish if anything that looks like a phone number is still in the file.

### Easter eggs

**A pop-up terminal** (code: `src/components/Terminal.astro`). Visitors open it with the
**>\_ Terminal** button in the bottom-left corner, or by pressing the **`** key. Esc, the ✕,
clicking outside, or typing `exit` closes it. Up/Down arrows recall earlier commands.
All output comes from `src/data/resume.ts`, so it stays in sync with the page.

| Command                                | What happens                                                           |
| -------------------------------------- | ---------------------------------------------------------------------- |
| `help` or `?`                          | Lists the commands                                                     |
| `resume` or `cv`                       | Opens the résumé PDF in a new tab                                      |
| `whoami`, `about`                      | Name, role, location; the About text                                   |
| `ls`                                   | Lists the sections                                                     |
| `projects`, `experience`, `skills`, `education`, `contact` | Prints that section as terminal output                 |
| `cd <section>`                         | Closes the terminal and jumps there (e.g. `cd projects`)               |
| `open github` / `open linkedin`        | Opens the profile in a new tab                                         |
| `ping`                                 | Times a real regex lookup and compares it to the old 1.2 s LLM router  |
| `chaos`                                | Toggles chaos mode: every box on the page tilts crooked                |
| `rm -rf /`                             | The window shakes: "Blocked by a guardrail node"                       |
| `sudo <anything>`                      | "visitor is not in the sudoers file. This incident will be reported." |
| `sudo hire reevon`                     | Opens the visitor's email app with a pre-filled subject line to you    |
| anything unknown                       | If it matches a route-box keyword, suggests where to `cd`              |

Also:

- The **Konami code** (↑ ↑ ↓ ↓ ← → ← → B A) anywhere on the page toggles chaos mode.
- Developers who open the browser console get a hello that points them to the terminal.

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

- [Archivo](https://fonts.google.com/specimen/Archivo) and
  [JetBrains Mono](https://www.jetbrains.com/lp/mono/), both under the SIL Open Font License.
  They are installed from npm (`@fontsource-variable/*`) and served from this site.
