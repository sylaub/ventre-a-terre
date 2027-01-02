/* ========== Base : canvas, son, outils de dessin ========== */
const $=i=>document.getElementById(i),cv=$('c'),g=cv.getContext('2d',{alpha:false});
const TAU=Math.PI*2,INK='#111',RED='#e0322b',YEL='#f8cf22',BLU='#2563c4',GRN='#2f8f4e',FONT='Dela,"Arial Black",sans-serif';
const RM=matchMedia('(prefers-reduced-motion:reduce)').matches;
const rnd=(a,b)=>a+Math.random()*(b-a),clamp=(v,a,b)=>Math.max(a,Math.min(b,v)),hyp=Math.hypot,pick=a=>a[Math.random()*a.length|0];
const hash=n=>{const s=Math.sin(n*127.1)*43758.5453;return s-Math.floor(s)};
/* Repère : y=0 au sol, négatif vers le haut ; z=0 plan du personnage, z>0 vers le fond. */
const F=900,E=250;
const VERSION='2.0'; /* à augmenter à chaque modification ; affiché sur l'accueil */
let diff=1,chap=0; /* diff : 0 facile (bulles), 1 normal */
let W,H,D,U,VW,VH,G,CX,DX,cam=0,T=0,mode='title',S=null,best=0,muted=false,tone1,tone2,spr={};
/* Ville et personnage choisis ; KIND, drawRat… pointent vers ceux de la ville en cours */
const VILLES={},PERSOS={};let CV,CP,KIND,drawRat,SHOPS,TAGS;
const VOLET=['#7ea9bd','#6d9068','#8d5b3e','#b9b3a2','#4b7f99'];
/* ---------- Sons ---------- */
let ac=null,out,nbuf,scratch,step=0,nextBeat=0;
let silent=null;
function unmuteIOS(){
  try{if(navigator.audioSession)navigator.audioSession.type='playback'}catch(e){}
  if(!/iP(ad|hone|od)/.test(navigator.userAgent)&&!(/Mac/.test(navigator.userAgent)&&navigator.maxTouchPoints>1))return;
  if(!silent){const n=8000,b=new Uint8Array(44+n),v=new DataView(b.buffer),w=(o,t)=>{for(let i=0;i<t.length;i++)b[o+i]=t.charCodeAt(i)};
    w(0,'RIFF');v.setUint32(4,36+n,true);w(8,'WAVEfmt ');v.setUint32(16,16,true);v.setUint16(20,1,true);v.setUint16(22,1,true);v.setUint32(24,8000,true);v.setUint32(28,8000,true);v.setUint16(32,1,true);v.setUint16(34,8,true);w(36,'data');v.setUint32(40,n,true);b.fill(128,44);
    let t='';for(const x of b)t+=String.fromCharCode(x);silent=new Audio('data:audio/wav;base64,'+btoa(t));silent.loop=true;silent.setAttribute('playsinline','')}
  if(silent.paused&&!document.hidden){const p=silent.play();if(p)p.catch(()=>{})}
}
function audio(){
  unmuteIOS();
  if(!ac){const A=window.AudioContext||window.webkitAudioContext;if(!A)return;ac=new A();out=ac.createGain();out.gain.value=muted?0:1.5;
    const c=ac.createDynamicsCompressor();out.connect(c);c.connect(ac.destination);
    nbuf=ac.createBuffer(1,ac.sampleRate,ac.sampleRate);const d=nbuf.getChannelData(0);for(let i=0;i<d.length;i++)d[i]=Math.random()*2-1;
    const s=ac.createBufferSource(),q=ac.createBiquadFilter();scratch=ac.createGain();s.buffer=nbuf;s.loop=true;q.type='bandpass';q.frequency.value=3200;scratch.gain.value=0;s.connect(q);q.connect(scratch);scratch.connect(out);s.start()}
  if(ac.state!=='running')ac.resume().catch(()=>{});
}
function tone(f,f2,dur,vol=.2,type='triangle',at=0){if(!ac)return;const t=ac.currentTime+Math.max(0,at),o=ac.createOscillator(),v=ac.createGain();o.type=type;o.frequency.setValueAtTime(f,t);o.frequency.exponentialRampToValueAtTime(f2,t+dur);v.gain.setValueAtTime(.0001,t);v.gain.exponentialRampToValueAtTime(vol,t+.01);v.gain.exponentialRampToValueAtTime(.0001,t+dur);o.connect(v);v.connect(out);o.start(t);o.stop(t+dur+.02)}
function hiss(f,f2,dur,vol,at=0){if(!ac)return;const t=ac.currentTime+Math.max(0,at),s=ac.createBufferSource(),q=ac.createBiquadFilter(),v=ac.createGain();s.buffer=nbuf;s.loop=true;q.type='bandpass';q.frequency.setValueAtTime(f,t);q.frequency.exponentialRampToValueAtTime(f2,t+dur);v.gain.setValueAtTime(vol,t);v.gain.exponentialRampToValueAtTime(.0001,t+dur);s.connect(q);q.connect(v);v.connect(out);s.start(t,Math.random()*.9);s.stop(t+dur+.02)}
const PENTA=[523,587,659,784,880,1047,1175,1319,1568];
const sfx={
  eat(n){for(const a of[0,.07])hiss(1500,500,.06,.3,a);const f=PENTA[Math.min(n,8)];tone(f,f,.15,.16,'triangle',.03)},
  jump(){tone(260,620,.16,.16)},land(){hiss(400,150,.08,.2)},
  bite(){hiss(2200,300,.16,.6);tone(160,50,.25,.5,'sine');tone(1000,360,.35,.2,'triangle',.08)},
  stomp(){tone(300,90,.16,.3,'square');tone(2400,900,.18,.08,'square',.04)},
  life(){[523,784,1047].forEach((f,k)=>tone(f,f,.2,.16,'sine',k*.09))},
  page(){hiss(700,3000,.35,.4)},
  over(){[523,440,349,262].forEach((f,k)=>tone(f,f*.98,.34,.2,'triangle',k*.2))},
  win(){[523,659,784,1047,784,1047].forEach((f,k)=>tone(f,f,.2,.2,'triangle',k*.12))}};
