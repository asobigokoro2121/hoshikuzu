// ===== graphics v5: bosses and mid-bosses built from sculpted parts (made by BGL.sculpt in the background thread) =====
let SCMI=0;const SCP={},SCQ=[],SCS={};let SCT=-1,scPX=0,SCNS=0,SCN=0,SMAT='m',SCR0=[120,160,255],SCHOT=0,SCPRE=0,SCI=0;
const scCol=c=>typeof c=='string'?(c[0]=='#'?hexC(c.length==4?'#'+c[1]+c[1]+c[2]+c[2]+c[3]+c[3]:c):(m=>m&&m.length>2&&c[0]=='r'?m.slice(0,3).map(Number):null)(c.match(/[\d.]+/g))):c;
// find or request the baked picture for a polygon; returns null until it is ready (the old vector drawing is used meanwhile)
function scGet(P,a,b,k=0,o=null,m=SMAT){let x0=1e9,y0=1e9,x1=-1e9,y1=-1e9,ar=0;for(let i=0;i<P.length;i++){const q=P[i],n=P[(i+1)%P.length];if(q[0]<x0)x0=q[0];if(q[0]>x1)x1=q[0];if(q[1]<y0)y0=q[1];if(q[1]>y1)y1=q[1];ar+=q[0]*n[1]-n[0]*q[1]}
  let key=m+k+(SCHOT?'h':'')+(SCHR?'q':'')+(SCNS?'n':'')+a+b;for(const q of P)key+=','+Math.round((q[0]-x0)*4)+'_'+Math.round((q[1]-y0)*4);const e=SCP[key];scGet.x=x0;scGet.y=y0;
  if(e){if(e.T!=-9)e.T=SCHR?-9:SCT<0?thB:SCT;if(e.c){e.us=SCI;return e}if(e.rq)return null;if(e.f!=SCI){e.f=SCI;e.n++}if(e.n<(SCPRE?2:3))return null}
  else{SCP[key]={n:1,f:SCI};return null}
  const A=scCol(a),B=scCol(b);e.rq=1;if(!A||!B||x1-x0<1||y1-y0<1||(x1-x0)*(y1-y0)>70000)return null;
  let s=7;for(let i=0;i<key.length;i++)s=(s*31+key.charCodeAt(i))|0;const id='h'+(++SCN);SCS[id]=e;const S=Math.max(x1-x0,y1-y0)>170?2.6:SCHR?4:3;e.S=S;e.w=x1-x0;e.h=y1-y0;
  SCQ.push({k:id,a:{P:P.map(q=>[Math.round((q[0]-x0)*4)/4,Math.round((q[1]-y0)*4)/4]),a:A,b:B,m,k,s:s&255,S,r:SCR0.slice(),g:SCHOT,ns:SCNS,w:ar,o,ol:SCHR?.5:0}});return null}
function scDraw(e,x,y,w){const p=7;cx.drawImage(e.c,x-p,y-p,e.c.width/e.S,e.c.height/e.S);
  if(w){if(!e.wh){const c=mkC(e.c.width,e.c.height),g=c.getContext('2d');g.drawImage(e.c,0,0);g.globalCompositeOperation='source-in';g.fillStyle='#fff';g.fillRect(0,0,c.width,c.height);e.wh=c}const ga=cx.globalAlpha;cx.globalAlpha=ga*.4;cx.drawImage(e.wh,x-p,y-p,e.c.width/e.S,e.c.height/e.S);cx.globalAlpha=ga}}
