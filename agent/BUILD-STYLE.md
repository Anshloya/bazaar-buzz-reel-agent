# "Build" style: 3D explainers (trial, not used by the daily runs yet)

Modelled on how @buthowpankaj's "How dams are Built" holds attention (102K likes in a day, 91 s). We borrow the
method only: our own topics, script, 3D world and labels.

## What makes it work
1. **Start from nothing, with an impossible problem** the viewer can see in the first second.
2. **Try → it fails in front of you → name why → fix it → the fix causes the next problem.** Never a list of facts.
3. **Show, don't say.** If a line can't be drawn as an object moving, breaking or being built, rewrite it.
4. **Two kinds of shot:** a dramatic one (what happens), then a cutaway (why it happens).
5. **One or two words on screen,** about a second each. White = name, red = problem, gold = fix. No full captions.
6. **A new shot every 2-4 s,** all in the same world, with one main character (the one in saffron).
7. **Loop:** the last half second is the first frame.

## Files
- `animated/src/build/world.js`: the 3D world and props. `animated/src/build/shots.js`: one function per shot, a pure
  function of time. `animated/src/Build.jsx`: labels, voice, sounds.
- Script: `"style": "build"`, `"squeeze": 0.2` (cuts pauses), scenes of `{shot, voice, labels: [[text, from, to, colour]]}`
  with times 0..1 inside the scene and colours w / r / g. Example: `animated/scripts/build-share-market-hi.json`.

## Making one
- From `animated/`: `node make.mjs scripts/<id>.json --voice-only`, then
  `node stills.mjs <id> <folder> hook:0,loan:0.7` to check frames in seconds, then `node make.mjs scripts/<id>.json`.
- No AI images, so no image generator. A new topic needs new shots (and maybe props) in `shots.js`.
- The voice is kept in `animated/public/_voice`, so a re-render works even when Edge is down.
