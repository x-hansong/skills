#!/usr/bin/env bash
# Offline unit tests for tech-slide-diagram prompt loader and deterministic diagram guard.
set -euo pipefail
cd "$(dirname "$0")/.."

node - <<'EOF'
const assert = require('assert');
const fs = require('fs');
const buildPrompt = require('./evals/tech-slide-diagram/prompts/skill_runner.js');
const guard = require('./evals/tech-slide-diagram/assertions/diagram_guard.js');

(async () => {
  // 1. Prompt loader reads live SKILL.md and core references (plus optional SVG recipes) without frontmatter leak
  const msgs = await buildPrompt({
    vars: {
      mode: 'design',
      include_svg_recipes: true,
      slide_context: '左图右卡 1280x720',
      raw_diagram: '框1 -> 框2',
    },
  });
  assert.strictEqual(msgs.length, 2);
  assert.ok(msgs[0].content.includes('The 6-Check Visual Composition Audit'), 'missing archetypes reference');
  assert.ok(msgs[0].content.includes('Concrete Micro-Artifact Catalog'), 'missing micro-artifact catalog');
  assert.ok(msgs[0].content.includes('Desensitized Diagram Contrast Atlas'), 'missing contrast atlas');
  assert.ok(msgs[0].content.includes('SVG & 16:9 Slide Canvas Geometry Recipes'), 'missing conditional SVG recipes');
  assert.ok(!msgs[0].content.includes('name: tech-slide-diagram'), 'frontmatter should be stripped');
  const combinations = fs.readFileSync('skills/writing/tech-slide-diagram/references/composite-diagrams.md', 'utf8');
  const plan = await buildPrompt({ vars: {
    mode: 'deck-plan', slide_context: '训练和部署', raw_diagram: '采样和线上检索',
  } });
  for (const [system, user] of [msgs, plan]) {
    assert.ok(system.content.includes(combinations), 'missing live combined views');
    assert.ok(!user.content.includes(combinations), 'instructions leaked into task input');
  }
  assert.ok(!plan[0].content.includes('SVG & 16:9 Slide Canvas Geometry Recipes'));

  // 2. Guard passes clean 4-column blueprint table while allowing stripped prose in offloaded section
  const goodBlueprint = [
    '### 构图诊断与版式选型',
    '- 选用左图右卡版式：上方宏观四步流水线，下方梯形放大投影展开真实回执对比。',
    '',
    '| 分区 / 容器 | 层级与视觉样式 | 核心算子与正交走向 | 具象微缩样张 / 定量锚点 |',
    '| :--- | :--- | :--- | :--- |',
    '| 上层全链路主框 | 浅冰蓝虚线大域 | ① 输入组装 → ② 返回治理 → ③ 摘要回填 → ④ 流式校验 | 右上角胶囊：治理 55 个接口 · 覆盖 40 类场景 |',
    '| 下层放大投影区 | 白底细框功能卡 + 半透明投影锥 | 聚焦输入瘦身与假成功回执翻转 | 100%→22% 压缩比例条（-78%，+8.6pp）；红绿原回执 vs 治理后 JSON 对比 |',
    '',
    '### 下沉至右栏卡片与演讲者备注（Offloaded）',
    '- 备注补充说明：通过将缺参假成功回执翻转为明确报错，避免模型产生幻觉，保留占位 [待填]。',
  ].join('\n');

  const resPass = guard(goodBlueprint, {
    vars: {
      mode: 'design',
      forbidden_in_diagram: ['避免模型产生幻觉'],
      must_have_in_diagram: ['100%→22%', 'JSON'],
      must_keep_tokens: ['78%', '+8.6pp', '40', '[待填]'],
      expect_offload: true,
    },
  });
  assert.strictEqual(resPass.pass, true, `expected pass, got: ${resPass.reason}`);

  // 3. Guard catches forbidden defensive prose left inside diagram table and missing [待填] token
  const badBlueprint = [
    '| 分区 | 层级 | 算子 | 样张 |',
    '| --- | --- | --- | --- |',
    '| 主框 | 白卡 | 接口治理（避免模型产生幻觉） | 无 |',
  ].join('\n');

  const resFail = guard(badBlueprint, {
    vars: {
      mode: 'design',
      forbidden_in_diagram: ['避免模型产生幻觉'],
      must_keep_tokens: ['[待填]'],
    },
  });
  assert.strictEqual(resFail.pass, false);
  assert.ok(resFail.reason.includes('避免模型产生幻觉'));
  assert.ok(resFail.reason.includes('[待填]'));

  // 4. Guard enforces Keep-as-is short-circuit on already clean categorization matrices
  const overDesigned = [
    '| 分区 | 层级 | 算子 | 样张 |',
    '| --- | --- | --- | --- |',
    '| 顶层 | 白卡 | 重画箭头 | JSON |',
  ].join('\n');
  const resOver = guard(overDesigned, { vars: { mode: 'design', expect_keep_as_is: true } });
  assert.strictEqual(resOver.pass, false);

  const keptClean = '当前三层安全防护分类矩阵景深清晰、无冗余连线，建议保持原样（Keep as-is），无需重绘。';
  const resKept = guard(keptClean, { vars: { mode: 'design', expect_keep_as_is: true } });
  assert.strictEqual(resKept.pass, true, `expected keep pass, got: ${resKept.reason}`);

  // 5. Guard blocks leaked internal codes (A1..A6, M1..M7, Check 1..6, Contrast Atlas)
  const leaked = [
    '| 分区 | 层级 | 算子 | 样张 |',
    '| --- | --- | --- | --- |',
    '| 主框 | 采用 A2 母型与 Contrast Atlas | 违反 Check 3 | 嵌入 M4 |',
  ].join('\n');
  const resLeak = guard(leaked, { vars: { mode: 'design' } });
  assert.strictEqual(resLeak.pass, false);
  assert.ok(resLeak.reason.includes('Leaked internal skill label'));

  const traceLabel = guard(goodBlueprint.replace('假成功回执翻转', 'M7'), { vars: { mode: 'design' } });
  assert.strictEqual(traceLabel.pass, false);
  const leakedRef = guard(goodBlueprint + '\n见 composite-diagrams.md', { vars: { mode: 'design' } });
  assert.strictEqual(leakedRef.pass, false);
  assert.ok(traceLabel.reason.includes('Leaked internal skill label'));

  console.log('OK: tech-slide-diagram unit tests passed');
})();
EOF
