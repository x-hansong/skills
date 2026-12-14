const fs = require('fs');
const path = require('path');

const SKILL_DIR = path.resolve(__dirname, '../../../skills/writing/tech-deck-narrative');

function stripFrontmatter(md) {
  return md.replace(/^---\n[\s\S]*?\n---\n*/, '');
}

module.exports = async function buildSkillPrompt({ vars }) {
  const skillMd = stripFrontmatter(
    fs.readFileSync(path.join(SKILL_DIR, 'SKILL.md'), 'utf8')
  );
  const rulesRef = fs.readFileSync(
    path.join(SKILL_DIR, 'references/reveal-and-hierarchy-rules.md'),
    'utf8'
  );
  const atlasRef = fs.readFileSync(
    path.join(SKILL_DIR, 'references/contrast-atlas.md'),
    'utf8'
  );

  const systemContent = [
    'You are executing the `tech-deck-narrative` skill. Follow its rules, hard invariants, and output contract strictly. Write all user-facing headings, analysis, and table cells in natural audience-impact language without internal rubric codes or pass numbers.',
    '=== SKILL.md ===',
    skillMd,
    '=== references/reveal-and-hierarchy-rules.md ===',
    rulesRef,
    '=== references/contrast-atlas.md ===',
    atlasRef,
  ].join('\n\n');

  const modePrefix = vars.mode === 'diagnose' ? '--diagnose\n' : '';
  const userContent = vars.lang === 'en'
    ? [
        `${modePrefix}Please audit and replan the cross-slide narrative structure, summary-to-detail hierarchy, and reveal pacing of this technical deck:`,
        `[Deck Context & Scope]: ${vars.deck_context}`,
        '[Slides & Speaker Notes]:',
        vars.raw_deck,
      ].join('\n')
    : [
        `${modePrefix}请帮我审视下面这组多页技术 PPT 的跨页叙事结构、总分关系与是否存在提前剧透：`,
        `【汇报上下文与范围】：${vars.deck_context}`,
        '【当前多页内容与备注】：',
        vars.raw_deck,
      ].join('\n');

  return [
    { role: 'system', content: systemContent },
    { role: 'user', content: userContent },
  ];
};