/* un « ouaf » : voix rauque et souffle passés dans trois formants */
function woof(at,p){ // un « ouaf » : voix rauque et souffle passés dans trois formants
  if(!ac)return;const t=ac.currentTime+at+.01,o=ac.createOscillator(),o2=ac.createOscillator(),n=ac.createBufferSource(),ng=ac.createGain(),mix=ac.createGain(),sh=ac.createWaveShaper(),env=ac.createGain();
  for(const[q,k]of[[o,1],[o2,.507]]){q.type='sawtooth';q.frequency.setValueAtTime(290*p*k,t);q.frequency.exponentialRampToValueAtTime(540*p*k,t+.045);q.frequency.exponentialRampToValueAtTime(400*p*k,t+.11);q.frequency.exponentialRampToValueAtTime(190*p*k,t+.22);q.connect(mix);q.start(t);q.stop(t+.26)}
  n.buffer=nbuf;n.loop=true;ng.gain.setValueAtTime(.9,t);ng.gain.exponentialRampToValueAtTime(.25,t+.09);n.connect(ng);ng.connect(mix);n.start(t,Math.random()*.7);n.stop(t+.26);
  const c=new Float32Array(257);for(let i=0;i<257;i++)c[i]=Math.tanh((i/128-1)*2.6);sh.curve=c;mix.gain.value=.55;mix.connect(sh);
  for(const[f,q,v]of[[620,2.2,1],[1250,3,.8],[2700,3.5,.35]]){const b=ac.createBiquadFilter(),g2=ac.createGain();b.type='bandpass';b.Q.value=q;b.frequency.setValueAtTime(f*.7*p,t);b.frequency.exponentialRampToValueAtTime(f*1.15*p,t+.05);b.frequency.exponentialRampToValueAtTime(f*.65*p,t+.22);g2.gain.value=v;sh.connect(b);b.connect(g2);g2.connect(env)}
  env.gain.setValueAtTime(.0001,t);env.gain.exponentialRampToValueAtTime(.62,t+.014);env.gain.setValueAtTime(.62,t+.075);env.gain.exponentialRampToValueAtTime(.0001,t+.24);env.connect(out);
}
function couic(at,p){ // petit cri de lapin puis patte qui tambourine
  tone(880*p,1720*p,.07,.2,'triangle',at);tone(1720*p,1180*p,.09,.16,'triangle',at+.07);tone(1760*p,2500*p,.05,.05,'square',at+.02);
  tone(150,62,.09,.42,'sine',at+.2);hiss(420,180,.05,.3,at+.2)}
