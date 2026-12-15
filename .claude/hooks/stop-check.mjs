#!/usr/bin/env node
// Stop hook: if THIS session changed files that are not committed and pushed, ask Claude
// once to update the memory files and push before finishing. Cloud containers are
// deleted after a session, so unpushed work and memory would be lost.
// It never blocks twice in a row (stop_hook_active), and it ignores changes that
// earlier sessions left behind.
import { existsSync, readFileSync } from 'node:fs';
import { join } from 'node:path';
import { git, readInput, root } from './lib.mjs';

const input = await readInput();
if (input.stop_hook_active || !input.session_id) process.exit(0);
if (git('rev-parse', '--is-inside-work-tree') !== 'true') process.exit(0);

// Did this session change anything since the last commit?
const lastCommit = Date.parse(git('log', '-1', '--format=%cI') || '1970-01-01T00:00:00Z');
const today = new Date().toISOString().slice(0, 10);
const traceFile = join(root, '.trace', `${today}.jsonl`);
let changedHere = false;
if (existsSync(traceFile)) {
  for (const line of readFileSync(traceFile, 'utf8').split('\n')) {
    if (!line) continue;
    try {
      const e = JSON.parse(line);
      if (e.session === input.session_id && Date.parse(e.ts) > lastCommit) {
        changedHere = true;
        break;
      }
    } catch {}
  }
}

const dirty = (git('status', '--porcelain') || '').split('\n').filter(Boolean);
const ahead = Number(git('rev-list', '--count', '@{upstream}..HEAD') || 0);
if (!(changedHere && dirty.length) && !ahead) process.exit(0);

const parts = [];
if (changedHere && dirty.length) {
  const list = dirty.slice(0, 10).map((l) => l.trim()).join(', ');
  parts.push(`${dirty.length} uncommitted change(s): ${list}${dirty.length > 10 ? ', …' : ''}`);
}
if (ahead) parts.push(`${ahead} commit(s) not pushed`);

console.log(
  JSON.stringify({
    decision: 'block',
    reason:
      `Before finishing: ${parts.join('; ')}. ` +
      'Run the handoff skill: update memory/STATE.md, add an entry to memory/SESSIONS.md, ' +
      'add a CHANGELOG line if something user-visible changed, then commit and push. ' +
      'If the user asked you not to commit, or the work is not finished, say so in one line and stop.',
  }),
);
