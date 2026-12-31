'use strict';

const fs = require('fs');
const path = require('path');

const SKILL_DIR = path.resolve(__dirname, '../../../skills/writing/tech-doc-polish');

function stripFrontmatter(md) {
  return md.replace(/^---\n[\s\S]*?\n---\n*/, '');
}

module.exports = async function buildSkillPrompt({ vars }) {
  const skillMd = stripFrontmatter(
    fs.readFileSync(path.join(SKILL_DIR, 'SKILL.md'), 'utf8')
  );
  const rulesRef = fs.readFileSync(
    path.join(SKILL_DIR, 'references/rules-and-anti-patterns.md'),
    'utf8'
  );
  const atlasRef = fs.readFileSync(
    path.join(SKILL_DIR, 'references/contrast-atlas.md'),
    'utf8'
  );

  const systemContent = [
    'You are executing the `tech-doc-polish` skill. Follow its rules, hard invariants, and output contract strictly. Write all user-facing headings, section labels, analysis, and table cells in natural everyday language without internal rule codes, criterion numbers, or reference file names.',
    '=== SKILL.md ===',
    skillMd,
    '=== references/rules-and-anti-patterns.md ===',
    rulesRef,
    '=== references/contrast-atlas.md ===',
    atlasRef,
  ].join('\n\n');

  const modePrefix = vars.mode === 'diagnose' ? '--diagnose\n' : '';
  const userContent = vars.lang === 'en'
    ? [
        `${modePrefix}Please audit and polish this engineering document or decision card:`,
        `[Document Surface & Context]: ${vars.doc_context}`,
        '[Current Draft]:',
        vars.raw_copy,
      ].join('\n')
    : [
        `${modePrefix}请审校并打磨下面这段工程文档或决策看板文案：`,
        `【文档载体与上下文】：${vars.doc_context}`,
        '【当前原文】：',
        vars.raw_copy,
      ].join('\n');

  return [
    { role: 'system', content: systemContent },
    { role: 'user', content: userContent },
  ];
};
