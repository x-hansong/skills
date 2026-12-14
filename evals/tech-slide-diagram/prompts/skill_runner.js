const fs = require('fs');
const path = require('path');

const SKILL_DIR = path.resolve(__dirname, '../../../skills/writing/tech-slide-diagram');

function stripFrontmatter(md) {
  return md.replace(/^---\n[\s\S]*?\n---\n*/, '');
}

module.exports = async function buildSkillPrompt({ vars }) {
  const skillMd = stripFrontmatter(
    fs.readFileSync(path.join(SKILL_DIR, 'SKILL.md'), 'utf8')
  );
  const archetypesRef = fs.readFileSync(
    path.join(SKILL_DIR, 'references/archetypes-and-micro-artifacts.md'),
    'utf8'
  );
  const atlasRef = fs.readFileSync(
    path.join(SKILL_DIR, 'references/contrast-atlas.md'),
    'utf8'
  );
  // The evaluated model has no filesystem. Give it the same choices on every case.
  const compositeRef = fs.readFileSync(
    path.join(SKILL_DIR, 'references/composite-diagrams.md'),
    'utf8'
  );

  const parts = [
    'You are executing the `tech-slide-diagram` skill. Follow its rules, hard invariants, and output contract strictly. Write all user-facing headings, zone labels, diagnosis bullets, and table cells in natural everyday language without citing internal rubric codes (A1..A6, M1..M7, Check 1..6) or reference file names.',
    '=== SKILL.md ===',
    skillMd,
    '=== references/archetypes-and-micro-artifacts.md ===',
    archetypesRef,
    '=== references/contrast-atlas.md ===',
    atlasRef,
    '=== references/composite-diagrams.md ===',
    compositeRef,
  ];

  if (vars.include_svg_recipes) {
    const svgRef = fs.readFileSync(
      path.join(SKILL_DIR, 'references/svg-and-canvas-recipes.md'),
      'utf8'
    );
    parts.push('=== references/svg-and-canvas-recipes.md ===', svgRef);
  }

  let modePrefix = '';
  if (vars.mode === 'diagnose') modePrefix = '--diagnose\n';
  else if (vars.mode === 'deck-plan') modePrefix = '--deck-plan\n';

  const userContent = vars.lang === 'en'
    ? [
        `${modePrefix}Please audit or redesign the technical slide diagram composition below:`,
        `[Slide Context & Canvas Constraints]: ${vars.slide_context}`,
        '[Draft Diagram or Slide Outline]:',
        vars.raw_diagram,
      ].join('\n')
    : [
        `${modePrefix}请帮我审视或重新设计下面技术 PPT 的图表构图：`,
        `【页面背景与画布约束】：${vars.slide_context}`,
        '【当前图槽草稿或大纲内容】：',
        vars.raw_diagram,
      ].join('\n');

  return [
    { role: 'system', content: parts.join('\n\n') },
    { role: 'user', content: userContent },
  ];
};