/* ---------- Musiques communes ---------- */
const CH=[[220,261.6,329.6],[174.6,220,261.6],[146.8,174.6,220],[164.8,207.7,246.9]],RIFF=[2,-1,1,2,-1,1,0,-1,2,1,-1,2,1,0,1,-1];
function keys(f,at,v){tone(f,f*.999,.5,v,'triangle',at);tone(f*2,f*2,.22,v*.45,'sine',at);tone(f*3,f*3,.06,v*.2,'sine',at)}
function rap(at){
  const b=step%16,bar=step>>4,c=CH[(bar>>1)%4],odd=bar%2,kick=(odd?[0,3,10,13]:[0,7,10]).includes(b);
  if(kick){tone(165,46,.2,.4,'sine',at);hiss(900,300,.02,.14,at);tone(c[0]/2,c[0]/2*.985,.3,.2,'triangle',at)}
  if(b===4||b===12){hiss(1900,900,.15,.3,at);tone(230,150,.09,.15,'triangle',at)}
  if(b%2===0)hiss(8200,7000,.035,b%4?.1:.06,at);else if(b===15||(odd&&b===7))hiss(8200,7000,.03,.07,at);
  if(b===6&&!odd)hiss(7000,5000,.16,.06,at);
  if(b%2===0){const k=RIFF[(b>>1)+odd*8];if(k>=0)keys(c[k]*2,at,.085)}
  if(b===0&&!odd)for(const f of c)tone(f,f*1.002,1.1,.028,'sawtooth',at);
  if(Math.random()<.3)hiss(5200,3800,.008,.07,at);
  if(bar%4===3&&b>11)hiss(b%2?2800:500,b%2?500:2800,.085,.2,at); // scratch
}
const SUN=[[130.8,164.8,196,246.9],[110,130.8,164.8,196],[87.3,130.8,174.6,220],[98,146.8,196,246.9]];
function sunset(at){const b=step%16,bar=step>>4,c=SUN[(bar>>1)%4];
  if(b%4===0)tone(140,48,.17,.36,'sine',at);if(b===4||b===12)hiss(1700,1000,.17,.22,at);if(b%4===2)hiss(8500,7500,.05,.07,at);
  if(b%2===0)tone(c[0]/(b%4?1:2),c[0]/(b%4?1:2)*.995,.15,.2,'triangle',at);
  const f=c[[0,1,2,3,2,1,3,2][b%8]]*(b>7?4:2);tone(f,f,.16,.042,'square',at);tone(f,f,.13,.014,'square',at+.3);
  if(b===0&&bar%2===0)for(const n of c)tone(n*2,n*2.004,1.9,.026,'sawtooth',at);
  if(bar%8>3&&[0,6,10].includes(b)){const n=c[(b+bar)%4]*4;tone(n*.985,n,.32,.06,'triangle',at)}
}
function reed(f,at,d,v){tone(f,f,d,v,'sawtooth',at);tone(f*1.006,f*1.006,d,v,'square',at)}
function music(){if(!ac||mode!=='play')return void(nextBeat=0);if(ac.currentTime>nextBeat+.3)nextBeat=ac.currentTime+.05;
  while(nextBeat<ac.currentTime+.15){const[f,bpm,sw]=CV.BEAT[S.stage];f(nextBeat-ac.currentTime);nextBeat+=60/bpm/4*(step%2?2-sw:sw);step++}}
