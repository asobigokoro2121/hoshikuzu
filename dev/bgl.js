// ===== graphics v4: one hand-made place per stage, computed per pixel in a background thread =====
// BGL() must stay self-contained: its source text is also what the Web Worker runs.
function BGL(){
const TW=432,HH=1440,K=1.2,TAU=Math.PI*2;
const cl=(v,a,b)=>v<a?a:v>b?b:v,sm=(a,b,x)=>{x=cl((x-a)/(b-a),0,1);return x*x*(3-2*x)},fr=Math.floor;
const rng=a=>()=>{a=a+0x6D2B79F5|0;let q=Math.imul(a^a>>>15,1|a);q=q+Math.imul(q^q>>>7,61|q)^q;return((q^q>>>14)>>>0)/4294967296};
const PM=(()=>{const r=rng(9187),p=new Uint8Array(256).map((_,i)=>i);for(let i=255;i>0;i--){const j=r()*(i+1)|0,q=p[i];p[i]=p[j];p[j]=q}return p})(),PV=new Float32Array(256).map((_,i)=>PM[i]/255);
const h2=(a,b,s)=>PV[PM[(a+PM[(b+s)&255])&255]];
function nv(x,y,px,py,s){let xi=fr(x),yi=fr(y);const u=x-xi,v=y-yi,U=u*u*(3-2*u),V=v*v*(3-2*v);xi=((xi%px)+px)%px;yi=((yi%py)+py)%py;const x1=xi+1==px?0:xi+1,y1=yi+1==py?0:yi+1,a=PM[(yi+s)&255],b=PM[(y1+s)&255],A=PV[PM[(xi+a)&255]],B=PV[PM[(x1+a)&255]],C=PV[PM[(xi+b)&255]],D=PV[PM[(x1+b)&255]];return A+(B-A)*U+(C-A)*V+(A-B-C+D)*U*V}
function nf(x,y,px,py,s,o){let r=0,am=.5,n=0;for(let i=0;i<o;i++){r+=am*nv(x,y,px,py,s+i*37);n+=am;am*=.5;x*=2;y*=2;px*=2;py*=2}return r/n}
// tile noise: k cells per 60 px, seamless every 1200 px of height
// every octave is turned by 63 degrees (an integer matrix, so the tile still repeats) to hide the grid
function N(x,y,k,s,o){let r=0,a=.5,n=0;const P=Math.round(20*k);x=x*k/60;y=y*k/60;for(let i=0;i<o;i++){r+=a*nv(x,y,P,P,s+i*37);n+=a;a*=.47;const q=x-2*y;y=2*x+y;x=q}return r/n}
const N2=(x,y,kx,ky,s,o)=>nf(x*kx/60+8,y*ky/60,1024,Math.round(20*ky),s,o);
function pf(x,y,k,s,o){let r=0,a=.5,n=0;x=x*k/60+8;y=y*k/60;let py=Math.round(20*k);for(let i=0;i<o;i++){r+=a*Math.abs(2*nv(x,y,1024,py,s+i*31)-1);n+=a;a*=.52;x*=2;y*=2;py*=2}return r/n}
function rd(x,y,k,s,o){let r=0,a=.5,n=0,w=1;const P=Math.round(20*k);x=x*k/60;y=y*k/60;for(let i=0;i<o;i++){let v=1-Math.abs(2*nv(x,y,P,P,s+i*29)-1);v*=v;r+=a*v*w;w=.35+v*.65;n+=a;a*=.47;const q=x-2*y;y=2*x+y;x=q}return r/n}
// soft round bumps on a jittered lattice
function bump(x,y,c,s){const ny=Math.round(1200/c),X=x/c,Y=y/c,xi=fr(X),yi=fr(Y);let q=0;for(let m=-1;m<2;m++)for(let n=-1;n<2;n++){const ix=xi+n,iy=yi+m,w=((iy%ny)+ny)%ny,dx=ix+.5+(h2(ix+9,w,s)-.5)*.8-X,dy=iy+.5+(h2(ix+9,w,s+77)-.5)*.8-Y,d=1-(dx*dx+dy*dy)*(.75+h2(ix+9,w,s+31)*.6);if(d>0){const e=d*d;q+=e*e*e}}return Math.pow(q,1/6)}
const V={};function vor(x,y,c,s,j){const ny=Math.round(1200/c),X=x/c,Y=y/c,xi=fr(X),yi=fr(Y);let a=9,b=9;for(let m=-1;m<2;m++)for(let n=-1;n<2;n++){const ix=xi+n,iy=yi+m,w=((iy%ny)+ny)%ny,dx=ix+.5+(h2(ix+9,w,s)-.5)*j-X,dy=iy+.5+(h2(ix+9,w,s+77)-.5)*j-Y,d=dx*dx+dy*dy;if(d<a){b=a;a=d;V.id=h2(ix+9,w,s+31);V.i2=h2(ix+9,w,s+63);V.dx=-dx;V.dy=-dy}else if(d<b)b=d}V.a=Math.sqrt(a);V.b=Math.sqrt(b);V.e=V.b-V.a;return V}
const ramp=(q,R,o)=>{q=cl(q,0,.9999)*(R.length-1);const i=q|0,w=q-i,A=R[i],B=R[i+1];o[0]=A[0]+(B[0]-A[0])*w;o[1]=A[1]+(B[1]-A[1])*w;o[2]=A[2]+(B[2]-A[2])*w};
const mul=(o,k)=>{o[0]*=k;o[1]*=k;o[2]*=k},add=(o,c,k)=>{o[0]+=c[0]*k;o[1]+=c[1]*k;o[2]+=c[2]*k},mix=(o,c,k)=>{o[0]+=(c[0]-o[0])*k;o[1]+=(c[1]-o[1])*k;o[2]+=(c[2]-o[2])*k};
// height map access for the pixel being shaded
let HM=null;const hg=(x,y)=>HM[(((y%HH)+HH)%HH)*TW+(x<0?0:x>=TW?TW-1:x)];
const slope=(px,py,d)=>hg(px,py)-hg(px-d,py-d);
const shade=(px,py,n,st,k)=>{const h=hg(px,py);let m=0;for(let i=1;i<=n;i++){const q=hg(px-i*st,py-i*st)-h-i*st*k;if(q>m)m=q}return m};

const FIRE=[[14,5,8],[70,14,10],[178,44,12],[246,132,34],[255,226,140]];
// --- machine city: rectangles split again and again, each with its own height and fittings ---
const B={};function blk(x,y,s){const bw=72,bh=100;let ix=fr(x/bw),iy=fr(y/bh),X=ix*bw,Y=iy*bh,w=bw,h=bh,a=ix+20,b=((iy%12)+12)%12,q=s;for(let i=0;i<4;i++){const r=h2(a,b,q+i*17);if(i&&r<.26+i*.06)break;const vert=w>h*.8?1:r>.9;if(vert){w/=2;const m=x>=X+w;if(m)X+=w;a=a*2+(m?1:0)}else{h/=2;const m=y>=Y+h;if(m)Y+=h;b=b*2+(m?1:0)}q+=5}B.x=X;B.y=Y;B.w=w;B.h=h;B.id=h2(a+3,b+1,q+91);B.i2=h2(a+5,b+2,q+53);B.u=x-X;B.v=y-Y;B.e=Math.min(B.u,B.v,w-B.u,h-B.v);return B}
const city=(P)=>({
 h(x,y){const t=Math.abs(x-180-P.bend*Math.sin(y/1200*TAU*2));if(t<P.tw)return t<P.tw-7?-.75:-.35;const b=blk(x,y,P.s);let h=fr(b.id*5)/5*.55+.1;if(b.e<1.1)return h-.12;if(b.w>30&&b.h>30&&b.i2>.55&&b.e>8)h+=.16;else if(b.i2<.16&&Math.hypot(b.u-b.w/2,b.v-b.h/2)<Math.min(b.w,b.h)*.32)h+=.14;return h},
 c(x,y,px,py,o){const h=hg(px,py),t=Math.abs(x-180-P.bend*Math.sin(y/1200*TAU*2)),b=blk(x,y,P.s),g=N(x,y,2,P.s+7,4),g2=N(x,y,14,P.s+9,2);
  if(t<P.tw){ramp(.05+g*.14,P.ramp,o);const s=Math.abs(((y%50)+50)%50-25);if(s>22.5)mul(o,1.8);if(t<P.tw-7&&Math.abs((t%7)-3.5)<1.1)mul(o,1.7);if(t>P.tw-2)mul(o,2.2);add(o,P.glow,Math.exp(-t/P.gw)*P.gk*(.75+.5*g));mul(o,1-.55*sm(P.tw-9,P.tw,t)*(x<180?1:.25));return}
  ramp(.2+h*.6+(g-.5)*.34+(g2-.5)*.09+(b.i2-.5)*.1,P.ramp,o);
  const k=slope(px,py,1);add(o,P.hi,cl(k*7,0,1)*.55);mul(o,1-cl(-k*6,0,.62));mul(o,1-cl(shade(px,py,5,2,.012)*3,0,.6));
  if(b.e>3&&b.i2>.2&&b.i2<.42){const v=b.w>b.h?b.u:b.v;if(((v%5)+5)%5<1.8)mul(o,.6)}
  if(b.e>4&&b.i2>.44&&b.i2<.56){const u=((b.u%6)+6)%6,v=((b.v%7)+7)%7;if(u>2&&u<4&&v>2.4&&v<4.2&&h2(fr(b.u/6)+fr(b.x),fr(b.v/7)+fr(b.y),P.s)>.45)add(o,P.lamp,.75)}
  if(P.lava){const cx1=Math.min(Math.abs((((x+18)%72)+72)%72),72-Math.abs((((x+18)%72)+72)%72)),q=h2(fr((x+54)/72),((fr(y/100)%12)+12)%12,P.s+3);if(q>.6&&b.e<2.2)add(o,[255,110,30],.75*(1-b.e/2.2))}
  if(b.e<1.4&&h2(fr(b.x)+7,fr(b.y)+3,P.s+5)>.84)add(o,P.glow,.4)}});
// --- billowing clouds seen from above ---
const cloud=P=>({
 pk(x,y){let h=0;for(const[cx,cy,rr]of P.peaks||[]){const d=Math.hypot(x-cx,y-cy)/rr+(N(x,y,1,P.s+71,4)-.5)*.8;if(d<1){const A=Math.atan2(y-cy,x-cx);h=Math.max(h,(1-d)*1.45+(rd(x,y,1,P.s+73,6)-.35)*1.1*sm(1,.6,d)+(nf(A*2.2+20,d+cx,1024,1024,75,3)-.5)*.6*d*(1-d)*2)}}return h},
 h(x,y){return P.peaks?Math.max(this.pk(x,y)-.3,this.cl(x,y)):this.cl(x,y)},
 cl(x,y){const a=N(x,y,P.k*.5,P.s+3,3),b=N(x,y,P.k*.5,P.s+13,3),X=x+(a-.5)*46,Y=y+(b-.5)*46,m=sm(P.lo,P.hi,N(X,Y,P.k*.5,P.s,4)+(N(x,y,3,P.s+23,3)-.5)*.16);if(m<=0)return 0;let p=0,q=.44;const a2=N(x,y,2,P.s+33,3)-.5,b2=N(x,y,2,P.s+37,3)-.5;for(const c of[75,37.5,18.75,9.375]){p+=q*bump(X+a2*34,Y+b2*34,c,P.s+c);q*=.54}return m*(.3+.8*p)+p*.12*m},
 c(x,y,px,py,o){const h=hg(px,py),k=cl(slope(px,py,3)*1.5+slope(px,py,9)*1.15,-.45,.42),s=cl(shade(px,py,9,4,.005)*1.7,0,1),d=sm(.03,.42,h);let pw=0;const pc=[0,0,0];if(P.peaks&&h>.1){const p=this.pk(x,y)-.3,q=p>-.1?sm(-.02,.16,p-this.cl(x,y)):0;if(q>0){pw=q;const k2=cl(slope(px,py,2)*2.2+slope(px,py,6)*.9,-.7,.6),n=N(x,y,5,P.s+77,4);ramp(cl(.4+k2*.7+(n-.5)*.4,0,1),[[24,28,44],[52,58,80],[90,96,116],[134,138,152]],pc);const w=[0,0,0];ramp(cl(.55+k2*.7,0,1),[[78,94,138],[150,168,204],[232,239,250]],w);mix(pc,w,sm(.3,.62,h+k2*.35+(n-.5)*.7));mul(pc,1-.35*s)}}let l=.4+k*.72+(h-.5)*.55;l=cl(l*(1-s*.42),0,1);ramp(l,P.ramp,o);
  if(P.gap){const g=N(x,y,1,P.s+90,5),q=[0,0,0];ramp(cl((g-.3)*2.2,0,1),P.gap,q);mul(q,1-.4*cl(shade(px,py,6,6,.002)*2.4,0,1));o[0]=q[0]+(o[0]-q[0])*d;o[1]=q[1]+(o[1]-q[1])*d;o[2]=q[2]+(o[2]-q[2])*d}else o[3]=d*(P.a||1);if(pw)mix(o,pc,pw)}});
// --- drifting boulders in three depths ---
const rocks=P=>({c(x,y,px,py,o){o[3]=0;const bd=P.band(x,y);
  for(const[c,r0,r1,fog,th]of[[100,.13,.2,.0,.62],[50,.1,.24,.34,.4],[25,.09,.27,.62,.2]]){const ny=1200/c,X=x/c,Y=y/c,xi=fr(X),yi=fr(Y);
   for(let m=-1;m<2;m++)for(let n=-1;n<2;n++){const ix=xi+n,iy=yi+m,w=((iy%ny)+ny)%ny,q=h2(ix+9,w,P.s+c);if(q<th+(1-bd)*.75)continue;const dx=X-(ix+.5+(h2(ix+9,w,P.s+c+7)-.5)*.6),dy=Y-(iy+.5+(h2(ix+9,w,P.s+c+3)-.5)*.6),r=r0+(r1-r0)*h2(ix+9,w,P.s+c+5),d=Math.hypot(dx,dy);if(d>r*1.3)continue;
    const u=dx/r,v=dy/r,nn=nf(u*1.3+w*7.3+20,v*1.3+ix*5.1+90,1024,1024,P.s,4),R=.62+nn*.62;if(d/r>R)continue;const z=Math.sqrt(Math.max(0,1-(u*u+v*v)/(R*R))),b2=nf(u*1.3+.12+w*7.3+20,v*1.3+.14+ix*5.1+90,1024,1024,P.s,4),l=cl(.12+(-u*.55-v*.62)*.62+z*.32+cl((b2-nn)*4.2,-.3,.3),0,1);
    ramp(l,P.ramp,o);mix(o,P.fog,fog);o[3]=sm(R,R-.14,d/r)*(1-fog*.35);return}}
  const du=sm(.42,.8,N(x,y,1.5,P.s+77,5))*bd;o[0]=P.fog[0]*1.5;o[1]=P.fog[1]*1.5;o[2]=P.fog[2]*1.5;o[3]=du*.4}});
// --- vertical columns of dust or fire along both edges ---
const pillar=P=>({c(x,y,px,py,o){const e=Math.min(x,360-x)+26*(N(x,y,.5,P.s+4,2)-.5)*2,w=N(x,y,1,P.s+8,3)-.5,f=(xx,yy)=>N2(xx+w*30,yy,P.kx,P.ky,P.s,5)*1.55+(1-e/P.w)*.72-.72,d=f(x,y),d2=f(x-3,y-9),b=sm(.26,.42,d),l=cl((d-d2)*2.4+.45,0,1),rim=Math.exp(-Math.pow((d-.31)/.05,2)),tx=N2(x+w*40,y,P.kx*2,P.ky*2,P.s+60,4);
  if(P.fire){const q=cl(d*1.1+tx*.35-.28,0,1);ramp(q*P.fire,FIRE,o);o[3]=sm(.12,.5,d)*.95;return}
  ramp(cl(.1+l*.5+(tx-.5)*.9,0,1),P.ramp,o);add(o,P.rim,rim*(.35+l*.7));o[3]=Math.max(b,rim*.7)}});

const T={
0:{c(x,y,px,py,o){const yy=y/1200*TAU,c0=175+95*Math.sin(yy)+30*Math.sin(yy*2+1),w=N(x,y,1,3,4),d=(x-c0+(w-.5)*110)/92,g=Math.exp(-d*d),n=N(x,y,2,21,5),du=sm(.45,.72,N2(x+(w-.5)*90,y+(n-.5)*60,2,1,51,6)+.1*g-.03)*Math.exp(-Math.pow(d*1.5+.15,2)),v=g*(.35+n*.85);
  ramp(v*.95,[[26,30,92],[58,66,158],[120,116,198],[205,184,206],[255,236,214]],o);mix(o,[38,18,44],du*.72);const s=h2(px,py,5),s2=h2(px*3+7,py*5+1,99);if(s*s2>.965-g*.16){const b=.35+.65*h2(px+3,py+9,17);mix(o,s>.985?[255,214,170]:[226,234,255],b*(1-du*.7));o[3]=Math.max(cl(v*.72,0,.8),b*.8)}else o[3]=cl(v*.72+du*.5,0,.82)}},
1:rocks({s:11,ramp:[[16,8,16],[62,34,40],[128,78,70],[196,142,112]],fog:[70,26,46],band:(x,y)=>{const yy=y/1200*TAU,c=170+120*Math.sin(yy+.6);return .25+.75*Math.exp(-Math.pow((x-c)/95,2))}}),
2:cloud({s:23,k:1,lo:.46,hi:.84,a:.92,ramp:[[4,22,34],[10,50,62],[26,92,98],[74,150,148],[158,214,204]]}),
3:{c(x,y,px,py,o){const yy=y/1200*TAU,c=34*Math.sin(yy)+12*Math.sin(yy*2+.8),r=x-c+(N(x,y,.5,9,2)-.5)*5,q=nf(r/17+30,3.5,1024,8,61,5),q2=nf(r/3.1+30,7.5,1024,8,71,3),gap=1-.92*sm(4,1.5,Math.abs(r-112))-.75*sm(2.2,.8,Math.abs(r-58))-.6*sm(1.6,.5,Math.abs(r-160)),e=sm(206,178,r)*sm(-60,20,r+50),g=N(x,y,14,33,2),sp=h2(px,py,8);
  ramp(cl(.12+q*.62+(q2-.5)*.38,0,1),[[34,20,14],[92,60,34],[156,112,66],[214,176,122],[244,222,178]],o);mul(o,.62+.3*g);if(sp>.988)add(o,[255,236,200],.35);o[3]=cl((q*1.25-.12+(q2-.5)*.5)*e*gap,0,.78)}},
5:city({s:41,tw:30,bend:0,ramp:[[10,13,20],[30,37,50],[58,69,88],[98,112,134],[150,164,184]],hi:[150,176,210],glow:[255,120,46],gk:.5,gw:7,lamp:[255,196,120]}),
7:{h(x,y){const a=N(x,y,1,5,4)-.5,b=N(x,y,1,15,4)-.5,X=x+a*34,Y=y+b*34,v=vor(X,Y,80,7,.9),e=v.e*80,w=5+10*N(x,y,.5,25,2);let h=sm(w*.5,w*.5+3,e)*(.5+v.id*.18);if(h<.1){const q=vor(X,Y,20,19,.9);if(q.id>.45)h=sm(2.2,4.2,q.e*20)*.3}else{const q=vor(X+9,Y,150,29,.9);h-=.12*sm(1.6,.3,q.e*150)}return h+(h>.2?(N(x,y,3,35,4)-.5)*.2:0)},
  c(x,y,px,py,o){const h=hg(px,py),n=N(x,y,2,45,5),s=slope(px,py,2),sh=cl(shade(px,py,4,2,.01)*2,0,1);if(h>.1){ramp(cl(.36+(h-.5)*.5+(n-.5)*.75+cl(s*2,-.3,.22),0,1),[[24,46,78],[50,86,126],[92,134,172],[150,188,214],[214,234,246]],o);mul(o,.86-.35*sh)}else{ramp(n*.8,[[3,12,30],[8,30,58],[22,62,98]],o);add(o,[70,150,190],Math.pow(cl(1-Math.abs(2*N(x,y,4,65,3)-1),0,1),10)*.35);mul(o,1-.5*sh)}}},
8:rocks({s:19,ramp:[[10,26,56],[44,88,138],[112,166,208],[214,238,252]],fog:[34,68,110],band:(x,y)=>{const yy=y/1200*TAU,c=190-120*Math.sin(yy);return .2+.8*Math.exp(-Math.pow((x-c)/100,2))}}),
9:{h(x,y){const a=N(x,y,.5,3,3)-.5;return rd(x+a*70,y+a*50,.5,9,7)*1.1+N(x,y,.5,33,2)*.3},
  c(x,y,px,py,o){const h=hg(px,py),k=slope(px,py,2)*7+slope(px,py,6)*2,sh=cl(shade(px,py,8,3,.004)*3.2,0,1),n=N(x,y,6,43,3),sn=sm(-.12,.2,k+(h-.62)*.9+(n-.5)*.35);ramp(cl(.3+k*.5+(n-.5)*.3,0,1),[[5,12,24],[16,32,48],[38,62,78]],o);const q=[0,0,0];ramp(cl(.42+k*.6,0,1),[[20,44,72],[62,100,126],[150,196,206]],q);mix(o,q,sn);mul(o,1-.6*sh);const g=sm(.4,.8,N2(x,y,.5,.25,53,2));add(o,[20,120,92],g*(.1+.28*sn)*(1-sh*.6));if(h<.42){const w=sm(.42,.38,h);mix(o,[6,22,38],w*.85)}}},
10:cloud({s:31,k:1,lo:.24,hi:.8,ramp:[[18,26,48],[42,54,84],[76,90,124],[118,134,168],[176,190,216]],gap:[[8,12,28],[18,26,50],[30,42,72]]}),
11:{h(x,y){const l=x<180,e=(l?x:360-x),ed=52+60*(N(l?x:x+500,y,.5,5,3)-.25)+26*(N(x,y,2,15,3)-.5),t=sm(ed+16,ed-14,e),a=N(x,y,2,25,3)-.5,v=vor(x+a*12,y+a*16,40,35,.95),A=v.id*TAU,f=v.id*.34+(v.dx*Math.cos(A)+v.dy*Math.sin(A))*.62,q=vor(x,y,20,45,.95);return t<=0?0:t*(.55+f*.8+q.id*.1)},
  c(x,y,px,py,o){const h=hg(px,py),s=slope(px,py,2)*3.6+slope(px,py,5)*1.1,sh=cl(shade(px,py,10,3,.004)*1.8,0,1);if(h<.03){let m=0;for(let i=1;i<9;i++)m=Math.max(m,hg(px-i*5,py-i*3)-i*.02);o[0]=4;o[1]=8;o[2]=26;o[3]=cl(m,0,1)*.62;return}const n=N(x,y,5,55,4);ramp(cl(.36+s*.5+(h-.6)*.35+(n-.5)*.3,0,1),[[14,26,66],[44,72,136],[92,130,196],[160,196,238],[232,246,255]],o);mul(o,1-.5*sh);add(o,[60,120,220],Math.pow(cl(1-Math.abs(2*N(x,y,3,75,3)-1),0,1),16)*.45);o[3]=sm(.03,.12,h)}},
12:{h(x,y){const s=25,w=s*Math.sqrt(3);let b=1e9,id=0,e2=1e9;const r0=Math.round(y/(1.5*s));for(let r=r0-1;r<=r0+1;r++){const ox=(((r%2)+2)%2)*w/2,c0=Math.round((x-ox)/w);for(let c=c0-1;c<=c0+1;c++){const dx=x-(c*w+ox),dy=y-r*1.5*s,d=dx*dx+dy*dy;if(d<b){e2=b;b=d;id=h2(c+9,((r%32)+32)%32,5);HX.c=c;HX.r=((r%32)+32)%32}else if(d<e2)e2=d}}const e=(Math.sqrt(e2)-Math.sqrt(b));HX.e=e;HX.id=id;const side=sm(20,150,Math.abs(x-180+34*Math.sin(y/1200*TAU)));return (.1+.9*side)*(.25+fr(id*6)/6*.75)-sm(2.8,1.2,e)*.1},
  c(x,y,px,py,o){const h=hg(px,py);T[12].h(x,y);const s=slope(px,py,1)*5,sh=cl(shade(px,py,12,2,.006)*2.4,0,1),n=N(x,y,3,17,4),d=HX.e;ramp(cl(.1+h*.62+(n-.5)*.26,0,1),[[14,10,38],[42,32,92],[88,74,158],[146,136,214],[214,216,255]],o);add(o,[210,200,255],cl(s,0,1)*.5);mul(o,1-cl(-s,0,.55));mul(o,1-.62*sh);add(o,[255,255,255],sm(.6,1,h2(HX.c+9,HX.r,71))*Math.pow(cl(1-Math.abs(((x+y)%50+50)%50-25)/7,0,1),2)*.12);
   const q=h2(HX.c+4,HX.r,33);if(q>.88)add(o,q>.94?[120,220,255]:[190,130,255],(.2+.4*sm(16,3,d))*.75);if(d<3)add(o,[130,110,230],.12)}},
15:{h(x,y){const a=N(x,y,1,7,3)-.5;let h=rd(x+a*40,y,1,3,6)*.42+N(x,y,.5,13,3)*.35;for(const[cx,cy,r]of CONES){const d=Math.hypot(x-cx,y-cy)/r+(N(x,y,2,23,3)-.5)*.16;if(d<1){const A=Math.atan2(y-cy,x-cx),g=nf(A*3.2+20,d*2+cx,1024,1024,73,4)-.5;h+=Math.pow(1-d,1.2)*2.3+g*.5*d*(1-d)*4*.6;if(d<.2)h-=(.2-d)*6}}return h},
  c(x,y,px,py,o){const h=hg(px,py),s=slope(px,py,2)*5+slope(px,py,6)*1.6,sh=cl(shade(px,py,8,3,.006)*2.4,0,1),n=N(x,y,5,33,4);ramp(cl(.3+s*.5+(n-.5)*.45+h*.12,0,1),[[12,7,9],[36,22,22],[74,46,40],[126,84,66],[180,132,102]],o);mul(o,1-.55*sh);
   const a=N(x,y,2,53,3)-.5,v=1-Math.abs(2*N(x+a*24,y+a*24,1,43,3)-1),lo=sm(.62,.4,h),pt=sm(.46,.62,N(x,y,.5,59,3)),f=Math.pow(cl(v,0,1),30)*lo*pt;let g=f*1.05,hl=Math.pow(cl(v,0,1),8)*lo*.3*pt;for(const[cx,cy,r]of CONES){const d=Math.hypot(x-cx,y-cy)/r;if(d<1){g=Math.max(g,sm(.17,.09,d+(n-.5)*.08));hl+=Math.exp(-d*6)*.4;const A=Math.atan2(y-cy,x-cx),st=Math.exp(-Math.pow((A-(cx<180?.5:2.5)-(n-.5)*1.1-Math.sin(d*9)*.16)/.09,2)*Math.max(.15,d*2))*sm(1,.5,d)*sm(.08,.2,d);g=Math.max(g,st*.8);hl+=st*.25}}
   add(o,[255,70,14],hl);const q=[0,0,0];ramp(.45+g*.5,FIRE,q);mix(o,q,cl(g*1.3,0,.95))}},
16:{h(x,y){let h=N(x,y,1,3,5)*.5+rd(x,y,1,83,5)*.22;for(const[c,k]of[[150,1],[60,.55],[25,.26],[12,.1]]){const v=vor(x,y,c,c+5,.7),r=.2+v.id*.22,d=v.a/r+(N(x,y,3,13,3)-.5)*.22;if(v.i2<.72){if(d<1)h+=(d*d-1)*.42*k*r*2.6;h+=Math.exp(-Math.pow((d-1)/.2,2))*.2*k*r*2.6*sm(0,.22,v.e)}}return h},
  c(x,y,px,py,o){const s=slope(px,py,2)*6+slope(px,py,6)*1.6,sh=cl(shade(px,py,7,3,.006)*2.4,0,1),n=N(x,y,5,33,4);ramp(cl(.32+s*.5+(n-.5)*.5,0,1),[[18,8,16],[52,26,34],[98,56,54],[152,100,80],[206,158,120]],o);mul(o,1-.55*sh);const v=vor(x,y,150,155,.7),r=.2+v.id*.22,d=v.a/r+(N(x,y,3,13,3)-.5)*.22;if(v.i2<.5){const m=Math.pow(cl(1-Math.abs(2*N(x,y,4,93,3)-1),0,1),9),g=sm(.85,.1,d)*(.25+m)+sm(.34,.1,d)*.5;add(o,[255,96,30],g*.75)}}},
17:{h(x,y){const a=N(x,y,2,3,3)-.5,b=N(x,y,2,13,3)-.5,v=vor(x+a*14,y+b*14,12,7,.95);const fl=1-Math.abs(2*N(x+a*70,y+b*70,1,83,5)-1);let h=sm(0,.5,v.e)*.13+N(x+b*40,y+a*40,1,23,5)*.62+Math.pow(cl(fl,0,1),5)*.42-.06;for(const[cx,cy,r]of SPOTS){const d=Math.hypot(x-cx,(y-cy)*1.15)/r+(N(x,y,2,31,3)-.5)*.5;if(d<1){const A=Math.atan2(y-cy,x-cx),f=nf(A*7+30,d*1.6+cx,1024,1024,41,3);h=h*sm(.8,1,d)+sm(1,.8,d)*(d<.45?.02:.08+f*.34*sm(.4,.6,d))}}return h},
  c(x,y,px,py,o){const h=hg(px,py),q=N(x,y,.5,63,4),f=Math.pow(cl(1-Math.abs(2*N(x,y,1,73,4)-1),0,1),8);ramp(cl(h*.78+(q-.5)*.5+slope(px,py,2)*.15,0,.96),[[20,5,4],[84,24,8],[152,62,14],[212,118,36],[255,206,120]],o);mul(o,.78);add(o,[255,170,70],f*.12)}},
18:{h(x,y){const a=N(x,y,1,3,4)-.5,b=N(x,y,1,13,4)-.5,X=x+a*44,Y=y+b*44,v=vor(X,Y,100,7,.95),e=v.e*100,q=vor(X,Y,40,17,.95);let h=sm(4+7*N(x,y,.5,27,2),20,e)*(.5+v.id*.25);if(q.e*40<2.4&&v.i2>.35)h-=.22*(1-q.e*40/2.4);return h+pf(x+a*60,y+b*30,3,37,4)*.2},
  c(x,y,px,py,o){const h=hg(px,py),s=slope(px,py,2)*3.4,n=N(x,y,4,47,4),fl=N(x,y,2,57,4);ramp(cl(.24+s*.6+(n-.5)*.5,0,1),[[12,6,8],[34,18,18],[66,40,34],[112,72,56]],o);const g=sm(.42,.06,h);if(g>0){const q=[0,0,0];ramp(cl(.4+g*.36+(fl-.5)*.7,0,1),FIRE,q);mul(q,.82);mix(o,q,g*.95)}else add(o,[255,80,20],sm(.62,.4,h)*.25)}},
19:city({s:83,tw:34,bend:0,ramp:[[14,8,9],[38,24,24],[70,46,42],[110,76,64],[160,118,96]],hi:[220,160,120],glow:[255,110,30],gk:.62,gw:10,lamp:[255,150,70],lava:1}),
20:pillar({s:91,w:120,kx:1.5,ky:.5,fire:.62}),
21:pillar({s:71,w:118,kx:1.2,ky:.35,ramp:[[16,8,26],[50,28,62],[104,64,96],[168,120,126]],rim:[255,196,150]}),
26:cloud({s:47,k:1,lo:.3,hi:.78,peaks:[[78,210,58],[292,560,66],[96,930,62]],ramp:[[56,68,108],[92,106,144],[130,143,178],[168,179,205],[210,217,232]],gap:[[12,30,46],[20,46,54],[38,66,58],[68,86,66]]}),
23:cloud({s:67,k:1,lo:.6,hi:.92,a:.8,ramp:[[92,104,130],[132,144,168],[172,182,202],[206,214,228],[238,242,250]]})
};
const HX={},CONES=[[66,190,92],[312,480,104],[40,800,84],[300,1050,96]],SPOTS=[[84,240,44],[300,640,58],[120,980,36],[330,130,24]];
function* tile(i){const t=T[i],D=new Uint8ClampedArray(TW*HH*4),o=[0,0,0,1],hm=t.h?new Float32Array(TW*HH):null;
  if(hm)for(let y=0;y<HH;y++){for(let x=0;x<TW;x++)hm[y*TW+x]=t.h((x+.5)/K,(y+.5)/K);yield}
  for(let y=0;y<HH;y++){HM=hm;for(let x=0;x<TW;x++){o[0]=o[1]=o[2]=0;o[3]=1;t.c((x+.5)/K,(y+.5)/K,x,y,o);const q=(y*TW+x)*4;D[q]=o[0];D[q+1]=o[1];D[q+2]=o[2];D[q+3]=o[3]*255}yield}
  return{w:TW,h:HH,d:D}}

// --- far nebula, one mood per stage: a = coverage, f = filaments, u = dust ---
const NM={0:[.47,.3,.5],1:[.47,.2,1],2:[.5,.2,.5],3:[.48,.2,.6],4:[.41,.7,.8],6:[.44,.5,1],8:[.5,.25,.6],11:[.46,.3,.6],13:[.51,.6,.4],14:[.48,.4,1],20:[.49,.6,.9],21:[.45,.4,.8]};
function* neb(i,n0,n1){const NW=300,NH=900,D8=new Uint8ClampedArray(NW*NH*4),s=i*53+7,M=NM[i]||[.4,1,1],Q=75;
  for(let y=0;y<NH;y++){const Y=y/Q;for(let x=0;x<NW;x++){const X=x/Q,q1=nf(X,Y,4,12,s,3),q2=nf(X+1.7,Y+5.3,4,12,s+9,3),wx=X+q1*2.1,wy=Y+q2*2.1,d=nf(wx,wy,4,12,s+50,5),d2=nf(wx-.09,wy-.13,4,12,s+50,3),
      lit=cl((d-d2)*3.2,-.6,.9),dn=sm(M[0],M[0]+.32,d),r1=1-Math.abs(2*nv(X*2+q2*2.4,Y*2+q1*2.4,8,24,s+81)-1),fil=Math.pow(Math.max(0,r1),9)*sm(.34,.6,d)*.55*M[1],
      du=sm(.52,.74,nf(X+q2*1.2+2.1,Y+q1*1.2+3.7,4,12,s+140,5))*.7*M[2],m=sm(.32,.68,q2),o=(y*NW+x)*4,L=.72+lit*.85,w=Math.max(0,dn-.5)*.5+Math.max(0,lit)*.26+fil*.6;
    let a=Math.min(1,dn*.64+fil*.5);const A=1-(1-a)*(1-du*.6),k=a*(1-du*.75)/Math.max(.001,A);
    for(let c=0;c<3;c++){const b=n0[c]+(n1[c]-n0[c])*m;D8[o+c]=(b*L+(255-b*L)*w)*k+(c==2?8:0)*(1-k)}D8[o+3]=A*255}yield}
  return{w:NW,h:NH,d:D8}}

// --- large discs: vortex, stars, galaxy ---
function* disc(i){const S=i==6||i==14||i==13?620:560,D=new Uint8ClampedArray(S*S*4),o=[0,0,0,1];
  for(let y=0;y<S;y++){const v=(y+.5)/S*2-1;for(let x=0;x<S;x++){const u=(x+.5)/S*2-1,r=Math.hypot(u,v),q=(y*S+x)*4;if(r>=1){continue}const A=Math.atan2(v,u);o[0]=o[1]=o[2]=0;let a=0;
    const sw=k=>{const g=A+k*Math.log(r+.06);return[Math.cos(g),Math.sin(g)]};
    if(i==4){const[c,s]=sw(2.6),n=nf(c*2.2+20,s*2.2+r*5+20,1024,1024,7,5),n2=nf(c*7+40,s*7+r*3+40,1024,1024,17,4),arm=.5+.5*Math.sin(2*(A+2.6*Math.log(r+.06))),e=sm(1,.55,r)*sm(.13,.3,r);let k=e*(n*.8+n2*.45-.32+arm*.28)*(1.5-r);ramp(cl(k*1.05,0,1),[[30,10,60],[96,42,168],[186,92,214],[255,170,130],[255,240,214]],o);a=cl(k*1.25,0,.95);if(r<.24){const z=sm(.26,.12,r);o[0]*=1-z;o[1]*=1-z;o[2]*=1-z;a=Math.max(a,z*.85)}}
    else if(i==20){const[c,s]=sw(2),n=nf(c*2.4+20,s*2.4+r*5+20,1024,1024,9,5),n2=nf(c*8+40,s*8+r*4+40,1024,1024,19,4),e=sm(1,.35,r);const k=e*(n*.85+n2*.5-.3)*(1.35-r*.6)+Math.exp(-r*7)*.6;ramp(cl(k,0,.99),[[30,4,14],[110,14,34],[214,54,40],[255,160,60],[255,240,190]],o);a=cl(k*1.3,0,1)}
    else if(i==21){const[c,s]=sw(3),ar=Math.pow(.5+.5*Math.cos(2*(A+3*Math.log(r+.06))),1.5),n=nf(c*2.6+20,s*2.6+r*6+20,1024,1024,5,5),n3=nf(u*9+20,v*9+20,1024,1024,25,4),e=Math.pow(1-r,.75)*sm(1,.8,r),co=Math.exp(-r*13),du=sm(.5,.7,nf(c*3+50,s*3+r*7+50,1024,1024,35,4))*sm(.05,.2,r);let k=e*(.2+ar*(.42+n*.62))*(.55+n3*.8)*(.72+r*.9);k*=1-du*.72;ramp(cl(k*1.1,0,1),[[38,24,84],[86,78,178],[150,150,230],[216,206,250],[255,246,240]],o);if(n3>.6&&ar>.5)add(o,[255,70,130],(n3-.6)*2.2*ar*e);mix(o,[255,226,180],cl(co*1.6,0,.9));a=cl(k*1.3+co*1.2,0,1);const st=h2(x,y,9);if(st>.985&&r<.92){add(o,[200,210,255],.5);a=Math.max(a,(st-.985)*40*e)}}
    else{const Rr=.56,z2=r/Rr;if(z2<1){const nz=Math.sqrt(1-z2*z2),k=1/(.35+nz*.65),X=u/Rr*k*3.4,Y=v/Rr*k*3.4,w=nf(X+20,Y+20,1024,1024,3,3)-.5;let b=9,b3=9;const Xi=X*3.4+w*3+60,Yi=Y*3.4-w*3+60;for(let m=-1;m<2;m++)for(let n=-1;n<2;n++){const ix=fr(Xi)+n,iy=fr(Yi)+m,dx=ix+h2(ix,iy,5)-Xi,dy=iy+h2(ix,iy,45)-Yi,d=dx*dx+dy*dy;if(d<b){b3=b;b=d}else if(d<b3)b3=d}const gr=sm(0,.45,Math.sqrt(b3)-Math.sqrt(b)),big=nf(X*1.2+40,Y*1.2+40,1024,1024,13,4),f=Math.pow(cl(1-Math.abs(2*nf(X+w*2+60,Y+60,1024,1024,33,4)-1),0,1),8),sp=sm(.7,.76,big);
      ramp(cl((.3+gr*.22+(big-.5)*.55+f*.3)*(.45+.65*nz)+.1-sp*.4,0,.97),i==13?[[40,90,170],[96,164,232],[176,222,255],[232,246,255],[255,255,255]]:i==6?[[48,8,8],[136,26,12],[214,74,22],[252,150,54],[255,226,150]]:[[70,16,6],[170,52,12],[236,116,30],[255,186,84],[255,240,190]],o);mul(o,.86);a=sm(1,.985,z2)}
     const ex=r-Rr;if(z2>=.985){const st=nf(Math.cos(A)*5+20,Math.sin(A)*5+20,1024,1024,53,5),st2=nf(Math.cos(A)*16+20+r*2,Math.sin(A)*16+20,1024,1024,59,3),c=Math.exp(-ex*13)*.85+Math.exp(-ex*5)*(.12+st*.55*st2*1.6),k=c*sm(1,.72,r);ramp(cl(.42+k*.6,0,1),i==13?[[10,20,60],[20,60,140],[70,140,230],[170,215,255],[245,252,255]]:FIRE,o);a=Math.max(a,cl(k*1.05,0,1))}}
    D[q]=o[0];D[q+1]=o[1];D[q+2]=o[2];D[q+3]=a*255}yield}
  return{w:S,h:S,d:D}}

// --- the Earth's limb for the last sky stage: a wide cap that can be turned about the centre of the planet ---
function* earth(){const w=1100,h=210,R0=900,sc=1,D=new Uint8ClampedArray(w*h*4),o=[0,0,0,1];for(let y=0;y<h;y++){for(let x=0;x<w;x++){const X=x-w/2,Y=R0+30-y,r=Math.hypot(X,Y),q=(y*w+x)*4;let a;if(r>R0){const e=(r-R0)/30;a=Math.pow(1-cl(e,0,1),2.4)*.95;o[0]=70+110*(1-e);o[1]=150+80*(1-e);o[2]=255}
    else{const d=(R0-r)/R0,lon=Math.atan2(X,Y)*14,lat=Math.sqrt(d)*9,g=nf(lon*.8+20,lat*.9+20,1024,1024,5,6),wv=nf(lon*2+20,lat*2.4+20,1024,1024,15,3)-.5,c=nf(lon*1.5+wv*1.6+40,lat*2.2+wv*1.2+40,1024,1024,25,6),c2=nf(lon*1.5+wv*1.6+39.94,lat*2.2+wv*1.2+39.9,1024,1024,25,4),n=nf(lon*7+20,lat*8+20,1024,1024,35,4);
      ramp(cl((n-.5)*.5+.45,0,1),[[8,34,84],[14,58,122],[30,88,156]],o);const l=sm(.53,.56,g);if(l>0){const k=[0,0,0];ramp(cl((g-.53)*4+(n-.5)*.9+.2,0,1),[[38,74,46],[72,98,56],[136,118,76],[176,156,118]],k);mix(o,k,l)}const cc=sm(.5,.68,c);mix(o,[232,240,252],cc*.9);mul(o,1+cl((c-c2)*3,-.35,.3)*cc);const rim=Math.exp(-d*46);mix(o,[120,190,255],rim*.75);mul(o,.52+.4*sm(0,.05,d)+rim*.3);a=1}
    const nt=sm(w*.55,w*.8,x);if(r<=R0&&nt>0){mul(o,1-nt*.82);const lon=Math.atan2(X,Y)*14,lat=Math.sqrt((R0-r)/R0)*9,ct=nf(lon*3+20,lat*3+20,1024,1024,45,3);if(h2(x,y,3)>.93&&ct>.55)add(o,[255,190,100],nt*.8)}else if(r>R0)a*=1-nt*.55;
    D[q]=o[0];D[q+1]=o[1];D[q+2]=o[2];D[q+3]=a*255}yield}return{w,h,d:D}}
// ===== sculpted parts: a polygon becomes a lit solid (height map -> normals -> metal / ice / rock / hide) =====
// p = {P:[[x,y]..] (units, origin at bbox corner), a,b: colours, m: material, k: 0 plain / 1 stepped / 2 faceted, s: seed, S: px per unit, r: rim colour, o: facet centre}
const PADU=7;
function* sculpt(p){const S=p.S,P=p.P,n=P.length;let X1=0,Y1=0;for(const q of P){X1=Math.max(X1,q[0]);Y1=Math.max(Y1,q[1])}
  const w=Math.ceil((X1+PADU*2)*S),h=Math.ceil((Y1+PADU*2)*S),D=new Float32Array(w*h),Hh=new Float32Array(w*h),C=new Float32Array(w*h),F=new Int16Array(w*h),px=new Uint8ClampedArray(w*h*4),s=p.s&255,m=p.m;let inr=0;
  const ex=[],ey=[],ax=[],ay=[],il=[];for(let i=0;i<n;i++){const A=P[i],B=P[(i+1)%n];ax.push(A[0]);ay.push(A[1]);ex.push(B[0]-A[0]);ey.push(B[1]-A[1]);il.push(1/Math.max(1e-6,(B[0]-A[0])**2+(B[1]-A[1])**2))}
  for(let y=0;y<h;y++){const v=(y+.5)/S-PADU;for(let x=0;x<w;x++){const u=(x+.5)/S-PADU;let d=1e9,ins=0,e=0;for(let i=0;i<n;i++){const qx=u-ax[i],qy=v-ay[i],t=cl((qx*ex[i]+qy*ey[i])*il[i],0,1),dx=qx-ex[i]*t,dy=qy-ey[i]*t,g=dx*dx+dy*dy;if(g<d){d=g;e=i}const y1=ay[i],y2=y1+ey[i];if((y1>v)!=(y2>v)&&u<ax[i]+ex[i]*(v-y1)/ey[i])ins=!ins}d=Math.sqrt(d);const o=y*w+x;D[o]=ins?d:-d;F[o]=e;if(ins&&d>inr)inr=d}if(y%24==0)yield}
  const O=p.o||null,hard=m=='m'||m=='c'||m=='g'||m=='s',bw=m=='r'||m=='o'?cl(inr*.8,1.5,11):m=='d'?cl(inr*.7,1.5,9):m=='i'?cl(inr*.45,1.2,5):cl(inr*.36,.9,3.6),dome=m=='o'||m=='d'?inr*.32:m=='r'?inr*.2:inr*.16,gv=p.k==1&&inr>4.5?cl(inr*.36,2.6,6.5):0;
  let sym=1;const cxm=X1/2;for(const q of P){let ok=0;for(const g of P)if(Math.abs(g[0]-(X1-q[0]))<.6&&Math.abs(g[1]-q[1])<.6)ok=1;if(!ok){sym=0;break}}
  const pan=hard&&inr>5.5,rh=cl(inr*.8,7.5,15),cel={};const cell=(u,v)=>{const X=sym?Math.abs(u-cxm):u+3,r=fr((v+rh*.35)/rh),cw=rh*(1.05+h2(r+7,3,s)*1.3),of=sym?cw*.5*(r&1):h2(r+3,9,s)*cw,c=fr((X+of)/cw),lx=X+of-c*cw,ly=v+rh*.35-r*rh;cel.r=r;cel.c=c;cel.id=h2(r+11,c+5,s+40);cel.i2=h2(r+17,c+3,s+80);cel.lx=lx;cel.ly=ly;cel.w=cw;cel.h=rh;const ev=cel.i2<.25?9:Math.min(lx,cw-lx);cel.e=Math.min(ev,Math.min(ly,rh-ly));if(sym&&c==0&&of==0)cel.e=Math.min(cw-lx,Math.min(ly,rh-ly));return cel};
  const nz=(u,v,k,ss,o)=>nf(u*k+40,v*k+40,1024,1024,ss,o);
  // height
  for(let y=0;y<h;y++){const v=(y+.5)/S-PADU;for(let x=0;x<w;x++){const o=y*w+x,d=D[o];if(d<-.6)continue;const u=(x+.5)/S-PADU,q=cl(d/bw,0,1);let z=bw*.85*Math.sqrt(1-(1-q)*(1-q))+dome*sm(0,1,d/inr),c=0;
    if(p.k==2){// cut stone: one plane per edge, flat table on top
      const tb=inr*.5;z=Math.min(d,tb)*1.15}
    else if(hard){if(gv){z-=.75*sm(.75,.25,Math.abs(d-gv));z+=.7*sm(gv,gv+.7,d)}
      if(m=='s'&&inr>3){const r=fr(v/3.4),lx=((u+(r&1)*3.6)%7.2+7.2)%7.2,ly=v-r*3.4;z-=.5*sm(.6,.15,Math.min(lx,ly));c=(h2(r+3,fr((u+(r&1)*3.6)/7.2)+5,s)-.5)*.3}
      else if(pan&&d>(gv||bw)+.6){const k=cell(u,v),e=k.e;z-=.62*sm(.62,.18,e);c=(k.id-.5)*.2;if(e>1.6){
        if(k.id<.13&&k.h>8){const t=((k.ly%2.2)+2.2)%2.2;if(k.ly>2.6&&k.ly<k.h-2.6&&k.lx>2.4&&k.lx<k.w-2.4){z-=t<1.05?.9:0;if(t<1.05)c-=.35}}
        else if(k.id<.24)z+=.75*sm(1.7,2.5,e);
        else if(k.id<.32){const g=Math.hypot(k.lx-k.w/2,k.ly-k.h/2),R=Math.min(k.w,k.h)*.27;z+=.6*sm(R+.5,R-.3,g)-.5*sm(.5,.15,Math.abs(g-R*.55))}
        else if(k.id>.9)z-=.6*sm(1.9,2.4,e)}
        const cx1=Math.min(k.lx,k.w-k.lx),cy1=Math.min(k.ly,k.h-k.ly),g=Math.hypot(cx1-1.75,cy1-1.75);if(k.i2>.4)z+=.42*sm(.75,.35,g)}}
    else if(m=='r'){const a=nz(u,v,.09,s,5),b=nz(u,v,.24,s+9,4);z+=(a-.5)*inr*.5*q+(b-.5)*2.6*q;const cr=1-Math.abs(2*nz(u+a*9,v+b*9,.075,s+20,3)-1);c=sm(.93,.985,cr)*q;z-=c*1.5}
    else if(m=='i'){const f=nz(u,v,.05,s,2);vor(u+60+f*8,v+60,cl(inr*.9,6,13),s,.9);const A=V.id*6.283;z+=(V.dx*Math.cos(A)+V.dy*Math.sin(A))*cl(inr*.3,1,3.2)*q;c=sm(.07,.0,V.e)*q}
    else if(m=='d'){const sc=cl(inr*.33,2.6,5),r=fr(v/(sc*.72)),of=(r&1)*sc*.5,lx=(((u-(sym?cxm:0)+of+sc*.5)%sc)+sc)%sc-sc/2,ly=v-r*sc*.72,g=Math.hypot(lx,ly-sc*.1)/(sc*.62);z+=(1-cl(g,0,1.2))*.95*q;c=sm(.82,1.05,g)*q;if(ly<sc*.1)c*=.6}
    else if(m=='o'){vor(u+60,v+60,cl(inr*.42,3,6.5),s,.9);z+=(1-V.a*V.a*1.6)*1.5*q;c=sm(.16,.02,V.e)*q}
    Hh[o]=z;C[o]=c}if(y%24==0)yield}
  // light it
  const at=(x,y)=>Hh[(y<0?0:y>=h?h-1:y)*w+(x<0?0:x>=w?w-1:x)],Da=(x,y)=>D[(y<0?0:y>=h?h-1:y)*w+(x<0?0:x>=w?w-1:x)],A=p.a,Bc=p.b,rim=p.r||[120,160,255],met=m=='m'?.62:m=='g'?.85:m=='c'?.22:m=='s'?.05:0,gls=m=='i'?60:m=='g'?34:m=='m'?26:m=='o'?22:m=='d'?16:9,spk=m=='i'?.9:m=='g'?.95:m=='m'?.6:m=='o'?.55:m=='d'?.42:m=='c'?.18:.1;
  const Lx=-.24,Ly=-.7,Lz=.67,hl=Math.hypot(Lx,Ly,Lz+1),hx=Lx/hl,hy=Ly/hl,hz=(Lz+1)/hl,o3=[0,0,0],OLW=p.ol||.85,SHD=p.ol?2.2:3,SHK=p.ol?.42:.5,shp=Math.round(SHD*S);
  for(let y=0;y<h;y++){const v=(y+.5)/S-PADU;for(let x=0;x<w;x++){const o=y*w+x,q=o*4,d=D[o],cov=cl(d*S+.5,0,1),dk=cl((d+OLW)*S*.8+.5,0,1);
    const sd=Da(x-Math.round(S*.6),y-shp),sha=!p.ns&&sd>-4.2?SHK*sm(p.ol?-3:-4.2,1.2,sd):0;if(dk<=0){if(sha>0){px[q]=2;px[q+1]=1;px[q+2]=10;px[q+3]=sha*255}continue}
    if(cov<=0){px[q]=7;px[q+1]=5;px[q+2]=16;px[q+3]=Math.max(dk*.92,sha)*255;continue}
    const u=(x+.5)/S-PADU;let nx,ny,z=Hh[o];
    if(p.k==2){const e=F[o],L=Math.hypot(ex[e],ey[e])||1,ar=p.w<0?-1:1,tb=d>inr*.5,f=nz(u,v,.12,s,2)-.5;nx=tb?f*.3:-ey[e]/L*ar;ny=tb?-.12+f*.3:ex[e]/L*ar;const st=tb?1:.92;nx*=st;ny*=st}
    else{const g=.5*S;nx=-(at(x+1,y)-at(x-1,y))*g;ny=-(at(x,y+1)-at(x,y-1))*g}
    const nl=1/Math.hypot(nx,ny,1);nx*=nl;ny*=nl;const nn=nl,c=C[o],gr=nz(u,v,.11,s+50,4),fi=nz(u,v,.7,s+60,2);
    let dif=Math.max(0,nx*Lx+ny*Ly+nn*Lz),sp=Math.pow(Math.max(0,nx*hx+ny*hy+nn*hz),gls)*spk;
    // short cast shadow and cavity darkening
    let occ=0;for(let i=1;i<=5;i++){const zz=at(x-Math.round(i*S*.2),y-Math.round(i*S*.55))-z-i*.42;if(zz>occ)occ=zz}const cav=cl((at(x+2,y)+at(x-2,y)+at(x,y+2)+at(x,y-2))*.25-z,-1,1.2),ao=(1-cl(occ*.42,0,.55))*(1-cl(cav*.55,0,.5));
    const ty=cl(v/Math.max(1,Y1),0,1),k=.12+.62*ty;for(let i=0;i<3;i++)o3[i]=A[i]+(Bc[i]-A[i])*k;
    if(m=='i'){mul(o3,(p.k==2?.62:.74)+.3*gr);mix(o3,[14,52,120],cl(.5-d/inr*.2-gr*.4,0,.5));mix(o3,[238,250,255],c*.75)}
    else if(m=='r'){mul(o3,.62+.75*gr);if(p.g){const hot=c*sm(.42,.6,nz(u,v,.045,s+70,2));mix(o3,[60,8,4],hot*.6)}else mul(o3,1-c*.6)}
    else if(m=='d'){mul(o3,1-c*.5);mul(o3,.82+.36*gr);const bl=sm(inr*.35,inr*.9,d)*(sym?1:.6);mix(o3,Bc,-.0);o3[0]+=bl*22;o3[1]+=bl*18;o3[2]+=bl*14}
    else if(m=='o'){mul(o3,1-c*.55);mul(o3,.8+.42*gr);mix(o3,Bc,c*.4)}
    else{mul(o3,1+c);mul(o3,.84+.3*gr);if(m=='c'){const f=nz(u,v,.07,s+90,3);if(f>.54)mul(o3,.74);else if(f<.42)mul(o3,1.16)}
      const dr=nz(u,v*.16,.55,s+30,3);mul(o3,1-.3*sm(.55,.8,dr)*sm(.2,1,ty))}
    const amb=.26+.2*(1-(ny+1)/2);for(let i=0;i<3;i++)o3[i]*=(amb*(i==2?1.18:1)+dif*(i==0?1.04:i==2?.93:1)*1.02)*ao;
    if(met){const ry=2*nn*ny,e=ry<-.02?.5+.5*sm(-1,-.02,ry)*1:.12+.42*sm(.8,.02,ry),rf=e*e;const t=.55+.45*met;for(let i=0;i<3;i++){const tint=(A[i]*.62+255*.38)*rf*(i==2?1.08:1);o3[i]=o3[i]*(1-met*.42)+tint*met*.5*ao*t}}
    // bare metal on the edges, scratches
    if(hard&&m!='s'){const ed=sm(.35,.75,d)*sm(1.9,.9,d),wr=ed*sm(.5,.68,nz(u,v,.32,s+15,3));mix(o3,[226,224,220],wr*.5*(ny<.25?1:.35));const sc=1-Math.abs(2*nz(u+v*.6,v-u*.5,.045,s+25,2)-1);if(sc>.992&&fi>.45)mix(o3,[236,236,240],.35)}
    for(let i=0;i<3;i++)o3[i]+=255*sp*ao*(i==0?1:i==1?.98:.96);
    const fre=Math.pow(1-nn,2.2)*sm(.1,.8,ny)*(m=='i'?1.1:.75);add(o3,rim,fre*.8);
    if(m=='i'){const fr2=Math.pow(1-nn,1.6);add(o3,[150,215,255],fr2*.35)}
    if(m=='r'&&p.g){const hot=c*sm(.4,.58,nz(u,v,.045,s+70,2));if(hot>.02){o3[0]+=(255-o3[0])*hot;o3[1]+=(132+90*hot-o3[1])*hot*.9;o3[2]+=(40-o3[2])*hot*.7}else{const nr=sm(.3,1,1-Math.abs(2*nz(u,v,.045,s+70,2)-1.1))*.0;add(o3,[255,80,20],nr)}}
    if(p.k==2){const f=nz(u+nx*9,v+ny*9,.16,s+33,2),fl=Math.pow(cl(1-Math.abs(2*f-1),0,1),7);add(o3,p.a,fl*.3);const ed=sm(.8,.1,Math.abs(d-inr*.5))*.5;add(o3,[255,255,255],ed*.32);let e2=1e9;const e=F[o];for(let i=0;i<n;i++)if(i!=e){const qx=u-ax[i],qy=v-ay[i],t=cl((qx*ex[i]+qy*ey[i])*il[i],0,1);e2=Math.min(e2,Math.hypot(qx-ex[i]*t,qy-ey[i]*t))}if(d<inr*.5)add(o3,[255,255,255],sm(.55,.05,e2-d)*.3)}
    // thin bright lip along the outline, then the dark contour blends in with the anti-aliased edge
    add(o3,[255,255,255],sm(1.1,.45,d)*sm(0,.4,d)*.16*(ny<0?1:.2));
    const al=cov;px[q]=o3[0]*al+7*(1-al);px[q+1]=o3[1]*al+5*(1-al);px[q+2]=o3[2]*al+16*(1-al);px[q+3]=255*Math.max(al,dk*.92)}if(y%16==0)yield}
  return{w,h,d:px}}

return{has:Object.keys(T).map(Number),job:(k,a,b)=>{if(k[0]=='h')return sculpt(a);const c=k[0],i=+k.slice(1);return c=='s'?tile(i):c=='n'?neb(i,a,b):c=='d'?disc(i):earth()}}}
