const {chromium}=require('playwright');
(async()=>{const b=await chromium.launch();const p=await b.newPage();await p.route(/fonts|cdnjs/,r=>r.fulfill({status:200,body:''}));
p.on('pageerror',e=>console.log('ERR',e.message));await p.goto('file://'+__dirname+'/../vorschau/kk-betriebsplattform.html#buero');await p.waitForTimeout(500);await b.close();})();
