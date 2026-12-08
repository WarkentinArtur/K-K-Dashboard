const {chromium}=require('playwright');const fs=require('fs');
(async()=>{const b=await chromium.launch();const ctx=await b.newContext({viewport:{width:1280,height:2600},acceptDownloads:true});
await ctx.route(/fonts\.googleapis/,r=>r.fulfill({status:200,body:'',contentType:'text/css'}));
await ctx.route(/jspdf\.umd/,r=>r.fulfill({status:200,body:fs.readFileSync(''+__dirname+'/libs/jspdf-2.5.1/package/dist/jspdf.umd.min.js','utf8'),contentType:'text/javascript'}));
await ctx.route(/autotable/,r=>r.fulfill({status:200,body:fs.readFileSync(''+__dirname+'/libs/jspdf-autotable-3.8.2/package/dist/jspdf.plugin.autotable.min.js','utf8'),contentType:'text/javascript'}));
const p=await ctx.newPage();const errs=[];p.on('pageerror',e=>errs.push(e.message));p.on('console',m=>{if(m.type()==='error')errs.push(m.text())});
await p.goto('file://'+__dirname+'/../vorschau/kk-betriebsplattform.html#buero');await p.waitForTimeout(300);
await p.click('#btabs [data-t="auf"]');await p.screenshot({path:'c1.png'});
await p.click('[data-gotab="neu"]');await p.screenshot({path:'c2.png',fullPage:true});
await p.click('[data-nc="Telekom"]');
fs.writeFileSync('/tmp/GBGS_Lindenstrasse.xlsx','x');
await p.setInputFiles('[data-drop="neu"] input','/tmp/GBGS_Lindenstrasse.xlsx');await p.waitForTimeout(200);
console.log('sm',await p.inputValue('#n-sm'),'nr',await p.inputValue('#n-nr'),'pos',await p.locator('[data-nq]').count());
await p.screenshot({path:'c3.png',fullPage:true});
await p.click('[data-nok]');console.log('done',await p.locator('#neu h2').textContent());
await p.click('[data-gotab="auf"][data-sel]');console.log('detail',await p.locator('#auf-detail h2').textContent());
// archive
await p.click('[data-af="fertig"]');await p.click('[data-aarch="T-GF-1245"]');console.log('msg',(await p.locator('#auf-msg').textContent()).slice(0,80));
const [dl]=await Promise.all([p.waitForEvent('download'),p.click('#auf-msg [data-apdf="T-GF-1245"]')]);await dl.saveAs('/tmp/Auftrag_T-GF-1245_Archiv.pdf');
console.log('pdf bytes',fs.statSync('/tmp/Auftrag_T-GF-1245_Archiv.pdf').size, fs.readFileSync('/tmp/Auftrag_T-GF-1245_Archiv.pdf','latin1').includes('KK-ARCHIV:T-GF-1245'));
await p.click('[data-af="archiv"]');await p.screenshot({path:'c4.png'});
// reactivate (renamed file so only content marker counts)
fs.copyFileSync('/tmp/Auftrag_T-GF-1245_Archiv.pdf','/tmp/scan.pdf');
await p.click('#btabs [data-t="neu"]');await p.setInputFiles('[data-drop="neu"] input','/tmp/scan.pdf');await p.waitForTimeout(300);
await p.screenshot({path:'c5.png'});await p.click('[data-nreact]');console.log('react',await p.locator('#neu h2').textContent());
// dispo dnd
await p.click('#btabs [data-t="plan"]');
await p.dragTo ? 0:0;
await p.locator('.dbox.pool [data-dragp]').first().dragTo(p.locator('[data-dropjob="T-TB-1224"]'));
console.log('m1',await p.locator('#plan-msg').textContent());
await p.locator('[data-dragc="Sven M.|2"]').dragTo(p.locator('[data-cell="Tobias W.|4"]'));
console.log('m2',await p.locator('#plan-msg').textContent());
await p.locator('[data-dragc="Sven M.|3"]').dragTo(p.locator('[data-cell="Lukas F.|0"]'));
console.log('m3',await p.locator('#plan-msg').textContent());
await p.locator('[data-dragj="T-GF-1257"]').dragTo(p.locator('[data-cell="Nadine B.|1"]'));
console.log('m4',await p.locator('#plan-msg').textContent());
await p.locator('[data-tp="plan"]').screenshot({path:'c6.png'});
for(const h of ['#buero']){await p.setViewportSize({width:390,height:800});await p.click('#btabs [data-t="neu"]');console.log('neu m',await p.evaluate(()=>document.documentElement.scrollWidth));}
console.log(errs);await b.close();})();
