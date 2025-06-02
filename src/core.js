import { readFileSync, readdirSync, statSync } from 'fs';
import { join } from 'path';

export function walk(dir, acc=[]) {
  for (const e of readdirSync(dir)) {
    const p = join(dir, e);
    const s = statSync(p);
    if (s.isDirectory() && !e.startsWith('.') && e !== 'node_modules') walk(p, acc);
    else if (s.isFile() && /\.(js|ts|mjs|cjs|json|md|txt)$/i.test(p)) acc.push(p);
  }
  return acc;
}

export function search(root, q) {
  const files = walk(root);
  const results = [];
  const ql = q.toLowerCase();
  for (const f of files) {
    try {
      const txt = readFileSync(f, 'utf8');
      const lines = txt.split(/\r?\n/);
      lines.forEach((line, i) => {
        if (line.toLowerCase().includes(ql)) {
          results.push({ file: f, line: i+1, text: line.trim() });
        }
      });
    } catch {}
  }
  return results;
}

export function summarize(results) {
  const byFile = new Map();
  for (const r of results) {
    const k = r.file;
    if (!byFile.has(k)) byFile.set(k, 0);
    byFile.set(k, byFile.get(k)+1);
  }
  const top = [...byFile.entries()].sort((a,b)=>b[1]-a[1]).slice(0,5);
  return top.map(([file,count])=>`- ${file} (${count} hits)`).join('\n');
}
