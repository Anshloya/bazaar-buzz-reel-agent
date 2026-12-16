#!/bin/zsh
# One command: topic -> researched Hinglish script -> voiced, animated Reel -> output/<id>.mp4
#
#   ./make-video.sh "Stock split kya hota hai"          # full quality (Voicebox Hindi voice)
#   ./make-video.sh --fast "Stock split kya hota hai"   # quick draft (macOS voice, 4 scenes)
#
# Needs: Claude Code (`claude`) signed in, or ANTHROPIC_API_KEY in .env; Node + ffmpeg;
# Google Chrome; Voicebox running for full quality. See README.md.
set -e
ROOT=${0:A:h}
cd "$ROOT"
export PATH=/opt/homebrew/bin:$PATH

FAST=""
[[ "$1" == "--fast" ]] && { FAST=1; shift; }
TOPIC="$*"
[[ -z "$TOPIC" ]] && { echo 'usage: ./make-video.sh [--fast] "<topic or headline>"'; exit 1; }

# Optional key for Claude Code (otherwise it uses your `claude` login). Never committed: .env is gitignored.
[[ -f .env ]] && { set -a; source .env; set +a; }
command -v claude >/dev/null || { echo "Install Claude Code first: https://claude.com/claude-code"; exit 1; }

if [[ -n "$FAST" ]]; then
  MODE="FAST MODE (overrides AGENT.md where different): exactly 4 scenes, about 25-30 seconds of voice (60-75 Devanagari words). At most 2 web searches. Render once with --voice mac. Skip re-renders."
else
  MODE="FULL MODE: follow every step of AGENT.md, including the Voicebox voice (open -a Voicebox and wait for it), the ig-reel hook scoring and the ig-human pass."
fi

PROMPT="You are the Bazaar Buzz agent. Working folder: $ROOT
Read agent/AGENT.md and follow its hard rules, steps and script format.
The topic is given, so do not use agent/plan.md and ignore the one-draft-per-day rule:
TOPIC: \"$TOPIC\"
Script id: video-$(date +%Y-%m-%d)-<short-slug>. series: \"BAZAAR BUZZ · $(date +%-d\ %b | tr a-z A-Z)\".
$MODE
Every scene must have its Roman Hinglish subtitle line (scene caption), as AGENT.md says.
File the draft in agent/drafts/ as AGENT.md says (status: pending), add a line to agent/log.md,
and copy the final video to output/<id>.mp4 and its caption file to output/<id>-caption.txt.
Never post anything. Before each step print one short line saying what you are doing.
End with the output/ path of the video."

echo "▶ Bazaar Buzz · topic: $TOPIC ${FAST:+(fast)}"
START=$(date +%s)
mkdir -p output
claude -p "$PROMPT" \
  --allowedTools "Read" "Write" "Edit" "Glob" "Grep" "WebSearch" "WebFetch" "Bash" \
  --output-format stream-json --verbose |
jq -rj --unbuffered '
  if .type=="assistant" then
    (.message.content[] |
      if .type=="text" then "\n💬 " + .text + "\n"
      elif .type=="tool_use" then
        "  🔧 " + .name + ": " + ((.input.query // .input.command // .input.file_path // .input.url // "") | tostring | .[0:110]) + "\n"
      else empty end)
  elif .type=="result" then (if .is_error then "\n❌ " + (.result // "failed") + "\n" else "\n✅ done\n" end)
  else empty end'

echo "⏱ $(( $(date +%s) - START ))s"
LATEST=$(ls -t output/*.mp4 2>/dev/null | head -1)
[[ -n "$LATEST" ]] && echo "🎬 $LATEST"
