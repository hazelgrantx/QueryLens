#!/usr/bin/env node
import { readFileSync, readdirSync, statSync } from 'fs';
import { join } from 'path';

function walk(dir, acc=[]) {
  for (const e of readdirSync(dir)) {
    const p = join(dir, e);
    const s = statSync(p);
    if (s.isDirectory() && !e.startsWith('.') && e !== 'node_modules') walk(p, acc);
    else if (s.isFile() && /\.(js|ts|mjs|cjs|json|md|txt)$/i.test(p)) acc.push(p);
  }
  return acc;
}

function search(root, q) {
  const files = walk(root);
  const results = [];
  for (const f of files) {
    try {
      const txt = readFileSync(f, 'utf8');
      const lines = txt.split(/\r?\n/);
      const ql = q.toLowerCase();
      lines.forEach((line, i) => {
        if (line.toLowerCase().includes(ql)) {
          results.push({ file: f, line: i+1, text: line.trim() });
        }
      });
    } catch { /* ignore */ }
  }
  return results;
}

function summarize(results) {
  const byFile = new Map();
  for (const r of results) {
    const k = r.file;
    if (!byFile.has(k)) byFile.set(k, 0);
    byFile.set(k, byFile.get(k)+1);
  }
  const top = [...byFile.entries()].sort((a,b)=>b[1]-a[1]).slice(0,5);
  return top.map(([file,count])=>`- ${file} (${count} hits)`).join('\n');
}

function main() {
  const [, , cmd, ...rest] = process.argv;
  if (!cmd || cmd === 'help') {
    console.log('Usage: querylens search <query> [root=.]');
    console.log('  Examples:');
    console.log('    querylens search TODO');
    console.log('    querylens search import src');
    process.exit(0);
  }
  if (cmd === 'search') {
    const flags = rest.filter(x=>x.startsWith('--'));
    const args = rest.filter(x=>!x.startsWith('--'));
    const q = args[0];
    const root = args[1] || '.';
    if (!q) { console.error('Missing query'); process.exit(1); }
    const results = search(root, q);
    if (!flags.includes('--summary')) {
      for (const r of results) console.log(`${r.file}:${r.line} ${r.text}`);
      console.log('');
    }
    console.log('Summary:\n' + summarize(results));
    return;
  }
  console.error('Unknown command');
  process.exit(1);
}

main();