const scP=(P,a,b,k,w,m,o)=>{if(!SCI||SIL)return 0;const e=scGet(P,a,b,k,o,m);if(!e){SCMI++;return 0}scDraw(e,scGet.x,scGet.y,w);return 1};
let SCON=0;
{const h0=hull;hull=function(P,a,b,e,w,sz){if(SCON&&scP(P,a,b,0,w)){poly(P);return}h0(P,a,b,e,w,sz)};
 const p0=plate;plate=function(P,a,b,e,w,sz,k){if(SCON&&scP(P,a,b,1,w)){poly(P);return}p0(P,a,b,e,w,sz,k)};
 const s0=segP;segP=function(P,a,b,e,sz){if(SCON&&scP(P,a,b,0,0)){poly(P);return}s0(P,a,b,e,sz)};
 const g0=gem;gem=function(x,y,r,c,n=4,rot=0,w=0,sy=1){if(SCON&&r>1.8){const P=hp(0,0,r,n,-Math.PI/2),a=mx(c,[255,255,255],.12),b=mx(c,[10,0,50],.6);const e=scGet(P,rgb(a.map(Math.round)),rgb(b.map(Math.round)),2,null,'i');if(e){cx.save();cx.translate(x,y);cx.scale(1,sy);cx.rotate(rot);scDraw(e,scGet.x,scGet.y,w);cx.restore();return}}g0(x,y,r,c,n,rot,w,sy)};
 const f0=facetBody;facetBody=function(P,o,base,w,trim){if(SCON&&scP(P,rgb(mx(base,[255,255,255],.08).map(Math.round)),rgb(mx(base,[10,14,70],.62).map(Math.round)),2,w,'i')){sheen(P,120,10,.3);return}f0(P,o,base,w,trim)};
 const gb=golBlk;golBlk=function(x,y,w,h,a=0,hot=0){if(SCON){const e=scGet(scRR(-w/2,-h/2,w,h,4),'#d6eefc','#3f76ac',1,null,'i');if(e){cx.save();cx.translate(x,y);cx.rotate(a);scDraw(e,-w/2,-h/2,hot);cx.restore();return}}gb(x,y,w,h,a,hot)};
 const ib=iceBlk;iceBlk=function(x,y,w2,h,w){if(SCON&&scP(scRR(x,y,w2,h,3),'#d8f0ff','#3a78b8',1,w,'i'))return;ib(x,y,w2,h,w)};
 const t0=turret;turret=function(x,y,r,a,base,hi,mz,n=1,rc=0){if(!SCON)return t0(x,y,r,a,base,hi,mz,n,rc);const L=r*1.75,e=scGet(scRR(0,-r*.27,L,r*.54,1),'#767d8c','#23262e',0,null,'m'),m2=scGet(hp(0,0,r,8,Math.PI/8),hi,base,1),d=scGet(hp(0,0,r*.62,12,0),hi,base,0),z=scGet(scRR(0,-r*.36,r*.42,r*.72,1),'#4c505c','#14161c',0,null,'m');if(!e||!m2||!d||!z)return t0(x,y,r,a,base,hi,mz,n,rc);
   cx.save();cx.translate(x,y);scDraw(m2,-m2.w/2,-m2.h/2,0);cx.rotate(a);for(let i=0;i<n;i++){const o=(i-(n-1)/2)*r*.72;cx.save();cx.translate(r*.15-rc,o);scDraw(e,0,-e.h/2,0);scDraw(z,L-r*.36,-z.h/2,0);cx.restore()}cx.rotate(-a);scDraw(d,-d.w/2,-d.h/2,0);glow(0,0,r*.8,mz,.6);cx.fillStyle=rgb(mx(mz,[255,255,255],.6));cx.beginPath();cx.arc(0,0,r*.17,0,TAU);cx.fill();cx.restore()};
 const c0=coreD;coreD=function(x,y,r,pc,pu=1){if(!SCON)return c0(x,y,r,pc,pu);const e=scGet(hp(0,0,r*1.55,16,0),'#b8c0cc','#2a2e38',1,null,'m');if(!e)return c0(x,y,r,pc,pu);scDraw(e,x-e.w/2,y-e.h/2,0);cx.save();
   const g=cx.createRadialGradient(x,y,0,x,y,r*1.05);g.addColorStop(0,'#fff');g.addColorStop(.22,rgb(mx(pc,[255,255,255],.5)));g.addColorStop(.6,rgb(pc));g.addColorStop(1,rgb(mx(pc,[0,0,30],.72)));cx.fillStyle=g;cx.beginPath();cx.arc(x,y,r*1.02,0,TAU);cx.fill();cx.clip();cx.globalCompositeOperation='lighter';cx.strokeStyle='rgba(255,255,255,.4)';cx.lineWidth=.7;for(let i=0;i<3;i++){cx.beginPath();cx.ellipse(x,y,r*.92,r*(.25+.22*i),t/22+i*1.05,0,TAU);cx.stroke()}cx.restore();
   cx.fillStyle='rgba(255,255,255,.8)';cx.beginPath();cx.ellipse(x-r*.3,y-r*.48,r*.34,r*.18,-.4,0,TAU);cx.fill();glow(x,y,r*2.4*pu,pc,.42)}}
