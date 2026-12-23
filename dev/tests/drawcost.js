// cost per layer in the same seeded scenes: node drawcost.js FILE...
const path=require('path');
(async()=>{const {chromium}=require('playwright');const b=await chromium.launch();
 for(const f of process.argv.slice(2)){const p=await b.newPage({viewport:{width:420,height:760},deviceScaleFactor:2});await p.route(/^https?:/,r=>r.abort());p.on('pageerror',e=>console.log('ERR',e.message));
  await p.addInitScript(()=>{let a=5;Math.random=function(){a|=0;a=a+0x6D2B79F5|0;let t=Math.imul(a^a>>>15,1|a);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296}});
  await p.goto('file://'+path.resolve(f));await p.waitForTimeout(900);
  const r=await p.evaluate(async()=>{autoQ=()=>{};hurt=()=>{};loop=()=>{};const o=[],fl=()=>cx.getImageData(0,0,1,1);
   if(typeof MBQ!='undefined')for(let i=0;i<900&&(MBQ.L.length||i<30||Object.keys(SCS).length);i++){bgDraw();await new Promise(r=>setTimeout(r,16))}
   const T={},C={};let on=0;const wrap=(n)=>{const g=eval(n);const w=function(...a){if(!on)return g(...a);fl();const q=performance.now();g(...a);fl();T[n]=(T[n]||0)+performance.now()-q};eval(n+'=w')};['fxEB','fxShots'].forEach(wrap);
   const P=CanvasRenderingContext2D.prototype,d0=P.drawImage;let nd=0;P.drawImage=function(...a){nd++;return d0.apply(this,a)};
   for(const[c,s]of[[1,0],[1,5],[2,2],[0,0],[0,3],[3,6]]){toTitle();cu=4;setCo(c);setDi(1);ss=s;window.ovLock=0;act();let dr=0,k=0,mt2=0,dn=0,mobs=0,ebn=0;for(const q in T)T[q]=0;
    for(let i=0;i<900;i++){ship.tx=W/2+Math.sin(t/60)*90;ship.ty=H-120;dist+=1;GY+=GSP();upd(1);if(i>300&&i%12==0){on=0;nd=0;let q=performance.now();draw();fl();const a=performance.now()-q;dn+=nd;const F0=fo;fo=[];q=performance.now();draw();fl();const b2=performance.now()-q;fo=F0;mt2+=a-b2;mobs+=fo.length;ebn+=eb.length;dr+=a;on=1;draw();on=0;k++}if(i%60==0)await new Promise(r=>setTimeout(r,20))}
    o.push(`co${c}s${s} draw ${(dr/k).toFixed(1)} mobs ${(mt2/k).toFixed(1)}(${(mobs/k).toFixed(1)}) images ${(dn/k).toFixed(0)} eb ${(T.fxEB/k).toFixed(1)}(${(ebn/k).toFixed(1)}) shots ${(T.fxShots/k).toFixed(1)}`)}return o});
  console.log(path.basename(f),'\n ',r.join('\n  '));await p.close()}
 await b.close()})();
