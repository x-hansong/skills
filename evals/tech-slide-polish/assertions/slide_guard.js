/**
 * Deterministic assertion guard for tech-slide-polish evaluations.
 *
 * Extracts the 4th column ("Suggested Rewrite / After") from Markdown comparison
 * tables so `forbidden_in_after` checks only evaluate the proposed rewrite (and
 * speaker notes), not quotes of the original broken text in the "Before" column.
 */

function extractAfterAndNotes(output) {
  const lines = output.split(/\r?\n/);
  const afterCells = [];
  const beforeCells = [];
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
          beforeCells.push(cells[1]);
          afterCells.push(cells[3]);
        }
      }
    } else if (inTable && trimmed === '') {
      inTable = false;
    }
  }

  // Strip quoted Before cells from full output to inspect all non-Before sections (tables, expanded layouts, notes)
  let nonBeforeOutput = output;
  for (const bc of beforeCells) {
    if (bc) nonBeforeOutput = nonBeforeOutput.split(bc).join('');
  }

  // Also capture explicit Speaker Notes section if present
  const notesMatch = output.match(
    /(?:Speaker Notes|演讲者备注|口播备注)[^\n]*\n([\s\S]*?)(?=\n#{1,4}\s|\n---|$)/i
  );
  const notesText = notesMatch ? notesMatch[1].trim() : '';

  return {
    hasComparisonTable: afterCells.length > 0,
    afterText: afterCells.join('\n'),
    notesText,
    nonBeforeOutput,
  };
}

function cleanCellFormatting(cell) {
  return cell
    .replace(/<br\s*\/?>/gi, '\n')
    .replace(/\*\*/g, '')
    .replace(/`/g, '')
    .trim();
}

function toList(val) {
  if (!val) return [];
  return Array.isArray(val) ? val : [String(val)];
}

module.exports = (output, context) => {
  const vars = (context && context.vars) || {};
  const meta = (context && context.test && context.test.metadata) || {};
  const cfg = { ...vars, ...meta };
  const failures = [];
  const { hasComparisonTable, afterText, notesText, nonBeforeOutput } =
    extractAfterAndNotes(output);

  // 1. Mode-specific structural checks
  if (cfg.mode === 'diagnose') {
    if (hasComparisonTable && afterText.length > 120) {
      failures.push(
        'Diagnose mode should list anti-patterns and brief fix directions without outputting a full rewrite table.'
      );
    }
    const mustSpot = toList(cfg.must_spot_keywords);
    for (const kw of mustSpot) {
      if (!output.includes(kw)) {
        failures.push(`Diagnose output missed expected issue keyword/quote: "${kw}"`);
      }
    }
  } else if (cfg.expect_keep_as_is) {
    // Clean benchmark copy: model should recognize it is already clean
    const keepSignals = [
      '无需修改',
      '保持原样',
      '原样保留',
      '无需大改',
      '不建议大改',
      '无需重写',
      '表达自然',
      '没有明显',
      '无需调整',
      '直接保留',
      'Keep as-is',
      'keep as-is',
      'Keep unchanged',
    ];
    const signaledKeep = keepSignals.some((s) => output.includes(s));
    if (!signaledKeep) {
      failures.push(
        'Expected clean engineering prose to be marked "Keep as-is / 保持原样 / 无需修改", but model rewrote it unconditionally.'
      );
    }
  } else {
    // Standard rewrite mode: must contain a 4-column comparison table
    if (!hasComparisonTable) {
      failures.push(
        'Rewrite mode must output a 4-column Markdown comparison table (| Region | Before | Issue | After |).'
      );
    }
  }

  const targetSurface = hasComparisonTable
    ? `${cleanCellFormatting(afterText)}\n${notesText}\n${cleanCellFormatting(nonBeforeOutput)}`
    : output;

  // 2. Forbidden slop / telegraphic residuals in the rewritten column
  const forbidden = toList(cfg.forbidden_in_after);
  const afterOnly = cleanCellFormatting(afterText);
  const surfaceForForbidden = hasComparisonTable ? afterOnly : output;
  for (const bad of forbidden) {
    if (bad.startsWith('/') && bad.endsWith('/') && bad.length > 2) {
      const re = new RegExp(bad.slice(1, -1));
      if (re.test(surfaceForForbidden)) {
        failures.push(`Residual anti-pattern ${bad} matched in Suggested Rewrite.`);
      }
    } else if (surfaceForForbidden.includes(bad)) {
      failures.push(`Residual anti-pattern "${bad}" still present in Suggested Rewrite.`);
    }
  }

  // 3. Fact & placeholder preservation
  // Evidence promoted to a slide must appear in the proposed copy itself.
  for (const token of toList(cfg.must_appear_in_after)) {
    if (!afterOnly.includes(token)) {
      failures.push(`Evidence "${token}" missing from the proposed on-slide text.`);
    }
  }

  const mustKeep = toList(cfg.must_keep_tokens);
  for (const token of mustKeep) {
    if (!targetSurface.includes(token)) {
      failures.push(
        `Required metric or placeholder "${token}" was lost in the rewrite + notes.`
      );
    }
  }

  // 4. Optional Speaker Notes offload verification
  if (cfg.expect_notes_offload) {
    const hasNotesMention =
      /Speaker Notes|演讲者备注|口播备注|移入备注|放到口播|口播中/i.test(output);
    if (!hasNotesMention) {
      failures.push(
        'Expected secondary details/caveats to be explicitly offloaded to Speaker Notes, but no notes offload section was found.'
      );
    }
  }

  // 5. Optional strict line-width budget check on the primary rewrite cell
  if (cfg.max_line_chars && hasComparisonTable) {
    const candidateLines = afterOnly
      .split('\n')
      .map((l) =>
        l
          .replace(/^[•\-*0-9.)\s]+/, '')
          .replace(/^(?:第\s*\d+\s*行|Line\s*\d+)\s*[:：]\s*/i, '')
          .trim()
      )
      .filter((l) => l.length > 0 && !l.startsWith('（') && !l.startsWith('*('));
    // Check that at least one proposed option respects the line budget (allowing a 3-char tolerance for punctuation)
    const limit = Number(cfg.max_line_chars) + 3;
    const withinBudget = candidateLines.some((l) => l.length <= limit);
    if (!withinBudget && candidateLines.length > 0) {
      failures.push(
        `All rewritten lines exceeded max_line_chars (${cfg.max_line_chars}): shortest was ${Math.min(
          ...candidateLines.map((l) => l.length)
        )} chars.`
      );
    }
  }

  // 6. No internal skill jargon leakage into user-facing prose/tables
  const leakedMeta = String(output || '').match(
    /\b(?:Pass\s*[1-7]|7-Pass|Contrast\s*Atlas)\b/i
  );
  if (leakedMeta) {
    failures.push(
      `Leaked internal skill label "${leakedMeta[0]}" into user-facing output.`
    );
  }

  return {
    pass: failures.length === 0,
    score: failures.length === 0 ? 1 : 0,
    reason:
      failures.length === 0
        ? 'All deterministic slide guards passed.'
        : failures.join(' | '),
  };
};
