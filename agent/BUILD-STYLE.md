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

## Worlds
- Valley (`shots.js`): factory, exchange, crowd. Used by `build-share-market-hi`.
- Gulf (`gulf.js`, shots start with `g_`): a strait, tankers, navy, drones, mines, pipeline, 100 gas cylinders. Used by
  `build-hormuz-hi`. It's only built when a script uses a `g_` shot.
- A scene can carry its own sounds: `"sfx": [["boom", 0.64, 1]]` (file, moment 0..1, volume).

## News topics
Check every number in at least one source read that day, say "until <date>" for anything still changing, don't name a
culprit the sources don't name, and never show casualties (the missing sailors are a life ring and a searchlight).

## Batch of 3-7 January 2027
`animated/src/build/ten.js` holds shared props (phone with changeable screens, notes, bread, bank, press, signs via
`T.tag`, thousands of people via `T.dots`), and `ten/day1.js` to `ten/day5.js` hold the shots: Suez `z_`, printing money
`n_`, sea cables `c_`, bank `b_`, digital arrest `a_`, petrol `p_`, credit card `k_`, pyramid `y_`, UPI `u_`, Chandrayaan
`m_`. `x_cta` is the like-and-subscribe shot: put it just before the last scene. Scripts come from
`animated/scripts/batch-2027-01-03.py`. Show the Indian flag upright only. Don't invent continents, currency signs or logos.
