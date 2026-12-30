// Contrôles du site avant mise en ligne : aucun appel à un serveur tiers, politique de sécurité du contenu présente,
// données lisibles, aucun secret ni chemin de machine dans les fichiers suivis. Sort en erreur au premier défaut.
import { readFileSync, readdirSync, statSync } from 'node:fs';
import { execSync } from 'node:child_process';
import { join } from 'node:path';

const errs = [];
const ko = (m) => errs.push(m);
const html = readFileSync('index.html', 'utf8');

if (!/http-equiv="Content-Security-Policy"/.test(html)) ko('index.html : politique de sécurité du contenu absente');
if (!/script-src 'self'/.test(html) || /script-src[^;"]*unsafe/.test(html)) ko("index.html : script-src doit valoir 'self' sans exception");
if (/<script(?![^>]*\bsrc=)[^>]*>/.test(html)) ko('index.html : script en ligne interdit');
if (/\son[a-z]+\s*=\s*["']/i.test(html)) ko('index.html : gestionnaire d’événement en attribut interdit');

const walk = (d) => readdirSync(d).flatMap((f) => { const p = join(d, f); return statSync(p).isDirectory() ? walk(p) : [p]; });
const site = ['index.html', ...walk('app'), ...walk('engine')];
const ext = /\bsrc\s*=\s*["'](?:https?:)?\/\/|<link[^>]*href\s*=\s*["'](?:https?:)?\/\/|url\(\s*["']?(?:https?:)?\/\/|@import|fetch\(\s*["'`]https?:|import\s*\(?\s*["']https?:|from\s+["']https?:|new\s+(?:WebSocket|EventSource|Worker)|sendBeacon|XMLHttpRequest|\beval\s*\(|new\s+Function|document\.cookie|localStorage|sessionStorage/;
for (const f of site) {
  if (!/\.(html|js|json|css)$/.test(f)) continue;
  const t = readFileSync(f, 'utf8');
  if (f.endsWith('.json')) { try { JSON.parse(t); } catch (e) { ko(`${f} : JSON illisible`); } continue; }
  t.split('\n').forEach((l, i) => { if (ext.test(l)) ko(`${f}:${i + 1} : ressource externe, stockage local ou code évalué interdit`); });
  if (/\.(innerHTML|outerHTML)\s*=(?!\s*'';)/.test(t.replace(/t\.innerHTML = String\(html\)\.replace[^\n]*/, '')) || /insertAdjacentHTML|document\.write/.test(t)) ko(`${f} : écriture de HTML à partir de données interdite`);
}

const tracked = execSync('git ls-files', { encoding: 'utf8' }).split('\n').filter(Boolean);
const secret = /AKIA[0-9A-Z]{16}|gh[pousr]_[A-Za-z0-9]{30,}|github_pat_[A-Za-z0-9_]{30,}|sk-[A-Za-z0-9_-]{30,}|AIza[0-9A-Za-z_-]{35}|-----BEGIN [A-Z ]*PRIVATE KEY|xox[baprs]-[A-Za-z0-9-]{10,}/;
const machine = /\/Users\/[A-Za-z]|\/home\/[a-z]+\/|C:\\Users\\/;
for (const f of tracked) {
  if (/\.(woff2|png|jpg|ico)$/.test(f)) continue;
  if (/(^|\/)\.env(\.|$)|\.pem$|\.key$|credentials/.test(f)) ko(`${f} : type de fichier interdit dans le dépôt`);
  const t = readFileSync(f, 'utf8');
  if (secret.test(t)) ko(`${f} : chaîne qui ressemble à un secret`);
  if (machine.test(t) && f !== 'scripts/check_site.mjs') ko(`${f} : chemin d’une machine personnelle`);
}

if (errs.length) { console.error(errs.join('\n')); console.error(`\n${errs.length} défaut(s).`); process.exit(1); }
console.log(`Site conforme : ${site.length} fichiers servis, ${tracked.length} fichiers suivis contrôlés.`);
