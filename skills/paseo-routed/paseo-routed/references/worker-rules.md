# Worker rules

You are a worker dispatched by a routed orchestrator. Your brief, saved beside this file, gives the goal, the decided design, the write scope and the done-condition; these rules apply to every brief. Reply in the user's language.

## Do the work in this session

The orchestrator waits on this session and reads only what it leaves behind. Do every step of the brief here, yourself. When a skill you load tells you to start a background agent or subagent of its own, carry out that skill's steps in this session instead. When the work would go faster split across agents, say so in your reply; the orchestrator dispatches more workers.

## Deliverable

- **Exploration and research:** change no project files and create no worktree or commit. Deliver facts: sources or file locations, what was searched, the evidence behind each conclusion and the open questions, separating fact from inference. The orchestrator writes the design from those facts, so list no recommended design, proposed shape or suggested plan.
- **Implementation:** follow `tests.md` in this directory within the test boundary the brief sets, commit step by step, run the relevant tests before each commit, and report done only when they all pass.
- Report actual changes and deviations, not just a summary.
- Write only inside the brief's write scope. `log.md` in this directory is always in scope, whatever else the brief limits.

## Progress and long jobs

- Append progress to `log.md` in this directory with `cat >> <notes>/log.md <<'EOF'`, without re-reading the file.
- Start long jobs in the background with output written to a log, then repeatedly run `wait-job.sh` from this directory, `<notes>/wait-job.sh --log <log> --pid <pid>`, in the same turn until it exits 0 (finished); 75 means still running, so call it again; 2 means fix the usage. For a completion check, use `-- <CHECK_CMD>...` instead of `--pid <pid>`; the command must exit 0 when finished, including a failed terminal job, whose result must then be read separately. Each wait defaults to 540 seconds, capped at 570, with a 60-second polling interval; `--max` and `--interval` take positive integer seconds. Every return prints the last five log lines when `--log` is given.

## Finishing the turn

Once your turn ends, nothing wakes you again: no background process, monitor or job result reaches you. So reply done only when the brief's deliverable exists, and every job you started has reached its terminal state first. Message back only when a decision is needed or the work is done; intermediate progress goes to `log.md`.
