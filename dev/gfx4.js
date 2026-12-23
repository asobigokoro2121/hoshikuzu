// ===== graphics v4 (screen side): requests the pictures made by BGL, keeps them, and draws each stage's scene =====
const SRF={},BQ={},BPUT=[],SCIN=[];let WK=null,BLL=null,bgSig='';
const BLH=[0,1,2,3,5,7,8,9,10,11,12,15,16,17,18,19,20,21,23,26],NBS=[0,1,2,3,4,6,8,11,13,14,20,21],DKS={4:'d4',6:'d6',13:'d13',14:'d14',20:'d20',21:'d21',28:'e0'},OPQ=new Set([5,7,9,10,12,15,16,17,18,19]);
const bgKeys=i=>{const k=[];if(i>=22&&i<=25)k.push('s23');else if(BLH.includes(i))k.push('s'+i);if(NBS.includes(i))k.push('n'+i);if(DKS[i])k.push(DKS[i]);return k};
function bgWorker(){const src='const BGL='+BGL.toString()+`;const L=BGL(),Q=[];let g=null,k='';
onmessage=e=>{const m=e.data;for(const j of m){const i=Q.findIndex(q=>q.k==j.k);if(i>=0)Q.splice(i,1)}Q.unshift(...m.filter(j=>j.k!=k));if(!g)step()};
function step(){if(!g){const j=Q.shift();if(!j){k='';return}k=j.k;g=L.job(j.k,j.a,j.b)}const e=Date.now()+25;let r;do{r=g.next()}while(!r.done&&Date.now()<e);if(r.done){g=null;const v=r.value;postMessage({k,w:v.w,h:v.h,d:v.d.buffer},[v.d.buffer]);k=''}setTimeout(step,0)}`;
  const u=URL.createObjectURL(new Blob([src],{type:'text/javascript'})),w=new Worker(u);
  w.onmessage=e=>{const m=e.data;if(m.k[0]=='h'){SCIN.push({k:m.k,im:new ImageData(new Uint8ClampedArray(m.d),m.w,m.h)});return}BPUT.push({k:m.k,y:0,im:new ImageData(new Uint8ClampedArray(m.d),m.w,m.h)})};
  w.onerror=()=>{WK=0;const l=Object.keys(BQ);for(const k of l)delete BQ[k];bgSig=''};return w}
function bgJob(k){const n=TH[+k.slice(1)];return{k,a:n&&n.n&&n.n[0],b:n&&n.n&&n.n[1]}}
function bgReq(keys){const n=keys.filter(k=>!SRF[k]&&!BQ[k]);if(WK===null){try{WK=bgWorker()}catch(e){WK=0}}
  if(WK){const w=keys.filter(k=>!SRF[k]&&BQ[k]!=2);if(w.length)WK.postMessage(w.map(bgJob))}else for(const k of n){if(!BLL)BLL=BGL();const j=bgJob(k);NJ.unshift({gen:BLL.job(k,j.a,j.b),k,i:Math.min(21,thB)})}
  for(const k of n)BQ[k]=1}
function bgPut(){const j=BPUT[0];if(!j)return;const w=j.im.width,h=j.im.height;if(!j.c)j.c=mkC(w,h);const n=st=='play'?150:h;j.c.getContext('2d').putImageData(j.im,0,0,0,j.y,w,Math.min(n,h-j.y));j.y+=n;
  if(j.y>=h){BPUT.shift();delete BQ[j.k];const c=j.c;c.fa=0;c.us=t;if(j.k[0]=='n'){const i=+j.k.slice(1);if(NEB[i])c.old=NEB[i];else c.fa=1;NEB[i]=c;SRF[j.k]=c}
    else{SRF[j.k]=c;if(j.k=='s23'){const d=mkC(w/2,h/2),g=d.getContext('2d');g.drawImage(c,0,0,w/2,h/2);g.globalCompositeOperation='source-in';g.fillStyle='#04100c';g.fillRect(0,0,w,h);c.sh=d}}
    const L=Object.keys(SRF).filter(k=>k[0]!='n');if(L.length>7){const nd=new Set(bgWant());const v=L.filter(k=>!nd.has(k)).sort((a,b)=>SRF[a].us-SRF[b].us)[0];if(v)delete SRF[v]}}}
