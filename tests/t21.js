const {chromium}=require('playwright');
(async()=>{const b=await chromium.launch();const ctx=await b.newContext({viewport:{width:1280,height:1000}});
await ctx.route(/fonts\.googleapis|cdnjs/,r=>r.fulfill({status:200,body:'',contentType:'text/css'}));
const p=await ctx.newPage();const errs=[];p.on('pageerror',e=>errs.push(e.message));p.on('console',m=>{if(m.type()==='error')errs.push(m.text())});
await p.goto('file://'+__dirname+'/../vorschau/kk-betriebsplattform.html#app');await p.waitForTimeout(300);
await p.click('#screen [data-wopen="T-GF-1187"]');await p.locator('#screen').screenshot({path:'e1.png'});
await p.click("[data-matopen]");await p.click('[data-ret="d|T-0412"]');await p.locator('#screen').screenshot({path:'e2.png'});
await p.click('[data-rt="chg"]');await p.fill('#rt-met','3410');await p.click('[data-rg="Danach noch eingeblasen"]');
console.log('btn disabled',await p.locator('[data-rt="book"]').isDisabled());
await p.locator('#screen').screenshot({path:'e3.png'});
await p.click('[data-rt="book"]');await p.waitForTimeout(1900);
console.log('scr after',await p.locator('#screen .ahead').textContent());
await p.click('[data-ret="g|1"]');await p.fill('#rt-q','2');await p.click('[data-rt="book"]');await p.waitForTimeout(1900);
console.log('mat',await p.locator('#screen').innerText().then(t=>t.split('MATERIAL')[1]?.slice(0,200)));
// T-0415 confirm
await p.click('[data-ret="d|T-0415"]');await p.click('[data-rt="ok"]');await p.click('[data-rt="book"]');await p.waitForTimeout(1900);
// open building 112 -> ask should be gone
await p.click('[data-bld="Kaiserstraße 112"]');console.log('ask',await p.locator('[data-act="same-drum"]').count());
await p.goto('file://'+__dirname+'/../vorschau/kk-betriebsplattform.html#buero');await p.click('#btabs [data-t="lager"]');
console.log((await p.locator('#arrivals tbody').innerText()).slice(0,400));
console.log(errs);await b.close();})();
