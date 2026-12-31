#!/usr/bin/env node
'use strict';

const fs = require('fs');
const path = require('path');

const BARE_CODE_RE = /(?<![A-Za-z0-9_])[A-Z][A-Z0-9]*(?:_[A-Z0-9]+)+(?![A-Za-z0-9_])/g;
const BARE_SNAKE_RE = /(?<![A-Za-z0-9_./:-])[a-z][a-z0-9]*(?:_[a-z0-9]+)+(?![A-Za-z0-9_/-]|\.[A-Za-z0-9])/g;

const AI_SLOP_ZH_RE =
  /赋能|重塑|彰显|全方位|全新体验|丝滑|极致|抓手|夯实|心智|生态位|范式转移|拉满|沉降|打通|兜住|做实|打透|跑顺|对齐颗粒度|彻底消灭|一劳永逸|零风险|完美解决|100%\s*杜绝|本质上|归根结底|总而言之|值得注意的是|不言而喻|显而易见/g;

const AI_SLOP_EN_RE =
  /\b(?:delve|delves|delving|underscore|underscores|underscoring|pivotal|testament|seamless|seamlessly|holistic|synergy|paradigm\s+shift|game-changer|it\s+is\s+worth\s+noting|at\s+its\s+core|in\s+essence)\b/gi;

const TELEGRAPHIC_RE =
  /防盲撤|走专具|禁擅改|仅返|(?<!严)禁读(?!取)|(?<!容)易冲突|关兜底|写拦截|覆层|失槽|免改表|难根治|→[NP]\d+|→\s*Slide\s*\d+|详见\s*[PS]\d+|样张|单周实证|读写推演/g;

const NOT_X_BUT_Y_ZH_RE = /不是[^。！？；\n]{1,35}而是/g;
const NOT_X_BUT_Y_EN_RE = /\bnot\s+(?:just\s+|merely\s+|only\s+)?[^.!?;:\n]{1,60}\bbut\s+(?:rather\s+|also\s+)?/gi;

const CONTRACT_HEADING_RE =
  /\b(?:contracts?|schemas?|apis?|code\s+anchors?|error\s+codes?|field\s+definitions?|wire\s+formats?|interfaces?)\b|接口契约|架构契约|错误码|字段定义|代码锚点|数据结构|表结构/i;

const NEGATIVE_EXAMPLE_LINE_RE =
  /^\s*(?:[-*+]|\d+\.)?\s*\*{0,2}(?:差|反例|坏方案|错误示例|Bad|Before|Wrong|AVOID)\*{0,2}\s*[：:]/i;

const MECHANICAL_PREFIX_BULLET_RE =
  /^\s*[-*+]\s+(?:\*\*([A-Za-z][A-Za-z0-9 -]{1,20}):\*\*\s+\1\b|\*{0,2}[\u4e00-\u9fa5]{4}\*{0,2}：\s*\S)/i;

const DEFAULT_SHORT_TITLE_PATHS = ['short_title', 'lane_title'];
const DEFAULT_STRICT_PITCH_PATHS = ['title', 'short_title', 'lane_title', 'summary_pitch', 'pitch', 'headline'];
const DEFAULT_PROSE_PITCH_PATHS = [
  'summary',
  'user_experience',
  'chosen.user_experience',
  'problem_statement',
  'rationale.problem_statement',
  'why_chosen',
  'rationale.why_chosen',
  'rationale.visual_compare.scenario',
  'rationale.visual_compare.rejected_sketch',
  'rationale.visual_compare.chosen_sketch',
];

const SUPPORTED_EXTENSIONS = new Set(['.md', '.markdown', '.mdx', '.txt', '.yaml', '.yml', '.json']);
const IGNORED_DIRS = new Set(['.git', 'node_modules', 'output', '.promptfoo', '__pycache__', '.venv']);

