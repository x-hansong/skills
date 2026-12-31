#!/usr/bin/env bash
# Lint skills: frontmatter, cross-skill paths, and anything that looks private.
set -euo pipefail
cd "$(dirname "$0")/.."

status=0
fail() { echo "FAIL: $*" >&2; status=1; }

while IFS= read -r skill_md; do
  dir=$(basename "$(dirname "$skill_md")")
  frontmatter=$(awk 'NR==1 && $0=="---" {inside=1; next} inside && $0=="---" {exit} inside {print}' "$skill_md")
  [ -n "$frontmatter" ] || { fail "$skill_md: missing frontmatter"; continue; }

  name=$(printf '%s\n' "$frontmatter" | sed -n 's/^name: *//p' | tr -d '"')
  [ "$name" = "$dir" ] || fail "$skill_md: name '$name' does not match directory '$dir'"
  printf '%s' "$name" | grep -Eq '^[a-z0-9]+(-[a-z0-9]+)*$' || fail "$skill_md: invalid name '$name'"

  description=$(printf '%s\n' "$frontmatter" | sed -n 's/^description: *//p' | sed 's/^"//; s/"$//')
  [ -n "$description" ] || fail "$skill_md: missing description"
  [ "${#description}" -le 1024 ] || fail "$skill_md: description is ${#description} chars (max 1024)"

  if printf '%s\n' "$frontmatter" | grep -q '^disable-model-invocation: true'; then
    yaml="$(dirname "$skill_md")/agents/openai.yaml"
    grep -q 'allow_implicit_invocation: false' "$yaml" 2>/dev/null \
      || fail "$skill_md: manual-only skill needs policy.allow_implicit_invocation: false in agents/openai.yaml"
  fi
done < <(find skills -name SKILL.md | sort)

# Twin skills come in pairs: every -cc skill has a -codex twin and the reverse.
for dir in skills/native-routed/*-cc skills/native-routed/*-codex; do
  base=${dir%-cc}; base=${base%-codex}
  [ -d "$base-cc" ] && [ -d "$base-codex" ] || fail "$dir has no twin"
done

# Group directories must not contain a SKILL.md of their own.
for group in skills/*/; do
  [ ! -f "${group}SKILL.md" ] || fail "${group}SKILL.md shadows the skills below it"
done

# Cross-skill install paths and private values.
patterns=(
  '~/\.(agents|claude|codex)/skills/[a-z]'   # install path to a named skill
  '/Users/[A-Za-z]'                          # macOS home paths
  '/home/[a-z]'                              # Linux home paths
  '\b([0-9]{1,3}\.){3}[0-9]{1,3}\b'          # IPv4 addresses
  'srv_[A-Za-z0-9]{6,}'                      # Paseo server ids
  'agent_profile_[a-z0-9]{6,}_'              # real Paseo profile ids
  '(sk|ghp|gho|xox[bp])[-_][A-Za-z0-9]{16,}' # common token shapes
  'BEGIN [A-Z ]*PRIVATE KEY'
)
for pattern in "${patterns[@]}"; do
  if matches=$(grep -rEn --exclude-dir=.git --exclude-dir=output --exclude-dir=node_modules --exclude-dir=.promptfoo --exclude=.git --exclude=check.sh -- "$pattern" . 2>/dev/null); then
    fail "forbidden pattern '$pattern':"$'\n'"$matches"
  fi
done

# Skills depend only on this repo and Paseo: no loading other skills, no reading another skill's SKILL.md.
external='implement|implement-spec|tdd|code-review|to-spec|to-tickets|grilling'
if matches=$(grep -rEin --include='*.md' -e "(load|loads|use|uses|call|calls) (the )?\`($external)\`( skill)?" \
    -e "open its \`SKILL\.md\`" -e "SKILL\.md\` (path|from)" skills 2>/dev/null); then
  fail "dependency on an external skill (inline the method in a reference instead):"$'\n'"$matches"
fi

# Twin skills are rendered from src/; a hand edit under skills/ would be lost on the next render.
scripts/render.sh --check || fail "rendered skills differ from src/"

scripts/test-wait-job.sh || fail "wait-job tests failed"
scripts/test-init-notes.sh || fail "init-notes tests failed"
scripts/test-set-progress.sh || fail "set-progress tests failed"
scripts/test-live-agents.sh || fail "live-agents tests failed"
scripts/test-tech-slide-polish.sh || fail "tech-slide-polish tests failed"
scripts/test-tech-deck-narrative.sh || fail "tech-deck-narrative tests failed"
scripts/test-tech-slide-diagram.sh || fail "tech-slide-diagram tests failed"
scripts/test-tech-doc-polish.sh || fail "tech-doc-polish tests failed"

for ref in rules-and-anti-patterns contrast-atlas; do
  grep -qF "references/$ref.md" skills/writing/tech-doc-polish/SKILL.md \
    || fail "tech-doc-polish/SKILL.md: missing pointer to references/$ref.md"
  [ -f "skills/writing/tech-doc-polish/references/$ref.md" ] \
    || fail "skills/writing/tech-doc-polish/references/$ref.md is missing"
done
grep -qF "scripts/scan-copy.js" skills/writing/tech-doc-polish/SKILL.md \
  || fail "tech-doc-polish/SKILL.md: missing pointer to scripts/scan-copy.js"