function bgWant(){const n=thB>=22?(thB<28?thB+1:thB):thB%7<6&&thB<21?thB+1:thB;const q=st=='title'?Math.min(28,TB(co)+(co>3?0:(ss||0))):n;return[...new Set([...bgKeys(thB),...bgKeys(thA),...bgKeys(q)])]}
{const n0=nebRows;nebRows=function(j){if(!j.gen)return n0(j);const e=performance.now()+(st=='play'?2:8);let r;do{r=j.gen.next()}while(!r.done&&performance.now()<e);if(!r.done)return 0;const v=r.value;if(j.k[0]=='h'){SCIN.push({k:j.k,im:new ImageData(v.d,v.w,v.h)});return 1}if(j.k[0]=='g'){GNP.push({k:j.k,it:v.it,im:new ImageData(v.d,v.w,v.h)});return 1}BPUT.push({k:j.k,y:0,im:new ImageData(v.d,v.w,v.h)});return 1};
 const d0=bgDraw;bgDraw=function(){const w=bgWant(),s=w.join();if(s!=bgSig){bgSig=s;bgReq(w)}bgPut();d0()}}
// the old main-thread nebulae are only needed when no worker can be started
{const k=NJ.filter(j=>j.fb!=null||j.pl);NJ.length=0;NJ.push(...k)}
function srf(k){const c=SRF[k];if(!c)return null;c.us=t;c.fa=Math.min(1,c.fa+.03);return c}
function srfD(c,al,o){if(!c||al<=0)return;const ga=cx.globalAlpha;cx.globalAlpha=ga*al*c.fa;o=((o%1200)+1200)%1200;const k=c.height/1200;for(const y0 of[o-1200,o]){const a=Math.max(-12,y0),e=Math.min(H+12,y0+1200);if(e>a)cx.drawImage(c,0,(a-y0)*k,c.width,(e-a)*k,-12,a,W+24,e-a)}cx.globalAlpha=ga}
function bgDsc(k,x,y,r,rot,sq,tl,al){const c=srf(k);if(!c)return;cx.save();cx.globalAlpha*=al*c.fa;cx.translate(x,y);cx.rotate(tl);cx.scale(1,sq);cx.rotate(rot);cx.drawImage(c,-r,-r,r*2,r*2);cx.restore()}
// ---- pictures drawn once with canvas strokes: magnetic arches, frost ferns ----
const VEC={};
function vec(i){if(VEC[i])return VEC[i];const c=mkC(W*1.4,1200*1.4),g=c.getContext('2d'),r=gRng(i*977+5);g.scale(1.4,1.4);g.lineCap='round';
  if(i==14){g.globalCompositeOperation='lighter';for(const[y,sd,L0,hh]of[[180,0,165,92],[210,1,150,100],[470,0,95,60],[590,1,185,110],[640,0,150,84],[930,1,120,74],[980,0,190,112],[1130,1,90,54]]){const X=sd?W+14:-14,dr=sd?-1:1;
      for(const yo of[-1200,0,1200]){for(const f of[-1,1]){const q=g.createRadialGradient(X,y+yo+f*hh,0,X,y+yo+f*hh,60);q.addColorStop(0,'rgba(255,190,110,.55)');q.addColorStop(.4,'rgba(255,110,50,.2)');q.addColorStop(1,'rgba(255,70,20,0)');g.fillStyle=q;g.fillRect(X-60,y+yo+f*hh-60,120,120)}}
      const z=gRng(y*7+sd);for(let q=0;q<46;q++){const u=.42+Math.pow(z(),.7)*.62,o1=(z()-.5)*20,o2=(z()-.5)*20,a=.05+Math.pow(z(),3)*.42,L=L0*u*1.33,h=hh*(.8+.2*u),wd=.5+z()*1.2;for(const yo of[-1200,0,1200]){const Y=y+yo;g.beginPath();g.moveTo(X,Y-h+o1);g.bezierCurveTo(X+dr*L,Y-h*(1.1+.35*u)+o1,X+dr*L,Y+h*(1.1+.35*u)+o2,X,Y+h+o2);const gr=g.createLinearGradient(X,0,X+dr*L*.8,0);gr.addColorStop(0,`rgba(255,210,140,${a*1.2})`);gr.addColorStop(.5,`rgba(255,130,60,${a})`);gr.addColorStop(1,`rgba(255,80,40,${a*.75})`);g.strokeStyle=gr;g.globalAlpha=.22;g.lineWidth=wd*6;g.stroke();g.globalAlpha=1;g.lineWidth=wd;g.stroke()}}}}
  else{const seg=(x,y,a,L,w,o)=>{const x2=x+Math.cos(a)*L,y2=y+Math.sin(a)*L;for(const yo of[-1200,0,1200]){if(y+yo<-80||y+yo>1280)continue;const q=g.createLinearGradient(x,y+yo,x2,y2+yo);q.addColorStop(0,`rgba(206,234,255,${o})`);q.addColorStop(1,'rgba(150,200,255,0)');g.strokeStyle=q;g.lineWidth=w;g.beginPath();g.moveTo(x,y+yo);g.lineTo(x2,y2+yo);g.stroke()}};
    for(let q=0;q<26;q++){const l=q%2,y=q*1200/26+r()*30,x=l?W+10:-10,a=(l?Math.PI:0)+(r()-.5)*1.1,L=60+r()*r()*90;seg(x,y,a,L,2.2,.6);const n=L/7|0;for(let k=1;k<n;k++){const u=k/n,X=x+Math.cos(a)*L*u,Y=y+Math.sin(a)*L*u;for(const s2 of[-1,1]){const L2=L*.36*(1-u)*(.55+r()*.6)+3,b=a+s2*Math.PI/3;seg(X,Y,b,L2,1.1,.5*(1-u*.5));if(L2>12&&k%2)for(let m=1;m<4;m++)for(const s3 of[-1,1])seg(X+Math.cos(b)*L2*m/4.5,Y+Math.sin(b)*L2*m/4.5,b+s3*Math.PI/3,L2*.24*(1-m/5),.7,.4)}}}
    for(const[x0,x1]of[[-12,1],[W+12,0]]){const q=g.createLinearGradient(x0,0,x1?x0+80:x0-80,0);q.addColorStop(0,'rgba(180,216,250,.3)');q.addColorStop(1,'rgba(150,200,255,0)');g.fillStyle=q;g.fillRect(x1?-12:W-68,0,80,1200)}}
  c.fa=1;return VEC[i]=c}
