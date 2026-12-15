#!/usr/bin/env node
// Starts an npm-published MCP server through npx, the same way on Linux, macOS and Windows.
//   node .claude/mcp/run.mjs <package> [args...]
// Any *_FILE_PATH environment value that is relative is resolved against the repo root,
// and its folder is created, so data files (like the memory graph) live inside the repo
// and get committed with the work.
import { spawn } from 'node:child_process';
import { mkdirSync } from 'node:fs';
import { dirname, isAbsolute, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..', '..');

for (const [key, value] of Object.entries(process.env)) {
  if (key.endsWith('_FILE_PATH') && value && !isAbsolute(value)) {
    const abs = resolve(root, value);
    mkdirSync(dirname(abs), { recursive: true });
    process.env[key] = abs;
  }
}

const [pkg, ...args] = process.argv.slice(2);
if (!pkg) {
  console.error('usage: node .claude/mcp/run.mjs <package> [args...]');
  process.exit(2);
}

const windows = process.platform === 'win32';
const child = spawn(windows ? 'npx.cmd' : 'npx', ['-y', pkg, ...args], {
  stdio: 'inherit',
  env: process.env,
  shell: windows,
});

child.on('exit', (code, signal) => process.exit(code ?? (signal ? 1 : 0)));
child.on('error', (err) => {
  console.error(`could not start ${pkg}: ${err.message}`);
  process.exit(1);
});
for (const sig of ['SIGINT', 'SIGTERM']) process.on(sig, () => child.kill(sig));
