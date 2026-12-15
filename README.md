# Opening Report

A free, static, in-browser preview of a personal chess opening report for Chess.com players.

- Enter a Chess.com username; the page reads that player's public games straight from the Chess.com public API in the visitor's browser and compares them with the Lichess chess-openings database (CC0).
- Nothing is sent to or stored by this site. There is no backend.
- The full report (planned at $7 one-time) is **not on sale**. There is no checkout, and this static site cannot enforce a paywall.

Build: `node transform.mjs && npx esbuild src/main.mjs --bundle --minify --format=iife --outfile=docs/app.js`. The `docs/` folder is what gets published.

Independent project. Not affiliated with Chess.com or Lichess.
