#!/usr/bin/env bash
# Run the tech-slide-polish Promptfoo regression suite.
# Zero machine-specific values are hardcoded in repo files; credentials and
# model IDs are resolved from standard environment variables at runtime.
set -euo pipefail

cd "$(dirname "$0")"

# Resolve target model and judge model (can always be overridden by caller).
if [ -z "${PROMPTFOO_MODEL:-}" ]; then
  if [ -n "${OPENAI_API_KEY:-}" ]; then
    export PROMPTFOO_MODEL="openai:chat:gpt-4.1-mini"
  elif [ -n "${GEMINI_API_KEY:-}" ] || [ -n "${GOOGLE_API_KEY:-}" ]; then
    export GOOGLE_API_KEY="${GOOGLE_API_KEY:-${GEMINI_API_KEY:-}}"
    export PROMPTFOO_MODEL="google:gemini-2.5-flash"
  elif [ -n "${OPENROUTER_API_KEY:-}" ]; then
    export OPENAI_API_KEY="$OPENROUTER_API_KEY"
    export OPENAI_BASE_URL="${OPENAI_BASE_URL:-https://openrouter.ai/api/v1}"
    export PROMPTFOO_MODEL="openai:chat:openai/gpt-4.1-mini"
  elif [ -n "${OPENAI_COMPATIBILIY_API_KEY:-}" ]; then
    export OPENAI_API_KEY="$OPENAI_COMPATIBILIY_API_KEY"
    if [ -n "${OPENAI_COMPATIBILIY_API_BASE_URL:-}" ]; then
      export OPENAI_BASE_URL="${OPENAI_BASE_URL:-$OPENAI_COMPATIBILIY_API_BASE_URL}"
    fi
    export PROMPTFOO_MODEL="openai:chat:gpt-4.1-mini"
  else
    echo "ERROR: Set PROMPTFOO_MODEL and matching API credentials (e.g. OPENAI_API_KEY or GEMINI_API_KEY)." >&2
    exit 1
  fi
fi

export PROMPTFOO_JUDGE_MODEL="${PROMPTFOO_JUDGE_MODEL:-$PROMPTFOO_MODEL}"
export PROMPTFOO_DISABLE_TELEMETRY=1

mkdir -p output
echo "Running tech-slide-polish evals with model=$PROMPTFOO_MODEL (judge=$PROMPTFOO_JUDGE_MODEL)..."
npx --yes promptfoo@latest eval -c promptfooconfig.yaml -o output/latest.json "$@"