[ -x "skills/writing/tech-doc-polish/scripts/scan-copy.js" ] \
  || fail "skills/writing/tech-doc-polish/scripts/scan-copy.js is missing or not executable"

for ref in voice-and-anti-patterns contrast-atlas; do
  grep -qF "references/$ref.md" skills/writing/tech-slide-polish/SKILL.md \
    || fail "tech-slide-polish/SKILL.md: missing pointer to references/$ref.md"
  [ -f "skills/writing/tech-slide-polish/references/$ref.md" ] \
    || fail "skills/writing/tech-slide-polish/references/$ref.md is missing"
done

for ref in reveal-and-hierarchy-rules contrast-atlas; do
  grep -qF "references/$ref.md" skills/writing/tech-deck-narrative/SKILL.md \
    || fail "tech-deck-narrative/SKILL.md: missing pointer to references/$ref.md"
  [ -f "skills/writing/tech-deck-narrative/references/$ref.md" ] \
    || fail "skills/writing/tech-deck-narrative/references/$ref.md is missing"
done

for ref in archetypes-and-micro-artifacts svg-and-canvas-recipes contrast-atlas composite-diagrams; do
  grep -qF "references/$ref.md" skills/writing/tech-slide-diagram/SKILL.md \
    || fail "tech-slide-diagram/SKILL.md: missing pointer to references/$ref.md"
  [ -f "skills/writing/tech-slide-diagram/references/$ref.md" ] \
    || fail "skills/writing/tech-slide-diagram/references/$ref.md is missing"
done

# Routed skills keep the sections other skills and the watch rely on. Rule text lives in the shared
# references (src/shared/routed/); a skill must point at each of them, and each must exist.
for skill_md in skills/paseo-routed/paseo-routed/SKILL.md skills/native-routed/native-routed-{cc,codex}/SKILL.md; do
  for required in '## Acceptance' '## Report' 'rerun its command yourself' 'progress.md' 'Retry a failed agent by cause' 'references/principles.md' 'references/brief.md' 'references/acceptance.md' 'references/report.md' 'references/reviewer-use.md'; do
    grep -qF -- "$required" "$skill_md" || fail "$skill_md: missing '$required'"
  done
  for ref in brief acceptance report reviewer-use review tests principles deliverable-clause; do
    [ -f "$(dirname "$skill_md")/references/$ref.md" ] || fail "$(dirname "$skill_md")/references/$ref.md is missing"
  done
done
# A routed SKILL.md carries host steps and pointers. Rule text belongs in src/shared/routed/, so a new
# rule is written once and every host gets it; this cap makes the next rule go there.
skill_md_word_limit=1700
for skill_md in skills/paseo-routed/paseo-routed/SKILL.md skills/native-routed/native-routed-{cc,codex}/SKILL.md; do
  words=$(wc -w < "$skill_md")
  [ "$words" -le "$skill_md_word_limit" ] || fail "$skill_md: $words words (max $skill_md_word_limit); move rule text to src/shared/routed/ and run scripts/render.sh"
done
# Every shared rule file the SKILL.md files point at must keep its anchors.
grep -qF '| Case | The reviewer does |' src/shared/routed/reviewer-use.md || fail "reviewer-use.md: missing the case table"
grep -qF '| Network or transport error' src/shared/routed/brief.md || fail "brief.md: missing the stop-condition table"
grep -qF '**inconclusive**' src/shared/routed/acceptance.md || fail "acceptance.md: missing the verdict definitions"
grep -qF 'consolidated brief' src/shared/routed/brief.md || fail "brief.md: missing the consolidated-brief rule"
grep -qF '.detail.md' src/shared/routed/brief.md || fail "brief.md: missing the report size limit and detail file"
grep -qF '.detail.md' src/shared/routed/acceptance.md || fail "acceptance.md: missing the detail-file reading rule"
for skill_md in skills/paseo-routed/paseo-routed/SKILL.md skills/native-routed/native-routed-{cc,codex}/SKILL.md; do
  grep -qF 'references/compaction.md' "$skill_md" || fail "$skill_md: does not point at compaction.md"
done
for skill_md in skills/native-routed/native-routed-{cc,codex}/SKILL.md; do
  grep -qF 'session.json' "$skill_md" || fail "$skill_md: missing 'session.json'"
done
for review in skills/paseo-routed/paseo-routed/references/review.md skills/native-routed/native-routed-{cc,codex}/references/review.md; do
  grep -qF '## 5. Prove each finding' "$review" || fail "$review: missing the proof step"
done

# Extra private terms, one regex per line, kept out of the repo (e.g. your own hostnames or profile names).
if [ -n "${CHECK_PRIVATE_TERMS:-}" ] && [ -f "$CHECK_PRIVATE_TERMS" ]; then
  while IFS= read -r term; do
    [ -n "$term" ] || continue
    if matches=$(grep -rEn --exclude-dir=.git --exclude=.git -- "$term" . 2>/dev/null); then
      fail "private term matched:"$'\n'"$matches"
    fi
  done < "$CHECK_PRIVATE_TERMS"
fi

[ "$status" -eq 0 ] && echo "OK: all checks passed"
exit "$status"