// --- shape helpers ---
function scRR(x,y,w,h,r=3){r=Math.min(r,w/2,h/2);const P=[],q=(cx1,cy1,a0)=>{for(let i=0;i<=3;i++){const a=a0+i*Math.PI/6;P.push([cx1+Math.cos(a)*r,cy1+Math.sin(a)*r])}};q(x+w-r,y+r,-Math.PI/2);q(x+w-r,y+h-r,0);q(x+r,y+h-r,Math.PI/2);q(x+r,y+r,Math.PI);return P}
const scEl=(x,y,rx,ry,n=24)=>Array.from({length:n},(_,i)=>{const a=i/n*TAU;return[x+Math.cos(a)*rx,y+Math.sin(a)*ry]});
// closed smooth curve through points
function scSm(P,k=4){const n=P.length,O=[];for(let i=0;i<n;i++){const a=P[(i+n-1)%n],b=P[i],c=P[(i+1)%n],d=P[(i+2)%n];for(let j=0;j<k;j++){const u=j/k,u2=u*u,u3=u2*u;O.push([0,1].map(q=>.5*(2*b[q]+(c[q]-a[q])*u+(2*a[q]-5*b[q]+4*c[q]-d[q])*u2+(3*b[q]-a[q]-3*c[q]+d[q])*u3)))}}return O}
const symS=(P,k=3)=>scSm(sym(P),k);
// --- queue handling: ask the worker (or the main thread when there is none), and copy finished pictures in ---
function scPump(){SCI++;if(SCQ.length){const l=SCQ.splice(0,SCQ.length).reverse();if(WK===null){try{WK=bgWorker()}catch(e){WK=0}}if(WK)WK.postMessage(l);else{if(!BLL)BLL=BGL();for(const j of l)NJ.unshift({gen:BLL.job(j.k,j.a),k:j.k,i:Math.min(21,thB)})}}
  let bud=st=='play'?60000:400000;while(SCIN.length&&bud>0){const j=SCIN.shift(),e=SCS[j.k];if(!e)continue;delete SCS[j.k];const c=mkC(j.im.width,j.im.height);c.getContext('2d').putImageData(j.im,0,0);e.c=c;scPX+=c.width*c.height;bud-=c.width*c.height}
  // keep only the parts of this stage and the next one when they pile up (about 40 MB)
  if(SCI%240==0&&(scPX>1.4e7||Object.keys(SCP).length>2500)){const n=scNext(thB);for(const k in SCP){const e=SCP[k];if(e.T==-9&&(!e.c||SCI-(e.us||SCI)<2400)||e.T==thB||e.T==thA||e.T==n||e.rq&&!e.c)continue;if(e.c)scPX-=e.c.width*e.c.height;delete SCP[k]}}}
{const d0=bgDraw;bgDraw=function(){scPump();d0()}}
// --- materials and rim light for each boss / mid-boss ---
const MTB={},MTM={};const scMat=(o,i)=>{const v=(o==='b'?MTB:MTM)[i]||'m';SMAT=v[0];SCHOT=v[1]=='h'?1:0};
for(const i of[0,1,2,3,4,5,6])0;Object.assign(MTB,{1:'o',7:'d',8:'i',11:'i',12:'s',14:'d',15:'rh',16:'rh',18:'d',20:'g',21:'g',9:'g',13:'i',22:'c'});Object.assign(MTM,{8:'m',9:'i',11:'i',13:'i',14:'m',15:'rh',18:'rh',20:'d',12:'s',22:'c',25:'c'});
{const wr=(fn,ty,id)=>function(f){const s=[SCON,SMAT,SCHOT,SCR0];SCON=1;scMat(ty,f[id]);SCR0=ty=='b'?(BCOL[f[id]]||[120,160,255]):(MC[f[id]]||[120,160,255]);try{return fn(f)}finally{[SCON,SMAT,SCHOT,SCR0]=s}};
 midD=wr(midD,'m','st');bossD=wr(bossD,'b','bt')}
{const mt=(fn,m,h)=>function(...a){const s=[SMAT,SCHOT];SMAT=m;SCHOT=h||0;try{return fn(...a)}finally{[SMAT,SCHOT]=s}};
 goldP=mt(goldP,'g');obsP=mt(obsP,'r');redP=mt(redP,'g');brzP=mt(brzP,'g')}
// parts of the coming mid-boss and boss are made ahead of time: draw them twice into a hidden canvas
let scPT=-1,scPN=0;const scNext=T=>T>=22?(T<28?T+1:T):T<21&&T%7<6?T+1:T;
function scPre(T){const c=mkC(4,4).getContext('2d'),keep=[cx,t,st,pt.length,LQ];if(!scPre.F||scPre.T!=T){scPre.T=T;scPre.F=[{k:'z',st:T,x:W/2,y:150,r:MR[T],hp:100,mh:100,a:300,fc:0,fl:-9,n:2,pts:0},{k:'b',bt:T,x:W/2,y:150,r:BR[T],hp:800,mh:800,pts:0,a:300,t:999,n:0,lt:999,lc:0,lx:[],fl:-9,fc:0,parts:mkParts(T,800)}]}
  const s0=ship;if(!ship)ship={x:W/2,y:H-100};cx=c;SCPRE=1;try{for(const f of scPre.F){t=keep[1];f.a=300;(f.k=='z'?midD:bossD)(f)}}catch(e){}ship=s0;SCPRE=0;cx=keep[0];t=keep[1];pt.length=Math.min(pt.length,keep[3])}
{const d0=bgDraw;bgDraw=function(){d0();if(thB!=scPT){scPT=thB;scPN=0}if(st!='play'&&st!='title'||scPN>=8||fo.some(f=>f.k=='z'||f.k=='b'))return;
  if(scPN<4){scPN++;SCT=-1;scPre(thB)}else if(!Object.keys(SCS).length){scPN++;SCT=scNext(thB);if(SCT!=thB)scPre(SCT);SCT=-1}}}
