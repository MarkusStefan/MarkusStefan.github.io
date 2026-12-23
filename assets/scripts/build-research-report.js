import fs from 'fs';
import path from 'path';
import { renderMarkdown } from './render-math.js';

export function buildResearchReport() {
  const directory = path.join(process.cwd(), 'research', 'aligned-causal-representations');
  const source = path.join(directory, 'report.md');
  if (!fs.existsSync(source)) return;

  const html = renderMarkdown(fs.readFileSync(source, 'utf8'));

  const output = path.join(directory, 'index.html');
  const page = fs.readFileSync(output, 'utf8');
  const start = '<!-- RESEARCH_REPORT_START -->';
  const end = '<!-- RESEARCH_REPORT_END -->';
  const before = page.indexOf(start);
  const after = page.indexOf(end);
  if (before < 0 || after < before) throw new Error('Research report markers are missing');
  fs.writeFileSync(output, page.slice(0, before + start.length) + '\n' + html + page.slice(after));
}
