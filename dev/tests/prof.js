// cost of each drawing pass (software raster)
const path=require('path');
(async()=>{const {chromium}=require('playwright');const b=await chromium.launch();const p=await b.newPage({viewport:{width:420,height:760},deviceScaleFactor:2});await p.route(/^https?:/,r=>r.abort());
 await p.goto('file://'+path.resolve(process.argv[2]));await p.waitForTimeout(900);
 console.log(await p.evaluate(()=>{autoQ=()=>{};hurt=()=>{};loop=()=>{};let n=0;while(NJ.length&&n++<30000)if(nebRows(NJ[0],12))NJ.shift();setCo(1);setDi(1);window.ovLock=0;act();const T={};const flush=()=>cx.getImageData(0,0,1,1);
  const w=(nm,get,set)=>{const f=get();set(function(...a){flush();const q=performance.now();const r=f.apply(this,a);flush();T[nm]=(T[nm]||0)+performance.now()-q;return r})};
  w('bgDraw',()=>bgDraw,f=>bgDraw=f);w('fxBloom',()=>fxBloom,f=>fxBloom=f);w('fxParts',()=>fxParts,f=>fxParts=f);w('fxShots',()=>fxShots,f=>fxShots=f);w('fxEB',()=>fxEB,f=>fxEB=f);w('ship',()=>shipD,f=>shipD=f);w('aura',()=>fxAura,f=>fxAura=f);
  let k=0,tot=0;for(let i=0;i<700;i++){ship.tx=180;upd(1);dist++;if(i>300&&i%12==0){const q=performance.now();draw();flush();tot+=performance.now()-q;k++}}for(const q in T)T[q]=+(T[q]/k).toFixed(1);T.total=+(tot/k).toFixed(1);return JSON.stringify(T)}));await b.close()})();
