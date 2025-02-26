import { strict as assert } from 'assert';
import { execFileSync } from 'child_process';
import { fileURLToPath } from 'url';
import { dirname, join } from 'path';

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);
const cli = join(__dirname, '../src/cli.js');

const out = execFileSync(cli, ['help']).toString();
assert(out.includes('Usage: querylens search'))