function normalizeOptions(raw = {}) {
  const shortTitlePaths = new Set(raw.shortTitlePaths || DEFAULT_SHORT_TITLE_PATHS);
  const strictPitchPaths = new Set([...(raw.strictPitchPaths || DEFAULT_STRICT_PITCH_PATHS), ...shortTitlePaths]);
  const prosePitchPaths = new Set(raw.prosePitchPaths || DEFAULT_PROSE_PITCH_PATHS);
  return {
    shortTitlePaths,
    strictPitchPaths,
    prosePitchPaths,
    maxShortTitleLen: typeof raw.maxShortTitleLen === 'number' ? raw.maxShortTitleLen : 24,
    maxNotButPerUnit: typeof raw.maxNotButPerUnit === 'number' ? raw.maxNotButPerUnit : 1,
    maxMechanicalBullets: typeof raw.maxMechanicalBullets === 'number' ? raw.maxMechanicalBullets : 3,
  };
}

function uniqueMatches(text, regexes) {
  const found = new Set();
  for (const sourceRe of regexes) {
    const re = new RegExp(sourceRe.source, sourceRe.flags);
    let match;
    while ((match = re.exec(text)) !== null) {
      found.add(match[0]);
    }
  }
  return [...found].sort();
}

function countMatches(text, regexes) {
  let total = 0;
  for (const sourceRe of regexes) {
    const re = new RegExp(sourceRe.source, sourceRe.flags);
    const hits = text.match(re);
    if (hits) total += hits.length;
  }
  return total;
}

const META_NEGATIVE_QUOTE_RE =
  /(?:不(?:写成?|使用|用)|不要(?:写|用|使用)|禁止(?:使用)?|禁用|避免(?:使用)?|勿用|而非|\bdo\s+not\s+(?:use|write)|\bnot\s+(?:use|write)|\bavoid(?:\s+using)?|\binstead\s+of)\s*[「『“"'][^」』”"'\n]{1,30}[」』”"']/gi;

function stripInlineCodeAndLinks(text) {
  return text
    .replace(/`[^`\n]*`/g, ' ')
    .replace(/\[([^\]]*)\]\([^)]*\)/g, '$1')
    .replace(/https?:\/\/\S+/g, ' ')
    .replace(META_NEGATIVE_QUOTE_RE, ' ');
}

function classifyStructuredPath(relPath, options) {
  if (options.shortTitlePaths.has(relPath)) return 'short_title';
  if (options.strictPitchPaths.has(relPath)) return 'pitch_strict';
  if (options.prosePitchPaths.has(relPath)) return 'pitch_rationale';
  return null;
}

function parseMarkdownSegments(filePath, raw) {
  const lines = raw.split(/\r?\n/);
  const segments = [];
  let inFrontmatter = lines[0] && lines[0].trim() === '---';
  let inFence = false;
  let fenceMarker = '';
  let contractLevel = null;
  let currentUnitId = 'doc:intro';

  for (let idx = 0; idx < lines.length; idx++) {
    const lineNo = idx + 1;
    const line = lines[idx];
    const trimmed = line.trim();

    if (inFrontmatter) {
      if (idx > 0 && trimmed === '---') inFrontmatter = false;
      continue;
    }

    const fenceMatch = trimmed.match(/^(`{3,}|~{3,})/);
    if (fenceMatch) {
      const marker = fenceMatch[1][0];
      if (!inFence) {
        inFence = true;
        fenceMarker = marker;
      } else if (marker === fenceMarker) {
        inFence = false;
        fenceMarker = '';
      }
      continue;
    }
    if (inFence || !trimmed) continue;
    if (trimmed.startsWith('<!--') && trimmed.endsWith('-->')) continue;
    if (/^\|[\s:|-]+\|$/.test(trimmed)) continue;
    if (/^\[[^\]]+\]:\s*\S+/.test(trimmed)) continue;

    const headingMatch = line.match(/^(#{1,6})\s+(.+?)\s*$/);
    if (headingMatch) {
      const level = headingMatch[1].length;
      const headingText = headingMatch[2].trim();
      if (contractLevel !== null && level <= contractLevel) {
        contractLevel = null;
      }
      if (CONTRACT_HEADING_RE.test(headingText)) {
        if (contractLevel === null) contractLevel = level;
        continue;
      }
      if (contractLevel !== null) continue;
      currentUnitId = `${ headingText.slice(0, 40) } (L${ lineNo })`;
      segments.push({
        path: filePath,
        line: lineNo,
        unitId: currentUnitId,
        field: 'heading',
        surface: 'pitch_prose',
        rawText: headingText,
        text: stripInlineCodeAndLinks(headingText),
      });
      continue;
    }

    if (contractLevel !== null) continue;
    if (NEGATIVE_EXAMPLE_LINE_RE.test(line)) continue;

    const isBullet = /^\s*(?:[-*+]|\d+\.)\s+/.test(line);
    segments.push({
      path: filePath,
      line: lineNo,
      unitId: currentUnitId,
      field: isBullet ? 'bullet' : 'prose',
      surface: 'pitch_prose',
      rawText: line,
      text: stripInlineCodeAndLinks(line),
    });
  }

  return segments;
}

