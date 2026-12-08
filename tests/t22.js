const {chromium}=require('playwright');
(async()=>{const b=await chromium.launch();const ctx=await b.newContext({viewport:{width:1280,height:2600}});
await ctx.route(/fonts\.googleapis|cdnjs/,r=>r.fulfill({status:200,body:'',contentType:'text/css'}));
const p=await ctx.newPage();const errs=[];p.on('pageerror',e=>errs.push(e.message));p.on('console',m=>{if(m.type()==='error')errs.push(m.text())});
p.on('framenavigated',()=>console.log('NAV',p.url()));
await p.goto('file://'+__dirname+'/../vorschau/kk-betriebsplattform.html#buero');await p.waitForTimeout(300);
await p.click('#btabs [data-t="neu"]');await p.click('[data-nc="Westnetz"]');
await p.fill('#n-sm','WN-123');await p.selectOption('#n-art','HA-Montage');await p.fill('#n-ort','Bielstein');await p.fill('#n-adr','Hauptstr 1');await p.fill('#n-frist','2027-01-10');
await p.click('[data-npadd]');await p.click('[data-nok]');
console.log('h2',await p.locator('#neu h2').textContent(),'tab',await p.locator('#btabs [aria-selected="true"]').textContent());
await p.click('#btabs [data-t="auf"]');console.log('rows',await p.locator('#auf tbody tr').count(),await p.locator('#auf').innerText().then(t=>t.includes('W-GF-1257')));
await p.click('#btabs [data-t="plan"]');console.log('dispo',await p.locator('#neu-dispo').innerText().then(t=>t.slice(0,160)));
await p.locator('#neu-dispo [data-dragj="W-GF-1257"]').dragTo(p.locator('[data-cell="Lukas F.|4"]'));console.log('m',await p.locator('#plan-msg').textContent(),'left',await p.locator('#neu-dispo [data-dragj="W-GF-1257"]').count());
await p.goto('file://'+__dirname+'/../vorschau/kk-betriebsplattform.html#chef');await p.waitForTimeout(200);await p.screenshot({path:'f1.png'});
for(const t of ['abr','leist','nk','bau','marge']){await p.click('#ctabs [data-ct="'+t+'"]');await p.screenshot({path:'f-'+t+'.png'});}
await p.setViewportSize({width:390,height:800});console.log('m w',await p.evaluate(()=>document.documentElement.scrollWidth));
console.log(errs);await b.close();})();
