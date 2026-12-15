#!/usr/bin/env node
// SessionStart hook: prints a short briefing that Claude Code adds to the context:
// branch, recent commits, uncommitted work and the latest session log entry.
// memory/STATE.md and memory/KNOWLEDGE.md are loaded separately through CLAUDE.md.
import { existsSync, readFileSync } from 'node:fs';
import { join } from 'node:path';
import { git, readInput, root } from './lib.mjs';

await readInput();
const out = ['# Session briefing (from .claude/hooks/session-start.mjs)'];

const branch = git('rev-parse', '--abbrev-ref', 'HEAD');
if (branch) {
  out.push(`Branch: ${branch}`);
  const log = git('log', '-8', '--date=short', '--format=%h %ad %s');
  if (log) out.push('', 'Recent commits:', ...log.split('\n').map((l) => `- ${l}`));
  const dirty = git('status', '--porcelain');
  if (dirty) {
    const lines = dirty.split('\n');
    out.push('', `Uncommitted changes (${lines.length}), possibly left by an earlier session:`);
    out.push(...lines.slice(0, 15).map((l) => `- ${l}`));
  }
}

const sessions = join(root, 'memory', 'SESSIONS.md');
if (existsSync(sessions)) {
  // Blank out fenced code blocks so the format example is not taken for an entry.
  const text = readFileSync(sessions, 'utf8').replace(/```[\s\S]*?```/g, (m) => m.replace(/[^\n]/g, ' '));
  const start = text.indexOf('\n## ');
  if (start !== -1) {
    const next = text.indexOf('\n## ', start + 4);
    const latest = text.slice(start + 1, next === -1 ? undefined : next).trim();
    out.push('', 'Latest entry in memory/SESSIONS.md:', latest);
  }
}

out.push(
  '',
  'Memory: the facts above, memory/STATE.md and memory/KNOWLEDGE.md are the project memory.',
  'For anything else, search the knowledge graph (memory MCP: search_nodes, open_nodes) before asking the user again.',
);
console.log(out.join('\n'));
