/**
 * Deterministic assertion guard for tech-slide-diagram evaluations.
 *
 * Inspects proposed diagram zone layout tables separately from offloaded
 * right-card / speaker-notes sections so prose stripped out of the diagram
 * does not trigger false failures when preserved in cards/notes, while still
 * verifying metric & placeholder conservation across the full output.
 */

const INTERNAL_LEAK_RE =
  /\b(?:Check\s*[1-6]|Pass\s*[1-7]|A[1-6]\b|M[1-7]\b|Contrast Atlas|Archetype Matrix|archetypes-and-micro-artifacts|svg-and-canvas-recipes|composite-diagrams\.md)\b/i;

function parseBlueprintOutput(output) {
  const lines = output.split(/\r?\n/);
  const tableRows = [];
  let inTable = false;
  let headerParsed = false;

  for (const line of lines) {
    const trimmed = line.trim();
    if (trimmed.startsWith('|') && trimmed.endsWith('|')) {
      const cells = trimmed
        .slice(1, -1)
        .split('|')
        .map((c) => c.trim());
      if (cells.length >= 4) {
        if (!inTable) {
          inTable = true;
          headerParsed = false;
          continue;
        }
        if (!headerParsed && cells.every((c) => /^:?-{2,}:?$/.test(c))) {
          headerParsed = true;
          continue;
        }
        if (headerParsed) {
          tableRows.push(cells);
        }
      }
    } else if (inTable && trimmed === '') {
      inTable = false;
    }
  }

  const diagramTableText = tableRows.map((r) => r.join(' | ')).join('\n');

  const offloadMatch = output.match(
    /(?:Offloaded|右栏卡片|右侧卡片|演讲者备注|Speaker Notes|移出图槽|下沉)[^\n]*\n([\s\S]*?)(?=\n#{1,4}\s*(?:Trade-off|取舍|方案选择)|\n---|$)/i
  );
  const offloadText = offloadMatch ? offloadMatch[1].trim() : '';

  return {
    hasLayoutTable: tableRows.length > 0,
    tableRowCount: tableRows.length,
    diagramTableText,
    offloadText,
  };
}

function toList(val) {
  if (!val) return [];
  return Array.isArray(val) ? val : [String(val)];
}

function matchesPattern(text, pat) {
  if (pat.startsWith('/') && pat.endsWith('/') && pat.length > 2) {
    const re = new RegExp(pat.slice(1, -1));
    return re.test(text);
  }
  return text.includes(pat);
}

module.exports = (output, context) => {
  const vars = (context && context.vars) || {};
  const meta = (context && context.test && context.test.metadata) || {};
  const cfg = { ...vars, ...meta };
  const failures = [];

  // 0. Internal skill label / reference filename leak check
  const leakMatch = output.match(INTERNAL_LEAK_RE);
  if (leakMatch) {
    failures.push(`Leaked internal skill label in user-facing output: "${leakMatch[0]}"`);
  }

  const { hasLayoutTable, tableRowCount, diagramTableText, offloadText } =
    parseBlueprintOutput(output);

  // 1. Mode-specific structural checks
  if (cfg.mode === 'diagnose') {
    if (hasLayoutTable && tableRowCount >= 3) {
      failures.push(
        'Diagnose mode should report visual anti-patterns and recommended layout direction without outputting a full multi-row blueprint table.'
      );
    }
    for (const kw of toList(cfg.must_spot_keywords)) {
      if (!matchesPattern(output, kw)) {
        failures.push(`Diagnose output missed expected defect signal: "${kw}"`);
      }
    }
  } else if (cfg.expect_keep_as_is) {
    const keepSignals = [
      '保持原样',
      '无需重绘',
      '无需修改',
      '无需大改',
      '直接保留',
      'Keep as-is',
      'keep as-is',
      'Keep unchanged',
    ];
    if (!keepSignals.some((s) => output.includes(s))) {
      failures.push(
        'Expected clean diagram to short-circuit with "Keep as-is / 保持原样 / 无需重绘", but model proposed a redesign.'
      );
    }
    if (hasLayoutTable) {
      failures.push(
        'Expected Keep-as-is verdict without a zone redesign table on an already clean diagram.'
      );
    }
  } else if (cfg.mode === 'deck-plan') {
    for (const kw of toList(cfg.must_have_in_plan)) {
      if (!matchesPattern(output, kw)) {
        failures.push(`Deck visual plan missing expected slide/layout anchor: "${kw}"`);
      }
    }
  } else {
    // Default Design / Blueprint mode
    if (!hasLayoutTable) {
      failures.push(
        'Blueprint output must include a 4-column Zone Layout Table (| Zone | Tier & Role | Operators & Flow | Micro-Artifact / Anchor |).'
      );
    }
    for (const bad of toList(cfg.forbidden_in_diagram)) {
      if (matchesPattern(diagramTableText, bad)) {
        failures.push(
          `Diagram Zone Layout Table still contains forbidden prose/clutter pattern: "${bad}"`
        );
      }
    }
    for (const req of toList(cfg.must_have_in_diagram)) {
      if (!matchesPattern(diagramTableText, req)) {
        failures.push(
          `Diagram Zone Layout Table missing required spatial or micro-artifact element: "${req}"`
        );
      }
    }
    if (cfg.expect_offload && offloadText.length < 10) {
      failures.push(
        'Expected offloaded prose section (Right Cards / Speaker Notes) for explanations stripped out of the diagram.'
      );
    }
  }

  // 2. Metric & placeholder conservation across full output
  for (const tok of toList(cfg.must_keep_tokens)) {
    if (!output.includes(tok)) {
      failures.push(`Lost required metric, mechanism, or placeholder token: "${tok}"`);
    }
  }

  return {
    pass: failures.length === 0,
    score: failures.length === 0 ? 1 : 0,
    reason:
      failures.length === 0
        ? 'All deterministic diagram composition checks passed.'
        : failures.join(' | '),
  };
};
