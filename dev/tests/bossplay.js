// real play: mid-boss and boss fights with preloading, damage flash and low health: node bossplay.js FILE OUTPREFIX "co,ss co,ss"
const path=require('path');
(async()=>{const {chromium}=require('playwright');const b=await chromium.launch();const p=await b.newPage({viewport:{width:420,height:760},deviceScaleFactor:2});let e=0;p.on('pageerror',x=>{e++;console.log('ERR',x.message)});await p.route(/^https?:/,r=>r.abort());await p.goto('file://'+path.resolve(process.argv[2]));await p.waitForTimeout(700);const cv=await p.$('#stage');
 for(const q of process.argv[4].split(' ')){const[c,s]=q.split(',').map(Number);
  await p.evaluate(([c,s])=>{toTitle();autoQ=()=>{};hurt=()=>{};setCo(c);setDi(1);if(c<4)setSs(s);window.ovLock=0;act();window.RUNN=n=>{for(let i=0;i<n&&st=='play';i++){ship.tx=W/2+Math.sin(t/60)*90;ship.ty=H-120;upd(1);dist+=1;GY+=GSP()}}},[c,s]);
  await p.waitForTimeout(3500);const pre=await p.evaluate(()=>Object.values(SCP).filter(e=>e.c).length+'/'+Object.keys(SCS).length);
  await p.evaluate(()=>{fo=fo.filter(f=>f.k!='z');midSpawn();RUNN(150)});await p.waitForTimeout(700);const a=await p.evaluate(()=>{const f=fo.find(f=>f.k=='z');return f?1:0});await cv.screenshot({path:`${process.argv[3]}${c}${s}m.png`});
  await p.evaluate(()=>{fo=[];eb=[];stT=3700;sci=1e9;RUNN(500);const f=fo.find(f=>f.k=='b');if(f)f.hp=f.mh*.3;RUNN(60);msg='';mt=0;cutI=null});await p.waitForTimeout(700);const d=await p.evaluate(()=>fo.some(f=>f.k=='b'));await cv.screenshot({path:`${process.argv[3]}${c}${s}b.png`});console.log(q,'pre made/pending',pre,'mid',a,'boss',d)}
 console.log('errs',e);await b.close()})();
