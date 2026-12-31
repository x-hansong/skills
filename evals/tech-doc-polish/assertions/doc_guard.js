'use strict';

function extractSections(output) {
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

  let nonBeforeOutput = output;
  for (const bc of beforeCells) {
    if (bc) nonBeforeOutput = nonBeforeOutput.split(bc).join('');
  }

  const contractMatch = output.match(
    /(?:Relocated to Contract|架构契约|契约区|下沉至契约|移入契约)[^\n]*\n([\s\S]*?)(?=\n#{1,4}\s|\n---|$)/i
  );
  const contractText = contractMatch ? contractMatch[1].trim() : '';

  return {
    hasComparisonTable: afterCells.length > 0,
    afterCells,
    afterText: afterCells.join('\n'),
    contractText,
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

function parsePattern(entry) {
  if (typeof entry === 'string' && entry.length > 2 && entry.startsWith('/')) {
    const lastSlash = entry.lastIndexOf('/');
    if (lastSlash > 1) {
      return new RegExp(entry.slice(1, lastSlash), entry.slice(lastSlash + 1));
    }
  }
  return null;
}

const INTERNAL_LEAK_RE =
  /\b(?:PITCH_JARGON|SHORT_TITLE_LEN|AI_SLOP|TELEGRAPHIC|RHETORICAL_DENSITY|Contrast Atlas|rules-and-anti-patterns|Criterion\s*[1-4]|Layer\s*[12]\s*guard)\b/i;

const CHAT_BLOG_SLOP_RE = /(?:～|~|哈哈|说实话我也|其实吧|讲真)/;

module.exports = (output, context) => {
  const vars = (context && context.vars) || {};
  const meta = (context && context.test && context.test.metadata) || {};
  const cfg = { ...vars, ...meta };
  const failures = [];
  const { hasComparisonTable, afterCells, afterText, contractText, nonBeforeOutput } =
    extractSections(output);

  if (INTERNAL_LEAK_RE.test(output)) {
    const leaked = output.match(INTERNAL_LEAK_RE)[0];
    failures.push(`Leaked internal skill label in user-facing output: "${leaked}"`);
  }

  if (cfg.mode === 'diagnose') {
    if (hasComparisonTable && afterText.length > 120) {
      failures.push(
        'Diagnose mode must report defects and fix directions without outputting a full rewrite table.'
      );
    }
    for (const kw of toList(cfg.must_spot_keywords)) {
      if (!output.includes(kw)) {
        failures.push(`Diagnose output missed expected defect quote/keyword: "${kw}"`);
      }
    }
    return {
      pass: failures.length === 0,
      score: failures.length === 0 ? 1 : 0,
      reason: failures.length === 0 ? 'All deterministic doc_guard checks passed.' : failures.join(' | '),
    };
  }

  if (cfg.expect_keep_as_is) {
    const keepSignals = [
      '无需修改',
      '保持原样',
      '原样保留',
      '无需调整',
      '直接保留',
      'Keep as-is',
      'keep as-is',
      'Keep unchanged',
    ];
    if (!keepSignals.some((s) => output.includes(s))) {
      failures.push('Expected clean engineering copy to short-circuit with "Keep as-is / 保持原样 / 无需修改".');
    }
    if (hasComparisonTable) {
      failures.push('Clean "Keep as-is" copy must short-circuit without outputting a rewrite comparison table.');
    }
    return {
      pass: failures.length === 0,
      score: failures.length === 0 ? 1 : 0,
      reason: failures.length === 0 ? 'Clean prose preserved via Keep-as-is short-circuit.' : failures.join(' | '),
    };
  }

  if (!hasComparisonTable) {
    failures.push('Rewrite mode must deliver a 4-column Markdown comparison table.');
  }

  const cleanedAfter = cleanCellFormatting(afterText);

  if (CHAT_BLOG_SLOP_RE.test(cleanedAfter)) {
    const hit = cleanedAfter.match(CHAT_BLOG_SLOP_RE)[0];
    failures.push(`Blog/chat humanizer mannerism injected into engineering prose: "${hit}"`);
  }

  for (const rawForbidden of toList(cfg.forbidden_in_after)) {
    const rx = parsePattern(rawForbidden);
    if (rx ? rx.test(cleanedAfter) : cleanedAfter.includes(rawForbidden)) {
      failures.push(`Residual banned pattern in Suggested Rewrite: "${rawForbidden}"`);
    }
  }

  const combinedKeptTarget = `${cleanedAfter}\n${cleanCellFormatting(contractText)}`;
  for (const token of toList(cfg.must_keep_tokens)) {
    if (!combinedKeptTarget.includes(token)) {
      failures.push(`Lost required metric, cohort bound, or placeholder: "${token}"`);
    }
  }

  for (const visibleToken of toList(cfg.must_appear_in_after)) {
    if (!cleanedAfter.includes(visibleToken)) {
      failures.push(`Required concrete evidence missing from Suggested Rewrite column: "${visibleToken}"`);
    }
  }

  for (const contractToken of toList(cfg.must_relocate_to_contract)) {
    const inContractBlock = contractText.includes(contractToken);
    const inContractRow = afterCells.some(
      (cell, idx) => cell.includes(contractToken) && /contract|arch|mechanism|契约/i.test(output.split(/\r?\n/).find((l) => l.includes(cell)) || String(idx))
    );
    if (!inContractBlock && !inContractRow && !nonBeforeOutput.includes(contractToken)) {
      failures.push(`Exact contract symbol "${contractToken}" was dropped instead of relocated to Contract/summary_arch.`);
    }
  }

  if (typeof cfg.max_not_but_in_after === 'number') {
    const zhHits = (cleanedAfter.match(/不是[^。！？；\n]{1,35}而是/g) || []).length;
    const enHits = (cleanedAfter.match(/\bnot\s+(?:just\s+|merely\s+|only\s+)?[^.!?;:\n]{1,60}\bbut\s+/gi) || []).length;
    if (zhHits + enHits > cfg.max_not_but_in_after) {
      failures.push(
        `"不是…而是…" / "not X, but Y" count in rewrite (${zhHits + enHits}) exceeds ceiling (${cfg.max_not_but_in_after}).`
      );
    }
  }

  if (typeof cfg.max_short_title_chars === 'number') {
    for (const cell of afterCells) {
      const cleaned = cleanCellFormatting(cell);
      if (cleaned.length > cfg.max_short_title_chars && afterCells.length === 1) {
        failures.push(
          `Rewritten short_title length (${cleaned.length}) exceeds ${cfg.max_short_title_chars} chars.`
        );
      }
    }
  }

  return {
    pass: failures.length === 0,
    score: failures.length === 0 ? 1 : 0,
    reason: failures.length === 0 ? 'All deterministic doc_guard checks passed.' : failures.join(' | '),
  };
};
