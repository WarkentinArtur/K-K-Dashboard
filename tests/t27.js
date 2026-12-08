const {chromium}=require('playwright');
(async()=>{const b=await chromium.launch();const ctx=await b.newContext({viewport:{width:1280,height:1500}});
await ctx.route(/fonts\.googleapis|cdnjs/,r=>r.fulfill({status:200,body:'',contentType:'text/css'}));
const p=await ctx.newPage();const errs=[];p.on('pageerror',e=>errs.push(e.message));p.on('console',m=>{if(m.type()==='error')errs.push(m.text())});
await p.goto('file://'+__dirname+'/../vorschau/kk-betriebsplattform.html#buero');await p.waitForTimeout(300);
await p.click('#btabs [data-t="plan"]');
console.log('warn cells',await p.locator('#plan').innerText().then(t=>(t.match(/⚠ allein/g)||[]).length));
// make T-GF-1187 Fr reopen: right-click Dariusz Fr all? Instead plan T-GF-71204 Störung (spleiß) alone ok
await p.click('[data-psel="T-GF-71204"]');await p.click('[data-pcell="Lukas F.|4"]');console.log('stoer disabled',await p.locator('[data-pkok]').isDisabled());await p.click('[data-pkx]');
// unassign Fr G-GF-1210 Nadine -> then reopen and plan blow with Lukas alone
await p.click('[data-dragc="Nadine B.|4"]',{button:'right'});await p.click('.ctxm [data-cm="one"]');
await p.click('[data-dragc="Nadine B.|3"]',{button:'right'});await p.click('.ctxm [data-cm="all"]');
await p.click('[data-psel="G-GF-1210"]');await p.click('[data-pcell="Lukas F.|4"]');
console.log('blow disabled',await p.locator('[data-pkok]').isDisabled());
await p.locator('#plan-pick').screenshot({path:'j1.png'});
await p.click('[data-pktask="spl"]');console.log('spl disabled',await p.locator('[data-pkok]').isDisabled());
await p.click('[data-pktask="blow"]');await p.click('[data-pkm="Nadine B."]');console.log('two disabled',await p.locator('[data-pkok]').isDisabled());
await p.click('[data-pkok]');console.log('msg',await p.locator('#plan-msg').innerText());
await p.locator('[data-tp="plan"]').screenshot({path:'j2.png'});
console.log(errs);await b.close();})();
