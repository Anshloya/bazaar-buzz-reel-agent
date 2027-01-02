# Upload queue (3D videos made ahead of time)

On 2 Jan 2027 Ansh asked for 5 days of 3D videos, two a day, uploaded "as the day comes", each with a like-and-subscribe line.
**If today's date and your slot (morning / evening) are in the table, upload that video instead of making a new one.**
Dates not in the table: follow AGENT.md as usual (Money Stories).

| Date | Slot | Id | Topic | Video ready | YouTube |
|---|---|---|---|---|---|
| 2027-01-03 | morning | build-suez-hi | The ship that blocked Suez | yes | |
| 2027-01-03 | evening | build-notes-hi | Why not just print money? | yes | |
| 2027-01-04 | morning | build-cable-hi | The internet under the sea | yes | |
| 2027-01-04 | evening | build-bank-hi | Your money isn't in the bank | yes | |
| 2027-01-05 | morning | build-arrest-hi | "Digital arrest" scam | yes | |
| 2027-01-05 | evening | build-petrol-hi | What's inside the petrol price | yes | |
| 2027-01-06 | morning | build-card-hi | Credit card minimum due | yes | |
| 2027-01-06 | evening | build-pyramid-hi | Why pyramid schemes collapse | yes | |
| 2027-01-07 | morning | build-upi-hi | How UPI works | yes | |
| 2027-01-07 | evening | build-chandrayaan-hi | Chandrayaan: crash, then landing | yes | |

## How to upload a queued video
1. Find your row. If the YouTube column is filled, it's done: stop. Also check the Studio Shorts list for the title first,
   so nothing goes up twice.
2. **Video ready = yes:** the checked file is `output/<id>.mp4`, its caption `output/<id>-caption.txt`, its notes
   `agent/drafts/queue-<id>/notes.md`. Don't re-make it.
   **Video ready = no:** if `animated/scripts/<id>.json` exists and all its shots exist in `animated/src/build/`, render it
   from `animated/` with `node make.mjs scripts/<id>.json` (about 4 minutes, no AI images), look at a frame from every
   scene, then copy the mp4 and caption to `output/`. If shots are missing or a frame is broken: hold it, log why, and
   make a normal Money Story instead.
3. Quick news check for anything time-sensitive listed in its notes. If a fact is no longer true, hold it and log it.
4. Upload as POSTING.md says (title = first line of the caption + " #Shorts", public, not for kids, AI content = yes).
   If YouTube is signed out, leave it: log it, and the next run uploads it first.
5. Fill in the YouTube column here, add the line to topics.md and log.md, commit and push.
A missed slot (Mac asleep) is uploaded by the next run, before its own video. At most 3 uploads in one day.
