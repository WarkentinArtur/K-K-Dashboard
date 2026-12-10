const {chromium}=require('playwright');
(async()=>{const b=await chromium.launch();const p=await b.newPage({viewport:{width:1300,height:1100}});await p.route(/fonts|cdnjs/,r=>r.fulfill({status:200,body:''}));
const errs=[];p.on('pageerror',e=>errs.push(e.message));
await p.goto('file://'+__dirname+'/../vorschau/kk-betriebsplattform.html#buero');await p.waitForTimeout(300);
await p.click('#btabs [data-t="plan"]');await p.click('[data-pview="auf"]');await p.waitForTimeout(150);
console.log('zw buttons',await p.locator('[data-zw="T-CU-88455"]').count());
await p.locator('[data-zw="T-CU-88455"]').first().click();await p.waitForTimeout(150);
const names=await p.locator('#zwd .zwn .nm b, .zw .zwn .nm b').allInnerTexts();console.log('pass list',names.join(', '));
await p.click('[data-zwf="alle"]');await p.waitForTimeout(100);
for(const n of ["Sven M.","Andrej P.","Marco H."]){const c=p.locator(`[data-zwc="${n}|2"]`);if(await c.count())await c.click();else console.log('no cell',n);}
await p.waitForTimeout(100);await p.click('[data-zwok]');await p.waitForTimeout(200);
const row=async()=>(await p.locator('[data-acell^="T-CU-88455|"]').allInnerTexts()).map(x=>x.replace(/\s+/g,' ')).join(' || ');console.log('row',await row());
await p.locator('[data-zw="T-CU-88455"]').first().click();await p.click('[data-zwf="alle"]');await p.click('[data-zwc="Tobias W.|4"]');await p.click('[data-zwc="Marco H.|4"]');await p.click('[data-zwok]');await p.waitForTimeout(200);console.log('row2',await row());
const k=await p.locator('#konf').innerText();console.log(k.replace(/\s+/g,' ').slice(0,700));
await p.screenshot({path:'q3.png',clip:{x:0,y:0,width:1300,height:800}});
console.log(errs);await b.close();})();