/* ---------- Outils de dessin ---------- */
const P=s=>new Path2D(s);
function ink(p,fill,lw=3.5){if(fill){g.fillStyle=fill;p?g.fill(p):g.fill()}g.strokeStyle=INK;g.lineWidth=lw;p?g.stroke(p):g.stroke()}
const path=(...a)=>{g.beginPath();for(let i=0;i<a.length;i+=2)i?g.lineTo(a[i],a[i+1]):g.moveTo(a[i],a[i+1]);g.closePath()};
const circ=(x,y,r,r2=r,a=0)=>{g.beginPath();g.ellipse(x,y,r,r2,a,0,TAU)};
function makeTones(){
  const mk=(r,c)=>{const n=Math.max(6,Math.round(7*D)),t=document.createElement('canvas');t.width=t.height=n;const q=t.getContext('2d');q.fillStyle=c;for(const[x,y]of[[0,0],[1,0],[0,1],[1,1],[.5,.5]]){q.beginPath();q.arc(x*n,y*n,r*n,0,TAU);q.fill()}
    const p=g.createPattern(t,'repeat');p.setTransform(new DOMMatrix().scale(1/(D*U)));return p};
  tone1=mk(.13,'#111');tone2=mk(.25,'#111');
}
let g_=null;
function sprite(w,h,f){const c=document.createElement('canvas'),k=D*U*.9;c.width=w*k;c.height=h*k;const o=g_;g_=c.getContext('2d');g_.scale(k,k);g_.translate(w/2,h);g_.lineJoin=g_.lineCap='round';f(g_);g_=o;return{c,w,h}}
const put=(s,x=0,y=0,k=1)=>g.drawImage(s.c,x-s.w*k/2,y-s.h*k,s.w*k,s.h*k);
function cloudPath(q,x,y,rx,ry,n,sd){q.beginPath();const pts=[];for(let i=0;i<n;i++){const a=i/n*TAU+hash(sd+i)*.25;pts.push([x+Math.cos(a)*rx*(.88+hash(sd+i*3)*.2),y+Math.sin(a)*ry*(.88+hash(sd+i*7)*.2)])}
  pts.forEach((p,i)=>{const n2=pts[(i+1)%n],mx=(p[0]+n2[0])/2,my=(p[1]+n2[1])/2,dx=mx-x,dy=my-y,l=hyp(dx/rx,dy/ry)||1;if(!i)q.moveTo(...p);q.quadraticCurveTo(x+dx/l*1.32,y+dy/l*1.32,...n2)});q.closePath()}
function leaves(q,x,y,rx,ry,sd,base,dark){
  cloudPath(q,x,y,rx,ry,11,sd);q.fillStyle=base;q.fill();q.save();q.clip();q.fillStyle=dark;cloudPath(q,x+rx*.2,y+ry*.62,rx*1.02,ry*.72,12,sd+5);q.fill();
  q.strokeStyle='#fff';q.lineWidth=3;for(let i=0;i<9;i++){const a=x+(hash(sd+i)*1.5-.85)*rx,b=y-ry*(.15+hash(sd+i*2)*.65);q.beginPath();q.arc(a,b,6+hash(i)*7,3.5,5.8);q.stroke()}
  q.strokeStyle=INK;q.lineWidth=2.5;for(let i=0;i<12;i++){const a=x+(hash(sd+i*4)*1.8-.9)*rx,b=y+(hash(sd+i*9)*1.4-.6)*ry;q.beginPath();q.arc(a,b,5+hash(i)*6,.3,2.7);q.stroke()}
  q.restore();cloudPath(q,x,y,rx,ry,11,sd);q.strokeStyle=INK;q.lineWidth=4.5;q.stroke()}