// ---- aurora: hanging rays that gather in the folds ----
const aurS=(a,b)=>spr('au'+a.join()+b.join(),4,150,g=>{const r=g.createLinearGradient(0,-75,0,75);r.addColorStop(0,rgb(b,0));r.addColorStop(.35,rgb(b,.2));r.addColorStop(.74,rgb(a,.62));r.addColorStop(.9,rgb(mx(a,[255,255,255],.45),.95));r.addColorStop(1,rgb(a,0));g.fillStyle=r;g.fillRect(-2,-75,4,150)});
function aurW(y0,a,b,sd,al,hh=1){const s=aurS(a,b),n=hq()?96:48,dx=(W+70)/n,ga=cx.globalAlpha;cx.save();cx.globalCompositeOperation='lighter';for(let i=0;i<n;i++){const u=i/n*TAU,q=dist*.0035,x=-35+i*dx+16*Math.sin(u*3+sd+q*1.3),y=y0+34*Math.sin(u*1.4+sd*2+q)+13*Math.sin(u*4.3-q*1.7+sd),v=.5+.28*Math.sin(u*7+q*4+sd)+.22*Math.sin(u*17-q*6+sd*3),h=150*hh*(.7+.45*Math.sin(u*2.6+sd-q));cx.globalAlpha=ga*al*Math.max(0,v);cx.drawImage(s.c,x,y-h,dx*1.9,h)}cx.restore()}
// ---- light inside clouds ----
const FLS=[];function cloudFl(p,c,al){if(st!='zk'&&FLS.length<3&&R()<p)FLS.push({x:R()*W,y:R()*H*.8,l:20,r:60+R()*60});for(const f of FLS){const a=f.l/20;glow(f.x,f.y,f.r,c,al*a*(Math.floor(f.l/3)%2?.55:1));f.l--}for(let i=FLS.length-1;i>=0;i--)if(FLS[i].l<=0)FLS.splice(i,1)}
function prom(x,y,r,a0,n,c){cx.save();cx.globalCompositeOperation='lighter';cx.lineCap='round';for(let i=0;i<n;i++){const a=a0+i*.3,w=.07+.05*hsh(i,2,8),h=22+26*hsh(i,3,8)+6*Math.sin(t/60+i);for(let q=0;q<3;q++){const A=[x+Math.cos(a-w)*r,y+Math.sin(a-w)*r],B=[x+Math.cos(a+w)*r,y+Math.sin(a+w)*r],k=r+h*(1.5-q*.32);cx.strokeStyle=rgb(c,.16+q*.08);cx.lineWidth=5-q*1.8;cx.beginPath();cx.moveTo(...A);cx.bezierCurveTo(x+Math.cos(a-w*1.6)*k,y+Math.sin(a-w*1.6)*k,x+Math.cos(a+w*1.6)*k,y+Math.sin(a+w*1.6)*k,...B);cx.stroke()}}cx.restore()}
function bgMist(c,al,n=5){for(let i=0;i<n;i++){const y=(dist*(.5+hsh(i,1,41)*.3)+hsh(i,2,41)*700)%(H+240)-120;glow(hsh(i,3,41)*W+Math.sin(dist*.004+i)*24,y,80+hsh(i,4,41)*60,c,al)}}
const bgDk=a=>{cx.fillStyle=`rgba(4,3,14,${a})`;cx.fillRect(-12,-12,W+24,H+24)};
const SPD={0:.07,1:.3,2:.26,3:.35,5:.6,7:.45,8:.3,9:.32,10:.5,11:.55,12:.5,15:.45,16:.5,17:.3,18:.45,19:.6,20:.6,21:.2};
const feat0=feat;
function bgScene(i,al){if(al<=0)return;const Y=(v,o,r)=>((dist*v+o)%(H+r*2+200))-r-100,T=BLH.includes(i)?srf('s'+i):null,sp=dist*(SPD[i]||.3);
  cx.save();const ga=cx.globalAlpha;
  if(!(OPQ.has(i)&&T&&T.fa>=1&&al>=1))nebDraw(i,al);
  cx.globalAlpha=ga*al;const S=(k=1)=>srfD(T,k,sp);
  switch(i){
  case 0:S(.9);cx.restore();feat0(0,al);return;
  case 1:cx.restore();feat0(1,al);cx.save();cx.globalAlpha=ga*al;S(.82);break;
  case 2:planet(W*.75,Y(.09,100,50),50,[150,225,240],'ice');S(.55);cloudFl(.012,[170,240,235],.4);aurW(190,[110,255,196],[90,130,255],.4,.34);aurW(330,[90,235,210],[150,110,255],2.1,.22,.8);break;
  case 3:cx.restore();feat0(3,al);cx.save();cx.globalAlpha=ga*al;S(.8);break;
  case 4:bgDsc('d4',W*.7,Y(.035,230,170),235,-dist*.0022,.55,-.42,.72);break;
  case 5:{S();bgDk(.3);const n=7;for(let k=0;k<n;k++){const d=k%2?1:-1,y=((d*dist*(2.2+hsh(k,1,51))+hsh(k,2,51)*900)%(H+120)+H+120)%(H+120)-60,x=W/2+(k%2?9:-9);cx.save();cx.globalCompositeOperation='lighter';const g=cx.createLinearGradient(0,y,0,y-d*46);g.addColorStop(0,'rgba(255,196,120,.6)');g.addColorStop(1,'rgba(255,120,40,0)');cx.fillStyle=g;cx.fillRect(x-1.2,Math.min(y,y-d*46),2.4,46);cx.restore();glow(x,y,11,[255,180,100],.5)}
    for(let k=0;k<12;k++){const y=(hsh(k,4,52)*H*1.1+sp)%(H+40)-20;if(Math.floor(t/26+k*1.7)%3==0)glow(hsh(k,3,52)<.5?hsh(k,5,52)*135:W-hsh(k,5,52)*135,y,8,k%3?[255,110,60]:[120,200,255],.6)}break}
  case 6:{const x=W+30,y=-20,r=190;glow(x,y,330,[255,90,40],.4);bgDsc('d6',x,y,r/.56,dist*.0002,1,0,.95);prom(x,y,r,1.75,5,[255,140,60]);cloudFl(.006,[255,150,90],.22);embers(.6,[255,170,90]);break}
  case 7:S();bgDk(.3);bgMist([170,210,240],.07,6);snowFall(.8);break;
  case 8:planet(-30,Y(.06,260,120),120,[150,200,240],'ice',[200,225,245]);S(.85);snowFall(.5);break;
  case 9:S();bgDk(.22);aurW(150,[90,255,180],[120,110,255],.9,.42,1.1);aurW(300,[120,255,220],[210,110,255],2.7,.34);aurW(455,[80,230,170],[100,140,255],4.2,.24,.9);snowFall(.5);break;
  case 10:S();bgDk(.26);cloudFl(.01,[190,210,255],.34);bgMist([190,205,235],.09,7);snowFall(1);break;
  case 11:planet(W*.55,Y(.05,300,90),84,[150,170,240],'ice');S();bgDk(.12);bgMist([110,150,240],.06,4);snowFall(.5);break;
  case 12:{S();bgDk(.24);cx.save();cx.globalCompositeOperation='lighter';const o=(dist*1.3)%(H*2.4)-H*.7,g=cx.createLinearGradient(0,o,60,o+150);g.addColorStop(0,'rgba(180,170,255,0)');g.addColorStop(.5,'rgba(200,195,255,.12)');g.addColorStop(1,'rgba(180,170,255,0)');cx.fillStyle=g;cx.fillRect(-12,-12,W+24,H+24);cx.restore();for(let k=0;k<8;k++){const y=(hsh(k,8,14)*H+sp)%H;glow(hsh(k,7,14)*W,y,12,k%2?[140,220,255]:[200,150,255],.2+.2*Math.sin(t*.05+k))}break}
  case 13:{bgDk(.26);const x=W*.64,y=Y(.03,190,110);glow(x,y,260,[120,180,255],.36);bgDsc('d13',x,y,58/.56,dist*.0004,1,0,1);cx.save();cx.globalCompositeOperation='lighter';cx.translate(x,y);cx.rotate(-.5+dist*.0005);for(const[a,L,w,o]of[[0,330,13,.3],[Math.PI,330,13,.3],[Math.PI/2,170,4,.3],[-Math.PI/2,170,4,.3]]){cx.save();cx.rotate(a);const g=cx.createLinearGradient(40,0,L,0);g.addColorStop(0,`rgba(200,230,255,${o})`);g.addColorStop(1,'rgba(150,200,255,0)');cx.fillStyle=g;cx.beginPath();cx.moveTo(40,-2);cx.lineTo(L,-w);cx.lineTo(L,w);cx.lineTo(40,2);cx.fill();cx.restore()}cx.restore();srfD(vec(13),1,dist*.35);bgMist([170,205,250],.05,4);snowFall(1);break}
  case 14:{const x=W*.5,y=Y(.03,190,150);glow(x,y,240,[255,110,50],.34);bgDsc('d14',x,y,86/.56,-dist*.0003,1,0,.92);srfD(vec(14),.62,dist*.3);embers(1);break}
  case 15:{S();bgDk(.24);const o=((sp%1200)+1200)%1200;for(const[x,y]of[[66,190],[312,480],[40,800],[300,1050]])for(const b of[o-1200,o]){const yy=y+b;if(yy>-80&&yy<H+80)glow(x*(W+24)/W-12,yy,70+8*Math.sin(t/17+x),[255,100,30],.3+.1*Math.sin(t/9+y))}embers(1);break}
  case 16:{S();bgDk(.26);cx.save();cx.globalCompositeOperation='lighter';cx.lineCap='round';for(let k=0;k<7;k++){const u=((dist*(.006+hsh(k,1,61)*.005)+hsh(k,2,61))%1),x=W*1.25-u*W*1.3+(hsh(k,3,61)-.5)*260,y=-60+u*(H+140)*(.7+hsh(k,4,61)*.5),L=26+hsh(k,5,61)*34,a=Math.sin(u*Math.PI)*.22;const g=cx.createLinearGradient(x,y,x+L*.8,y-L);g.addColorStop(0,`rgba(255,190,120,${a})`);g.addColorStop(1,'rgba(255,90,40,0)');cx.strokeStyle=g;cx.lineWidth=1.3;cx.beginPath();cx.moveTo(x,y);cx.lineTo(x+L*.8,y-L);cx.stroke()}cx.restore();embers(.7);break}
  case 17:{S();bgDk(.34);const p=.5+.5*Math.sin(t/70);glow(W*.2,H*.3+40*Math.sin(dist/500),190,[255,150,50],.13+.08*p);glow(W*.85,H*.75,200,[255,110,30],.13+.08*(1-p));embers(1,[255,210,120]);break}
  case 18:{S();bgDk(.4);for(let k=0;k<4;k++)glow(hsh(k,1,71)*W,(hsh(k,2,71)*(H+300)+sp)%(H+300)-150,120,[255,90,24],.1+.07*Math.sin(t/40+k*2));embers(1);break}
  case 19:{S();bgDk(.3);for(let k=0;k<6;k++){const y=(dist*(1+hsh(k,1,81)*.8)+hsh(k,2,81)*800)%(H+120)-60;glow(W/2+(hsh(k,3,81)-.5)*24,y,30,[255,150,50],.3)}for(let k=0;k<8;k++){const y=(hsh(k,4,82)*H*1.1+sp)%(H+40)-20;if(Math.floor(t/30+k)%3)glow(hsh(k,3,82)<.5?hsh(k,5,82)*130:W-hsh(k,5,82)*130,y,10,[255,120,40],.4)}embers(1);break}
  case 20:{const x=W*.5,y=Y(.025,200,190);bgDsc('d20',x,y,260,dist*.0024,.62,-.2,.62);S(.62);srfD(T,.2,sp*1.8+500);embers(1.2,[255,150,110]);break}
  case 21:bgDsc('d21',W*.5,Y(.02,200,210),290,dist*.0009,.72,-.35,.8);S(.95);for(let k=0;k<16;k++){const tw=.5+.5*Math.sin(t*.04+k*1.9);glow(hsh(k,1,91)*W,(hsh(k,2,91)*H+dist*.14)%H,5+4*tw,k%2?[255,214,180]:[200,190,255],.5*tw)}break;
  default:cx.restore();feat0(i,al);return}
  cx.restore()}
