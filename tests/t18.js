const {chromium}=require('playwright');
(async()=>{const b=await chromium.launch();const ctx=await b.newContext({viewport:{width:1280,height:1000}});
await ctx.route(/fonts\.googleapis|cdnjs/,r=>r.fulfill({status:200,body:'',contentType:'text/css'}));
const p=await ctx.newPage();const errs=[];p.on('pageerror',e=>errs.push(e.message));p.on('console',m=>{if(m.type()==='error')errs.push(m.text())});
const f='file://'+__dirname+'/../vorschau/kk-betriebsplattform.html';
await p.goto(f+'#buero');await p.waitForTimeout(300);
await p.click('#btabs [data-t="auf"]');await p.screenshot({path:'a1.png',fullPage:true});
await p.click('[data-auf="T-GF-1245"]');await p.click('[data-aaopen]');await p.selectOption('#aa-pos','2.3.01');await p.fill('#aa-q','1,5');await p.click('[data-aaok]');
console.log('rows1245',await p.locator('#auf-detail tbody tr').count());
await p.click('[data-auf="T-GF-1252"]');await p.click('[data-goplan]');await p.waitForTimeout(100);
await p.locator('#nb-panel').screenshot({path:'a2.png'});
await p.click('[data-nbslot="1|0"]');await p.locator('#nb-panel').screenshot({path:'a3.png'});
await p.click('[data-nbmvopen="1"]');await p.click('[data-nbto="1|Mo 07.12."]');await p.click('[data-nbmv="1|tb"]');
await p.locator('[data-tp="plan"]').screenshot({path:'a4.png'});
await p.click('[data-nbfix="1"]');
// app
await p.goto(f+'#app');await p.waitForTimeout(200);
await p.click('[data-wopen="T-GF-1187"]');await p.click('[data-bld="Kaiserstraße 112"]');await p.locator('#screen').screenshot({path:'a5.png'});
await p.click('[data-act="same-drum"]');await p.fill('#g-e','3410');await p.click('[data-act="g-photo"]');await p.fill('#g-sp','12');await p.check('#g-otdr');await p.locator('#screen').screenshot({path:'a6.png'});
await p.click('[data-act="g-send"]');await p.waitForTimeout(2200);
await p.click('[data-bld="Kaiserstraße 116"]');console.log('ask again',await p.locator('[data-act="same-drum"]').count());
console.log('nb before start',await p.locator('[data-go="nb"]').count());await p.click('[data-act="same-drum"]');await p.fill('#g-e','3364');console.log('nb after start',await p.locator('[data-go="nb"]').count());await p.click('[data-go="nb"]');console.log('met prefill',await p.inputValue('#nb-met'));await p.locator('#screen').screenshot({path:'b1.png'});await p.click('[data-nbg="Kabelstopp"]');await p.fill('#nb-met','3450');await p.click('[data-act="nb-photo"]');await p.click('[data-act="nb-send"]');await p.waitForTimeout(2000);
await p.locator('#screen').screenshot({path:'a7.png'});
await p.click('[data-bld="Kaiserstraße 108"]');await p.locator('#screen').screenshot({path:'a8.png'});await p.fill('#g-sp','9');await p.click('[data-act="g-send"]');await p.waitForTimeout(2200);
// tb photos
await p.click('.ahead .back');await p.waitForTimeout(200);
await p.click('[data-wopen="W-TB-1203"] >> nth=0');await p.click('[data-go="cap"]');for(let i=0;i<11;i++){const m=p.locator('[data-act="more"]');if(await m.count())await m.click();}
console.log('photos',await p.locator('[data-rmph]').count());await p.locator('#screen').screenshot({path:'a9.png'});
await p.goto(f+'#buero');await p.click('#btabs [data-t="plan"]');await p.locator('#nb-panel').screenshot({path:'a10.png'});
const m=await b.newPage({viewport:{width:390,height:800}});m.on('pageerror',e=>errs.push(e.message));
for(const h of['#buero','#app','#chef']){await m.goto(f+h);await m.waitForTimeout(200);console.log(h,await m.evaluate(()=>document.documentElement.scrollWidth));}
await m.goto(f+'#buero');await m.click('#btabs [data-t="auf"]');console.log('auf m',await m.evaluate(()=>document.documentElement.scrollWidth));
await m.click('#btabs [data-t="plan"]');console.log('plan m',await m.evaluate(()=>document.documentElement.scrollWidth));
console.log(errs);await b.close();})();
