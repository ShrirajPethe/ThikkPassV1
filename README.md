# ThikkPass V1

Open index.html directly in Chrome. No build or server required. Use invented examples. The page keeps inputs in the tab and has no analytics. Browser extensions and password managers are outside its control. Above 100 UTF-16 units the checker declines to score the input.

This standalone implementation follows the g prototype, correcting the dependency path and displaying the native ordinal score. Archived experiments are excluded. The 16 scenes interpret the bundled MotionSites reference index through procedural geometry and color on one layout. Move the pointer over the sculpture or enable reduced motion to freeze it.

## Runtime study

See the study below the checker. Run node benchmark.cjs to replace results.json and times.csv with a fresh measurement. The article preserves the original run. The CSV contains zero-based round, input length and elapsed milliseconds. The deterministic generator starts at 2718. Wall-clock times vary between runs. No human inputs were collected. The measured latency at 64 characters warrants separate testing on slower devices before assuming synchronous checks are smooth.

[Upstream performance notes](https://github.com/dropbox/zxcvbn#performance). LICENSE.txt covers the bundled zxcvbn 4.4.2 distribution.

## Verification

With Python Playwright and Chrome installed, run python test.py for local-file smoke tests and a desktop capture.