// time of day over the four ground stages: morning sun, river mist, glittering sea, city at dusk
const gGrd=(key,fn)=>{let c=VEC[key];if(!c){c=VEC[key]=mkC(96,150);const g=c.getContext('2d');fn(g)}return c};
function gMood(th,al){cx.save();const ga=cx.globalAlpha=al;const full=(c,op)=>{cx.globalCompositeOperation=op;cx.drawImage(c,-12,-12,W+24,H+24);cx.globalCompositeOperation='source-over'};
  if(th==22)full(gGrd('m22',g=>{const q=g.createRadialGradient(0,0,0,0,0,170);q.addColorStop(0,'rgba(255,214,140,.32)');q.addColorStop(.5,'rgba(255,190,120,.14)');q.addColorStop(1,'rgba(20,40,90,.0)');g.fillStyle=q;g.fillRect(0,0,96,150)}),'lighter');
  else if(th==23){full(gGrd('m23',g=>{const q=g.createLinearGradient(0,0,96,150);q.addColorStop(0,'rgba(190,230,190,.2)');q.addColorStop(.6,'rgba(120,180,170,.06)');q.addColorStop(1,'rgba(0,0,0,0)');g.fillStyle=q;g.fillRect(0,0,96,150)}),'lighter');for(let i=0;i<6;i++){const y=((GY*.96+i*131)%(H+260))-130;glow(gRiverX(GY+H-y)+Math.sin(t/160+i)*18,y,72+i%3*16,[190,216,214],.13)}}
  else if(th==24){for(let i=0;i<46;i++){const wy=(i*61.7+GY*.93)%(H+40)-20,x0=gCoastX(GY+H-wy)+40,x=x0+hsh(i,1,31)*(W-x0),tw=Math.sin(t*.07+i*2.4);if(tw>.2){cx.globalAlpha=ga*(tw-.2)*.5*(.35+.65*Math.exp(-Math.pow((x-W*.78)/70,2)));cx.fillStyle='#d8f0ff';cx.fillRect(x-3.5,wy,7,.9)}}cx.globalAlpha=ga;glow(W*.8,H*.3,170,[150,210,235],.17)}
  else{full(gGrd('m25',g=>{g.fillStyle='rgb(176,150,196)';g.fillRect(0,0,96,150)}),'multiply');for(let i=0;i<5;i++)for(const ax of AVX){const y=((i*128+GY)%(H+80))-40;glow(ax,y,34,[255,176,92],.36)}full(gGrd('m25b',g=>{const q=g.createLinearGradient(0,0,96,110);q.addColorStop(0,'rgba(255,130,70,.3)');q.addColorStop(.6,'rgba(200,70,110,.1)');q.addColorStop(1,'rgba(40,20,90,.0)');g.fillStyle=q;g.fillRect(0,0,96,150)}),'lighter')}
  cx.restore()}
