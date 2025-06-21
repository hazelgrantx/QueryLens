import { summarize } from '../src/core.js';

const fake = [
  {file:'a.js', line:1, text:'x'},
  {file:'a.js', line:2, text:'x'},
  {file:'b.js', line:3, text:'x'}
];

const out = summarize(fake);
if (!out.includes('a.js (2 hits)')) throw new Error('bad summarize');
