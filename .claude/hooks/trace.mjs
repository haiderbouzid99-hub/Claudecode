#!/usr/bin/env node
// PostToolUse hook: appends one JSON line per file change or shell command to
// .trace/YYYY-MM-DD.jsonl, so every change can be traced to a session and a time.
// Read-only commands and git commit/push are skipped: they add noise, and logging a
// commit would leave the tree dirty right after committing.
import { appendFileSync, mkdirSync } from 'node:fs';
import { isAbsolute, join, relative } from 'node:path';
import { readInput, root } from './lib.mjs';

const READ_ONLY = /^\s*(ls|cat|pwd|echo|head|tail|wc|grep|rg|find|which|tree|stat|du|df|date|git\s+(status|log|diff|show|branch|remote|fetch|rev-parse|ls-files|ls-remote|config\s+--get))\b/;
const COMMITS = /\bgit\s+(commit|push)\b/;

const input = await readInput();
const tool = input.tool_name;
const toolInput = input.tool_input || {};
const entry = { ts: new Date().toISOString(), session: input.session_id || null, tool };

if (tool === 'Bash') {
  const cmd = String(toolInput.command || '').trim();
  if (!cmd || READ_ONLY.test(cmd) || COMMITS.test(cmd)) process.exit(0);
  entry.cmd = cmd.length > 400 ? cmd.slice(0, 400) + '…' : cmd;
  if (toolInput.description) entry.why = String(toolInput.description).slice(0, 200);
} else {
  const file = toolInput.file_path || toolInput.notebook_path;
  if (!file) process.exit(0);
  const rel = (isAbsolute(file) ? relative(root, file) : file).split('\\').join('/');
  if (rel.startsWith('..') || rel.startsWith('.trace/')) process.exit(0); // outside the repo, or the trace itself
  entry.file = rel;
}

try {
  const dir = join(root, '.trace');
  mkdirSync(dir, { recursive: true });
  appendFileSync(join(dir, `${entry.ts.slice(0, 10)}.jsonl`), JSON.stringify(entry) + '\n');
} catch {
  // Never block the tool call because the trace could not be written.
}
