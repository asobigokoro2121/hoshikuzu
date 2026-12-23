// drawing cost of each mid-boss / boss alone (software raster), and whether every sculpted part gets made: node bossperf.js FILE...
const path=require('path');
(async()=>{const {chromium}=require('playwright');const b=await chromium.launch();
 for(const f of process.argv.slice(2)){const p=await b.newPage({viewport:{width:420,height:760},deviceScaleFactor:2});p.on('pageerror',e=>console.log('ERR',e.message));await p.route(/^https?:/,r=>r.abort());await p.goto('file://'+path.resolve(f));await p.waitForTimeout(700);
  const r=await p.evaluate(async()=>{const W8=ms=>new Promise(r=>setTimeout(r,ms));ship=ship||{x:W/2,y:H-100};autoQ=()=>{};loop=()=>{};fit();const o=[];let tot=0,mx1=0;for(let T=0;T<29;T++)for(const k of['z','b']){thA=thB=T;const g=k=='z'?{k,st:T,x:W/2,y:200,r:MR[T],hp:100,mh:100,a:300,fc:0,fl:-9,n:2,pts:0}:{k,bt:T,x:W/2,y:200,r:BR[T],hp:800,mh:800,pts:0,a:300,t:999,n:0,lt:999,lc:0,lx:[],fl:-9,fc:0,parts:mkParts(T,800)};
    const fn=k=='z'?midD:bossD;if(typeof scPump=='function'){for(let i=0;i<4;i++){t++;g.a++;scPump();fn(g)}for(let q=0;q<400&&Object.keys(SCS).length;q++){await W8(15);scPump()}for(let i=0;i<4;i++){t++;g.a++;scPump();fn(g)}for(let q=0;q<400&&Object.keys(SCS).length;q++){await W8(15);scPump()}}
    cx.getImageData(0,0,1,1);const a=performance.now();for(let i=0;i<8;i++){t++;g.a++;fn(g)}cx.getImageData(0,0,1,1);const d=(performance.now()-a)/8;tot+=d;mx1=Math.max(mx1,d);o.push(k+T+':'+d.toFixed(1))}
   return o.join(' ')+'\n avg '+(tot/58).toFixed(2)+' max '+mx1.toFixed(1)+(typeof SCP=='object'?' parts '+Object.values(SCP).filter(e=>e.c).length+' MB '+(Object.values(SCP).filter(e=>e.c).reduce((q,e)=>q+e.c.width*e.c.height*4,0)/1e6).toFixed(0):'')});console.log(path.basename(f),r);await p.close()}
 await b.close()})();
