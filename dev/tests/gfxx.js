// explosions over time in four colours, all three weapons at Lv5, all enemy bullet kinds
const path=require('path');
(async()=>{const {chromium}=require('playwright');const b=await chromium.launch();const out=process.argv[3];const p=await b.newPage({viewport:{width:420,height:760},deviceScaleFactor:2});await p.route(/^https?:/,r=>r.abort());p.on('pageerror',e=>console.log('ERR',e.message));
 await p.goto('file://'+path.resolve(process.argv[2]));await p.waitForTimeout(900);const cv=await p.$('#cv');
 await p.evaluate(()=>{autoQ=()=>{};LQ=0;hurt=()=>{};let n=0;while(NJ.length&&n++<9000)if(nebRows(NJ[0],12))NJ.shift();setCo(1);setDi(1);window.ovLock=0;act();loop=()=>{};RN=n=>{for(let i=0;i<n;i++)upd(1)};RN(30);msg='';mt=0;fi=0;sp=1e9;sci=1e9;fo=[];eb=[];bl=[];pt=[]});
 await p.waitForTimeout(100);
 await p.evaluate(()=>{const ST=[2,6,12,20,30,40],C=['#ff9f5c','#7cc6ff','#c08cff','#9be15d'];ship.x=ship.tx=-900;pt=[];C.forEach((c,j)=>ST.forEach((a,i)=>{const k=pt.length;explode(35+i*58,90+j*85,16,c);const nw=pt.splice(k),all=pt;pt=nw;for(let q=0;q<a;q++)ptUpd(1);pt=all.concat(nw.filter(q=>q.l>0))}));draw()});await cv.screenshot({path:out+'_ex.png'});
 for(const w of [0,1,2]){await p.evaluate(w=>{pt=[];eb=[];bl=[];wt=w;pl=5;ship.tx=ship.x=180;ship.ty=ship.y=430;ship.hi=[];RN(60);dr=600;for(let i=0;i<10;i++){const ty=[0,1,2,3,4,5,6,7,8,9][i];eb.push({x:30+i*33,y:505,vx:Math.cos(1.2),vy:Math.sin(1.2)*2,ty,c:[190,140,255]})}fo=[];mkEn('g',90,100);mkEn('u',270,120);mkEn('t',180,140);fo.forEach((f,i)=>{f.y=100+i*30});draw()},w);await cv.screenshot({path:out+'_w'+w+'.png'})}
 await b.close()})();
