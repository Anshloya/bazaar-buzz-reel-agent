#!/bin/zsh
# Live demo: give the Bazaar Buzz agent a NEW topic or headline and watch it make a draft.
# Usage: agent/run-live.sh "RBI keeps repo rate unchanged"
# Same rules as the daily run (AGENT.md), but shorter and faster so it fits in one take:
# 4 scenes, the quick macOS draft voice, one render.
set -e
cd "${0:A:h}/.."
TOPIC="$1"
[[ -z "$TOPIC" ]] && { echo 'usage: agent/run-live.sh "<topic or headline>"'; exit 1; }
export PATH=/opt/homebrew/bin:$PATH
START=$(date +%s)
echo "▶ Bazaar Buzz agent · input: $TOPIC"

PROMPT="You are the Bazaar Buzz agent. Read agent/AGENT.md and follow its hard rules (English only) and script format. Write 3 hooks, score them with ig-reel hookscore.py, keep the best.
LIVE DEMO MODE (overrides the steps where they differ):
- Topic is given, do not use plan.md: \"$TOPIC\"
- Do at most 2 web searches to get facts and sources. Leave out anything you can't verify.
- Script id: live-$(date +%Y-%m-%d)-<short-slug>. series: \"BAZAAR BUZZ · LIVE\". Exactly 4 scenes, about 25-30 seconds of voice in total.
- Render with: cd animated && node make.mjs scripts/<id>.json --voice mac   (one render only, no re-render)
- File the draft in agent/drafts/<date>-<id>/ with video.mp4, caption.txt, one frame-1.png at 3s, and notes.md (status: pending, sources). Add one line to agent/log.md. Don't post it anywhere.
- Before each step print one short line saying what you are doing. End with: topic, draft folder, 1-line summary."

claude -p "$PROMPT" --model sonnet \
  --allowedTools "Read" "Write" "Edit" "WebSearch" "WebFetch" "Bash" \
  --output-format stream-json --verbose |
jq -rj --unbuffered '
  if .type=="assistant" then
    (.message.content[] |
      if .type=="text" then "\n💬 " + .text + "\n"
      elif .type=="tool_use" then
        "  🔧 " + .name + ": " + ((.input.query // .input.command // .input.file_path // .input.url // "") | tostring | .[0:110]) + "\n"
      else empty end)
  elif .type=="result" then "\n✅ done in " + ((.duration_ms/1000|floor)|tostring) + "s\n"
  else empty end'

echo "⏱ total $(( $(date +%s) - START ))s"
[[ -z "$NO_OPEN" ]] && open "$(ls -td agent/drafts/*/ | head -1)video.mp4"