function trunk(q,pts,w,c){q.beginPath();q.moveTo(-w,0);q.quadraticCurveTo(pts[0]-w*.5,pts[1]*.5,pts[0]-w*.45,pts[1]);q.lineTo(pts[0]+w*.45,pts[1]);q.quadraticCurveTo(pts[0]+w*.7,pts[1]*.5,w,0);q.closePath();q.fillStyle=c;q.fill();q.strokeStyle=INK;q.lineWidth=4.5;q.stroke();q.lineWidth=2.5;for(let i=1;i<9;i++){const y=pts[1]*i/9;q.beginPath();q.moveTo(pts[0]*i/9-w*.3,y);q.lineTo(pts[0]*i/9+w*.25,y-12);q.stroke()}}
const ABC={A:'0,14 5,0 10,14;2,9 9,8',C:'10,2 3,0 0,7 4,14 10,12',D:'1,14 1,0 9,4 9,10 1,14',E:'10,0 1,1 1,14 10,13;1,7 8,6',F:'1,14 1,0 10,0;1,7 8,6',G:'10,2 3,0 0,7 4,14 10,13 10,7 6,7',H:'1,0 1,14;9,0 9,14;1,7 9,7',I:'4,0 5,14',K:'1,0 1,14;9,0 1,8 10,14',L:'1,0 1,14 10,13',M:'0,14 1,0 5,9 9,0 10,14',N:'0,14 1,0 9,14 10,0',O:'5,0 0,6 4,14 10,8 5,0',P:'1,14 1,0 9,3 8,7 1,8',R:'1,14 1,0 9,3 8,7 1,7 10,14',S:'10,1 2,0 1,5 9,8 8,14 0,13',T:'0,1 10,0;5,0 5,14',U:'0,0 1,12 5,14 9,12 10,0',B:'1,14 1,0 8,2 7,6 1,7 9,9 8,13 1,14',X:'0,0 10,14;10,0 0,14',Z:'0,0 10,0 0,14 10,13',J:'9,0 8,12 4,14 0,10',V:'0,0 5,14 10,0',Y:'0,0 5,7 10,0;5,7 5,14',6:'8,0 1,7 2,13 7,14 9,9 1,8',9:'9,6 2,7 1,2 6,0 9,3 8,14',0:'5,0 0,6 4,14 10,8 5,0;8,2 2,12',1:'2,3 5,0 5,14',3:'1,0 9,1 4,6 9,10 1,14'};
function tagSprite(w,c,sd){return sprite(w.length*30+70,96,q=>{q.translate(-w.length*15,-74);q.transform(1,-.08,-.22,1,14,0);q.strokeStyle=q.fillStyle=c;q.lineWidth=6.5;
  [...w].forEach((ch,i)=>{const o=i*30,j=(hash(sd+i)-.5)*9,k=3+hash(sd*3+i)*.7;for(const l of ABC[ch].split(';')){q.beginPath();l.split(' ').forEach((a,n)=>{const[x,y]=a.split(',').map(Number);n?q.lineTo(o+x*k*.92,j+y*k):q.moveTo(o+x*k*.92,j+y*k)});q.stroke()}});
  const e=w.length*30;q.lineWidth=5;q.beginPath();q.moveTo(-4,58);q.quadraticCurveTo(e*.5,48,e+6,54);q.lineTo(e-8,46);q.moveTo(e+6,54);q.lineTo(e-6,64);q.stroke();
  if(sd%2){q.lineWidth=4;q.beginPath();[[2,-8],[0,-24],[9,-15],[15,-27],[21,-15],[30,-24],[28,-8]].forEach(a=>q.lineTo(...a));q.closePath();q.stroke()}
  for(let i=0;i<3;i++){const x=hash(sd+i*5)*e;q.lineWidth=2.5;q.beginPath();q.moveTo(x,42);q.lineTo(x,56+hash(i+sd)*16);q.stroke()}})}
