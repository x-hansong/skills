#!/usr/bin/env bash
# Offline unit tests for tech-slide-polish prompt loader and deterministic guard.
set -euo pipefail
cd "$(dirname "$0")/.."

node - <<'EOF'
const assert = require('assert');
const buildPrompt = require('./evals/tech-slide-polish/prompts/skill_runner.js');
const guard = require('./evals/tech-slide-polish/assertions/slide_guard.js');

(async () => {
  // 1. Prompt loader reads live SKILL.md and both reference files
  const msgs = await buildPrompt({
    vars: {
      mode: 'rewrite',
      slide_context: '卡片每行 <= 18 字',
      raw_copy: '新旧信息易冲突',
    },
  });
  assert.strictEqual(msgs.length, 2);
  assert.ok(msgs[0].content.includes('Slide Audit Order'), 'system prompt missing voice reference');
  assert.ok(msgs[0].content.includes('Three-Tier Carrier Register'), 'system prompt missing three-tier register rule');
  assert.ok(msgs[0].content.includes('Calibrate, Never Flatten'), 'system prompt missing anti-flattening calibration rule');
  assert.ok(msgs[0].content.includes('Deck-local scope guard'), 'system prompt missing deck-local scope guard');
  assert.ok(msgs[0].content.includes('Context-colliding homonym'), 'system prompt missing homonym rule');
  assert.ok(msgs[0].content.includes('Container header/badge scope overreach'), 'system prompt missing container scope rule');
  assert.ok(msgs[0].content.includes('Desensitized Contrast Atlas'), 'system prompt missing atlas');
  assert.ok(!msgs[0].content.includes('name: tech-slide-polish'), 'frontmatter should be stripped');

  // 2. Guard inspects After column (not Before quotes) and verifies kept tokens
  const goodTable = [
    '| 区域 | 原文 (Before) | 问题点 (Issue) | 建议改写 (After) |',
    '| :--- | :--- | :--- | :--- |',
    '| 痛点卡 | 新旧信息易冲突（0.68） | 单字缩略 | 新旧信息容易冲突（0.68） |',
    '',
    '### 移入演讲者备注（Speaker Notes）',
    '补充背景说明。',
  ].join('\n');

  const resPass = guard(goodTable, {
    vars: {
      mode: 'rewrite',
      forbidden_in_after: ['信息易冲突', '/(?<!容)易冲突/'],
      must_keep_tokens: ['0.68'],
      expect_notes_offload: true,
      max_line_chars: 18,
    },
  });
  assert.strictEqual(resPass.pass, true, `expected pass, got: ${resPass.reason}`);

  // 3. Guard catches residual slop in After column and missing placeholder
  const badTable = [
    '| 区域 | 原文 | 问题 | 建议改写 |',
    '| --- | --- | --- | --- |',
    '| 痛点卡 | 新旧信息易冲突 [待填] | 缩略 | 仍然易冲突 |',
  ].join('\n');

  const resFail = guard(badTable, {
    vars: {
      mode: 'rewrite',
      forbidden_in_after: ['易冲突'],
      must_keep_tokens: ['[待填]'],
    },
  });
  assert.strictEqual(resFail.pass, false);
  assert.ok(resFail.reason.includes('易冲突'));
  assert.ok(resFail.reason.includes('[待填]'));

  // 4. Guard enforces Keep-as-is protection for clean prose
  const overEdited = [
    '| 区域 | 原文 | 问题 | 建议改写 |',
    '| --- | --- | --- | --- |',
    '| 卡片 | 评测波动降到 1% | 润色 | 评测波动显著收敛至 1% |',
  ].join('\n');
  const resOverEdit = guard(overEdited, { vars: { mode: 'rewrite', expect_keep_as_is: true } });
  assert.strictEqual(resOverEdit.pass, false);

  const keptClean = '整体表达自然准确，建议保持原样（Keep as-is），无需修改：评测波动降到 1%。';
  const resKept = guard(keptClean, { vars: { mode: 'rewrite', expect_keep_as_is: true } });
  assert.strictEqual(resKept.pass, true, `expected keep pass, got: ${resKept.reason}`);

  // 5. Guard blocks internal skill label leakage (Pass 1..7 / Contrast Atlas)
  const leaked = [
    '| 区域 | 原文 | 问题 | 建议改写 |',
    '| --- | --- | --- | --- |',
    '| 顶栏 | 导语 | 违反 Pass 1 与 Contrast Atlas | 整条删除 |',
  ].join('\n');
  const resLeaked = guard(leaked, { vars: { mode: 'rewrite' } });
  assert.strictEqual(resLeaked.pass, false);
  assert.ok(resLeaked.reason.includes('Leaked internal skill label'));

  // 6. A result quoted in the critique or notes does not count as visible proof.
  const evidenceCase = {
    vars: { mode: 'rewrite' },
    test: { metadata: { must_appear_in_after: ['400', '61%', '86%'] } },
  };
  const comparison = (result) => [
    '| 区域 | 原文 | 问题 | 建议改写 |',
    '| --- | --- | --- | --- |',
    '| 成果 | 覆盖 27 家门店 | 应把 400 次回放的 61% 和 86% 提上来 | ' + result + ' |',
    '',
    '### 演讲者备注',
    '400 次回放，完成率从 61% 提升至 86%。',
  ].join('\n');
  const buried = guard(comparison('覆盖 27 家门店'), evidenceCase);
  assert.strictEqual(buried.pass, false);
  assert.ok(buried.reason.includes('86%'));
  const visible = guard(comparison('同一批 400 次回放，完成率从 61% 提升至 **86%**'), evidenceCase);
  assert.strictEqual(visible.pass, true, visible.reason);

  console.log('OK: tech-slide-polish unit tests passed');
})();
EOF