function unquoteYamlScalar(rawVal) {
  const trimmed = rawVal.trim();
  if (!trimmed) return '';
  if (
    (trimmed.startsWith('"') && trimmed.endsWith('"') && trimmed.length >= 2) ||
    (trimmed.startsWith("'") && trimmed.endsWith("'") && trimmed.length >= 2)
  ) {
    return trimmed.slice(1, -1);
  }
  return trimmed.replace(/\s+#.*$/, '').trim();
}

function parseYamlSegments(filePath, raw, options) {
  const lines = raw.split(/\r?\n/);
  const segments = [];
  const stack = [];
  let itemCounter = 0;

  function popToIndent(indent, includeEqual) {
    while (stack.length > 0) {
      const top = stack[stack.length - 1];
      if (includeEqual ? top.indent >= indent : top.indent > indent) {
        stack.pop();
      } else {
        break;
      }
    }
  }

  function currentRootAndRelPath(leafKey) {
    let rootIdx = -1;
    for (let i = 0; i < stack.length; i++) {
      if (stack[i].unitId) {
        rootIdx = i;
        break;
      }
    }
    const unitId = rootIdx >= 0 ? stack[rootIdx].unitId : 'root';
    const keys = stack
      .slice(rootIdx >= 0 ? rootIdx + 1 : 0)
      .map((entry) => entry.key)
      .filter(Boolean);
    if (leafKey) keys.push(leafKey);
    return { unitId, relPath: keys.join('.') };
  }

  function maybePushSegment(lineNo, unitId, relPath, text) {
    const surface = classifyStructuredPath(relPath, options);
    if (!surface || !text || !text.trim()) return;
    segments.push({
      path: filePath,
      line: lineNo,
      unitId,
      field: relPath,
      surface,
      rawText: text,
      text: surface === 'pitch_rationale' ? stripInlineCodeAndLinks(text) : text,
    });
  }

  let idx = 0;
  while (idx < lines.length) {
    const lineNo = idx + 1;
    const line = lines[idx];
    const trimmed = line.trim();
    if (!trimmed || trimmed.startsWith('#') || trimmed === '---' || trimmed === '...') {
      idx++;
      continue;
    }

    const indent = line.match(/^(\s*)/)[1].length;
    const listItemMatch = line.match(/^(\s*)-\s+(.*)$/);

    if (listItemMatch) {
      const itemIndent = listItemMatch[1].length;
      const rest = listItemMatch[2].trim();

      const inlineIdMatch = rest.match(/^id:\s*(.+)$/);
      if (inlineIdMatch) {
        popToIndent(itemIndent, true);
        const idVal = unquoteYamlScalar(inlineIdMatch[1]) || `item_${ ++itemCounter }`;
        const hasOuterRoot = stack.some((entry) => entry.unitId);
        stack.push({
          indent: itemIndent,
          key: null,
          unitId: hasOuterRoot ? null : idVal,
        });
        idx++;
        continue;
      }

      const listKeyMatch = rest.match(/^([A-Za-z0-9_.-]+):\s*(.*)$/);
      if (listKeyMatch) {
        popToIndent(itemIndent, true);
        const hasOuterRoot = stack.some((entry) => entry.unitId);
        stack.push({
          indent: itemIndent,
          key: null,
          unitId: hasOuterRoot ? null : `item_${ ++itemCounter }`,
        });
        const key = listKeyMatch[1];
        const valPart = listKeyMatch[2];
        const propIndent = itemIndent + 2;
        if (/^[|>][-+]?[0-9]*\s*(?:#.*)?$/.test(valPart)) {
          const blockLines = [];
          let blockStartLine = lineNo;
          idx++;
          while (idx < lines.length) {
            const nextLine = lines[idx];
            const nextTrim = nextLine.trim();
            const nextIndent = nextLine.match(/^(\s*)/)[1].length;
            if (!nextTrim) {
              blockLines.push('');
              idx++;
              continue;
            }
            if (nextIndent > itemIndent) {
              if (blockLines.length === 0) blockStartLine = idx + 1;
              blockLines.push(nextTrim);
              idx++;
            } else {
              break;
            }
          }
          const { unitId, relPath } = currentRootAndRelPath(key);
          maybePushSegment(blockStartLine, unitId, relPath, blockLines.join('\n'));
          continue;
        }
        if (valPart && !valPart.startsWith('#')) {
          const { unitId, relPath } = currentRootAndRelPath(key);
          maybePushSegment(lineNo, unitId, relPath, unquoteYamlScalar(valPart));
        } else {
          stack.push({ indent: propIndent, key, unitId: null });
        }
        idx++;
        continue;
      }

      popToIndent(itemIndent, false);
      if (/^[|>][-+]?[0-9]*\s*(?:#.*)?$/.test(rest)) {
        const blockLines = [];
        let blockStartLine = lineNo;
        idx++;
        while (idx < lines.length) {
          const nextLine = lines[idx];
          const nextTrim = nextLine.trim();
          const nextIndent = nextLine.match(/^(\s*)/)[1].length;
          if (!nextTrim) {
            blockLines.push('');
            idx++;
            continue;
          }
          if (nextIndent > itemIndent) {
            if (blockLines.length === 0) blockStartLine = idx + 1;
            blockLines.push(nextTrim);
            idx++;
          } else {
            break;
          }
        }
        const { unitId, relPath } = currentRootAndRelPath(null);
        maybePushSegment(blockStartLine, unitId, relPath, blockLines.join('\n'));
        continue;
      }

      const { unitId, relPath } = currentRootAndRelPath(null);
      maybePushSegment(lineNo, unitId, relPath, unquoteYamlScalar(rest));
      idx++;
      continue;
    }

    const kvMatch = line.match(/^(\s*)([A-Za-z0-9_.-]+):\s*(.*)$/);
    if (kvMatch) {
      const key = kvMatch[2];
      const valPart = kvMatch[3].trim();
      popToIndent(indent, true);

      if (key === 'id' && valPart && !valPart.startsWith('#')) {
        const idVal = unquoteYamlScalar(valPart);
        for (let i = stack.length - 1; i >= 0; i--) {
          if (stack[i].unitId && stack[i].unitId.startsWith('item_')) {
            stack[i].unitId = idVal;
            break;
          }
        }
        idx++;
        continue;
      }

      if (/^[|>][-+]?[0-9]*\s*(?:#.*)?$/.test(valPart)) {
        const blockLines = [];
        let blockStartLine = lineNo;
        idx++;
        while (idx < lines.length) {
          const nextLine = lines[idx];
          const nextTrim = nextLine.trim();
          const nextIndent = nextLine.match(/^(\s*)/)[1].length;
          if (!nextTrim) {
            blockLines.push('');
            idx++;
            continue;
          }
          if (nextIndent > indent) {
            if (blockLines.length === 0) blockStartLine = idx + 1;
            blockLines.push(nextTrim);
            idx++;
          } else {
            break;
          }
        }
        const { unitId, relPath } = currentRootAndRelPath(key);
        maybePushSegment(blockStartLine, unitId, relPath, blockLines.join('\n'));
        continue;
      }

      if (!valPart || valPart.startsWith('#')) {
        stack.push({ indent, key, unitId: null });
      } else {
        const { unitId, relPath } = currentRootAndRelPath(key);
        maybePushSegment(lineNo, unitId, relPath, unquoteYamlScalar(valPart));
      }
    }

    idx++;
  }

  return segments;
}

function findLineForJsonValue(raw, needle, fallbackLine) {
  if (!needle) return fallbackLine;
  const snippet = needle.slice(0, 32);
  const pos = raw.indexOf(snippet);
  if (pos < 0) return fallbackLine;
  return raw.slice(0, pos).split(/\r?\n/).length;
}

function parseJsonSegments(filePath, raw, options) {
  const parsed = JSON.parse(raw);
  const segments = [];

  function walkNode(node, unitId, prefix) {
    if (typeof node === 'string') {
      const surface = classifyStructuredPath(prefix, options);
      if (!surface || !node.trim()) return;
      segments.push({
        path: filePath,
        line: findLineForJsonValue(raw, node, 1),
        unitId,
        field: prefix,
        surface,
        rawText: node,
        text: surface === 'pitch_rationale' ? stripInlineCodeAndLinks(node) : node,
      });
      return;
    }
    if (Array.isArray(node)) {
      for (let i = 0; i < node.length; i++) {
        const item = node[i];
        if (item && typeof item === 'object' && !Array.isArray(item) && typeof item.id === 'string' && !prefix) {
          walkNode(item, item.id, '');
        } else if (typeof item === 'string') {
          walkNode(item, unitId, prefix);
        } else if (item && typeof item === 'object') {
          const nextUnit = !unitId || unitId === 'root' ? (typeof item.id === 'string' ? item.id : `item_${ i + 1 }`) : unitId;
          walkNode(item, nextUnit, nextUnit !== unitId ? '' : prefix);
        }
      }
      return;
    }
    if (node && typeof node === 'object') {
      const activeUnit = (!unitId || unitId === 'root') && typeof node.id === 'string' ? node.id : (unitId || 'root');
      for (const [k, v] of Object.entries(node)) {
        const nextPrefix = activeUnit !== unitId ? k : (prefix ? `${ prefix }.${ k }` : k);
        if (Array.isArray(v) && v.every((el) => el && typeof el === 'object' && typeof el.id === 'string') && activeUnit === 'root') {
          for (const el of v) walkNode(el, el.id, '');
        } else {
          walkNode(v, activeUnit, nextPrefix);
        }
      }
    }
  }

  walkNode(parsed, 'root', '');
  return segments;
}

function scanSegments(segments, rawOptions = {}) {
  const options = normalizeOptions(rawOptions);
  const violations = [];
  const unitBuckets = new Map();

  for (const seg of segments) {
    const bucketKey = `${ seg.path }::${ seg.unitId }`;
    if (!unitBuckets.has(bucketKey)) {
      unitBuckets.set(bucketKey, {
        path: seg.path,
        unitId: seg.unitId,
        firstLine: seg.line,
        notButCount: 0,
        mechanicalBulletCount: 0,
        firstMechanicalBulletLine: null,
      });
    }
    const bucket = unitBuckets.get(bucketKey);

    if (seg.surface === 'short_title') {
      const len = seg.text.trim().length;
      if (len > options.maxShortTitleLen) {
        violations.push({
          rule: 'SHORT_TITLE_LEN',
          path: seg.path,
          line: seg.line,
          unitId: seg.unitId,
          field: seg.field,
          matches: [String(len)],
          message: `${ seg.unitId }.${ seg.field }: length ${ len } exceeds ${ options.maxShortTitleLen } chars; keep lane or short title concise`,
        });
      }
    }

    if (seg.surface === 'short_title' || seg.surface === 'pitch_strict' || seg.surface === 'pitch_prose') {
      const jargonTarget = seg.surface === 'pitch_prose' ? seg.text : seg.rawText;
      const codes = uniqueMatches(jargonTarget, [BARE_CODE_RE, BARE_SNAKE_RE]);
      if (codes.length > 0) {
        violations.push({
          rule: 'PITCH_JARGON',
          path: seg.path,
          line: seg.line,
          unitId: seg.unitId,
          field: seg.field,
          matches: codes,
          message: `${ seg.unitId }.${ seg.field }: bare internal identifier(s) [${ codes.join(', ') }] in reader-facing copy; use plain domain phrasing here and keep exact symbols in contract sections`,
        });
      }
    }

    const slopHits = uniqueMatches(seg.text, [AI_SLOP_ZH_RE, AI_SLOP_EN_RE]);
    if (slopHits.length > 0) {
      violations.push({
        rule: 'AI_SLOP',
        path: seg.path,
        line: seg.line,
        unitId: seg.unitId,
        field: seg.field,
        matches: slopHits,
        message: `${ seg.unitId }.${ seg.field }: hollow buzzword, evaluation substitute, or absolute overclaim [${ slopHits.join(', ') }]; replace with concrete action, boundary, or bounded measurement`,
      });
    }

    const teleHits = uniqueMatches(seg.text, [TELEGRAPHIC_RE]);
    if (teleHits.length > 0) {
      violations.push({
        rule: 'TELEGRAPHIC',
        path: seg.path,
        line: seg.line,
        unitId: seg.unitId,
        field: seg.field,
        matches: teleHits,
        message: `${ seg.unitId }.${ seg.field }: telegraphic contraction or self-certifying meta-label [${ teleHits.join(', ') }]; expand to natural two-syllable verbs/nouns`,
      });
    }

    bucket.notButCount += countMatches(seg.text, [NOT_X_BUT_Y_ZH_RE, NOT_X_BUT_Y_EN_RE]);

    if (seg.field === 'bullet' && MECHANICAL_PREFIX_BULLET_RE.test(seg.rawText)) {
      bucket.mechanicalBulletCount += 1;
      if (bucket.firstMechanicalBulletLine === null) bucket.firstMechanicalBulletLine = seg.line;
    }
  }

  for (const bucket of unitBuckets.values()) {
    if (bucket.notButCount > options.maxNotButPerUnit) {
      violations.push({
        rule: 'RHETORICAL_DENSITY',
        path: bucket.path,
        line: bucket.firstLine,
        unitId: bucket.unitId,
        field: 'section',
        matches: [`${ bucket.notButCount }x not-X-but-Y`],
        message: `${ bucket.unitId }: high-density "不是…而是…" / "not X, but Y" pattern (${ bucket.notButCount }x, max ${ options.maxNotButPerUnit }); keep at most one genuine correction and state the rest directly`,
      });
    }
    if (bucket.mechanicalBulletCount >= options.maxMechanicalBullets) {
      violations.push({
        rule: 'RHETORICAL_DENSITY',
        path: bucket.path,
        line: bucket.firstMechanicalBulletLine || bucket.firstLine,
        unitId: bucket.unitId,
        field: 'bullets',
        matches: [`${ bucket.mechanicalBulletCount }x prefixed-bullets`],
        message: `${ bucket.unitId }: ${ bucket.mechanicalBulletCount } bullets start with mechanical "Category:" prefixes inside an already-titled section; start bullets directly with concrete claims`,
      });
    }
  }

  violations.sort((a, b) => a.path.localeCompare(b.path) || a.line - b.line || a.rule.localeCompare(b.rule));
  return violations;
}

function scanContent(filePath, raw, rawOptions = {}) {
  const options = normalizeOptions(rawOptions);
  const ext = path.extname(filePath).toLowerCase();
  let segments;
  if (ext === '.yaml' || ext === '.yml') {
    segments = parseYamlSegments(filePath, raw, options);
  } else if (ext === '.json') {
    segments = parseJsonSegments(filePath, raw, options);
  } else {
    segments = parseMarkdownSegments(filePath, raw);
  }
  return scanSegments(segments, options);
}

function collectFiles(targetPaths) {
  const files = [];
  for (const target of targetPaths) {
    if (!fs.existsSync(target)) {
      throw new Error(`Input path does not exist: ${ target }`);
    }
    const stat = fs.statSync(target);
    if (stat.isFile()) {
      files.push(target);
      continue;
    }
    if (stat.isDirectory()) {
      const queue = [target];
      while (queue.length > 0) {
        const dir = queue.shift();
        for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
          const full = path.join(dir, entry.name);
          if (entry.isDirectory()) {
            if (!IGNORED_DIRS.has(entry.name)) queue.push(full);
          } else if (entry.isFile() && SUPPORTED_EXTENSIONS.has(path.extname(entry.name).toLowerCase())) {
            files.push(full);
          }
        }
      }
    }
  }
  return files.sort();
}

function scanFiles(targetPaths, rawOptions = {}) {
  if (!Array.isArray(targetPaths) || targetPaths.length === 0) {
    throw new Error('At least one input file or directory path is required.');
  }
  const files = collectFiles(targetPaths);
  if (files.length === 0) {
    throw new Error('No supported files (.md, .yaml, .yml, .json, .txt) found under supplied paths.');
  }
  const allViolations = [];
  for (const file of files) {
    const raw = fs.readFileSync(file, 'utf8');
    allViolations.push(...scanContent(file, raw, rawOptions));
  }
  return { filesChecked: files.length, violations: allViolations };
}

function parseCliArgs(argv) {
  const paths = [];
  const options = {};
  let jsonOutput = false;

  for (let i = 0; i < argv.length; i++) {
    const arg = argv[i];
    if (arg === '--json') {
      jsonOutput = true;
    } else if (arg === '--max-short-title' && argv[i + 1]) {
      options.maxShortTitleLen = Number(argv[++i]);
    } else if (arg === '--max-not-but' && argv[i + 1]) {
      options.maxNotButPerUnit = Number(argv[++i]);
    } else if (arg === '--strict-pitch-fields' && argv[i + 1]) {
      options.strictPitchPaths = argv[++i].split(',').map((s) => s.trim()).filter(Boolean);
    } else if (arg === '--prose-pitch-fields' && argv[i + 1]) {
      options.prosePitchPaths = argv[++i].split(',').map((s) => s.trim()).filter(Boolean);
    } else if (arg === '--short-title-fields' && argv[i + 1]) {
      options.shortTitlePaths = argv[++i].split(',').map((s) => s.trim()).filter(Boolean);
    } else if (arg === '--help' || arg === '-h') {
      return { help: true };
    } else if (arg.startsWith('-')) {
      throw new Error(`Unknown option: ${ arg }`);
    } else {
      paths.push(arg);
    }
  }

  return { paths, options, jsonOutput, help: false };
}

if (require.main === module) {
  let cli;
  try {
    cli = parseCliArgs(process.argv.slice(2));
  } catch (err) {
    console.error(`ERROR: ${ err.message }`);
    process.exit(2);
  }

  if (cli.help) {
    console.log(
      'Usage: node scan-copy.js [--json] [--max-short-title N] [--max-not-but N] ' +
      '[--strict-pitch-fields a,b] [--prose-pitch-fields c,d] <file-or-dir...>'
    );
    process.exit(0);
  }

  try {
    const result = scanFiles(cli.paths, cli.options);
    if (cli.jsonOutput) {
      console.log(JSON.stringify(result, null, 2));
    } else if (result.violations.length === 0) {
      console.log(`OK: copy guards passed (${ result.filesChecked } file(s) checked).`);
    } else {
      for (const v of result.violations) {
        console.error(`${ v.path }:${ v.line }: [${ v.rule }] ${ v.message }`);
      }
      console.error(`FAIL: ${ result.violations.length } violation(s) across ${ result.filesChecked } file(s).`);
    }
    process.exit(result.violations.length === 0 ? 0 : 1);
  } catch (err) {
    console.error(`ERROR: ${ err.message }`);
    process.exit(2);
  }
}

module.exports = {
  scanContent,
  scanFiles,
  parseMarkdownSegments,
  parseYamlSegments,
  parseJsonSegments,
};
