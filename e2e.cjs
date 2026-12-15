const { chromium } = require("/workspace/zeigler-tools/node_modules/playwright-core");
(async () => {
const base = process.argv[2], user = process.argv[3];
const b = await chromium.launch({ executablePath: "/usr/bin/google-chrome", args:["--no-sandbox"] });
const p = await b.newPage({userAgent:"Mozilla/5.0 (X11; Linux x86_64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/130.0.0.0 Safari/537.36"});
const errs=[]; p.on("pageerror",e=>errs.push(String(e))); p.on("console",m=>{ if(m.type()==="error") errs.push(m.text()) });
await p.goto(base); console.log("title:", await p.title());
p.on("console",m=>console.log("C:",m.text()));await p.fill("#u", user); await p.click("#b"); await p.waitForTimeout(3000); console.log("msg3s:", await p.textContent("#msg"));
await p.waitForSelector("#out:not([hidden])", { timeout: 90000 }).catch(async()=>console.log("timeout; msg:", await p.textContent("#msg")));
console.log("summary:", await p.textContent("#sum"));
const f = p.frameLocator("#frame"); console.log("frame text:", (await f.locator("body").innerText().catch(e=>"ERR "+e)).slice(0,400).replace(/\n+/g," | "));
await p.screenshot({path:"shot-"+user+".png", fullPage:true});
console.log("errors:", errs);
await b.close();
})();
