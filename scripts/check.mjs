import { spawnSync } from 'node:child_process';
import { readdirSync } from 'node:fs';
import { fileURLToPath } from 'node:url';

const root = fileURLToPath(new URL('../', import.meta.url));
const args = process.argv.slice(2);
if (args.length > 1 || args.some(arg => arg !== '--browser')) {
  console.error('Usage: node scripts/check.mjs [--browser]');
  process.exit(2);
}
const files = readdirSync(root).filter(name => name.endsWith('.test.cjs')).sort();
if (!files.length) throw new Error('No unit test files found.');
function run(label, command) {
  console.log('\n=== ' + label + ' ===');
  const result = spawnSync(process.execPath, command, { cwd: root, stdio: 'inherit' });
  if (result.error) throw result.error;
  if (result.status !== 0) process.exit(result.status ?? 1);
}
run('Unit tests', ['--test', ...files]);
run('Content audit', ['study-audit.cjs']);
if (args.includes('--browser')) run('Interview guide browser smoke', ['scripts/interview-smoke.mjs']);
else console.log('\nBrowser not run. Use npm run check:browser after setup.');
