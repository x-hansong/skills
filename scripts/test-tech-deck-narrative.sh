#!/usr/bin/env bash
# Offline unit tests for tech-deck-narrative prompt loader and cross-slide deterministic guard.
set -euo pipefail
cd "$(dirname "$0")/.."

node - <<'EOF'
const assert = require('assert');
const buildPrompt = require('./evals/tech-deck-narrative/prompts/skill_runner.js');
const guard = require('./evals/tech-deck-narrative/assertions/deck_guard.js');

(async () => {
  // 1. Prompt loader reads live SKILL.md and both reference files without frontmatter leak
  const msgs = await buildPrompt({
    vars: {
      mode: 'replan',
      deck_context: '四页总分总章节',
      raw_deck: '### S15 思考\n11.5 天 → 1~2 天',
    },
  });
  assert.strictEqual(msgs.length, 2);
  assert.ok(msgs[0].content.includes('Cross-Slide Audit Order'), 'system prompt missing reveal rules');
  assert.ok(msgs[0].content.includes('Genre Contract'), 'system prompt missing genre contract');
  assert.ok(msgs[0].content.includes('Cross-generation causal disconnect'), 'system prompt missing causal-gap rule');
  assert.ok(msgs[0].content.includes('Dual-overview & pseudo-peer Sub-slide 1'), 'system prompt missing dual-overview rule');
  assert.ok(msgs[0].content.includes('Desensitized Multi-Slide Contrast Atlas'), 'system prompt missing atlas');
  assert.ok(!msgs[0].content.includes('name: tech-deck-narrative'), 'frontmatter should be stripped');

  const enMsgs = await buildPrompt({
    vars: { mode: 'diagnose', lang: 'en', deck_context: 'Executive Summary + 3 detail slides', raw_deck: '### S01 Executive Summary' },
  });
  assert.ok(enMsgs[1].content.includes('Please audit and replan'), 'English runner prompt missing');

  // 2. Guard verifies spoiler removed from S15/S17 while surviving on unchanged S18 + notes sync
  const rawDeck = [
    '### S15 演进思考',
    '阶段一：单问题自动修复 [约 3 天 → 数小时] | 阶段二：全流程自动流转 [11.5 天 → 1~2 天]',
    '### S17 多 Agent 工单自动流转',
    '右下成果：平均周期 11.5 天 → 1~2 天，自动解决 25% 工单 [待填]',
    '### S18 整体成果',
    '总账：平均周期 11.5 天 → 1~2 天，自动解决 25% 工单 [待填]',
  ].join('\n');

  const goodReplan = [
    '| Slide / Region | Original (Before) | Issue | Suggested Rewrite (After) |',
    '| :--- | :--- | :--- | :--- |',
    '| `S15 下层双框` | 阶段一：单问题自动修复（3天→数小时） / 阶段二：全流程自动流转（11.5天→1~2天） | 思考页提前剧透结果且标题飘移 | `① 单问题自动迭代` / `② 多 Agent 工单自动流转`（删结果胶囊） |',
    '| `S17 右卡 3 · 成果` | 平均周期 11.5 天 → 1~2 天，自动解决 25% 工单 | 分项页越级报总账 | 打通 7×24 小时自动去重派单闭环，独立审查保障全量评测零回退 |',
    '| `S18（总收）` | 11.5 天 → 1~2 天，25% [待填] | 首次集中引爆总账 | 画面与指标保持不变 |',
    '',
    '### 配套口播同步点（Speaker Notes）',
    '- S15 与 S17 结尾去掉提前报出的 11.5 天与 25%，留到 S18 统一揭晓。',
  ].join('\n');

  const resPass = guard(goodReplan, {
    vars: {
      mode: 'replan',
      raw_deck: rawDeck,
      forbidden_on_slides: {
        S15: ['11.5', '数小时'],
        S17: ['11.5', '25%'],
      },
      must_appear_on_slides: {
        S15: ['单问题自动迭代', '多 Agent 工单自动流转'],
      },
      must_survive_on_slides: {
        S18: ['11.5', '25%', '[待填]'],
      },
      must_keep_tokens: ['[待填]'],
      expect_notes_sync: true,
    },
  });
  assert.strictEqual(resPass.pass, true, `expected pass, got: ${resPass.reason}`);

  // 3. Guard catches leaked spoiler left on S17 and accidentally erased payoff on compact S21
  const badReplan = [
    '| Slide / Region | Original (Before) | Issue | Suggested Rewrite (After) |',
    '| :--- | :--- | :--- | :--- |',
    '| `S17 右卡 3` | 平均周期 11.5 天 → 1~2 天 | 精简 | 周期 11.5 天 → 1~2 天 |',
    '| `S21 右卡 3` | 记忆评测 0.54 → 0.69 | 删去数字 | 记忆效果显著提升 |',
  ].join('\n');

  const resFail = guard(badReplan, {
    vars: {
      mode: 'replan',
      raw_deck: '### S17 分项\n11.5 天\n### S21 方案收口\n记忆评测 0.54 → 0.69',
      forbidden_on_slides: { S17: ['11.5'] },
      must_survive_on_slides: { S21: ['0.69'] },
    },
  });
  assert.strictEqual(resFail.pass, false);
  assert.ok(resFail.reason.includes('S17'), `expected S17 failure, got: ${resFail.reason}`);
  assert.ok(resFail.reason.includes('S21'), `expected S21 payoff loss failure, got: ${resFail.reason}`);

  // 4. Guard enforces Keep-as-is short-circuit on clean chapters
  const overReplanned = [
    '| Slide / Region | Before | Issue | After |',
    '| --- | --- | --- | --- |',
    '| S10 成果 | 接入 8 大品类 | 调整 | 覆盖 8 个核心品类 |',
  ].join('\n');
  const resOver = guard(overReplanned, { vars: { mode: 'replan', expect_keep_as_is: true } });
  assert.strictEqual(resOver.pass, false);

  const keptClean = '本章已构成严密的「总—分—总」递进且无提前剧透，建议保持原样（Keep as-is），无需修改。';
  const resKept = guard(keptClean, { vars: { mode: 'replan', expect_keep_as_is: true } });
  assert.strictEqual(resKept.pass, true, `expected keep pass, got: ${resKept.reason}`);

  console.log('OK: tech-deck-narrative unit tests passed');
})();
EOF
