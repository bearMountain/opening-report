# Opening Report

A free, static, in-browser preview of a personal chess opening report for Chess.com players.

- Enter a Chess.com username; the page reads that player's public games straight from the Chess.com public API in the visitor's browser and compares them with the Lichess chess-openings database (CC0).
- Nothing is sent to or stored by this site. There is no backend.
- This GitHub Pages site is an older free preview. The live product (free preview + full report for $7 via Stripe) is at [plus1chess.com/opening-report](https://plus1chess.com/opening-report).

Build: `node transform.mjs && npx esbuild src/main.mjs --bundle --minify --format=iife --outfile=docs/app.js`. The `docs/` folder is what gets published.

Independent project. Not affiliated with Chess.com or Lichess.
