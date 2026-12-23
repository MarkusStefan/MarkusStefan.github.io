import fs from 'node:fs';
import path from 'node:path';

const ROOT = process.cwd();
const OUT_DIR = path.join(ROOT, '_site');

const STATIC_ROOT_FILES = ['index.html', '404.html'];
const STATIC_CONTENT_DIRS = ['3d', 'blog', 'cv', 'docs', 'projects', 'research'];
const STATIC_ASSET_DIRS = [
  'assets/css',
  'assets/js',
  'assets/vendor',
  'assets/urls',
  'assets/images/logos',
];

function copyFile(relPath) {
  const src = path.join(ROOT, relPath);
  if (!fs.existsSync(src)) {
    throw new Error(`Missing required source file: ${relPath}`);
  }
  const dest = path.join(OUT_DIR, relPath);
  fs.mkdirSync(path.dirname(dest), { recursive: true });
  fs.copyFileSync(src, dest);
}

function copyDir(relDir, { exclude = () => false } = {}) {
  const srcDir = path.join(ROOT, relDir);
  if (!fs.existsSync(srcDir)) return;
  for (const entry of fs.readdirSync(srcDir, { withFileTypes: true })) {
    const childRel = path.posix.join(relDir, entry.name);
    if (exclude(childRel, entry)) continue;
    if (entry.isDirectory()) {
      copyDir(childRel, { exclude });
    } else if (entry.isFile()) {
      copyFile(childRel);
    }
  }
}

function collectTextCorpus() {
  const parts = [];
  function walk(dir) {
    for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
      const full = path.join(dir, entry.name);
      if (entry.isDirectory()) walk(full);
      else if (/\.(html|js|css|json)$/i.test(entry.name)) {
        parts.push(fs.readFileSync(full, 'utf8'));
      }
    }
  }
  walk(OUT_DIR);
  return parts.join('\n');
}

function existsCaseSensitive(baseDir, relPath) {
  const segments = relPath.split('/').filter(Boolean);
  let cur = baseDir;
  for (const seg of segments) {
    let entries;
    try {
      entries = fs.readdirSync(cur);
    } catch {
      return { ok: false, reason: 'missing directory' };
    }
    if (entries.includes(seg)) {
      cur = path.join(cur, seg);
    } else {
      const match = entries.find((e) => e.toLowerCase() === seg.toLowerCase());
      return {
        ok: false,
        reason: match ? `case mismatch ("${seg}" vs "${match}")` : 'missing',
      };
    }
  }
  return { ok: true };
}

