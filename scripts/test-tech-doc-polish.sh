#!/usr/bin/env bash
set -euo pipefail
cd "$(dirname "$0")/.."

node - <<'EOF'
const assert = require('assert');
const fs = require('fs');
const os = require('os');
const path = require('path');
const { spawnSync } = require('child_process');

const buildPrompt = require('./evals/tech-doc-polish/prompts/skill_runner.js');
const guard = require('./evals/tech-doc-polish/assertions/doc_guard.js');
const scannerPath = path.resolve('./skills/writing/tech-doc-polish/scripts/scan-copy.js');
const { scanContent } = require(scannerPath);

(async () => {
  const msgs = await buildPrompt({
    vars: {
      mode: 'rewrite',
      doc_context: 'YAML 决策节点 N11',
      raw_copy: '把体验拉满',
    },
  });
  assert.strictEqual(msgs.length, 2);
  assert.ok(msgs[0].content.includes('Two-Layer Engineering Doc Rules'), 'system prompt missing rules reference');
  assert.ok(msgs[0].content.includes('Genre protection boundaries'), 'system prompt missing genre protection rules');
  assert.ok(msgs[0].content.includes('Desensitized Contrast Atlas'), 'system prompt missing contrast atlas');
  assert.ok(!msgs[0].content.includes('name: tech-doc-polish'), 'frontmatter must be stripped');

  const diagMsgs = await buildPrompt({
    vars: {
      lang: 'en',
      mode: 'diagnose',
      doc_context: 'English ADR',
      raw_copy: 'Holistic synergy',
    },
  });
  assert.ok(diagMsgs[1].content.startsWith('--diagnose\n'), 'diagnose flag missing');

  const cleanYaml = [
    'decisions:',
    '  - id: N06',
    '    title: "写入、查询与归档统一按自然月分界"',
    '    short_title: "三入口自然月账期分界"',
    '    summary_pitch: "额度修正不是原地覆盖旧流水，而是追加带冲正关联的新记录；离线采用端到端评测，线上执行闭环反馈控制。"',
    '    summary_arch: "write_entry() 核对 active_tenant_id 与 operator_note，越权抛出 CROSS_WORKSPACE_WRITE_DENIED。"',
    '    chosen:',
    '      title: "pending_append + replay_patch"',
    '      user_experience: "界面自动折叠旧流水，只展示当前有效余额；严禁读取其他租户草稿，并发写入不再容易冲突。"',
    '    open_questions:',
    '      - id: OQ-1',
    '        title: "LEGACY_BATCH_IMPORT 历史兼容策略"',
  ].join('\n');
  assert.deepStrictEqual(scanContent('decisions.yaml', cleanYaml), []);

  const jargonYaml = [
    'decisions:',
    '  - id: N11',
    '    title: "工作区归属核验"',
    '    short_title: "超长泳道标题测试一二三四五六七八九十一二三四五六七八九十"',
    '    summary_pitch: "写前校验 VERIFIED_TENANT、operator_note 与 CROSS_WORKSPACE_WRITE_DENIED。"',
  ].join('\n');
  const jargonHits = scanContent('decisions.yaml', jargonYaml);
  assert.deepStrictEqual(
    jargonHits.map((v) => v.rule),
    ['SHORT_TITLE_LEN', 'PITCH_JARGON']
  );
  assert.deepStrictEqual(jargonHits[1].matches, [
    'CROSS_WORKSPACE_WRITE_DENIED',
    'VERIFIED_TENANT',
    'operator_note',
  ]);

  const slopAndTeleYaml = [
    'decisions:',
    '  - id: N08',
    '    title: "体征纠错"',
    '    short_title: "撤单防盲撤 · 走专具"',
    '    summary_pitch: "把纠错能力拉满，彻底消灭假日期（详见 P12 / 样张）。"',
  ].join('\n');
  const slopHits = scanContent('decisions.yaml', slopAndTeleYaml);
  assert.ok(slopHits.some((v) => v.rule === 'TELEGRAPHIC' && v.matches.includes('防盲撤') && v.matches.includes('走专具')));
  assert.ok(slopHits.some((v) => v.rule === 'AI_SLOP' && v.matches.includes('拉满') && v.matches.includes('彻底消灭')));
  assert.ok(slopHits.some((v) => v.rule === 'TELEGRAPHIC' && v.matches.includes('样张')));

  const doubleNotButYaml = [
    'decisions:',
    '  - id: N09',
    '    title: "冲正流水模型"',
    '    short_title: "冲正追加模型"',
    '    summary_pitch: "这里不是修改旧流水，而是追加新记录。"',
    '    chosen:',
    '      user_experience: "用户看到的不是两条冲突账单，而是合并后的唯一余额。"',
  ].join('\n');
  const densityHits = scanContent('decisions.yaml', doubleNotButYaml);
  assert.strictEqual(densityHits.length, 1);
  assert.strictEqual(densityHits[0].rule, 'RHETORICAL_DENSITY');
  assert.ok(densityHits[0].message.includes('2x'));

  const jsonCards = JSON.stringify({
    decisions: [
      {
        id: 'J01',
        title: 'Holistic routing gateway',
        short_title: 'Gateway',
        summary_pitch: 'This pivotal module delves into tenant_flag.',
        summary_arch: 'Checks tenant_flag and throws TENANT_DENIED.',
      },
    ],
  }, null, 2);
  const jsonHits = scanContent('cards.json', jsonCards);
  assert.ok(jsonHits.some((v) => v.rule === 'AI_SLOP' && v.matches.includes('Holistic')));
  assert.ok(jsonHits.some((v) => v.rule === 'PITCH_JARGON' && v.matches.includes('tenant_flag')));

  const sampleMd = [
    '# 网关改造方案',
    '',
    '- 差：把能力拉满，全链路兜住。',
    '- 实测 21 轮零编造不写成「彻底消灭」，也不使用“赋能”。',
    '',
    '线上请求通过 tenant_router.py 与 `internal_helper` 转发，不再容易冲突。',
    '',
    '## 核心收益',
    '本模块赋能业务，写前检查 pending_patch 与 TENANT_LOCK_ERROR，走专具处理：',
    '- 性能卓越：缓存命中提升。',
    '- 安全可靠：租户隔离校验。',
    '- 扩展灵活：支持后续接入。',
    '',
    '## 接口契约 (Contract)',
    '校验 pending_patch 字段，失败抛出 TENANT_LOCK_ERROR。',
    '',
    '```python',
    'raise TENANT_LOCK_ERROR("赋能防盲撤")',
    '```',
  ].join('\n');
  const mdHits = scanContent('rfc.md', sampleMd);
  const mdRules = mdHits.map((v) => v.rule);
  assert.ok(mdRules.includes('AI_SLOP'), 'expected AI_SLOP on 赋能');
  assert.ok(mdRules.includes('PITCH_JARGON'), 'expected PITCH_JARGON on bare pending_patch/TENANT_LOCK_ERROR');
  assert.ok(mdRules.includes('TELEGRAPHIC'), 'expected TELEGRAPHIC on 走专具');
  assert.ok(mdRules.includes('RHETORICAL_DENSITY'), 'expected RHETORICAL_DENSITY on 3x 4-char bullet prefixes');
  const contractLine = sampleMd.split('\n').findIndex((l) => l.startsWith('## 接口契约')) + 1;
  assert.ok(!mdHits.some((v) => v.line >= contractLine), 'Contract section and fenced code block must be exempt');
  assert.ok(!mdHits.some((v) => v.line <= 5), 'Negative example line, meta-negative quote, and filename must be exempt');

  const noArgRun = spawnSync(process.execPath, [scannerPath], { encoding: 'utf8' });
  assert.strictEqual(noArgRun.status, 2, 'missing CLI input must exit 2');

  const missingRun = spawnSync(process.execPath, [scannerPath, '/nonexistent/path/doc.md'], { encoding: 'utf8' });
  assert.strictEqual(missingRun.status, 2, 'nonexistent path must exit 2');

  const tmpDir = fs.mkdtempSync(path.join(os.tmpdir(), 'tech-doc-polish-'));
  try {
    const cleanFile = path.join(tmpDir, 'clean.yaml');
    fs.writeFileSync(cleanFile, cleanYaml, 'utf8');
    const okRun = spawnSync(process.execPath, [scannerPath, cleanFile], { encoding: 'utf8' });
    assert.strictEqual(okRun.status, 0, `expected exit 0, stderr: ${okRun.stderr}`);

    const badFile = path.join(tmpDir, 'bad.yaml');
    fs.writeFileSync(badFile, slopAndTeleYaml, 'utf8');
    const badRun = spawnSync(process.execPath, [scannerPath, '--json', badFile], { encoding: 'utf8' });
    assert.strictEqual(badRun.status, 1, 'expected exit 1 on violations');
    const parsedJson = JSON.parse(badRun.stdout);
    assert.strictEqual(parsedJson.filesChecked, 1);
    assert.ok(parsedJson.violations.length >= 2);
  } finally {
    fs.rmSync(tmpDir, { recursive: true, force: true });
  }

  const goodRewrite = [
    '| 字段 | 原文 (Before) | 问题 | 建议改写 (After) |',
    '| :--- | :--- | :--- | :--- |',
    '| N11.summary_pitch | 校验 VERIFIED_TENANT 与 operator_note [待填] | 宣讲层裸露代码符号 | 落盘前核对租户实名状态与人工备注 [待填]。 |',
    '',
    '### 下沉至架构契约 (Relocated to Contract)',
    '- `summary_arch`：校验 `VERIFIED_TENANT` 与 `operator_note`。',
  ].join('\n');
  const passGuard = guard(goodRewrite, {
    vars: {
      mode: 'rewrite',
      forbidden_in_after: ['VERIFIED_TENANT', 'operator_note'],
      must_keep_tokens: ['[待填]'],
      must_relocate_to_contract: ['VERIFIED_TENANT', 'operator_note'],
    },
  });
  assert.strictEqual(passGuard.pass, true, `expected pass, got: ${passGuard.reason}`);

  const droppedContract = [
    '| 字段 | 原文 | 问题 | 建议改写 |',
    '| --- | --- | --- | --- |',
    '| N11 | 校验 VERIFIED_TENANT | 术语 | 落盘前核对租户实名状态。 |',
  ].join('\n');
  const failDropped = guard(droppedContract, {
    vars: {
      mode: 'rewrite',
      must_relocate_to_contract: ['VERIFIED_TENANT'],
    },
  });
  assert.strictEqual(failDropped.pass, false);
  assert.ok(failDropped.reason.includes('VERIFIED_TENANT'));

  const chatOvercorrected = [
    '| 段落 | 原文 | 问题 | 建议改写 |',
    '| --- | --- | --- | --- |',
    '| 摘要 | 把能力拉满 | 空话 | 说实话我也纠结过，改成 2/2 就好啦～ |',
  ].join('\n');
  const failChat = guard(chatOvercorrected, { vars: { mode: 'rewrite' } });
  assert.strictEqual(failChat.pass, false);
  assert.ok(failChat.reason.includes('mannerism'));

  const leakedInternal = [
    '| 段落 | 原文 | 问题 | 建议改写 |',
    '| --- | --- | --- | --- |',
    '| 摘要 | 把能力拉满 | 命中 PITCH_JARGON 与 Contrast Atlas | 纠错提升至 2/2。 |',
  ].join('\n');
  const failLeak = guard(leakedInternal, { vars: { mode: 'rewrite' } });
  assert.strictEqual(failLeak.pass, false);
  assert.ok(failLeak.reason.includes('Leaked internal skill label'));

  const overEditedClean = [
    '| 段落 | 原文 | 问题 | 建议改写 |',
    '| --- | --- | --- | --- |',
    '| 超时规范 | 800ms 未响应中止事务。 | 润色 | 超过 800ms 立即中止事务。 |',
  ].join('\n');
  assert.strictEqual(
    guard(overEditedClean, { vars: { mode: 'rewrite', expect_keep_as_is: true } }).pass,
    false
  );
  assert.strictEqual(
    guard('当前规范表达清晰准确，保持原样（Keep as-is），无需修改。', {
      vars: { mode: 'rewrite', expect_keep_as_is: true },
    }).pass,
    true
  );

  const diagPass = guard(
    '- `N10.short_title` 存在电报体压缩「`走专具`」；`summary_pitch` 使用了空泛词「`拉满`」并裸露字段 `operator_note`。建议展开为双音节动词并将字段下沉到契约区。',
    {
      vars: {
        mode: 'diagnose',
        must_spot_keywords: ['走专具', '拉满', 'operator_note'],
      },
    }
  );
  assert.strictEqual(diagPass.pass, true, diagPass.reason);

  console.log('OK: tech-doc-polish unit tests passed');
})();
EOF
