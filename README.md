# Up You Get

Draw a creature. It puffs up into a robot and teaches itself to walk, live in your browser.

**Try it: https://avihet1405.github.io/up-you-get/**

1. **Draw** a body, some legs and an eye, from the side, facing right.
2. **Wake it up.** The outline is inflated into a 3D body that keeps your crayon marks. Every leg you drew becomes a pair, with a hip motor and a knee motor (the brass pins).
3. **Watch it learn.** 90 rounds of 48 tries, in a real physics simulation. The page shows whole rounds of tries side by side, starting with the first, when it has no idea what legs are for.
4. **Pull a leg off.** The old walk was made for the old body. Let it practise again and it finds a new one.

One leg, eight legs or no legs all work. A body with no legs gets five segments and scales on its belly, and learns to ripple.

## How it works

- `src/creature.js` reads the strokes. The largest closed shape is the body, lines that reach below the belly are legs, other lines are tails or horns, small round marks are eyes. It then writes a [MuJoCo](https://mujoco.org) model.
- `src/learn.js` is the brain and the learner. The brain is one rhythm plus nine numbers for each limb you drew. The learner is the cross-entropy method: try 48 brains, keep the best 8, try near those. Going forward scores. Leaning, sagging, drifting and wasted effort cost. A fall ends the try. The last test is 20 seconds on its feet.
- `src/worker.js` runs the tries on up to eight processor cores.
- `src/mesh.js` inflates the drawing into a mesh.

No walking animation is stored anywhere. Nothing you draw leaves your browser; the share link holds the drawing itself.

## What losing a leg does

From `node test/lost.mjs`, distance in 5 simulated seconds, one training run each:

| Starter drawing | Whole | One leg gone, same brain | After practice |
|---|---|---|---|
| Four legs | 1.98 m | 0.37 m, fell | 1.44 m |
| Eight legs | 1.13 m | 0.43 m | 1.00 m |

It does not always recover. `test/reliable.mjs` runs the full course, ending with 20 seconds on its feet, on four of the starter drawings with two seeds each. All 8 whole creatures passed. After losing a leg, the four-legged and eight-legged ones passed 4 out of 4, and the two-legged one and the tall giraffe passed 0 out of 4. The page says so when that happens.

## Run it

```
npm install
node build.mjs
python3 -m http.server -d docs
```

## Credits

The idea, code, starter drawings and 3D shapes were made by Claude Opus 5.6 (Anthropic) working as an agent in Claude Code for Het. No image or 3D generator was used, and no downloaded models or textures. Physics: MuJoCo (Apache 2.0). Drawing: three.js (MIT). Code licence: MIT.