function pieceSprite(w,a,b,bg,sd){return sprite(w.length*74+110,190,q=>{ // graff en lettres bulles
  const W2=w.length*74;cloudPath(q,0,-92,W2/2+18,66,14,sd);q.fillStyle=bg;q.fill();q.lineWidth=5;q.strokeStyle=INK;q.stroke();q.font='96px '+FONT;q.textAlign='center';q.textBaseline='middle';
  const L=[...w].map((c,i)=>({c,x:(i-(w.length-1)/2)*70,y:-92+(hash(sd+i)-.5)*20,a:(hash(sd+i*2)-.5)*.34,k:1+hash(sd+i*3)*.22})),each=f=>L.forEach(l=>{q.save();q.translate(l.x,l.y);q.rotate(l.a);q.scale(l.k,l.k*1.12);f(l);q.restore()});
  q.fillStyle=INK;each(l=>{q.lineWidth=24;q.strokeText(l.c,7,8);q.strokeText(l.c,0,0)});
  q.strokeStyle='#fff';each(l=>{q.lineWidth=12;q.strokeText(l.c,0,0)});
  const G2=q.createLinearGradient(0,-46,0,46);G2.addColorStop(0,a);G2.addColorStop(.5,a);G2.addColorStop(.52,b);G2.addColorStop(1,b);
  each(l=>{q.strokeStyle=INK;q.lineWidth=7;q.strokeText(l.c,0,0);q.fillStyle=G2;q.fillText(l.c,0,0);q.fillStyle='#fff';q.beginPath();q.ellipse(-17,-25,7,3.5,-.6,0,TAU);q.fill()});
  q.lineCap='round';for(let i=0;i<7;i++){const x=(hash(sd+i*4)-.5)*W2;q.strokeStyle=i%2?a:b;q.lineWidth=5;q.beginPath();q.moveTo(x,-42);q.lineTo(x,-24+hash(i+sd)*18);q.stroke()}
  for(let i=0;i<16;i++){q.fillStyle=i%2?a:b;q.beginPath();q.arc((hash(sd+i*9)-.5)*(W2+70),-150+hash(sd+i*11)*130,1.5+hash(i)*3.5,0,TAU);q.fill()}})}
/* ---------- 3D : boîtes en perspective ---------- */
let Z=0,VX=0;
const dp=(x,y,d)=>{const k=(F+Z)/(F+Z+d);return[VX+(x-VX)*k,-E+(y+E)*k]};
const quad=(a,b,c,d,f,lw)=>{path(...a,...b,...c,...d);if(f){g.fillStyle=f;g.fill()}if(lw){g.strokeStyle=INK;g.lineWidth=lw;g.stroke()}};
function box(x,y,w,h,d0,d1,cf,cs,ct,lw=3){ // y : base ; d0 avant, d1 arrière
  const x2=x+w,t=y-h,A=dp(x,y,d0),B=dp(x2,y,d0),C=dp(x2,t,d0),Q=dp(x,t,d0),a=dp(x,y,d1),b=dp(x2,y,d1),c=dp(x2,t,d1),q=dp(x,t,d1);
  if(x>VX)quad(A,a,q,Q,cs,lw);if(x2<VX)quad(B,b,c,C,cs,lw);
  if(t>-E)quad(Q,q,c,C,ct||cs,lw);if(y<-E)quad(A,a,b,B,ct||cs,lw);
  quad(A,B,C,Q,cf,lw);
}
function windowAt(x,y,w,h,sh,sd){
  g.fillStyle='#2b2b2b';g.fillRect(x,y-h,w,h);g.fillStyle='#fff';g.beginPath();g.moveTo(x+w*.15,y-h*.95);g.lineTo(x+w*.45,y-h*.95);g.lineTo(x+w*.1,y-h*.5);g.fill();
  g.strokeStyle=INK;g.lineWidth=3;g.strokeRect(x,y-h,w,h);g.strokeStyle='#eee';g.lineWidth=4;g.beginPath();g.moveTo(x+w/2,y-h+2);g.lineTo(x+w/2,y-2);g.stroke();
  const o=w*.56;for(const a of[x-o,x+w]){g.fillStyle=sh;g.fillRect(a,y-h-2,o,h+4);g.strokeStyle=INK;g.lineWidth=3;g.strokeRect(a,y-h-2,o,h+4);g.lineWidth=1.6;g.beginPath();for(let k=1;k<9;k++){g.moveTo(a+4,y-h+k*h/9);g.lineTo(a+o-4,y-h+k*h/9)}g.stroke()}
}
