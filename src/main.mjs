import { loadBook, buildReport, buildReportFromPgn, ReportError } from "./report.browser.mjs";
const $ = (id) => document.getElementById(id);
let booked;
async function ensureBook() {
  if (!booked) booked = Promise.all("abcde".split("").map((l) => fetch("data/" + l + ".tsv").then((r) => { if (!r.ok) throw new Error("Could not load opening data"); return r.text(); }))).then(loadBook);
  return booked;
}
const tick = () => new Promise((r) => setTimeout(r, 30));
$("f").onsubmit = async (e) => {
  e.preventDefault();
  const name = $("u").value.trim();
  const msg = $("msg"), btn = $("b"), out = $("out");
  msg.className = "";
  if (!/^[A-Za-z0-9_-]{2,25}$/.test(name)) { msg.className = "err"; msg.textContent = "That does not look like a Chess.com username."; return; }
  btn.disabled = true; out.hidden = true;
  try {
    msg.textContent = "Loading opening database..."; await tick();
    await ensureBook();
    const r = await buildReport(name, 300, async (m) => { msg.textContent = m; await tick(); });
    msg.textContent = "Analysing " + r.summary.games + " games..."; await tick();
    $("frame").srcdoc = r.previewHtml;
    $("sum").textContent = r.summary.games + " games analysed for " + r.summary.user + (r.summary.topLeak ? ". Biggest leak found: " + r.summary.topLeak + "." : ".");
    out.hidden = false; msg.textContent = "";
    out.scrollIntoView({ behavior: "smooth" });
  } catch (x) {
    msg.className = "err";
    msg.textContent = x instanceof ReportError ? x.message : "Could not read Chess.com from your browser (" + (x && x.message ? x.message : x) + "). Use the PGN upload below instead.";
  } finally { btn.disabled = false; }
};

function showResult(r) {
  $("frame").srcdoc = r.previewHtml;
  $("sum").textContent = r.summary.games + " games analysed for " + r.summary.user + (r.summary.topLeak ? ". Biggest leak found: " + r.summary.topLeak + "." : ".");
  $("out").hidden = false;
  $("out").scrollIntoView({ behavior: "smooth" });
}
$("pb").onclick = async () => {
  const file = $("pgn").files && $("pgn").files[0];
  const msg = $("msg2"), btn = $("pb");
  msg.className = "";
  if (!file) { msg.className = "err"; msg.textContent = "Choose a .pgn file first."; return; }
  if (file.size > 40 * 1024 * 1024) { msg.className = "err"; msg.textContent = "That file is too large."; return; }
  btn.disabled = true; $("out").hidden = true;
  try {
    msg.textContent = "Loading opening database..."; await tick();
    await ensureBook();
    msg.textContent = "Reading your games..."; await tick();
    const r = await buildReportFromPgn(await file.text(), $("pgnu").value.trim(), 300);
    showResult(r); msg.textContent = "";
  } catch (x) {
    msg.className = "err";
    msg.textContent = x instanceof ReportError ? x.message : "Could not read that file (" + (x && x.message ? x.message : x) + ").";
  } finally { btn.disabled = false; }
};
