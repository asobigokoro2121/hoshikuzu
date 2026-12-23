// average cost of draw() incl. raster (software), same seeded scene: node perf.js A.html B.html
const path=require('path');
(async()=>{const {chromium}=require('playwright');const b=await chromium.launch();
 for(const f of process.argv.slice(2)){const p=await b.newPage({viewport:{width:420,height:760},deviceScaleFactor:2});await p.route(/^https?:/,r=>r.abort());p.on('pageerror',e=>console.log('ERR',e.message));
  await p.addInitScript(()=>{let a=5;Math.random=function(){a|=0;a=a+0x6D2B79F5|0;let t=Math.imul(a^a>>>15,1|a);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296}});
  await p.goto('file://'+path.resolve(f));await p.waitForTimeout(900);
  await p.evaluate(()=>{window.__pf=1});for(let q=0;q<(process.argv.length>99?0:1);q++);const r=await p.evaluate(async()=>{autoQ=()=>{};hurt=()=>{};loop=()=>{};const o=[];const flush=()=>cx.getImageData(0,0,1,1);let n=0;while(NJ.length&&n++<30000)if(nebRows(NJ[0],12))NJ.shift();
   for(const m of (window.FXL!=null?[0,1]:[0]))for(const[c,s]of[[1,0],[1,5],[2,2],[0,0],[3,6]]){if(window.FXL!=null)FXL=m;toTitle();cu=4;setCo(c);setDi(1);ss=s;window.ovLock=0;act();if(typeof bgKeys=='function'){thA=thB;for(let q=0;q<300&&!bgKeys(thB).every(k=>SRF[k]);q++){bgDraw();await new Promise(r=>setTimeout(r,30))}}let up=0,dr=0,k=0;for(let i=0;i<900;i++){ship.tx=W/2+Math.sin(t/60)*90;ship.ty=H-120;dist+=1;GY+=GSP();const a=performance.now();upd(1);up+=performance.now()-a;if(i>300&&i%12==0){const q=performance.now();draw();flush();dr+=performance.now()-q;k++}}o.push(`fx${m} co${c}s${s} upd ${(up/900).toFixed(2)} draw ${(dr/k).toFixed(1)}`)}return o});
  console.log(path.basename(f),'\n ',r.join('\n  '));await p.close()}
 await b.close()})();
