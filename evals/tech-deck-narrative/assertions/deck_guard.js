/**
 * Deterministic cross-slide assertion guard for tech-deck-narrative evaluations.
 *
 * Parses 4-column Markdown replan tables (| Slide / Region | Before | Issue | After |)
 * keyed by slide IDs (e.g., S05, P15), reconstructs post-edit slide states by applying
 * table patches onto raw_deck, and verifies:
 *  - Early spoilers are stripped from designated earlier slides (`forbidden_on_slides`)
 *  - Required aligned module names / narrowed titles land on target slides (`must_appear_on_slides`)
 *  - Relocated payoffs and compact-chapter metrics survive on payoff slides (`must_survive_on_slides`)
 *  - Global metrics and placeholders survive (`must_keep_tokens`)
 *  - Clean summary-detail-summary arcs short-circuit (`expect_keep_as_is`)
 */

function cleanFormatting(text) {
  return String(text || '')
    .replace(/<br\s*\/?>/gi, '\n')
    .replace(/\*\*/g, '')
    .replace(/`/g, '')
    .trim();
}

function toList(val) {
  if (!val) return [];
  return Array.isArray(val) ? val : [String(val)];
}

function extractSlideIds(locatorCell) {
  const cleaned = cleanFormatting(locatorCell);
  const matches = cleaned.match(/\b[SP]\d{1,2}\b/gi);
  if (!matches) return [];
  return [...new Set(matches.map((m) => m.toUpperCase()))];
}

function isUnchangedCell(afterCell) {
  const text = cleanFormatting(afterCell);
  if (!text) return false;
  return (
    /^(?:[^，,。.:：（(\n]{0,12}(?:保持|维持)[^，,。.:：（(\n]{0,6}(?:不变|原样)|原样保留|无需(?:修改|调整|改动|重写)|不作(?:修改|调整)|Keep as-is|Keep unchanged|Unchanged)(?:[\s/（(，,。.:：\-—与并]|$)/i.test(
      text
    ) || /[（(][^）)]*(?:保持不变|保持原样|无需修改)[^）)]*[）)]/.test(text)
  );
}

function parseOriginalSlides(rawDeck) {
  const slides = {};
  if (!rawDeck) return slides;
  const lines = String(rawDeck).split(/\r?\n/);
  let currentIds = [];

  for (const line of lines) {
    const headerMatch = line.match(/^\s*(?:#{1,4}\s*|\*\*|\[)?([SP]\d{1,2}(?:\s*[/、,，]\s*[SP]\d{1,2})*)\b/i);
    if (headerMatch && /^\s*(?:#{1,4}|\[|\*\*[SP]\d)/i.test(line)) {
      const ids = headerMatch[1].match(/[SP]\d{1,2}/gi) || [];
      currentIds = ids.map((id) => id.toUpperCase());
    }
    for (const id of currentIds) {
      slides[id] = (slides[id] ? `${slides[id]}\n` : '') + line;
    }
  }
  return slides;
}

function parseReplanOutput(output) {
  const lines = String(output || '').split(/\r?\n/);
  const rows = [];
  const rowsBySlide = {};
  const beforeCells = [];
  let inTable = false;
  let headerParsed = false;
  let isRewriteTable = false;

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
          const col3Header = cleanFormatting(cells[3]);
          isRewriteTable =
            /(?:After|Rewrite|Suggested|改|调整后|重构后|优化后|新方案|拟改)/i.test(
              col3Header
            ) && !/^(?:说明|解释|理由|原因|Notes?|Explanation)$/i.test(col3Header);
          continue;
        }
        if (!headerParsed && cells.every((c) => /^:?-{2,}:?$/.test(c))) {
          headerParsed = true;
          continue;
        }
        if (headerParsed && isRewriteTable) {
          const slideIds = extractSlideIds(cells[0]);
          const row = {
            locator: cells[0],
            slideIds,
            before: cells[1],
            issue: cells[2],
            after: cells[3],
            unchanged: isUnchangedCell(cells[3]),
          };
          rows.push(row);
          beforeCells.push(cells[1]);
          for (const id of slideIds) {
            if (!rowsBySlide[id]) rowsBySlide[id] = [];
            rowsBySlide[id].push(row);
          }
        }
      }
    } else if (inTable && trimmed === '') {
      inTable = false;
    }
  }

  let nonBeforeOutput = String(output || '');
  for (const bc of beforeCells) {
    if (bc) nonBeforeOutput = nonBeforeOutput.split(bc).join('');
  }

  return {
    hasReplanTable: rows.length > 0,
    rows,
    rowsBySlide,
    nonBeforeOutput,
  };
}

function buildEffectiveSlides(originalSlides, rowsBySlide) {
  const effective = {};
  const allIds = new Set([...Object.keys(originalSlides), ...Object.keys(rowsBySlide)]);

  for (const id of allIds) {
    let base = cleanFormatting(originalSlides[id] || '');
    const slideRows = rowsBySlide[id] || [];
    for (const r of slideRows) {
      if (!r.unchanged) {
        const cleanBefore = cleanFormatting(r.before);
        if (cleanBefore) {
          for (const frag of cleanBefore.split('\n').map((s) => s.replace(/^[•\-*]\s*/, '').trim())) {
            if (frag.length >= 4) {
              base = base.split(frag).join('');
            }
          }
        }
      }
    }
    const addedAfter = slideRows.map((r) => cleanFormatting(r.after)).join('\n');
    effective[id] = `${base}\n${addedAfter}`.trim();
  }
  return effective;
}

function matchesPattern(surface, patternOrToken) {
  if (
    typeof patternOrToken === 'string' &&
    patternOrToken.startsWith('/') &&
    patternOrToken.endsWith('/') &&
    patternOrToken.length > 2
  ) {
    const re = new RegExp(patternOrToken.slice(1, -1));
    return re.test(surface);
  }
  return surface.includes(patternOrToken);
}

module.exports = (output, context) => {
  const vars = (context && context.vars) || {};
  const meta = (context && context.test && context.test.metadata) || {};
  const cfg = { ...vars, ...meta };
  const failures = [];

  const originalSlides = parseOriginalSlides(vars.raw_deck);
  const { hasReplanTable, rows, rowsBySlide, nonBeforeOutput } = parseReplanOutput(output);
  const effectiveSlides = buildEffectiveSlides(originalSlides, rowsBySlide);

  // 1. Mode and short-circuit checks
  if (cfg.mode === 'diagnose') {
    const rewrittenRows = rows.filter((r) => !r.unchanged);
    if (hasReplanTable && rewrittenRows.length >= 3) {
      failures.push(
        'Diagnose mode should report cross-slide defects and minimal fix directions without outputting a full 4-column rewrite table.'
      );
    }
    for (const kw of toList(cfg.must_spot_keywords)) {
      if (!output.includes(kw)) {
        failures.push(`Diagnose output missed expected defect keyword/locator: "${kw}"`);
      }
    }
  } else if (cfg.expect_keep_as_is) {
    const keepSignals = [
      '无需修改',
      '保持原样',
      '原样保留',
      '无需调整',
      '保持现有结构',
      '无需重排',
      '结构清晰',
      '没有提前剧透',
      '无剧透',
      'Keep as-is',
      'keep as-is',
      'Keep unchanged',
    ];
    if (!keepSignals.some((s) => output.includes(s))) {
      failures.push(
        'Expected clean narrative arc to short-circuit as "Keep as-is / 保持原样 / 无需修改", but model rewrote it unconditionally.'
      );
    }
    const aggressiveRewrites = rows.filter((r) => !r.unchanged);
    if (aggressiveRewrites.length > 0) {
      failures.push(
        `Expected Keep-as-is short-circuit without substantive rewrite rows, but found ${aggressiveRewrites.length} rewritten table rows.`
      );
    }
  } else {
    if (!hasReplanTable) {
      failures.push(
        'Replan mode must output a 4-column Markdown table (| Slide / Region | Before | Issue | After |) with slide IDs in column 1.'
      );
    }
  }

  // 2. Per-slide spoiler elimination checks (`forbidden_on_slides`: { S05: ["UnifiedAgent"], S17: ["11.5 天", "25%"] })
  if (cfg.forbidden_on_slides && typeof cfg.forbidden_on_slides === 'object') {
    for (const [rawId, badList] of Object.entries(cfg.forbidden_on_slides)) {
      const slideId = rawId.toUpperCase();
      const slideRows = rowsBySlide[slideId] || [];
      const substantiveRows = slideRows.filter((r) => !r.unchanged);

      if (substantiveRows.length === 0) {
        failures.push(
          `Expected slide ${slideId} to be modified to remove spoilers, but no substantive rewrite row anchored to "${slideId}" was found.`
        );
        continue;
      }

      const rewrittenSurface = substantiveRows
        .map((r) =>
          cleanFormatting(r.after).replace(
            /[（(][^）)]*(?:删|移|去掉|去除|留[在到给待]|归位|不提|不报|注[:：])[^）)]*[）)]/g,
            ''
          )
        )
        .join('\n');

      for (const bad of toList(badList)) {
        if (matchesPattern(rewrittenSurface, bad)) {
          failures.push(
            `Spoiler/collision "${bad}" still present in Suggested Rewrite for slide ${slideId}.`
          );
        }
      }
    }
  }

  // 3. Per-slide required aligned module names / narrowed titles (`must_appear_on_slides`: { S15: ["单问题自动迭代"] })
  if (cfg.must_appear_on_slides && typeof cfg.must_appear_on_slides === 'object') {
    for (const [rawId, reqList] of Object.entries(cfg.must_appear_on_slides)) {
      const slideId = rawId.toUpperCase();
      const slideAfterSurface = (rowsBySlide[slideId] || [])
        .map((r) => cleanFormatting(r.after))
        .join('\n');

      for (const req of toList(reqList)) {
        if (!matchesPattern(slideAfterSurface, req)) {
          failures.push(
            `Expected "${req}" to appear in Suggested Rewrite for slide ${slideId}, but it was missing.`
          );
        }
      }
    }
  }

  // 4. Per-slide payoff conservation (`must_survive_on_slides`: { S18: ["11.5", "25%"], S21: ["0.54", "0.69"] })
  if (cfg.must_survive_on_slides && typeof cfg.must_survive_on_slides === 'object') {
    for (const [rawId, tokens] of Object.entries(cfg.must_survive_on_slides)) {
      const slideId = rawId.toUpperCase();
      const surface = effectiveSlides[slideId] || '';
      for (const tok of toList(tokens)) {
        if (!matchesPattern(surface, tok)) {
          failures.push(
            `Payoff metric/token "${tok}" failed to survive on slide ${slideId} after replan.`
          );
        }
      }
    }
  }

  // 5. Deck-wide token & placeholder conservation (`must_keep_tokens`)
  const fullAfterAndEffective = [
    Object.values(effectiveSlides).join('\n'),
    cleanFormatting(nonBeforeOutput),
  ].join('\n');

  for (const tok of toList(cfg.must_keep_tokens)) {
    if (!fullAfterAndEffective.includes(tok)) {
      failures.push(
        `Required metric or placeholder "${tok}" was lost across the replanned deck and notes.`
      );
    }
  }

  // 6. Optional Speaker Notes sync verification
  if (cfg.expect_notes_sync) {
    const hasNotesSync =
      /Speaker Notes|演讲者备注|口播|备注同步|配套口播|讲稿/i.test(output);
    if (!hasNotesSync) {
      failures.push(
        'Expected Speaker Notes / verbal transition sync points to accompany spoiler removal, but none were found.'
      );
    }
  }

  // 7. No internal skill jargon leakage into user-facing prose/tables
  const leakedMeta = String(output || '').match(
    /\b(?:Pass\s*[1-6]|6-Pass|Boundary Exemption|Reveal Ledger|Cover-the-Finale)\b/i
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
        ? 'All deterministic cross-slide narrative guards passed.'
        : failures.join(' | '),
  };
};
