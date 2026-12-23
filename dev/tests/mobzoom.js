// contact sheet of every common enemy: node mobzoom.js FILE OUT.png [idx,idx] [cols] [scale]
const {chromium}=require('playwright');
(async()=>{const b=await chromium.launch();const p=await b.newPage({viewport:{width:420,height:760},deviceScaleFactor:2});let e=[];p.on('pageerror',x=>e.push(x.message));await p.route(/^https?:/,r=>r.abort());await p.addInitScript(()=>localStorage.setItem('hoshikuzu-cu','4'));
await p.goto('file://'+require('path').resolve(process.argv[2]));await p.waitForTimeout(500);await p.evaluate(()=>{zkOpen();ZE=1;zkGo(0)});const n=await p.evaluate(()=>ZEL.length);console.log(n,await p.evaluate(()=>ZEL.map((x,i)=>i+x[0]+x[1]).join(' ')));
const L=process.argv[4]&&process.argv[4]!='all'?process.argv[4].split(',').map(Number):[...Array(n).keys()];const F=[];
for(const i of L){await p.evaluate(i=>{ZE=1;zkGo(i)},i);await p.waitForTimeout(250);await p.waitForFunction(()=>typeof SCS=='undefined'||!Object.keys(SCS).length,null,{timeout:9000}).catch(()=>console.log('sc timeout',i));await p.waitForTimeout(350);const f=`/tmp/w/mz_${i}.png`;F.push(f);await p.screenshot({path:f,clip:{x:115,y:195,width:190,height:190}})}
console.log('errs',e.length,e.slice(0,3));await b.close();require('child_process').execSync(`python3 /tmp/w/sheet.py ${process.argv[3]} ${process.argv[5]||12} ${process.argv[6]||.45} ${F.join(' ')}`)})();
