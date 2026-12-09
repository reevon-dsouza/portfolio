/**
 * Builds the website copy of your resume from your LaTeX source.
 *
 *   npm run resume -- ../latest/reevon_dsouza.tex
 *
 * 1. Copies the .tex and removes the phone-number line (and the "|" after it),
 *    so your phone number is never published.
 * 2. Compiles it with pdflatex into a temporary folder (needs MiKTeX/TeX Live).
 * 3. Writes public/Reevon-Dsouza-Resume.pdf (the download) and
 *    src/assets/resume-preview.png (the picture shown on the page, via pdftoppm).
 *
 * Your original .tex is never changed.
 */
import { execFileSync } from 'node:child_process';
import { copyFileSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join, resolve } from 'node:path';

const source = process.argv[2];
if (!source) {
  console.error('Usage: npm run resume -- <path to your resume .tex>');
  process.exit(1);
}

const tex = readFileSync(resolve(source), 'utf8');
const nl = tex.includes('\r\n') ? '\r\n' : '\n';
const lines = tex.split(/\r?\n/);

// A phone line is just a number like "+91 12345 67890" on its own line.
const phone = /^\+?\d[\d\s-]{7,}$/;
const at = lines.findIndex((l) => phone.test(l.trim()));
if (at >= 0) lines.splice(at, lines[at + 1]?.trim() === '\\ | \\' ? 2 : 1);
const clean = lines.join(nl);

// Safety net: refuse to publish if anything phone-like is still in the file.
if (clean.split(/\r?\n/).some((l) => phone.test(l.trim()) || /\+\d{2}\s?\d{4,}/.test(l))) {
  console.error('Something that looks like a phone number is still in the resume. Nothing was published.');
  process.exit(1);
}

const work = mkdtempSync(join(tmpdir(), 'resume-'));
try {
  writeFileSync(join(work, 'resume.tex'), clean);
  execFileSync('pdflatex', ['-interaction=nonstopmode', '-halt-on-error', 'resume.tex'], { cwd: work, stdio: 'ignore' });
  execFileSync('pdftoppm', ['-png', '-r', '160', '-singlefile', 'resume.pdf', 'preview'], { cwd: work });
  copyFileSync(join(work, 'resume.pdf'), 'public/Reevon-Dsouza-Resume.pdf');
  copyFileSync(join(work, 'preview.png'), 'src/assets/resume-preview.png');
  console.log('Updated public/Reevon-Dsouza-Resume.pdf and src/assets/resume-preview.png');
} catch (error) {
  console.error('Build failed. Check that pdflatex and pdftoppm are installed.', error.message);
  process.exitCode = 1;
} finally {
  rmSync(work, { recursive: true, force: true });
}