function validateSite() {
  const errors = [];
  const manifests = ['blog/manifest.json', 'projects/manifest.json', 'research/manifest.json'];
  for (const mf of manifests) {
    const fp = path.join(OUT_DIR, mf);
    if (!fs.existsSync(fp)) {
      errors.push(`Missing manifest: ${mf}`);
      continue;
    }
    let data;
    try {
      data = JSON.parse(fs.readFileSync(fp, 'utf8'));
    } catch (e) {
      errors.push(`Invalid JSON in ${mf}: ${e.message}`);
      continue;
    }
    if (!Array.isArray(data) || data.length === 0) {
      errors.push(`Manifest ${mf} must be a non-empty array`);
      continue;
    }
    data.forEach((item, idx) => {
      if (!item || typeof item.title !== 'string' || !item.title.trim()) {
        errors.push(`${mf}[${idx}] missing title`);
      }
      for (const field of ['thumbnail', 'link']) {
        const u = item?.[field];
        if (!u || /^(https?:|mailto:|tel:|#)/i.test(u)) continue;
        const clean = u.split('?')[0].split('#')[0].replace(/^\/+/, '');
        const checkPath = u.endsWith('/') ? `${clean}index.html` : clean;
        const res = existsCaseSensitive(OUT_DIR, checkPath);
        if (!res.ok) errors.push(`${mf}[${idx}].${field} -> ${u} (${res.reason})`);
      }
      if (Array.isArray(item?.thumbnails)) {
        item.thumbnails.forEach((t, ti) => {
          for (const field of ['src', 'poster']) {
            const u = t?.[field];
            if (!u || /^(https?:|data:)/i.test(u)) continue;
            const clean = u.split('?')[0].split('#')[0].replace(/^\/+/, '');
            const res = existsCaseSensitive(OUT_DIR, clean);
            if (!res.ok) errors.push(`${mf}[${idx}].thumbnails[${ti}].${field} -> ${u} (${res.reason})`);
          }
        });
      }
    });
  }

  function walkHtml(dir) {
    for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
      const full = path.join(dir, entry.name);
      if (entry.isDirectory()) walkHtml(full);
      else if (entry.name.endsWith('.html')) {
        const html = fs.readFileSync(full, 'utf8');
        const relHtml = path.relative(OUT_DIR, full).split(path.sep).join('/');
        const attrRe = /(?:href|src|data-animation|data-poster)="([^"]+)"/g;
        let m;
        while ((m = attrRe.exec(html))) {
          const u = m[1];
          if (/^(https?:|mailto:|tel:|#|data:|javascript:)/i.test(u)) continue;
          const clean = u.split('?')[0].split('#')[0];
          if (!clean) continue;
          const targetRel = clean.startsWith('/')
            ? clean.replace(/^\/+/, '')
            : path.posix.normalize(path.posix.join(path.posix.dirname(relHtml), clean));
          const checkTarget = targetRel.endsWith('/') ? `${targetRel}index.html` : targetRel;
          const check = existsCaseSensitive(OUT_DIR, checkTarget);
          if (!check.ok) {
            const dirFallback = existsCaseSensitive(OUT_DIR, path.posix.join(checkTarget, 'index.html'));
            if (!dirFallback.ok) {
              errors.push(`${relHtml}: ${u} -> ${checkTarget} (${check.reason})`);
            }
          }
        }
      }
    }
  }
  walkHtml(OUT_DIR);

  // Validate /assets/ paths referenced in JS data/3D modules
  for (const jsRel of ['assets/js/main.js', 'assets/js/site-data-3d.js', 'assets/js/mode-3d.js']) {
    const content = fs.readFileSync(path.join(OUT_DIR, jsRel), 'utf8');
    const matches = content.matchAll(/['"`](\/assets\/[^'"`${}?]+)(?:\?[^'"`]*)?['"`]/g);
    for (const m of matches) {
      const assetPath = m[1];
      if (assetPath === '/assets/models/avatar.glb') continue; // optional; disabled when ABOUT_AVATAR_GLB is null
      const check = existsCaseSensitive(OUT_DIR, assetPath.replace(/^\/+/, ''));
      if (!check.ok) errors.push(`${jsRel}: ${assetPath} (${check.reason})`);
    }
  }

  if (errors.length > 0) {
    console.error('Site validation failed:');
    for (const err of errors) console.error('  ✗', err);
    process.exit(1);
  }
}

function getDirStats(dir) {
  let files = 0;
  let bytes = 0;
  function walk(d) {
    for (const entry of fs.readdirSync(d, { withFileTypes: true })) {
      const full = path.join(d, entry.name);
      if (entry.isDirectory()) walk(full);
      else if (entry.isFile()) {
        files += 1;
        bytes += fs.statSync(full).size;
      }
    }
  }
  walk(dir);
  return { files, bytes };
}

function main() {
  fs.rmSync(OUT_DIR, { recursive: true, force: true });
  fs.mkdirSync(OUT_DIR, { recursive: true });
  fs.writeFileSync(path.join(OUT_DIR, '.nojekyll'), '');

  for (const file of STATIC_ROOT_FILES) copyFile(file);
  copyFile('assets/favicon.svg');

  // KaTeX fonts are base64-inlined in katex.min.css by render-math.js
  if (!fs.existsSync(path.join(ROOT, 'assets/katex/katex.min.css'))) {
    throw new Error('assets/katex/katex.min.css missing. Run "npm run build" before "npm run build:site".');
  }
  copyFile('assets/katex/katex.min.css');
  if (fs.existsSync(path.join(ROOT, 'assets/katex/LICENSE'))) {
    copyFile('assets/katex/LICENSE');
  }

  for (const dir of STATIC_CONTENT_DIRS) {
    copyDir(dir, {
      exclude: (_rel, entry) => entry.isFile() && entry.name.endsWith('.md'),
    });
  }

  for (const dir of STATIC_ASSET_DIRS) {
    copyDir(dir, {
      exclude: (rel) => rel === 'assets/css/main.css',
    });
  }

  // Always preserve the danger-zone page and SVG placeholder fallback
  copyFile('assets/images/danger-zone.html');
  copyFile('assets/images/placeholder.svg');

  // Copy only images actually referenced by built pages, manifests, CSS, or JS
  const corpus = collectTextCorpus();
  function copyReferencedImages(relDir) {
    const srcDir = path.join(ROOT, relDir);
    if (!fs.existsSync(srcDir)) return;
    for (const entry of fs.readdirSync(srcDir, { withFileTypes: true })) {
      const childRel = path.posix.join(relDir, entry.name);
      if (entry.isDirectory()) {
        if (childRel === 'assets/images/logos') continue;
        copyReferencedImages(childRel);
      } else if (entry.isFile()) {
        if (entry.name === 'danger-zone.html' || entry.name === 'placeholder.svg' || entry.name === 'placeholder.png') continue;
        if (corpus.includes(entry.name)) copyFile(childRel);
      }
    }
  }
  copyReferencedImages('assets/images');

  validateSite();

  const { files, bytes } = getDirStats(OUT_DIR);
  console.log(`✓ built _site (${files} files, ${(bytes / (1024 * 1024)).toFixed(2)} MB) and verified all internal links and manifests`);
}

main();
