const {chromium}=require('playwright');
(async()=>{const b=await chromium.launch();const p=await b.newPage({viewport:{width:1300,height:1400}});await p.route(/fonts|cdnjs/,r=>r.fulfill({status:200,body:''}));
const errs=[];p.on('pageerror',e=>errs.push(e.message));
await p.goto('file://'+__dirname+'/../vorschau/kk-betriebsplattform.html#buero');await p.waitForTimeout(300);
await p.locator('[data-sglt]').first().click();const t=await p.locator('#qdetail').innerText();const i=t.indexOf('Langtext ausblenden');console.log(t.slice(i,i+160));console.log(errs);await b.close();})();
