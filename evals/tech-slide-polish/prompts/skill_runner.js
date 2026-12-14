const fs = require('fs');
const path = require('path');

const SKILL_DIR = path.resolve(__dirname, '../../../skills/writing/tech-slide-polish');

function stripFrontmatter(md) {
  return md.replace(/^---\n[\s\S]*?\n---\n*/, '');
}

module.exports = async function buildSkillPrompt({ vars }) {
  const skillMd = stripFrontmatter(
    fs.readFileSync(path.join(SKILL_DIR, 'SKILL.md'), 'utf8')
  );
  const voiceRef = fs.readFileSync(
    path.join(SKILL_DIR, 'references/voice-and-anti-patterns.md'),
    'utf8'
  );
  const atlasRef = fs.readFileSync(
    path.join(SKILL_DIR, 'references/contrast-atlas.md'),
    'utf8'
  );

  const systemContent = [
    'You are executing the `tech-slide-polish` skill. Follow its rules, hard invariants, and output contract strictly. Write all user-facing headings, region labels, analysis, and table cells in natural everyday language without internal rubric codes, pass numbers, or reference file names.',
    '=== SKILL.md ===',
    skillMd,
    '=== references/voice-and-anti-patterns.md ===',
    voiceRef,
    '=== references/contrast-atlas.md ===',
    atlasRef,
  ].join('\n\n');

  const modePrefix = vars.mode === 'diagnose' ? '--diagnose\n' : '';
  const userContent = vars.lang === 'en'
    ? [
        `${modePrefix}Please audit and polish the copy on this technical slide:`,
        `[Slide Carrier & Box Constraints]: ${vars.slide_context}`,
        '[Current Slide Copy]:',
        vars.raw_copy,
      ].join('\n')
    : [
        `${modePrefix}请帮我审视并打磨下面这页技术 PPT 的文案：`,
        `【页面载体与约束】：${vars.slide_context}`,
        '【当前页面文案】：',
        vars.raw_copy,
      ].join('\n');

  return [
    { role: 'system', content: systemContent },
    { role: 'user', content: userContent },
  ];
};
