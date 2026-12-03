// node --test ~/.claude/skills/codex-review/tests/
// (Bản public: bỏ các test ghi PROGRESS.md đồng thời với script của skill khác không có trong bộ này.)
import { test } from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { editProgress } from '../scripts/progress-lock.mjs';

const tmp = () => fs.mkdtempSync(path.join(os.tmpdir(), 'progress-lock-'));

test('a lock left by a dead process is broken, not waited on forever', () => {
  const dir = tmp(), lock = path.join(dir, '.progress.lock');
  fs.mkdirSync(lock); fs.writeFileSync(path.join(lock, 'owner'), JSON.stringify({ pid: 2147483646, at: Date.now() }));
  editProgress(dir, (t) => `${t}- ok\n`);
  assert.match(fs.readFileSync(path.join(dir, 'PROGRESS.md'), 'utf8'), /- ok/);
  assert.equal(fs.existsSync(lock), false);
});

test('a lock older than 30 s is broken even if its pid is alive', () => {
  const dir = tmp(), lock = path.join(dir, '.progress.lock');
  fs.mkdirSync(lock); fs.writeFileSync(path.join(lock, 'owner'), JSON.stringify({ pid: process.pid, at: Date.now() - 31_000 }));
  editProgress(dir, (t) => `${t}- ok\n`);
  assert.match(fs.readFileSync(path.join(dir, 'PROGRESS.md'), 'utf8'), /- ok/);
});

