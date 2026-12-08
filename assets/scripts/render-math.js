import fs from 'node:fs';
import path from 'node:path';
import { createRequire } from 'node:module';
import katex from 'katex';
import { Marked } from 'marked';

const require = createRequire(import.meta.url);
const assetDirectory = 'assets/katex';

export function mathStylesheet(html, pageDirectory) {
  if (!html.includes('class="katex"')) return '';
  const stylesheet = path.relative(pageDirectory, path.resolve(assetDirectory, 'katex.min.css'));
  return `\n\t\t<link rel="stylesheet" href="${stylesheet}" />`;
}

export function buildMathAssets(root) {
  const dist = path.dirname(require.resolve('katex'));
  const output = path.join(root, assetDirectory);
  const stylesheet = fs.readFileSync(path.join(dist, 'katex.min.css'), 'utf8').replace(
    /src:url\((fonts\/[^)]+\.woff2)\)[^}]+/g,
    (_, font) => {
      const encoded = fs.readFileSync(path.join(dist, font)).toString('base64');
      return `src:url(data:font/woff2;base64,${encoded}) format("woff2")`;
    },
  );
  fs.mkdirSync(output, { recursive: true });
  fs.writeFileSync(path.join(output, 'katex.min.css'), stylesheet);
  fs.copyFileSync(path.join(dist, '..', 'LICENSE'), path.join(output, 'LICENSE'));
}

function renderMath(tex, displayMode) {
  return katex.renderToString(tex, { displayMode, output: 'htmlAndMathml', strict: 'error' });
}

const markdown = new Marked({
  headerIds: false,
  mangle: false,
  extensions: [
    {
      name: 'displayMath',
      level: 'block',
      start: (source) => source.match(/^\$\$/m)?.index,
      tokenizer(source) {
        const match = /^\$\$([\s\S]+?)\$\$[ \t]*(?:\n|$)/.exec(source);
        if (match) return { type: 'displayMath', raw: match[0], tex: match[1].trim() };
      },
      renderer: ({ tex }) => `<div class="math-display">${renderMath(tex, true)}</div>\n`,
    },
    {
      name: 'inlineMath',
      level: 'inline',
      start: (source) => source.match(/\\\(|\$/)?.index,
      tokenizer(source) {
        const match = /^(?:\\\((.+?)\\\)|\$(?![\s$])((?:\\.|[^\\$\n])+?)(?<!\s)\$(?![\d$]))/.exec(source);
        if (match) return { type: 'inlineMath', raw: match[0], tex: (match[1] ?? match[2]).trim() };
      },
      renderer: ({ tex }) => renderMath(tex, false),
    },
  ],
});

export function renderMarkdown(markdownSource, options) {
  return markdown.parse(markdownSource, options);
}
