const {chromium}=require('playwright');
(async()=>{const b=await chromium.launch();const p=await b.newPage({viewport:{width:1300,height:1100}});await p.route(/fonts|cdnjs/,r=>r.fulfill({status:200,body:''}));
const errs=[];p.on('pageerror',e=>errs.push(e.message));
await p.goto('file://'+__dirname+'/../vorschau/kk-betriebsplattform.html#stamm');await p.waitForTimeout(300);
await p.click('[data-sn="ma"]');await p.waitForTimeout(100);
console.log('quals Marco', await p.locator('[data-qn="Marco H."]:checked').evaluateAll(x=>x.map(e=>e.dataset.qk)));
console.log('cu implied Andrej disabled', await p.locator('[data-qn="Andrej P."][data-qk="cu"]').isDisabled());
await p.screenshot({path:'q1.png',clip:{x:0,y:0,width:1300,height:900}});
// Sven M. bekommt GF dazu
await p.click('[data-qn="Sven M."][data-qk="gf"]');
console.log('Sven', await p.locator('[data-qn="Sven M."]:checked').evaluateAll(x=>x.map(e=>e.dataset.qk)));
// App
await p.goto('file://'+__dirname+'/../vorschau/kk-betriebsplattform.html#app');await p.waitForTimeout(300);
const lbl=async()=> (await p.locator('#screen .label').allInnerTexts()).join(' | ');
console.log('Emre:',await lbl());
for(const n of ["Nadine B.","Marco H.","Andrej P."]){await p.selectOption("[data-mesel]",n);await p.waitForTimeout(100);console.log(n+':',await lbl());}
await p.screenshot({path:'q2.png'});
// Plantafel Konflikt Qualifikation
await p.goto('file://'+__dirname+'/../vorschau/kk-betriebsplattform.html#buero');await p.waitForTimeout(300);
const konf=await p.locator('#konf').innerText();console.log('konf',konf.slice(0,300));
console.log(errs);await b.close();})();
