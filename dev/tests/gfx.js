// graphics review shots: node gfx.js FILE OUTPREFIX [course list]  -> road / mid / boss for stages 1,4,7 of each course + title
const path=require('path');
(async()=>{const {chromium}=require('playwright');const b=await chromium.launch();const out=process.argv[3],cs=(process.argv[4]||'0,1,2,3,4').split(',').map(Number),ss=(process.argv[5]||'0,3,6').split(',').map(Number);
 const p=await b.newPage({viewport:{width:420,height:760},deviceScaleFactor:2});await p.route(/^https?:/,r=>r.abort());p.on('pageerror',e=>console.log('ERR',e.message));
 await p.goto('file://'+path.resolve(process.argv[2]));await p.waitForTimeout(900);await p.evaluate(()=>{autoQ=()=>{};if(window.FXL!=null){st='title';const w=NJ.slice();const t0=performance.now();let n=0;while(NJ.length&&n++<9000)if(nebRows(NJ[0],12))NJ.shift();console.log('jobs ms',performance.now()-t0)}});p.on('console',m=>console.log(m.text()));const cv=await p.$('#stage');
 await p.evaluate(()=>{window.JB=()=>{let n=0;while(NJ.length&&NJ[0].pl&&n++<9000)if(nebRows(NJ[0],12))NJ.shift()}});const shot=async n=>{await p.waitForTimeout(200);if(await p.evaluate(()=>typeof bgKeys=='function'))await p.waitForFunction(()=>bgKeys(thB).every(k=>SRF[k]&&!(SRF[k].fa<1)),null,{timeout:20000}).catch(()=>console.log('bg timeout'));await p.evaluate(()=>{fi=0;JB()});await p.waitForTimeout(150);await cv.screenshot({path:`${out}_${n}.png`})};
 for(const c of cs)for(const s of (c>3?[0]:ss)){
  await p.evaluate(([c,s])=>{toTitle();autoQ=()=>{};LQ=0;hurt=()=>{};setCo(c);setDi(1);if(c<4)setSs(s);window.ovLock=0;act();window.RUNN=n=>{for(let i=0;i<n;i++){ship.tx=W/2+Math.sin(t/60)*90;ship.ty=H-120;upd(1);dist+=1;GY+=GSP()}};RUNN(760);msg='';mt=0;cutI=null},[c,s]);await shot(`${c}${s}a`);
  await p.evaluate(()=>{for(const f of fo)if(f.k=='z')f.dead=1;stT=co>3?3600:3300;sci=1e9;RUNN(430);msg='';mt=0;cutI=null});await shot(`${c}${s}b`)}
 await b.close()})();
