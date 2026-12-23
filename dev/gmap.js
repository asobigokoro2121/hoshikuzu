// ===== the ground maps of 宇宙へ: every chunk is a small landscape (height + colour + water) lit by one low sun =====
// GMAP(U) must stay self-contained: its source text is also what the Web Worker runs. U = helpers exported by BGL.
function GMAP(U){
const {cl,sm,fr,rng,h2,nf,vor,V}=U,TAU=Math.PI*2,W=360,GCH=256,S=2,PW=W+24,PAD=32,w=PW*S,h=(GCH+PAD*2)*S,NP=w*h;
const RX=y=>W/2+78*Math.sin(y/430+.6)+26*Math.sin(y/137),RV=y=>W*.5+46*Math.sin(y/620+1.3)+14*Math.sin(y/230),CS=y=>125+40*Math.sin(y/500)+16*Math.sin(y/170),CN=y=>W*.16+26*Math.sin(y/360+2),RAILX=W-58,AVX=[54,168,262];
let T0,T1,T2;const HT=new Float32Array(NP),R=new Float32Array(NP),G=new Float32Array(NP),B=new Float32Array(NP),M=new Uint8Array(NP),BL=new Float32Array(NP),E=new Float32Array(NP*3),AL=new Float32Array(NP);
// tiled noise pictures: T0 broad, T1 fine, T2 ridged
function* prep(){if(T0)return;const mk=(c,s,o)=>{const a=new Float32Array(262144);return{a,c,s,o}},L=[mk(6,3,6),mk(56,21,3),mk(9,41,5)];for(let q=0;q<3;q++){const{a,c,s,o}=L[q];for(let y=0;y<512;y++){for(let x=0;x<512;x++){let v;if(q<2)v=nf(x/512*c,y/512*c,c,c,s,o);else{let z=0,am=.5,n=0,X=x/512*c,Y=y/512*c,p=c;for(let i=0;i<o;i++){const e=1-Math.abs(2*nf(X,Y,p,p,s+i*31,1)-1);z+=am*e*e;n+=am;am*=.5;X*=2;Y*=2;p*=2}v=z/n}a[y*512+x]=v}if(y%32==0)yield}
    // stretch to the full 0..1 range
    let a0=9,a1=-9;for(const v of a){if(v<a0)a0=v;if(v>a1)a1=v}for(let i=0;i<a.length;i++)a[i]=(a[i]-a0)/(a1-a0)}T0=L[0].a;T1=L[1].a;T2=L[2].a}
const n1=(T,x,y)=>T[((y|0)&511)*512+((x|0)&511)];
const nb=(T,x,y)=>{const X=fr(x),Y=fr(y),u=x-X,v=y-Y,a=X&511,b=(X+1)&511,c=(Y&511)*512,d=((Y+1)&511)*512,p=T[c+a],q=T[c+b],r=T[d+a],s=T[d+b];return p+(q-p)*u+(r-p)*v+(p-q-r+s)*u*v};
// coordinates are always positive for the fine sampler
const f1=(x,v)=>n1(T1,x*2+4096,v*2+1048576),f0=(x,v,k)=>nb(T0,x*k+700,v*k+90000);
let top=0,vy0=0,IT=[],ci=0;const o={h:0,r:0,g:0,b:0,m:0,a:1};
const set=(c,k=1)=>{o.r=c[0]*k;o.g=c[1]*k;o.b=c[2]*k},mx=(c,k)=>{o.r+=(c[0]-o.r)*k;o.g+=(c[1]-o.g)*k;o.b+=(c[2]-o.b)*k},ml=k=>{o.r*=k;o.g*=k;o.b*=k};
const it=(q,x,v,e)=>{const y=v+top;if(y>=0&&y<GCH)IT.push({k:q,x,y,...e})};
// ---- things put on the ground. x, v = position (v grows downwards), all sizes in game units ----
function px(x0,x1,v0,v1,fn){const a=Math.max(0,fr((x0+12)*S)),b=Math.min(w-1,Math.ceil((x1+12)*S)),c=Math.max(0,fr((v0-vy0)*S)),d=Math.min(h-1,Math.ceil((v1-vy0)*S));for(let j=c;j<=d;j++){const v=(j+.5)/S+vy0;for(let i=a;i<=b;i++)fn((i+.5)/S-12,v,j*w+i)}}
const wr=(i,H,c,k,m=0)=>{HT[i]=H;R[i]=c[0]*k;G[i]=c[1]*k;B[i]=c[2]*k;M[i]=m};
// a block: kind f flat with parapet, g gable, h hip, b barrel vault, s saw-tooth, p plain; a = angle, z = height it stands on
function box(x,v,bw,bh,ht,c,q={}){const a=q.a||0,C=Math.cos(a),Sn=Math.sin(a),R0=(Math.abs(bw*C)+Math.abs(bh*Sn))/2+1,R1=(Math.abs(bw*Sn)+Math.abs(bh*C))/2+1,kd=q.k||'p',z=q.z||0,hw=bw/2,hh=bh/2,lg=bw>=bh,sd=(x*7+v*13)|0,m=q.m||0,tx=q.t||0,al=q.al;
  px(x-R0,x+R0,v-R1,v+R1,(X,Y,i)=>{const dx=X-x,dy=Y-v,u=dx*C+dy*Sn,t=-dx*Sn+dy*C,eu=hw-Math.abs(u),et=hh-Math.abs(t);if(eu<0||et<0)return;const n=f1(X,Y),n2=f1(X*.5+90,Y*.5);let H=ht,k=.86+n*.16+n2*.12,cc=c;const e=Math.min(eu,et);
    if(kd=='f'){if(e<1){H+=1;k*=1.12}else{k*=.92;if(tx==1)k*=.94+.1*n2}}
    else if(kd=='g'){const s=lg?et:eu,L=lg?u:t;H+=s*.62;const rw=((s%1.5)+1.5)%1.5;k*=rw<.4?.84:1;if(((L+(fr(s/1.5)&1)*.9)%1.8+1.8)%1.8<.3)k*=.93;if(s>(lg?hh:hw)-.5)k*=1.2}
    else if(kd=='h'){H+=e*.6;k*=((e%1.5)+1.5)%1.5<.4?.86:1}
    else if(kd=='b'){const s=(lg?t/hh:u/hw),L=lg?u:t;H+=Math.sqrt(Math.max(0,1-s*s))*(lg?hh:hw)*(q.r||.5);if(tx==2)k*=.9+.14*Math.abs(Math.sin(L*1.6));else if(tx==3){k*=((L%4)+4)%4<.5?.7:1}}
    else if(kd=='s'){const s=((u%7)+7)%7;H+=s*.55;if(s>5.6){cc=[150,186,204];k=1.05}}
    if(q.b&&((t%q.b)+q.b)%q.b<.5)k*=.78;
    if(H+z<HT[i]-.4&&!q.fo)return;if(al!=null){R[i]+=(cc[0]*k-R[i])*al;G[i]+=(cc[1]*k-G[i])*al;B[i]+=(cc[2]*k-B[i])*al;HT[i]=H+z;return}wr(i,H+z,cc,k,m)})}
function cyl(x,v,r,ht,c,q={}){const z=q.z||0;px(x-r,x+r,v-r,v+r,(X,Y,i)=>{const d=Math.hypot(X-x,Y-v);if(d>r)return;let H=ht,k=.88+f1(X,Y)*.2;if(q.k=='d')H+=Math.sqrt(1-d*d/(r*r))*r*.6;else if(q.k=='c')H+=(1-d/r)*r*.7;else{if(d>r-.7)H+=.7;if(q.n)k*=((Math.atan2(Y-v,X-x)/TAU*q.n%1)+1)%1<.5?.8:1.06}wr(i,H+z,c,k,q.m||0)})}
// flat paint that leaves the height alone
function pnt(x,v,bw,bh,c,al=1,a=0){const C=Math.cos(a),Sn=Math.sin(a),r=(Math.abs(bw*C)+Math.abs(bh*Sn))/2,s=(Math.abs(bw*Sn)+Math.abs(bh*C))/2;px(x-r,x+r,v-s,v+s,(X,Y,i)=>{const dx=X-x,dy=Y-v;if(Math.abs(dx*C+dy*Sn)>bw/2||Math.abs(-dx*Sn+dy*C)>bh/2)return;const k=al*(.72+.4*f1(X,Y));R[i]+=(c[0]-R[i])*k;G[i]+=(c[1]-G[i])*k;B[i]+=(c[2]-B[i])*k})}
function ring(x,v,r,tw,c,al=.9){px(x-r-1,x+r+1,v-r-1,v+r+1,(X,Y,i)=>{const d=Math.abs(Math.hypot(X-x,Y-v)-r);if(d<tw/2){const k=al*(.75+.35*f1(X,Y));R[i]+=(c[0]-R[i])*k;G[i]+=(c[1]-G[i])*k;B[i]+=(c[2]-B[i])*k}})}
const SEG={0:'abcdef',1:'bc',2:'abged',3:'abgcd',H:'fbgec'};
function dig(ch,x,v,s,c){const L=SEG[ch],P={a:[0,-1,1,.24],g:[0,0,1,.24],d:[0,1,1,.24],f:[-.5,-.5,.24,1.2],b:[.5,-.5,.24,1.2],e:[-.5,.5,.24,1.2],c:[.5,.5,.24,1.2]};for(const q of L){const p=P[q];pnt(x+p[0]*s,v+p[1]*s,p[2]*s+.24*s,p[3]*s,c,.9)}}
// trees: a lumpy crown; k 1 = conifer
function tree(x,v,r,c,k=0){const z=(x*31+v*17)&255;px(x-r*1.2,x+r*1.2,v-r*1.2,v+r*1.2,(X,Y,i)=>{const dx=X-x,dy=Y-v,n=f1(X+z,Y);let d=Math.hypot(dx,dy)/r;if(k){const a=Math.atan2(dy,dx);d*=1.1+.24*Math.cos(a*7+z)}else d*=.9+(n1(T1,X*1.1+z*9+4096,Y*1.1+1048576)-.3)*.55;if(d>1)return;const H=k?r*2.3*(1-d)+.6:r*(.7+1.05*Math.sqrt(1-d*d))+(n-.5)*r*.75;if(H<HT[i])return;const q=(k?.62:.66)+n*.62+(1-d)*.18;wr(i,H,c,q)})}
const GRN=[[62,92,42],[74,104,48],[54,84,44],[84,110,52],[68,90,38]],CONI=[[40,70,44],[46,78,46]];
const rt=(r,x,v,s=1)=>tree(x,v,(2.6+r()*2.4)*s,GRN[r()*5|0]);
const ROOF=[[150,74,52],[166,92,62],[128,58,46],[112,116,126],[142,144,148],[176,150,112],[94,84,78]];
function house(r,x,v,s=1,a=0){const bw=(9+r()*3)*s,bh=(7+r()*2)*s,c=ROOF[r()*7|0];box(x,v,bw,bh,3.2*s,c,{k:r()<.75?'g':'h',a});if(r()<.5)box(x+Math.cos(a)*bw*.22,v+Math.sin(a)*bw*.22-1,1.3,1.3,3.2*s+4,[150,120,104],{});if(r()<.35)box(x+Math.cos(a+1.57)*bh*.6,v+Math.sin(a+1.57)*bh*.6,4,3,2.6,c,{k:'g',a})}
function car(x,v,a,c,L=6.4){box(x,v,L,3.2,1.1,c,{a});box(x-Math.cos(a)*.4,v-Math.sin(a)*.4,L*.52,2.7,1.9,[34,44,56],{a,m:2});box(x-Math.cos(a)*.4,v-Math.sin(a)*.4,L*.32,2.5,2.2,c,{a})}
const CARC=[[196,60,48],[58,98,176],[214,216,220],[40,42,48],[206,150,62],[120,126,134]];

// ===== stage 1: farmland and the air base =====
const FR={};function rows(c){if(FR[c])return FR[c];const r=rng(c*7919+4401),L=[];let y=0;while(y<GCH){let hh=48+r()*50;if(GCH-y-hh<40)hh=GCH-y;const cs=[];let x=-60-r()*40;while(x<W+60){const cw=38+r()*78;cs.push({x0:x,x1:x+cw,k:r(),q:r(),d:r(),e:r(),f:r()});x+=cw}L.push({y0:y,y1:y+hh,cs,e:r()});y+=hh}
  const sd=r()<.6?1+(r()*(L.length-1)|0):0;return FR[c]={L,sy:sd?L[sd].y0:-1,ss:r()<.5?-1:1,pond:r()<.4?[W*.55+r()*W*.35,40+r()*(GCH-80),13+r()*12,9+r()*7]:null,farm:[0,1].map(()=>r()<.62?[24+r()*(GCH-48),r()<.5?-1:1,30+r()*22]:null)}}
const CROP=[[86,116,52],[100,124,56],[74,106,50],[112,126,60],[92,112,46]];
function farmG(x,v){const wy=-v,n0=f0(x,v,.5),n=f1(x,v),wx=x+(f0(x,v,.9)-.5)*13,wv=v+(f0(x+300,v,.9)-.5)*13,c=Math.ceil(-wv/GCH)-1,yl=wv+(c+1)*GCH,F=rows(c);let rw=F.L[0];for(const q of F.L)if(yl>=q.y0)rw=q;let f=rw.cs[0];for(const q of rw.cs)if(wx>=q.x0)f=q;
  const u=wx-f.x0,t=yl-rw.y0,cw=f.x1-f.x0,ch=rw.y1-rw.y0,eR=Math.min(u,cw-u),eB=Math.min(t,ch-t),e=Math.min(eR,eB),L=f.d<.5?u:t,k=f.k;o.m=0;o.h=0;
  if(k<.15){const s=Math.sin(L*TAU/3.1);set([116,92,66],.8+n*.22+n0*.2);o.h=s*.26}
  else if(k<.3){set([158,138,88],.76+n*.28+n0*.18);o.h=.6+n*.5;const q=((L%15)+15)%15;if(q<.9||(q>3&&q<3.9)){ml(.82);o.h=.35}}
  else if(k<.52){const s=Math.sin(L*TAU/3.6);set([108,88,58],.85+n*.2);const g=sm(-.35,.35,s+(n-.5)*.9);mx(CROP[f.q*5|0],g);ml(.84+n*.26);o.h=g*(.6+n*.4)}
  else if(k<.62){const q=((L%13)+13)%13<6.5;set(CROP[f.q*5|0],(q?.98:.84)+n*.2);o.h=n*.35}
  else if(k<.7){set([84,104,50],.8+n*.3+n0*.2);o.h=n*.3}// orchard floor
  else if(k<.78){set([92,120,116],.7+n0*.25);o.m=1;const a=((u%3.6)+3.6)%3.6,b=((t%3)+3)%3;if(a<1.1&&b<1.4){set([112,146,64],.8+n*.4);o.m=0;o.h=.5}if(e<3){set([110,112,66],.8+n*.3);o.m=0;o.h=.7}}
  else if(k<.83&&cw>40){set([136,126,102],.8+n*.25)}
  else{set([98,122,58],.7+n*.22+n0*.4);mx([134,128,76],sm(.55,.8,f0(x+80,v,2))*.55);o.h=n*.4}
  if(e<1.7){set([92,104,54],.75+n*.35);o.h=.3+n*.4;const hd=eR<eB?(u<cw/2?h2(fr(f.x0)&255,fr(rw.y0)&255,5):f.e):(t<ch/2?h2(fr(rw.y0)&255,c&255,9):rw.e);if(hd<.34){const l=nb(T1,x*.8+4096,v*.8+90000);set([54,78,38],.62+n*.6);o.h=1.6+l*3*(1-e/2.4)}}
  if(F.pond){const[a,b,rx,ry]=F.pond,d=Math.hypot((wx-a)/rx,(yl-b)/ry);if(d<1.28){if(d<1){set([52,92,104],.75+n0*.3);mx([98,112,84],sm(.7,1,d)*.6);o.m=1;o.h=-1}else{set([104,100,62],.75+n*.4);o.h=.3+n*(d<1.12?1.8:.4)}}}
  // canal
  {const s=(CN(wy+2)-CN(wy-2))/4,d=Math.abs(x-CN(wy))/Math.sqrt(1+s*s);if(d<6.4){if(d<3.5){set([58,104,122],.72+n0*.35);o.m=1;o.h=-1.4}else if(d<4.7){set([150,146,132],.8+n*.25);o.h=.5}else{set([98,110,60],.75+n*.4);o.h=.2}}}
  for(const g of F.farm)if(g){const X=RX((c+1)*GCH-g[0])+g[1]*g[2],d=Math.max(Math.abs(x-X)/19,Math.abs(yl-g[0])/15);if(d<1+(n0-.5)*.4){set([138,118,84],.75+n*.3);o.h=0;o.m=0}}
  // lanes: the main road and side roads
  {let d=99;if(F.sy>=0){const yb=v+(c+1)*GCH-F.sy,X=RX((c+1)*GCH-F.sy);if((x-X)*F.ss>-2)d=Math.abs(yb)+1.6}
   const s=(RX(wy+2)-RX(wy-2))/4,dm=(x-RX(wy))/Math.sqrt(1+s*s),am=Math.abs(dm);
   if(d<6.2&&am>5){if(d<4.4){set([154,136,100],.76+n*.26);o.h=0;if(Math.abs(d-3.2)<.6)ml(.86)}else{set([112,110,68],.75+n*.35);o.h=.2}o.m=0}
   if(am<8.6){o.m=0;if(am<6){set([128,122,112],.8+n*.14+n0*.12);o.h=.1;if(Math.abs(am-5.3)<.3)mx([226,222,204],.6);if(am<.36&&((v%11)+11)%11<5.5)mx([232,222,180],.75);if(Math.abs(am-2.7)<.8)ml(.92);if(n0>.62)ml(.92)}else{set([130,116,82],.75+n*.35);o.h=.15+n*.3}}}
  if(wy<410)baseG(x,v,wy,n,n0)}
function baseG(x,v,wy,n,n0){const ax=Math.abs(x-W/2);o.m=0;if(wy>402){if(Math.abs(wy-403)<.8){set([70,74,66]);o.h=2.2*(((x%6)+6)%6<.7?1.3:.35)}return}
  o.h=0;set([92,108,60],.72+n*.3+n0*.3);mx([134,122,80],sm(.55,.75,f0(x+40,v,2.4))*.5);o.h=n*.3;
  const apron=wy<340,tw=x>W/2+52&&x<W/2+68&&wy<370,cn=ax<74&&x>W/2&&[30,190,330].some(q=>Math.abs(wy-q)<8);
  if(apron||tw||cn){const sx=20,X=x+12,a=((X%sx)+sx)%sx,b=((wy%sx)+sx)%sx,id=h2(fr(X/sx)&255,fr(wy/sx)&255,3);set([146,146,136],.74+n*.12+id*.14+n0*.12);const j=Math.min(a,sx-a,b,sx-b);if(j<.5){ml(.72);o.h=-.2;if(n>.62)mx([96,110,58],.8)}const st=f0(x+500,v,3);if(st>.68)ml(1-(st-.68)*1.4);if(tw||cn)ml(.82)}
  if(ax<30&&wy<392){if(ax<27){set([74,76,80],.82+n*.16+n0*.14);o.h=.12;const rb=nb(T1,x*1.6+4096,v*.12+9000);ml(1-sm(.5,.8,rb)*.4*sm(22,6,ax));if(((wy%46)+46)%46<.5)ml(.8);const wh=[232,232,224];if(ax>23&&ax<25)mx(wh,.85);if(ax<1.4&&((wy%34)+34)%34<17&&wy<320)mx(wh,.88);if(wy>358&&wy<382&&ax>3&&ax<23&&(ax-3)%5.2<3.4)mx(wh,.88);if(ax>10&&ax<16&&((wy>276&&wy<290)||(wy>236&&wy<250)))mx(wh,.85)}else{set([120,118,106],.8+n*.2);o.h=.1}}
  const ye=[236,190,84];if(Math.abs(x-(W/2+60))<.6&&wy<370)mx(ye,.85);for(const q of[30,190,330])if(Math.abs(wy-q)<.6&&x>W/2+30&&x<W/2+60)mx(ye,.8);
  for(const q of[70,160,250]){const a=Math.abs(x-42)-36,b=Math.abs(wy-q+1)-33,d=Math.max(a,b);if(Math.abs(d)<.6)mx(ye,.7)}}
function farmS(c){const F=rows(c),r=rng(c*5381+77),v0=-(c+1)*GCH,free=(x,v)=>{const wy=-v;return wy>414&&Math.abs(x-RX(wy))>10&&Math.abs(x-CN(wy))>8};
  for(const q of F.L)for(const f of q.cs){const cx=(f.x0+f.x1)/2,cy=v0+(q.y0+q.y1)/2,cw=f.x1-f.x0,ch=q.y1-q.y0;if(-cy<430)continue;
    if(f.k>=.62&&f.k<.7)for(let x=f.x0+7;x<f.x1-5;x+=8.5)for(let y=q.y0+7;y<q.y1-5;y+=8.5){if(free(x,v0+y))tree(x+(r()-.5),v0+y+(r()-.5),2.9+r()*.5,[72,100,44])}
    else if(f.k>=.78&&f.k<.83&&cw>40){const nn=Math.max(1,(cw-10)/13|0);for(let i=0;i<nn;i++){const x=f.x0+11+i*13;if(free(x,cy)&&free(x-6,cy)&&free(x+6,cy)&&!(F.sy>=0&&Math.abs(q.y0-F.sy)<1))box(x,cy,10.4,ch-15,1.4,[206,222,226],{k:'b',r:.55,t:3,m:2})}}
    else if(f.k>=.2&&f.k<.3)for(let i=0;i<6;i++){const x=f.x0+8+r()*(cw-16),y=v0+q.y0+8+r()*(ch-16);if(free(x,y))box(x,y,4.2,3,1.4,[206,176,98],{k:'b',r:.9,a:f.d<.5?1.57:0})}
    else if(f.k>.83&&f.q<.5)for(let i=0;i<5;i++){const x=f.x0+8+r()*(cw-16),y=v0+q.y0+8+r()*(ch-16);if(free(x,y))rt(r,x,y,1.15)}}
  // farmsteads
  F.farm.forEach((g,i)=>{if(!g)return;const v=v0+g[0],X=RX(-v)+g[1]*g[2];if(-v<440)return;box(X-7,v-3,13,10,4.4,[150,58,46],{k:'g'});house(r,X+8,v-4,1);cyl(X-14.5,v+7,3.1,8,[190,194,196],{k:'d',m:3});if(r()<.7)cyl(X-14.5,v,3.1,8,[182,188,192],{k:'d',m:3});box(X+4,v+8,12,5,2.2,[122,106,84],{k:'g'});for(let q=0;q<4;q++)box(X-6+q*3.2,v+7,2.6,2.6,1.6,[206,176,98],{k:'b',r:.8});for(let q=0;q<5;q++)rt(r,X+(r()-.5)*44,v+(r()<.5?-15:15)+r()*4)});
  if(F.sy>=0){const v=v0+F.sy,X=CN(-v);if((X-RX(-v))*F.ss>0&&-v>414){box(X,v,15,9.4,1,[152,148,136],{k:'f'})}}
  // copses, roadside trees, poles
  for(let i=0;i<5;i++){const x=r()*W,v=v0+r()*GCH,n=3+(r()*6|0);if(!free(x,v))continue;for(let q=0;q<n;q++){const X=x+(r()-.5)*22,Y=v+(r()-.5)*18;if(free(X,Y))r()<.3?tree(X,Y,3+r()*2,CONI[r()*2|0],1):rt(r,X,Y,1.2)}}
  for(let y=10+r()*20;y<GCH;y+=26+r()*30){const v=v0+y,s=r()<.5?-1:1;if(-v>420)rt(r,RX(-v)+s*13,v)}
  for(let y=0;y<GCH;y+=GCH/6){const v=v0+y,x=RX(-v)+18;if(-v>420){box(x,v,1,1,9,[92,74,54]);box(x,v,5,.8,8.4,[92,74,54])}}
  if(c<=1&&c>=-2)baseS()}
function baseS(){const Y=wy=>-wy,wh=[236,236,228];dig(2,W/2-5.4,Y(332),6.6,wh);dig(2,W/2+5.4,Y(332),6.6,wh);
  [[70,1],[160,2],[250,3]].forEach(([wy,n])=>{box(40,Y(wy),62,50,5,[150,158,156],{k:'b',r:.34,t:2,m:3});box(40,Y(wy),4,50,5+10.6,[108,114,114],{});box(73,Y(wy),4,38,7,[88,94,96],{k:'p',b:6});pnt(26,Y(wy),13,17,[60,66,68],.55);dig(n,26,Y(wy),5,[240,240,232]);it('l',74,Y(wy+22),{c:[255,90,110],per:22,p:wy,r:1.2})});
  box(W-40,Y(300),30,30,5,[142,142,132],{k:'f'});box(W-40,Y(300),17,17,13,[96,176,204],{m:2,k:'f'});box(W-40,Y(300),12,12,15,[176,180,176],{});cyl(W-40,Y(300),2,20,[210,80,70]);it('l',W-40,Y(302),{c:[255,90,110],per:18,p:0,r:1.6});
  for(const[wy,x]of[[90,W-34],[180,W-38]]){box(x,Y(wy),34,24,5,[132,136,126],{k:'f',t:1});box(x-8,Y(wy)-4,7,5,7,[164,168,168],{b:1.2});box(x+7,Y(wy)+4,5,5,6.6,[164,168,168],{b:1.2});for(let i=0;i<3;i++)box(x-10+i*8,Y(wy)+7,5,3,5.6,[60,84,110],{m:2})}
  ring(W-40,Y(240),12,1.4,wh);dig('H',W-40,Y(240),4.4,wh);for(let i=0;i<3;i++)cyl(W-52+i*13,Y(130),5,5,[214,216,210],{m:3});for(let i=0;i<3;i++)car(W-54+i*9,Y(206),1.57,[96,104,72]);car(90,Y(208),0,[96,104,72],8);
  box(W-14,Y(362),1,1,9,[90,90,84]);box(W-10,Y(362),7,2.2,8,[232,130,62],{});
  for(let wy=-20;wy<390;wy+=30)for(const s of[-26,26])it('l',W/2+s,Y(wy),{c:[255,240,190],per:30,p:wy*.3,r:1.1});for(let wy=-20;wy<370;wy+=40)it('l',W/2+52,Y(wy),{c:[120,200,255],per:40,p:wy,r:1})}

// ===== stage 2: the great river through the forest =====
const FO={};function fo2(c){if(FO[c])return FO[c];const r=rng(c*6151+903);return FO[c]={br:r()<.5?40+r()*(GCH-80):-1,st:r()<.45?[30+r()*(GCH-60),r()<.5?-1:1]:null,hut:r()<.5?[30+r()*(GCH-60),r()<.5?-1:1,112+r()*26]:null,sd:r()*99}}
const CAN=[[58,86,40],[70,98,44],[48,76,38],[82,108,48],[62,92,48],[94,106,46],[52,82,34]];
function forG(x,v){const wy=-v,c=Math.ceil(wy/GCH)-1,F=fo2(c),yl=v+(c+1)*GCH,n0=f0(x,v,.6),n=f1(x,v),dx=x-RV(wy),ad=Math.abs(dx),sh=82+(f0(x+90,v,1.4)-.5)*13,d=ad-sh;o.m=0;o.h=0;
  let road=99;if(F.br>=0)road=Math.abs(yl-F.br);
  let st=99;if(F.st&&dx*F.st[1]>60){const q=(ad-80)/100;st=Math.abs(yl-F.st[0]-Math.sin(q*4+F.sd)*16*q)}
  if(d<0||st<3.2){let dp=st<3.2&&d>=0?(3.2-st)*2.4:-d;const bar=nb(T0,dx*.9+300,v*.36+F.sd*0+9000);const is=(bar-.74-sm(26,64,ad)*.3)*60;if(is>1.6){set([190,172,126],.74+n*.26);o.h=Math.min(1.4,is*.22);if(is>5.5){mx([92,112,54],.85);ml(.8+n*.4);o.h+=n*2.6}return}
    dp=Math.min(dp,is>0?3:99);set([146,140,98],.8+n*.1);mx([82,122,104],sm(0,7,dp));mx([44,92,102],sm(5,22,dp));mx([26,66,88],sm(20,64,dp));o.m=1;o.h=-1.2;
    const fl=nb(T1,dx*.55+4096,v*.075+7000),f2=nb(T0,dx*2.2+300,v*.5+7000);ml(.86+fl*.2+f2*.14);if(fl>.7)mx([150,186,186],(fl-.7)*1.1);if(dp<1.6)mx([206,214,196],.42*(n>.4?1:.3));return}
  if(st<6.5){set([150,136,96],.75+n*.35);o.h=.2;return}
  if(road<9){set([98,108,58],.7+n*.45);o.h=n*.6;if(road<5){set([148,132,98],.76+n*.28);o.h=.1;if(Math.abs(road-2.2)<.7)ml(.86)}return}
  if(d<9){const q=d+(n0-.5)*5;if(q<5.4){set([204,186,138],.72+n*.22);mx([138,120,84],sm(2.4,0,q)*.8);o.h=.2+q*.16;const rk=nb(T1,x*.45+4096,v*.45+900);if(rk>.73){set([130,126,116],.7+n*.5);o.h=.8+(rk-.73)*16}}else{set([106,118,62],.68+n*.45);o.h=.8+n*1.6}return}
  let cl2=f0(x+640,v,1.1);if(F.hut){const X=RV((c+1)*GCH-F.hut[0])+F.hut[1]*F.hut[2],q=Math.hypot(x-X,yl-F.hut[0]);cl2=Math.max(cl2,.95-q*.0125)}
  if(cl2>.7){set([112,122,62],.66+n*.34+n0*.2);mx([146,132,84],sm(.45,.75,f0(x+20,v,3))*.6);o.h=n*.7+(n>.74?1.4:0);return}
  // canopy: big crowns, small crowns between them
  vor(x+60,v+240000,10.5,7,.95);const a=V.a,id=V.id,i2=V.i2,vx=V.dx,vy=V.dy;let H,cc=CAN[i2*6.99|0],k;
  if(id>.68){const an=Math.atan2(vy,vx),q=a*(1.28+.2*Math.cos(an*7+id*40));H=6+id*3+9*(1-q*1.35);cc=CONI[i2>.5?1:0];k=.62+n*.5+Math.max(0,1-q*1.6)*.3}
  else{const q=a*1.38;H=4.4+id*5+6.4*Math.sqrt(Math.max(0,1-q*q))+(n-.5)*2.6;k=.62+n*.62}
  if(H<8.4){vor(x+31,v+240055,6,19,.95);const q=V.a*1.4,H2=3.4+V.id*2.6+4*Math.sqrt(Math.max(0,1-q*q))+(n-.5)*2;if(H2>H){H=H2;cc=CAN[V.i2*6.99|0];k=.6+n*.6}}
  if(i2>.985)cc=[136,104,50];else if(i2>.955)cc=[112,112,52];o.h=Math.max(.4,H);set(cc,k*(.86+n0*.3));if(d<14)o.h*=.7}
function forS(c){const F=fo2(c),r=rng(c*911+5),v0=-(c+1)*GCH;
  if(F.br>=0){const v=v0+F.br,X=RV(-v);for(let k=-60;k<=60;k+=30)box(X+k,v,5,17,2.4,[128,126,118],{});box(X,v,184,11,5,[134,130,122],{});for(const s of[-5.4,5.4]){box(X,v+s,184,1.2,8.4,[128,82,62],{m:0});for(let k=-88;k<=88;k+=11)box(X+k,v+s,1.6,1.8,9.4,[150,98,72],{})}for(let k=-85;k<90;k+=11)pnt(X+k,v,5,.8,[236,214,150],.8);for(let k=-77;k<=77;k+=22)box(X+k,v,1.1,10.6,9.4,[128,82,62],{});for(const s of[-1,1])it('l',X+s*90,v,{c:[255,90,110],per:24,p:s*10,r:1.4})}
  if(F.hut){const v=v0+F.hut[0],X=RV(-v)+F.hut[1]*F.hut[2];house(r,X-7,v-3,.95,.3);house(r,X+7,v+3,.9,-.5);for(let i=0;i<5;i++)box(X-3+i*2.2,v+9,1.8,5,1,[126,92,60],{k:'b',r:.5});it('m',X-5,v-5,{p:r()*99,per:50})}
  for(let i=0;i<5;i++){const v=v0+r()*GCH,X=RV(-v)+(r()-.5)*128,s=2.2+r()*2.6;for(let q=0;q<3;q++){const x=X+(r()-.5)*7,y=v+(r()-.5)*5;px(x-s*2,x+s*2,y-s*2,y+s*2.4,(a,b,j)=>{const n=f1(a,b),d=Math.hypot(a-x,(b-y)*1.2)/s*(1.2-n*.5);if(d<1)wr(j,2.6*(1-d*d)+n,[116,114,106],.6+n*.5);else if(d<1.9&&M[j]==1){const f=(1.9-d)*.5*(b>y?1.3:.5)*(n>.36?1:.3);R[j]+=(224-R[j])*f;G[j]+=(236-G[j])*f;B[j]+=(236-B[j])*f}})}}
  for(let i=0;i<9;i++){const v=v0+r()*GCH;it('s',RV(-v)+(r()-.5)*130,v,{p:r()*99,per:14+r()*16})}}

// ===== stage 3: beach, harbour town and the strait =====
const CO={};function co3(c){if(CO[c])return CO[c];const r=rng(c*7369+311);return CO[c]={pier:r()<.6?46+r()*(GCH-92):-1,mole:r()<.45?40+r()*(GCH-80):-1,isl:[0,1].map(()=>r()<.6?[222+r()*120,26+r()*(GCH-52),7+r()*11,5+r()*7,r()*3]:null),park:r()<.5?r()*6|0:-1}}
function coaG(x,v){const wy=-v,c=Math.ceil(wy/GCH)-1,F=co3(c),yl=v+(c+1)*GCH,n0=f0(x,v,.6),n=f1(x,v),s=x-CS(wy)+(f0(x+60,v,1.6)-.5)*7;o.m=0;o.h=0;
  let isl=9;for(const q of F.isl)if(q){const C=Math.cos(q[4]),Sn=Math.sin(q[4]),a=x-q[0],b=yl-q[1];isl=Math.min(isl,Math.hypot((a*C+b*Sn)/q[2],(-a*Sn+b*C)/q[3])*(.72+f0(x+33,v,4)*.56))}
  if(isl<1){set([134,126,110],.62+n*.55);o.h=1+(1-isl)*5+n*1.6;if(isl<.62){set([82,104,50],.62+n*.6);o.h+=n*2}return}
  if(s>10){let d=s-10;if(isl<2.6)d=Math.min(d,(isl-1)*26);const rf=f0(x+200,v,1.5);set([170,176,136],.9);mx([92,172,164],sm(0,9,d));mx([42,126,146],sm(6,34,d));mx([22,78,118],sm(26,92,d));mx([15,54,96],sm(80,190,d));if(d>8)mx([20,66,84],sm(.62,.76,rf)*.5*sm(150,40,d));
    const wx=x+(f0(x,v,1.2)-.5)*30,sw=nb(T1,wx*.42+4096+s*.1,v*.2+9000),fi=nb(T1,x*.9+4096,v*.62+40000);ml(.86+sw*.2+fi*.1);const ca=nb(T2,x*3.2+60+fi*8,v*3.2+90000+fi*8);if(d<46)mx([206,240,222],Math.pow(ca,3)*.5*sm(46,8,d)*sm(0,5,d));
    // surf
    const fw=(f0(x+400,v,3)-.5)*9,a1=Math.exp(-Math.pow((d-1.4)/1.5,2)),a2=Math.exp(-Math.pow((d-9-fw)/1.1,2))*.75,a3=Math.exp(-Math.pow((d-19-fw*1.5)/1,2))*.42;mx([242,248,246],cl((a1+a2+a3)*(.35+n*1.1),0,.9));if(d>50&&fi>.72&&sw>.5)mx([214,232,238],(fi-.72)*2.2);o.m=1;o.h=-1;return}
  if(s>-8){set([216,196,146],.76+n*.16+n0*.1);mx([150,128,90],sm(5,10,s)*.75);o.h=.4+(n0-.5)*.5+n*.2;if(s<-4)mx([128,128,74],(n>.5?.7:.2));return}
  set([104,122,64],.68+n*.34+n0*.2);o.h=n*.4;const st=GCH/6,q=((yl%st)+st)%st,ds=Math.min(q,st-q),pr=Math.abs(s+14.5),av=Math.abs(x-34);
  if(pr<3.6){set([176,164,142],.82+n*.16);o.h=.3;return}
  if(s<-18&&(ds<2.8||av<2.8)){set([104,104,106],.82+n*.14);o.h=0;if(Math.min(ds,av)<.3&&((x+yl)%7+7)%7<3.6)mx([226,220,196],.7);return}
  if(s<-18&&(ds<4||av<4)){set([162,158,148],.84+n*.14);o.h=.35;return}
  const lot=((x%15.5)+15.5)%15.5;if(s<-20&&Math.abs(lot-1)<.45){set([70,92,44],.7+n*.5);o.h=1.4+n}else if(n0>.6)mx([150,140,98],.4)}
function coaS(c){const F=co3(c),r=rng(c*433+19),v0=-(c+1)*GCH,st=GCH/6;
  for(let b=0;b<6;b++)for(const side of[0,1])for(let i=-2;i<9;i++){const x=1+i*15.5+7.7,v=v0+b*st+(side?st*.71:st*.29);if(CS(-v)-x<30||Math.abs(x-34)<9.5||x>200)continue;const q=r();if(b==F.park){if(q<.8)rt(r,x+(r()-.5)*8,v+(r()-.5)*9,1.2);continue}
    if(q<.8){house(r,x,v,.98,r()<.8?0:1.57);if(r()<.24){box(x+4.6,v+(side?6.6:-6.6),4.4,2.6,.4,[92,190,206],{m:2})}else if(r()<.6)rt(r,x+5,v+(side?6.4:-6.4),.8)}
    else if(q<.9){box(x,v,12,12,6,[170,166,156],{k:'f',t:1});box(x-2,v-2,4,3,7.6,[196,198,198],{b:1});box(x+3,v+3,3,3,7.4,[196,198,198],{})}
    else for(let k=0;k<3;k++)rt(r,x+(r()-.5)*10,v+(r()-.5)*10)}
  for(let b=0;b<6;b++)if(r()<.7){const v=v0+b*st+(r()<.5?-1.4:1.4),x=-6+r()*(CS(-v)-30);car(x,v,0,CARC[r()*6|0],5.6)}
  for(let y=6;y<GCH;y+=13){const v=v0+y;palm(CS(-v)-9.4,v,3.2,r)}
  for(let i=0;i<5;i++){const v=v0+r()*GCH,x=CS(-v)+(r()-.5)*4;cyl(x,v,1.9,2.2,[[214,84,70],[72,132,190],[226,196,110]][r()*3|0],{k:'c',n:3})}
  if(F.pier>=0){const v=v0+F.pier,X=CS(-v);for(let k=0;k<6;k++)box(X+6+k*10,v,3,17,1,[92,92,88]);box(X+24,v,68,14,2.6,[158,156,148],{k:'p',b:0});const CC=[[178,72,58],[62,104,164],[198,146,70],[66,130,94],[140,142,150]];for(let k=0;k<5;k++)for(const s of[-3.4,1.4])if(r()<.85)box(X+2+k*9.4,v+s,8.4,3.8,2.6+3*(1+(r()*2|0)),CC[r()*5|0],{b:0,k:'p'});
    // gantry crane
    for(const s of[-6,6])box(X+48,v+s,9,1.4,14,[214,150,62]);box(X+48,v,2.4,13,15,[226,164,72]);box(X+53,v,18,2,16,[226,164,72]);it('l',X+61,v,{c:[120,255,160],per:26,p:0,r:1.5})}
  if(F.mole>=0&&Math.abs(F.mole-F.pier)>42){const v=v0+F.mole,X=CS(-v);for(let i=0;i<46;i++){const u=i/45,x=X+6+u*66,y=v+Math.sin(u*2.4)*16;for(let k=0;k<3;k++){const a=x+(r()-.5)*5,b=y+(r()-.5)*7,q=1.4+r()*1.4;cyl(a,b,q,1+r()*2.2,[150,148,140],{k:'d'})}if(i%2==0)box(x,y,4.4,3.4,3,[176,172,160])}
    const lx=X+72,ly=v+Math.sin(2.4)*16;cyl(lx,ly,5.4,3.6,[176,172,160]);cyl(lx,ly,3.2,9,[240,240,236]);cyl(lx,ly,2.6,12,[206,70,62]);cyl(lx,ly,1.7,15,[240,240,236],{k:'d'});it('l',lx,ly,{c:[255,250,200],per:34,p:0,r:2.4})}
  if(r()<.6){const x=CS(-v0)+70+r()*60,v=v0+40+r()*(GCH-80);cyl(x,v,1.8,3,[220,176,60],{k:'c'});it('l',x,v-1,{c:[255,209,102],per:20,p:r()*99,r:1.2})}
  for(let i=0;i<10;i++)it('s',180+r()*190,v0+r()*GCH,{p:r()*99,per:12+r()*18})}
function palm(x,v,r0,r){px(x-r0*1.2,x+r0*1.2,v-r0*1.2,v+r0*1.2,(X,Y,i)=>{const dx=X-x,dy=Y-v,d=Math.hypot(dx,dy)/r0,a=Math.atan2(dy,dx),q=Math.abs(Math.sin(a*3.5+x));if(d>1||q<d*.72)return;wr(i,5.4-d*2+q,[84,116,56],.7+f1(X,Y)*.5)})}

// ===== stage 4: the city =====
const CI={};function ci4(c){if(CI[c])return CI[c];const r=rng(c*4637+59),L=[];let y=0;while(y<GCH){let hh=62+r()*38;if(GCH-y-hh<56)hh=GCH-y;L.push([y,hh]);y+=hh}return CI[c]={L,ind:r()<.28,sta:r()<.35?40+r()*(GCH-110):-1}}
const COL=[[-16,AVX[0]-9],[AVX[0]+9,AVX[1]-9],[AVX[1]+9,AVX[2]-9],[AVX[2]+9,RAILX-15],[RAILX+15,W+16]];
function citG(x,v){const wy=-v,c=Math.ceil(wy/GCH)-1,F=ci4(c),yl=v+(c+1)*GCH,n=f1(x,v),n0=f0(x,v,.8);o.m=0;o.h=0;let dr=99,y0=0;for(const q of F.L){const d=yl-q[0];if(Math.abs(d)<Math.abs(dr)){dr=d;y0=q[0]}}{const d=yl-GCH;if(Math.abs(d)<Math.abs(dr))dr=d}
  const rx=Math.abs(x-RAILX);if(rx<15){set([112,104,94],.66+n*.5);o.h=.3+n*.5;const sl=((v%5.2)+5.2)%5.2;if(rx<11&&sl<2.2){set([92,78,66],.75+n*.3);o.h=1}for(const a of[-9,-4.6,4.6,9])if(Math.abs(x-RAILX-a)<.6&&0){}
    if(Math.abs(rx-5.2)<.65){set([176,182,190],.9+n*.2);o.h=1.7;o.m=3}if(rx>13.6){set([138,136,130],.8+n*.2);o.h=2.6}return}
  let av=99;for(const a of AVX){const d=x-a;if(Math.abs(d)<Math.abs(av))av=d}const aa=Math.abs(av),ad=Math.abs(dr);const road=aa<9,rh=ad<5.4&&x<RAILX-13;
  if(road||rh){set([74,76,82],.84+n*.16+n0*.1);o.h=0;const wh=[222,218,200];if(road&&!(ad<9.6)){if(aa<.5&&((v%12)+12)%12<6)mx(wh,.75);if(Math.abs(aa-8)<.3)mx(wh,.5);if(Math.abs(aa-4)<1)ml(.92)}if(rh&&!road&&aa>12.6){if(ad<.4&&((x%9)+9)%9<4.6)mx([230,200,120],.7)}
    // crossings
    if(road&&ad>6.2&&ad<9.4&&((x*2%5)+5)%5<2.5)mx(wh,.72);if(rh&&aa>9.4&&aa<12.4&&((yl*2%5)+5)%5<2.5)mx(wh,.72);const pt=f0(x+700,v,3);if(pt>.7)ml(.86);return}
  if(aa<11.6||(ad<7.6&&x<RAILX-13)){set([150,148,146],.8+n*.16);if(((x%3)+3)%3<.3||((v%3)+3)%3<.3)ml(.9);o.h=.4;return}
  set([116,116,118],.76+n*.2);o.h=.4}
const RC=[[116,120,128],[134,136,142],[102,106,114],[146,138,128],[122,112,104],[138,146,154],[152,140,120],[110,118,126],[130,96,84]];
function roofT(r,x,v,bw,bh,z){const q=r(),L=x-bw/2,Tp=v-bh/2;
  if(q<.16&&bw>16&&bh>16){const nx=(bw-5)/7|0,ny=(bh-5)/6|0;for(let i=0;i<nx;i++)for(let j=0;j<ny;j++)box(L+6+i*7,Tp+5.5+j*6,6,4.4,z+.9,[44,74,128],{m:2,b:1.5})}
  else if(q<.2&&bw>19&&bh>19){const R1=Math.min(bw,bh)/2-3;cyl(x,v,R1,z+1.4,[108,112,118]);ring(x,v,R1-1.6,1.2,[240,196,96]);dig('H',x,v,3.6,[240,240,232]);return}
  else if(q<.36){pnt(x,v,bw-4,bh-4,[88,112,58],.95);for(let k=0;k<(bw*bh/50|0);k++)tree2(L+3.4+r()*(bw-6.8),Tp+3.4+r()*(bh-6.8),1.9+r()*1,z)}
  else if(q<.42&&bw>14&&bh>14){pnt(x,v,bw-5,bh-5,[190,170,136],.8);box(x,v,bw*.5,bh*.4,z+.3,[86,184,206],{m:2})}
  else{const nn=2+(r()*4|0);for(let k=0;k<nn;k++){const X=L+3.6+r()*(bw-7.2),Y=Tp+3.6+r()*(bh-7.2),s=r();if(s<.5)box(X,Y,4.6,3.4,z+2,[172,176,180],{b:1.1});else if(s<.75)cyl(X,Y,1.8,z+2.2,[156,160,166],{n:6});else box(X,Y,1.6,1.6,z+2.6,[190,192,194])}if(r()<.4)box(L+bw*.7,v,1.1,bh-5,z+1,[170,150,120]);if(r()<.28&&bw>14){const X=L+bw*.3,Y=Tp+bh*.3;cyl(X,Y,3,z+5,[146,104,74],{k:'c'})}if(r()<.4)box(L+bw-5,Tp+bh-5,5.4,5,z+3.2,[150,148,144],{k:'f'})}}
function tree2(x,v,r,z){px(x-r,x+r,v-r,v+r,(X,Y,i)=>{const n=f1(X,Y),d=Math.hypot(X-x,Y-v)/r*(1.2-n*.4);if(d<1)wr(i,z+r*(.4+Math.sqrt(1-d*d)),[68,98,46],.62+n*.6)})}
function citS(c){const F=ci4(c),r=rng(c*7919+25*104729+13),v0=-(c+1)*GCH;
  for(const[y0,hh]of F.L)COL.forEach(([x0,x1],ci2)=>{const Lx=x0+(ci2?3:0),Rx=x1-(ci2<3?3:0);if(Rx-Lx<10)return;const v=v0+y0+hh/2,ih=hh-17;if(r()<.09){pnt((Lx+Rx)/2,v,Rx-Lx,ih,[96,118,60],1);pnt((Lx+Rx)/2,v,Rx-Lx,3,[176,160,124],.9);for(let k=0;k<(Rx-Lx)*ih/90;k++){const y=v+(r()-.5)*ih;if(Math.abs(y-v)>4)rt(r,Lx+3+r()*(Rx-Lx-6),y)}return}
    let x=Lx;while(x<Rx-7){let bw=17+r()*28;if(Rx-x-bw<12)bw=Rx-x;const two=ih>44&&r()<.6?1:0;for(let p=0;p<=two;p++){const bh=two?ih/2-.8:ih,Y=two?v+(p?1:-1)*(ih/4+.4):v,X=x+bw/2,ww=bw-1.2;
        if(F.ind&&r()<.6){if(r()<.5)box(X,Y,ww,bh,6,[128,132,136],{k:'s'});else{box(X,Y,ww,bh,5,[120,126,124],{k:'b',r:.3,t:2})}if(r()<.3){const a=X+ww/2-4,b=Y-bh/2+4;cyl(a,b,2.4,19,[170,120,104]);it('m',a,b,{p:r()*99,per:50})}continue}
        const tall=r()<.3,H=tall?12+r()*6:5+r()*5,cc=RC[r()*9|0];box(X,Y,ww,bh,H,cc,{k:'f',t:1});if(tall&&ww>17&&bh>17){const H2=H+4+r()*3,a=ww-7,b=bh-7;box(X,Y,a,b,H2,cc.map(q=>q*1.08),{k:'f'});roofT(r,X,Y,a,b,H2);it('l',X+a/2-1.4,Y-b/2+1.4,{c:[255,60,70],per:28,p:r()*99,r:1.3})}else roofT(r,X,Y,ww,bh,H)}
      x+=bw}});
  for(const a of AVX){for(let k=0;k<6;k++){const s=r()<.5?-1:1,v=v0+r()*GCH;if(F.L.some(q=>Math.abs(v-v0-q[0])<10))continue;car(a+s*4,v,s*1.57,CARC[r()*6|0],r()<.15?10:6.4);lamp3(a+s*4-1,v+(s>0?-3.4:3.4),[255,70,50],1.6);lamp3(a+s*4+1,v+(s>0?-3.4:3.4),[255,70,50],1.6)}
    for(let y=10+r()*8;y<GCH;y+=21){const v=v0+y;if(F.L.some(q=>Math.abs(y-q[0])<12))continue;rt(r,a-11.4,v,.72);rt(r,a+11.4,v+9,.72)}
    for(const q of F.L)for(const s of[-1,1])lamp3(a+s*10.4,v0+q[0]+s*7,[255,190,110],11,.5)}
  for(const q of F.L)for(let k=0;k<4;k++){const x=r()*(RAILX-22);if(AVX.some(a=>Math.abs(a-x)<15))continue;const s=r()<.5?-1:1;car(x,v0+q[0]+s*2.5,s>0?0:Math.PI,CARC[r()*6|0])}
  for(let y=14;y<GCH;y+=GCH/5){const v=v0+y;for(const s of[-12,12])box(RAILX+s,v,1.2,1.2,9,[120,124,130]);box(RAILX,v,25,.8,8.6,[120,124,130],{fo:0})}
  if(F.sta>=0){const v=v0+F.sta+30;box(RAILX-19,v,8,64,2,[170,166,158]);pnt(RAILX-15.6,v,.8,64,[240,200,96],.9);box(RAILX-20,v,6.4,50,6,[96,116,136],{k:'g'});it('l',RAILX-19,v-30,{c:[120,255,160],per:30,p:0,r:1.3})}}
function lamp3(x,v,c,r,a=1){px(x-r,x+r,v-r,v+r,(X,Y,i)=>{const d=Math.hypot(X-x,Y-v)/r;if(d<1){const k=(1-d)*(1-d)*a;E[i*3]+=c[0]*k;E[i*3+1]+=c[1]*k;E[i*3+2]+=c[2]*k}})}

// ===== stage 6: the planet from the stratosphere =====
const cyc=c=>{const a=h2(c&255,3,77);return a<.55?[70+h2(c&255,5,77)*230,60+h2(c&255,9,77)*130,60+h2(c&255,13,77)*46,h2(c&255,17,77)<.5?-1:1]:null};
let CLD=0,CSH=0;function cloudAt(x,v){let X=x,Y=v,bo=0,ey=1;const c=Math.ceil(-v/GCH)-1;for(let q=c-1;q<=c+1;q++){const y=cyc(q);if(!y)continue;const dx=x-y[0],dy=v+(q+1)*GCH-y[1],d=Math.hypot(dx,dy);if(d<y[2]*1.7){const k=sm(y[2]*1.7,0,d),a=y[3]*k*k*4.2,C=Math.cos(a),Sn=Math.sin(a);X=y[0]+dx*C-dy*Sn;Y=y[1]-(q+1)*GCH+dx*Sn+dy*C;const ar=.5+.5*Math.cos(2*(Math.atan2(dy,dx)+y[3]*Math.log(d/9+1)*2.7));const dn=d/y[2];bo=Math.exp(-dn*dn*1.5)*(.16+.26*ar)*sm(1.7,1.1,dn);ey=sm(2.5,7,d)}}
  const l=f0(X+140,Y,1.05),m=f0(X*1+Y*.3+20,Y,3.1);return Math.max(0,(l*.72+m*.42+bo-.62))*2.9*ey}
function strG(x,v){const n=f1(x,v),l0=f0(x+260,v,.62),l1=f0(x+40,v,2.3),l=l0*.8+l1*.24,q=l-.56;o.m=0;o.h=0;
  if(q<0){set([24,74,122],1);mx([52,136,158],Math.exp(q*46)*.85);mx([12,44,90],sm(-.1,-.32,q)*.85);ml(.9+f0(x+90,v,3)*.2);o.m=4}
  else{const rg=nb(T2,x*1.5+400,v*1.5+90000),dry=f0(x+900,v,.8),mt=sm(.05,.2,q)*sm(.42,.8,rg);set([74,102,58],.8+l1*.35);mx([164,140,96],sm(.46,.66,dry)*.85);mx([204,184,138],sm(.02,0,q)*.5);mx([120,104,84],mt*.8);o.h=q*10+mt*rg*13+(n-.5)*.5;if(mt>.62&&rg>.78)mx([240,244,250],sm(.78,.9,rg));const rv=nb(T2,x*.9+77,v*.9+50000);if(rv>.86&&mt<.3)mx([36,92,128],.7)}
  const c=cloudAt(x,v),s=cloudAt(x-5,v-7);ml(1-.5*cl(s,0,1)*(1-cl(c,0,1)));CLD=c;const a=cl(c*1.15,0,.95),sh=cl((c-cloudAt(x-2.4,v-3))*1.5,-.32,.3);if(a>0){const k=.86+sh+Math.min(.12,c*.08);o.r+=(226*k-o.r)*a;o.g+=(234*k-o.g)*a;o.b+=(248*k-o.b)*a;o.h*=1-a;if(a>.5)o.m=4}
  mx([92,140,196],.13)}

// ===== stage 5: a sea of cloud with mountain tops standing out of it =====
const pk5=c=>h2(c&255,9,131)<.62?[56+h2(c&255,21,131)*250,56+h2(c&255,33,131)*140,58+h2(c&255,45,131)*26,h2(c&255,57,131)*6.28]:null;
function cloG(x,v){const n=f1(x,v),d2=f0(x+30,v,2.6);set([40,48,84]);o.h=11;o.m=5;o.a=0;
  let mh=0;const c=Math.ceil(-v/GCH)-1;for(let i=c-1;i<=c+1;i++){const p=pk5(i);if(!p)continue;const dx=x-p[0],dy=v+(i+1)*GCH-p[1];if(dx*dx+dy*dy>22500)continue;const C=Math.cos(p[3]),Sn=Math.sin(p[3]),w1=nb(T0,x*2.6+50,v*2.6+90000)-.5,w2=nb(T0,x*1.1+350,v*1.1+90000)-.5,u=dx*C+dy*Sn+w1*10,t0=-dx*Sn+dy*C+w2*46+w1*16+Math.sin(u*.05+p[3])*9,L=p[2]*.62,D0=Math.hypot(Math.max(0,Math.abs(u)-L),t0)/(p[2]*.62);if(D0>1.3)continue;
    const e=Math.max(0,1.2-D0),sp=1-Math.abs(Math.sin(u*.115+w1*3.4+(t0>0?1.3:0))),rg=nb(T2,x*2.1+80,v*2.1+90000),r3=nb(T2,x*5+180,v*5+90000),pkv=.72+.42*nb(T0,u*2.4+900,p[2]*9),q=Math.pow(e,1.1)*30*pkv+sp*11*Math.min(1,D0*2.6)*Math.min(1,e*1.8)+(rg-.4)*13*Math.min(1,e*2)+(r3-.5)*4*Math.min(1,e*2)+(n-.5)*1.1;mh=Math.max(mh,q)}
  if(mh>4){const k=sm(-5,7,mh-13-(d2-.5)*26);const sn=sm(19,28,mh+(n-.5)*8+(f0(x+70,v,4)-.5)*14),rk=.72+n*.4;set([104,98,102],rk);mx([232,238,248],sn);mx([176,188,216],(1-k)*.8);o.h=Math.max(11,mh);o.a=k;o.m=0}}
const TH={26:[cloG,null,.8,[1.04,.99,.92]],22:[farmG,farmS,.84,[1.05,1,.86]],23:[forG,forS,.9,[1.02,1,.86]],24:[coaG,coaS,.82,[1.04,1,.9]],25:[citG,citS,.94,[1.1,.98,.84]],27:[strG,null,.84,[1.03,1,.95]]};
function* job(k){yield* prep();const m=k.slice(1).split('_'),th=+m[0];ci=+m[1];top=(ci+1)*GCH;vy0=-top-PAD;IT=[];const[gf,sf,gain,sun]=TH[th];E.fill(0);
  for(let j=0;j<h;j++){const v=(j+.5)/S+vy0;for(let i=0;i<w;i++){gf((i+.5)/S-12,v);const q=j*w+i;HT[q]=o.h;R[q]=o.r;G[q]=o.g;B[q]=o.b;M[q]=o.m;AL[q]=o.a}if(j%12==0)yield}
  if(sf)for(const c of[ci+1,ci,ci-1]){sf(c);yield}
  // wide blur of the height for soft contact darkening
  {const r=7,tmp=new Float32Array(NP);for(let j=0;j<h;j++){let a=0;for(let i=-r;i<=r;i++)a+=HT[j*w+Math.max(0,i)];for(let i=0;i<w;i++){tmp[j*w+i]=a/(2*r+1);a+=HT[j*w+Math.min(w-1,i+r+1)]-HT[j*w+Math.max(0,i-r)]}}yield;
    for(let i=0;i<w;i++){let a=0;for(let j=-r;j<=r;j++)a+=tmp[Math.max(0,j)*w+i];for(let j=0;j<h;j++){BL[j*w+i]=a/(2*r+1);a+=tmp[Math.min(h-1,j+r+1)*w+i]-tmp[Math.max(0,j-r)*w+i]}}yield}
  const H1=GCH*S+2,D=new Uint8ClampedArray(w*H1*4),Lx=-.5,Ly=-.6,Lz=.625,P=PAD*S,ST=22,dxs=[],dys=[],rs=[];for(let i=1;i<=ST;i++){const d=i*1.1;dxs.push(Math.round(-.64*d*S));dys.push(Math.round(-.768*d*S));rs.push(d*.8)}
  for(let y=0;y<H1;y++){const j=y+P;for(let i=0;i<w;i++){const q=j*w+i,h0=HT[q],mt=M[q],p=(y*w+i)*4;let gx=(HT[i<w-1?q+1:q]-HT[i?q-1:q])*S*.5,gy=(HT[q+w]-HT[q-w])*S*.5,sp=0;const x=i/S-12,v=j/S+vy0;
      if(mt==1){gx=(nb(T1,x*1.7+4096.5,v*1.1+90000)-nb(T1,x*1.7+4095.5,v*1.1+90000))*2.2;gy=(nb(T1,x*1.7+4096,v*1.1+90000.5)-nb(T1,x*1.7+4096,v*1.1+89999.5))*2.2}else if(mt==4){gx*=.6;gy*=.6}
      gx=cl(gx,-2.2,2.2);gy=cl(gy,-2.2,2.2);const l=1/Math.sqrt(gx*gx+gy*gy+1),dt=Math.max(0,(-gx*Lx-gy*Ly+Lz)*l);let s=0;for(let a=0;a<ST;a++){const X=i+dxs[a],Y=j+dys[a];if(X<0||Y<0)break;const e=HT[Y*w+X]-h0-rs[a];if(e>s)s=e}const s0=s;s=sm(.1,1.3,s);if(mt==4)s=0;
      const ao=mt==1||mt==4?1:1-cl((BL[q]-h0)*.13,0,.45)+cl((h0-BL[q])*.02,0,.08),li=dt*(1-s*.92)*1.12;
      if(mt==1){const hx=Lx*.62,hy=Ly*.62;sp=Math.pow(cl((-gx*hx-gy*hy+.8)*l,0,1.2),18)*.05*(1-s)+Math.max(0,.55-Math.abs(gx+gy-.5)*2.2)*.16*(1-s)}else if(mt==2)sp=(.1+.32*Math.pow(cl(dt,0,1),6))*(1-s);else if(mt==3)sp=.22*Math.pow(cl(dt,0,1),5)*(1-s);
      const a=ao*.44;D[p]=(R[q]*(a*.86+li*sun[0]*.82)+sp*255+E[q*3])*gain;D[p+1]=(G[q]*(a*.97+li*sun[1]*.82)+sp*250+E[q*3+1])*gain;D[p+2]=(B[q]*(a*1.24+li*sun[2]*.82)+sp*236+E[q*3+2])*gain;{const g=D[p]*.3+D[p+1]*.55+D[p+2]*.15;D[p]+=(g-D[p])*.1;D[p+1]+=(g-D[p+1])*.1;D[p+2]+=(g-D[p+2])*.1}if(th==26){const k=AL[q],z=(1-k)*sm(0,9,s0)*.5,A=k+z;D[p+3]=A*255;if(A>0){const f=k/A;D[p]=D[p]*f+30*(1-f);D[p+1]=D[p+1]*f+38*(1-f);D[p+2]=D[p+2]*f+74*(1-f)}}else D[p+3]=255}if(y%16==0)yield}
  return{w,h:H1,d:D,it:IT,S}}
return{job}}