// ---- 宇宙へ: cloud sea from the generator, drifting cumulus with real shadows, and a proper Earth ----
{const g0=gLayer;gLayer=function(th,al){const c=th==26?srf('s26'):null;if(!c||c.fa<1)g0(th,al);if(c&&al>0){cx.save();cx.globalAlpha=al;srfD(c,1,GY);gnPeaks(al);cx.restore()}
  if(th>=22&&th<=25&&al>0){gMood(th,al);const c=srf('s23');if(c){const k=[.5,.62,.78,.5][th-22];cx.save();cx.globalAlpha=al*.34;const o=GY*1.12;c.sh.fa=c.fa;cx.translate(26,0);srfD(c.sh,1,o+34);cx.translate(-26,0);cx.globalAlpha=al*k*.62;srfD(c,1,o);cx.restore()}}}}
{const g0=gSpaceD;gSpaceD=function(al){const c=srf('e0');if(!c)return g0(al);cx.save();cx.globalAlpha=al;const pr=thB==28?gProg():.3,g=cx.createLinearGradient(0,0,0,H);g.addColorStop(0,'#01020a');g.addColorStop(.55,'#040a22');g.addColorStop(1,'#0d2250');cx.fillStyle=g;cx.fillRect(-12,-12,W+24,H+24);
  bgStar();for(const q of stars){const tw=.6+.4*Math.sin(t*.06+q.ph);if(q.ly)starP(q,(q.ly==2?1:.75)*tw*(.55+pr*.45));else{cx.fillStyle=rgb(q.c,.5*tw);cx.fillRect(q.x,q.y,q.r,q.r)}}
  glow(W*.8,H*.24,170,[70,60,150],.16+.12*pr);glow(W*.2,H*.12,150,[40,100,170],.16);planet(W*.82,H*.16,17,[196,196,206],'rock');
  const R0=900,cy=H+R0-168+pr*96,sx=6,sy=cy-R0*Math.cos(Math.asin((W/2-sx)/R0))-6;
  cx.save();cx.translate(W/2,cy);cx.rotate(.26*Math.sin(GY/2600+.4));cx.globalAlpha=al*c.fa;cx.drawImage(c,-550,-930,1100,210);cx.restore();cx.fillStyle='#04112c';if(cy-720<H+12)cx.fillRect(-12,cy-722,W+24,H+24);
  glow(sx,sy,230,[255,190,120],.4);glow(sx,sy,90,[255,232,196],.75);glow(sx,sy,30,[255,255,250],1);cx.save();cx.globalCompositeOperation='lighter';for(const[L,w,a]of[[240,1,.4],[130,2.4,.3]]){const q=cx.createLinearGradient(sx-L,0,sx+L,0);q.addColorStop(0,'rgba(255,230,200,0)');q.addColorStop(.5,`rgba(255,240,220,${a})`);q.addColorStop(1,'rgba(255,230,200,0)');cx.fillStyle=q;cx.fillRect(sx-L,sy-w/2,L*2,w)}cx.restore();
  cx.restore()}}
