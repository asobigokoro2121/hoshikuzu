// close-ups: node zz.js FILE OUT.png idx,idx,... [cols] [w,h]
const {open}=require('./lib');const fs=require('fs');const {chromium}=require('playwright');
(async()=>{const b=await chromium.launch();const p=await b.newPage({viewport:{width:420,height:760},deviceScaleFactor:2});let e=[];p.on('pageerror',x=>e.push(x.message));await p.route(/^https?:/,r=>r.abort());await p.addInitScript(()=>localStorage.setItem('hoshikuzu-cu','4'));
await p.goto('file://'+require('path').resolve(process.argv[2]));await p.waitForTimeout(500);await p.evaluate(()=>zkOpen());const L=process.argv[4].split(',');
const [w,h]=(process.argv[5]||'340,300').split(',').map(Number);
for(const i of L){await p.evaluate(i=>{ZE=0;zkGo(i)},+i);await p.waitForTimeout(300);await p.waitForFunction(()=>!Object.keys(SCS).length,null,{timeout:15000}).catch(()=>console.log('sc timeout',i));await p.waitForTimeout(350);await p.screenshot({path:`/tmp/w/zz_${i}.png`,clip:{x:210-w/2,y:290-h/2,width:w,height:h}})}
console.log('errs',e.length,e.slice(0,3));await b.close();require('child_process').execSync(`python3 /tmp/w/sheet.py ${process.argv[3]} ${process.argv[6]||3} ${process.argv[7]||1} ${L.map(i=>`/tmp/w/zz_${i}.png`).join(' ')}`)})();
