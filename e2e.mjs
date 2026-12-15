import { chromium } from "playwright";
const base = process.argv[2], user = process.argv[3];
const b = await chromium.launch({ executablePath: "/usr/bin/google-chrome", args:["--no-sandbox"] });
const p = await b.newPage();
const errs=[]; p.on("pageerror",e=>errs.push(String(e))); p.on("console",m=>{ if(m.type()==="error") errs.push(m.text()) });
await p.goto(base); console.log("title:", await p.title());
await p.fill("#u", user); await p.click("#b");
await p.waitForSelector("#out:not([hidden])", { timeout: 90000 }).catch(async()=>console.log("timeout; msg:", await p.textContent("#msg")));
console.log("summary:", await p.textContent("#sum"));
const f = p.frameLocator("#frame"); console.log("frame text:", (await f.locator("body").innerText()).slice(0,400).replace(/
+/g," | "));
await p.screenshot({path:"shot-"+user+".png", fullPage:true});
console.log("errors:", errs);
await b.close();
