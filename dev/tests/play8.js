// real play pictures with the real loop: node play8.js FILE OUT.png [frames between shots]
const {chromium}=require('playwright');
(async()=>{const b=await chromium.launch();const F=[];let i=0;for(const[c,s]of[[0,2],[0,4],[0,6],[1,4],[2,1],[2,4],[2,6],[3,1],[3,4],[3,6]]){const p=await b.newPage({viewport:{width:420,height:760},deviceScaleFactor:2});p.on('pageerror',e=>console.log('ERR',c,s,e.message));await p.route(/^https?:/,r=>r.abort());await p.addInitScript(()=>localStorage.setItem('hoshikuzu-cu','4'));
await p.goto('file://'+require('path').resolve(process.argv[2]));await p.waitForTimeout(700);
await p.evaluate(([c,s])=>{autoQ=()=>{};LQ=0;hurt=()=>{};cu=4;setCo(c);setDi(2);ss=s;window.ovLock=0;act();wt=s%3;pl=3},[c,s]);await p.waitForTimeout(1500);
await p.evaluate(()=>{for(let i=0;i<1500;i++){ship.tx=ship.x=W/2+Math.sin(i/40)*110;ship.ty=ship.y=H-110;pl=1;GY+=GSP();upd(1);if(i>900&&fo.length>5&&eb.length>5)break}});await p.waitForTimeout(3500);
const f=`/tmp/w/p8_${i++}.png`;F.push(f);await (await p.$('#cv')).screenshot({path:f});await p.close()}
await b.close();require('child_process').execSync(`python3 /tmp/w/sheet.py ${process.argv[3]} 5 .55 ${F.join(' ')}`)})();
