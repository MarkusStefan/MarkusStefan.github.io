import fs from 'node:fs';
import path from 'node:path';
import matter from 'gray-matter';
import { mathStylesheet, renderMarkdown } from './render-math.js';

const seriesUrl = '/blog/mmm/';
const partNames = ['part-1', 'part-2', 'part-3', 'part-4'];

function renderArticle(markdown) {
  return renderMarkdown(markdown).replace(
    /<p>(<img [^\n]+>)<\/p>\n<p><em>(Figure \d+\.[^\n]+)<\/em><\/p>/g,
    (_, image, caption) => `<figure>${image.replace('<img ', '<img loading="lazy" decoding="async" ')}<figcaption>${caption}</figcaption></figure>`,
  );
}

function escapeHtml(text) {
  return text.replace(/[&<>"]/g, (character) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[character]));
}

function readPage(directory, route = '') {
  const folder = path.join(directory, route);
  const { data, content } = matter(fs.readFileSync(path.join(folder, 'index.md'), 'utf8'));
  return { folder, url: seriesUrl + (route ? `${route}/` : ''), content, ...data };
}

function partNavigation(page, landing, parts) {
  if (page === landing) return '<p class="mmm-back"><a href="/blog/">All blog posts</a></p>';

  const links = parts.map((part, index) => {
    const current = part === page ? ' aria-current="page"' : '';
    return `<a href="${part.url}"${current}>Part ${index + 1}</a>`;
  });
  return `<nav class="mmm-nav" aria-label="Series navigation"><a href="${landing.url}">Series overview</a>${links.join('')}</nav>`;
}

export function buildMmmSeries(directory, template) {
  const landing = readPage(directory);
  const parts = partNames.map((name) => readPage(directory, name));
  const guide = readPage(directory, 'reproducibility');
  const partList = `<ol class="mmm-contents">${parts.map((part) =>
    `<li><a href="${part.url}">${escapeHtml(part.title)}</a><p>${escapeHtml(part.description)}</p></li>`,
  ).join('')}</ol>`;

  for (const page of [landing, ...parts, guide]) {
    const partNumber = parts.indexOf(page) + 1;
    const title = partNumber ? `Part ${partNumber}. ${page.title}` : page.title;
    const content = renderArticle(page.content).replace('<!-- SERIES_PARTS -->', () => partList);
    const seriesStylesheet = path.relative(page.folder, path.join(directory, 'series.css'));
    const fields = {
      title: escapeHtml(title),
      head: `\n\t\t<meta name="description" content="${escapeHtml(page.description)}" />\n\t\t<link rel="canonical" href="https://markusstefan.github.io${page.url}" />\n\t\t<link rel="stylesheet" href="${seriesStylesheet}" />${mathStylesheet(content, page.folder)}`,
      stylesheet: path.relative(page.folder, path.resolve('assets/css/styles.css')),
      articleClass: ' mmm-article',
      navigation: partNavigation(page, landing, parts),
      lede: page === landing ? `\t\t\t\t<p class="lede">${escapeHtml(page.description)}</p>` : '',
      content,
    };
    const html = template.replace(/%(title|head|stylesheet|articleClass|navigation|lede|content)%/g, (_, field) => fields[field]);
    fs.writeFileSync(path.join(page.folder, 'index.html'), html);
  }
  console.log(`wrote ${parts.length} MMM articles, the series overview, and the reproducibility guide`);
}
