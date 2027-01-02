/* ========== Moteur de jeu ========== */
const WARN=[[1.35,1.15,1.1,1.05,1.05,1],[.85,.8,.77,.74,.73,.72]],DIF=[0,1,1.2,1.4,1.45,1.55];
function build(st){const sc=[],food=[],nests=[],plats=[],L=CV.LEN[st],kinds=CV.menu[CP.regime][st],bonus=CP.regime==='lapin'?'botte':CV.bonus;
  CV.decor(st,sc,L);sc.push({t:'gate',x:L+60,z:60,label:CV.gates[st]});
  const add=(x,y,k)=>food.push({x,y,k:k||pick(kinds)});let life=0;
  for(let x=1000;x<L-500;){const r=Math.random();
    if(r<.24){for(let i=0;i<5;i++)add(x+i*62,-70-Math.sin(i/4*Math.PI)*110);x+=330}
    else if(r<.52){const y=-rnd(215,300);for(let i=0;i<5;i++)add(x+i*80,y);add(x+420,y-10,bonus);x+=500}
    else if(r<.7){for(let i=0;i<7;i++)add(x+i*75,-110-i*30);x+=560}
    else if(r<.85){plats.push({x0:x-95,x1:x+95,y:-52});sc.push({t:CV.plat[st],x,z:4,sd:sc.length});for(let i=0;i<3;i++)add(x-55+i*55,-100);x+=250}
    else{for(let i=0;i<4;i++)add(x+i*70,-55);x+=300}
    if(!life&&x>L*.5){add(x+60,-250,'vie');life=1;x+=130}
    x+=rnd(130,260)}
  // cachettes : certaines sont vides, d'autres non
  for(let x=1500;x<L-350;){const rat=Math.random()<.5+DIF[st]*.12+x/L*.12;const o={t:CV.cache[st],x,z:42,c:pick(['#2f8a57','#2f8a57','#5b6168']),lid:pick([YEL,'#2f8a57',BLU]),sd:x|0,shake:0};sc.push(o);nests.push({o,rat,st:0,warn:WARN[diff][st],trig:rnd(250,340),t:0});x+=rnd(430,700)-DIF[st]*50}
  sc.sort((a,b)=>b.z-a.z);return{sc,food,nests,plats,L};
}
function load(st){step=0;nextBeat=0;S.stage=st;S.lv=build(st);Object.assign(S.dog,{x:120,y:0,vy:0,on:true,jumps:0,sl:0,line:false,mood:'',inv:1.5,blink:0,tilt:0});S.lines=[];S.rats=[];S.cur=null;S.ink=INKMAX;S.banner=2.6}
const INKMAX=1050;
let toastT=0;
function toast(m,d=2.5){$('toast').textContent=m;$('toast').classList.add('on');toastT=d}
const mult=()=>Math.min(5,1+Math.floor(S.combo/5));
function hud(){$('score').textContent=S.score;const m=mult();$('combo').hidden=m<2;$('combo').textContent='×'+m;$('lives').innerHTML=[0,1,2].map(i=>`<svg viewBox="-36 -34 72 64" class="${i<S.lives?'':'off'}"><path d="M0 24C-46-4-24-36 0-14C24-36 46-4 0 24Z"/></svg>`).join('');$('lives').setAttribute('aria-label',S.lives+' vies')}
function sfxText(x,y,s,o={}){S.pops.push({x,y,s,l:o.l||.8,m:o.l||.8,k:o.k||34,c:o.c||'#fff',r:rnd(-.2,.12)})}
function burst(x,y,n,cols,sp){for(let i=0;i<(RM?n/3:n)&&S.parts.length<220;i++){const a=rnd(0,TAU),v=rnd(.3,1)*sp;S.parts.push({x,y,vx:Math.cos(a)*v+120,vy:Math.sin(a)*v-80,l:rnd(.25,.6),r:rnd(3,8),c:cols[i%cols.length],a})}}
function surface(x,lo,hi){ // surface la plus haute entre lo (haut) et hi (bas)
  let b=null;const t=y=>{if(y>=lo&&y<=hi&&(b===null||y<b))b=y};t(0);
  for(const p of S.lv.plats)if(x>p.x0&&x<p.x1)t(p.y);
  for(const l of S.lines){if(x<l.x0||x>l.x1)continue;const q=l.p;for(let i=1;i<q.length;i++){const a=q[i-1],c=q[i];if((a.x<=x&&c.x>=x)||(c.x<=x&&a.x>=x)){const w=c.x-a.x;t(Math.abs(w)<.01?Math.min(a.y,c.y):a.y+(c.y-a.y)*(x-a.x)/w)}}}
  return b}
function stomp(r){ // écraser par le haut : 50 points, de plus en plus si l'on enchaîne sans retoucher le sol
  const d=S.dog;S.chain=Math.min(4,(S.chain||0)+1);S.combo++;S.comboT=3;const p=50*S.chain*mult();
  r.dead=1;r.rot=0;r.vy=-380;r.vx=260;d.vy=-520;d.jumps=1;d.mood='happy';d.moodT=.5;S.score+=p;S.stomped++;S.shake=RM?0:5;sfx.stomp();tone(PENTA[S.chain*2],PENTA[S.chain*2],.18,.16,'triangle',.08);
  sfxText(r.x+40,d.y-185,['','BOING !','DOUBLE !','TRIPLE !','SUPER !'][S.chain]+' +'+p,{k:36+S.chain*3,c:YEL,l:1});burst(r.x,r.y-30,14,[YEL,'#fff',INK],300);hud()}
function bite(r){const d=S.dog;S.lives--;S.combo=0;d.inv=d.blink=2;d.mood='hurt';d.moodT=1;S.shake=RM?0:16;S.stop=.13;S.flash=RM?0:.13;r.vx=190;r.vy=-340;r.f=-1;r.hop=9;
  sfxText(d.x+70,d.y-130,'CROC !',{k:66,c:RED,l:1});burst(d.x+50,d.y-50,18,[RED,'#fff',INK],380);sfx.bite();hud();if(d.on){d.vy=-330;d.on=false;d.jumps=1;d.y-=2}if(S.lives<=0){S.dead=1.5;sfx.over()}}
function fx(dt){for(const p of S.parts){p.l-=dt;p.vy+=700*dt;p.x+=p.vx*dt;p.y+=p.vy*dt}S.parts=S.parts.filter(p=>p.l>0);for(const p of S.pops){p.l-=dt;p.y-=36*dt}S.pops=S.pops.filter(p=>p.l>0);S.shake*=Math.exp(-dt*8);S.flash-=dt}
function panel(h,b,s){$('oh').textContent=h;$('again').textContent=b;$('final').textContent=S.score;$('stats').textContent=s;$('over').hidden=false;$('hud').hidden=true;$('toast').classList.remove('on')}
function brush(l){ // trait de plume à épaisseur variable
  const p=l.p,n=p.length;if(n<2)return;const a=l===S.cur?1:clamp(l.l*1.5,0,1);g.globalAlpha=a;
  for(const[k,c]of[[1.9,'#fff'],[1,INK]]){g.fillStyle=c;g.beginPath();const R=[];for(let i=0;i<n;i++){const u=p[Math.max(0,i-1)],v=p[Math.min(n-1,i+1)],h=hyp(v.x-u.x,v.y-u.y)||1,q=i/(n-1),w=(4+6*Math.sin(Math.min(1,q*1.25)*Math.PI*.8)+hash(i)*1.4)*(k>1?1:1)+(k>1?4:0),nx=-(v.y-u.y)/h*w,ny=(v.x-u.x)/h*w,x=p[i].x-cam,y=G+p[i].y+7;g.lineTo(x+nx,y+ny);R.push([x-nx,y-ny])}for(let i=n-1;i>=0;i--)g.lineTo(...R[i]);g.closePath();g.fill()}
  g.globalAlpha=1}
function alertBubble(n){ // bulle « ! » avec compte à rebours, collée au bord si la cachette est hors champ
  const q=clamp(n.t/n.warn,0,1),x=clamp(n.o.x-cam,50,VW-54),y=G-172,k=(1+Math.max(0,.18-(n.warn-n.t))*3)*(1+Math.sin((1-q)*(1-q)*46)*.07);
  g.save();g.translate(x,y);g.scale(k,k);path(-12,30,12,30,clamp(n.o.x-cam-x,-40,60),62);ink(0,'#fff',4);circ(0,0,38);ink(0,'#fff',4);g.fillStyle='#fff';g.fillRect(-9,28,18,8);
  g.strokeStyle='#e8e8e8';g.lineWidth=8;g.beginPath();g.arc(0,0,30,0,TAU);g.stroke();g.strokeStyle=RED;g.beginPath();g.arc(0,0,30,-Math.PI/2,-Math.PI/2+TAU*q);g.stroke();text('!',0,1,38,RED,'center',.16);g.restore()}
function speed(k){g.fillStyle=INK;const cx=DX+60,cy=G-90,R=hyp(VW,VH);for(let i=0;i<34;i++){const a=hash(i+(T*14|0)*37)*TAU,r=R*(.52+hash(i*3+(T*14|0))*.22),w=.006+hash(i)*.012*k;path(cx+Math.cos(a)*r,cy+Math.sin(a)*r,cx+Math.cos(a-w)*R*1.3,cy+Math.sin(a-w)*R*1.3,cx+Math.cos(a+w)*R*1.3,cy+Math.sin(a+w)*R*1.3);g.fill()}}
function text(s,x,y,k,c,al='center',lw=.28){g.font=k+'px '+FONT;g.textAlign=al;g.textBaseline='middle';g.lineJoin='round';g.strokeStyle=INK;g.lineWidth=k*lw;g.strokeText(s,x,y);g.fillStyle=c;g.fillText(s,x,y)}
function jump(){const d=S.dog;if(d.on)d.jumps=0;if(d.jumps>=2)return;d.vy=d.jumps?-560*CP.saut:-660*CP.saut;d.on=false;d.jumps++;d.y-=2;sfx.jump();burst(d.x-10,d.y,6,['#fff','#ccc'],160);if(d.jumps===1&&Math.random()<.35)sfxText(d.x+20,d.y-150,'HOP !',{k:28})}
function start(){audio();S={dog:{x:0,y:0,vy:0,ph:0,run:1,tilt:0,on:true,jumps:0,mood:'',moodT:0,inv:0},lines:[],rats:[],parts:[],pops:[],score:0,combo:0,comboT:0,lives:3,eaten:0,stomped:0,t:0,shake:0,stop:0,dead:0,flash:0,wipe:0,ink:INKMAX,hint:0};
  load(chap);mode='play';$('title').hidden=$('over').hidden=true;$('hud').hidden=false;hud();toast('Tracez une rampe devant '+CP.nom+', ou touchez pour sauter',6);CP.cri();sfx.page()}
function update(dt){
  const d=S.dog,lv=S.lv;S.t+=dt;d.inv-=dt;d.blink-=dt; /* blink : clignote seulement après une morsure */ S.banner-=dt;
  if((d.moodT-=dt)<0)d.mood='';if(S.combo&&(S.comboT-=dt)<0){S.combo=0;hud()}
  const v=(285+DIF[S.stage]*28+d.x/lv.L*35)*(d.line?1.14:1)*CP.vit,dx=v*dt,py=d.y;d.x+=dx;d.ph+=dt*v/22;
  if(d.on){const y=surface(d.x,d.y-dx*3.6-6,d.y+dx*3+6);
    if(y===null){d.on=false;d.vy=clamp((d.sl||0)*v*.75,-600,200);d.jumps=1}else{d.sl=(d.sl||0)*.8+(y-d.y)/dx*.2;d.y=y;d.line=y<-3&&!lv.plats.some(p=>d.x>p.x0&&d.x<p.x1&&y===p.y)}}
  else{d.vy+=1750*dt;d.y+=d.vy*dt;d.line=false;if(d.vy>0){const y=surface(d.x,py-10,d.y+2);if(y!==null||d.y>=0){d.y=y??0;if(d.vy>300){sfx.land();burst(d.x,d.y,5,['#fff','#bbb'],120)}d.vy=0;d.on=true;d.jumps=0;d.sl=0}}}
  d.y=Math.max(d.y,-(G-120));
  d.tilt+=((d.on?Math.atan(clamp(d.sl||0,-1.4,1.4))*.8:clamp(d.vy/2600,-.3,.3))-d.tilt)*Math.min(1,dt*13);
  if(d.on&&Math.random()<dt*9)burst(d.x-50,d.y,1,d.line?[INK]:['#fff','#ccc'],70);
  cam=d.x-DX;
  if(d.on)S.chain=0;
  // encre
  if(!S.cur)S.ink=Math.min(INKMAX,S.ink+330*dt);
  for(const l of S.lines)if(l!==S.cur)l.l-=dt;S.lines=S.lines.filter(l=>l.l>0&&l.x1>cam-200||l===S.cur);
  // nourriture
  for(const o of lv.food){if(o.x<d.x-90||o.x>d.x+110)continue;if(hyp(o.x-d.x-22,(o.y-d.y+66)*.92)<70){o.eat=1;S.combo++;S.comboT=2.6;d.mood='happy';d.moodT=.45;
    if(o.k==='vie'){S.lives=Math.min(3,S.lives+1);sfx.life();sfxText(o.x,o.y-20,'+1 VIE',{c:RED})}
    else{const p=FOOD[o.k].p*mult();S.score+=p;S.eaten++;sfx.eat(S.combo%9);sfxText(o.x+30,Math.min(o.y-40,d.y-165),FOOD[o.k].p===50?'MIAM ! +'+p:'+'+p,{k:FOOD[o.k].p===50?44:24,c:FOOD[o.k].p===50?YEL:'#fff'})}
    if(o.k!=='vie'&&S.eaten%10===0){CP.cri(.06);sfxText(d.x+70,d.y-215,CP.mot,{k:46,l:1})}
    burst(o.x,o.y,FOOD[o.k].p===50?16:7,[YEL,INK,'#fff'],260);hud()}}
  lv.food=lv.food.filter(o=>!o.eat&&o.x>cam-80);
  // ennemis embusqués
  for(const n of lv.nests){if(n.st===2)continue;const q=n.o.x-d.x;
    if(!n.st&&q<n.trig+v*n.warn&&q>0){n.st=n.rat?1:2;n.t=n.warn;n.o.shake=n.rat?n.warn:0;if(n.rat)CV.ennemi.son()}
    if(n.st===1){n.t-=dt;n.o.shake-=dt;if(n.t<=0){n.st=2;n.o.shake=0;tone(1500,2600,.07,.09,'square');S.rats.push({x:n.o.x,y:-30,vx:-rnd(90,150)-DIF[S.stage]*30,vy:-rnd(200,300+DIF[S.stage]*70),f:1,hop:rnd(.6,1.4)});burst(n.o.x,-50,12,CV.eclats[S.stage],260)}}}
  for(const r of S.rats){r.x+=r.vx*dt;r.vy+=1600*dt;r.y+=r.vy*dt;if(r.dead){r.rot+=dt*12;continue}
    if(r.y>=0){r.y=0;r.vy=0;if((r.hop-=dt)<0&&r.x>d.x+60){r.hop=rnd(.8,1.6);if(Math.random()<.12+DIF[S.stage]*.26)r.vy=-rnd(300,420)}}
    if(!S.dead&&!d.on&&d.vy>0&&Math.abs(r.x-d.x-8)<(diff?42:66)&&d.y<r.y-(diff?7:4)&&d.y>r.y-(diff?36:60))stomp(r); // zone plus étroite en mode normal
    else if(d.inv<=0&&!S.dead&&Math.abs(r.x-d.x-8)<46&&d.y>r.y-34&&d.y-88<r.y)bite(r)}
  S.rats=S.rats.filter(r=>r.x>cam-120&&r.y<500&&r.x<cam+VW+300);
  if(!S.dead&&d.x>lv.L){S.wipe=.001;S.score+=S.lives*50;hud();sfx.page();sfx.win()}
}
/* un record par ville et par mode ; les clés des deux premiers jeux sont conservées */
const bestKey=()=>({mrs:'ventre-best',bxl:'bonds-best',lyo:'lyon-best'})[CV.id]+(diff?'':'-facile'),readBest=()=>{try{best=+localStorage.getItem(bestKey())||0}catch(e){best=0}};
function finish(win){readBest();const rec=S.score>best;if(rec){best=S.score;try{localStorage.setItem(bestKey(),best)}catch(e){}}mode='over';CP.cri(win?.45:.15,win?1.05:.86,win?3:2);
  panel(win?'Le ventre plein !':rec&&S.score?'Nouveau record !':'Fin de la balade','Rejouer',`${S.eaten}\u00a0aliment${S.eaten>1?'s':''} avalé${S.eaten>1?'s':''}, ${S.stomped}\u00a0${S.stomped>1?CV.ennemi.des:CV.ennemi.un} ${CV.ennemi.verbe}${S.stomped>1?'s':''}. ${win&&rec?'Nouveau record !':'Record à '+CV.nom+' en mode '+(diff?'normal':'facile')+'\u00a0:\u00a0'+best}`)}
function pause(){if(mode!=='play'||S.dead||S.wipe)return;mode='pause';endLine();panel('Pause','Reprendre',CP.nom+' souffle un peu.')}
function drawFood(o){const x=o.x-cam;if(x<-60||x>VW+60)return;g.save();g.translate(x,G+o.y+Math.sin(T*4+o.x)*5);g.lineJoin='round';
  g.fillStyle='#fff';g.beginPath();for(let i=0;i<20;i++){const r=i%2?33:45,a=i*TAU/20+T*.4;g.lineTo(Math.cos(a)*r,Math.sin(a)*r)}g.fill();if(FOOD[o.k].p===50||o.k==='vie'){g.strokeStyle=INK;g.lineWidth=2;g.closePath();g.stroke()}
  FOOD[o.k].d();g.restore()}
function drawPlay(){
  const d=S.dog;g.save();if(S.shake>.4)g.translate(rnd(-1,1)*S.shake,rnd(-1,1)*S.shake);
  CV.drawScene(S.stage,S.lv.sc);
  g.fillStyle='#0003';circ(DX+4,G+3,Math.max(26,66+d.y*.12),9);g.fill();for(const r of S.rats)if(!r.dead){circ(r.x-cam,G+3,34,6);g.fill()}
  S.lines.forEach(brush);S.lv.food.forEach(drawFood);S.rats.forEach(drawRat);
  for(const n of S.lv.nests)if(!diff&&n.st===1)alertBubble(n);
  if(!(d.blink>0&&!S.dead&&T*12%1<.35))CP.draw(DX,G+d.y,1.02*CP.taille,1,d.ph,d.tilt,d.on?0:d.vy||1,S.dead?'hurt':d.mood);
  for(const p of S.parts){g.globalAlpha=clamp(p.l*4,0,1);const x=p.x-cam,y=G+p.y;g.save();g.translate(x,y);g.rotate(p.a+T*4);path(-p.r,0,0,-p.r*.6,p.r,0,0,p.r*.6);g.fillStyle=p.c;g.fill();g.strokeStyle=INK;g.lineWidth=1.5;g.stroke();g.restore()}g.globalAlpha=1;
  scenery(S.lv.sc,false);
  if(d.line&&!RM)speed(1);
  for(const p of S.pops){const q=1-p.l/p.m,k=q<.12?q/.12*1.25:1;g.save();g.globalAlpha=Math.min(1,p.l*5);g.translate(clamp(p.x-cam,p.k*p.s.length*.42+14,VW-60),Math.max(100,G+p.y));g.rotate(p.r);g.scale(k,k);text(p.s,0,0,p.k,p.c);g.restore()}
  if(S.flash>0){g.globalCompositeOperation='difference';g.fillStyle='#fff';g.fillRect(-30,-30,VW+60,VH+60);g.globalCompositeOperation='source-over'}
  g.restore();
  if(S.banner>0){const q=S.banner,a=q>2.25?(2.6-q)/.35:q<.35?q/.35:1,off=(1-a)*VW*(q>1?-1.2:1.2),y=G*.4;g.save();g.translate(off,0);path(-60,y-48,VW+60,y-82,VW+60,y+50,-60,y+80);g.fillStyle=INK;g.fill();g.fillStyle=RED;path(-60,y+86,VW+60,y+56,VW+60,y+66,-60,y+98);g.fill();g.translate(VW/2,y);g.rotate(-.03);const k=Math.min(52,VW/14);text('Chapitre '+(S.stage+1),0,-k*.72,k*.55,YEL,'center',0.01);text(CV.PLACES[S.stage],0,k*.3,k,'#fff','center',.01);g.restore()}
  if(S.wipe){const q=S.wipe,x=q<.5?VW*(1-q*2)*1.3-VW*.3:-VW*.3,x2=q<.5?VW*1.4:VW*1.4-(q-.5)*2*VW*1.8;g.fillStyle=INK;path(x+VW*.2,-5,x2+VW*.1,-5,x2-VW*.1,VH+5,x-VW*.05,VH+5);g.fill()}
}
let woofT=0,TS=null,last=0,scr=0;
function drawTitle(){
  cam=CV.titleCam();CV.drawScene(TS.st,TS.sc);
  const wq=(T-TS.t)/.45;if(TS.w&&wq<1&&!RM){const x=VW*(1.5*wq*wq-.15);g.fillStyle=INK;path(x+VW*.12,-5,VW+60,-5,VW+60,VH+5,x-VW*.12,VH+5);g.fill()}
  const im=CP.photo,q=(im.naturalWidth||1)/(im.naturalHeight||1),land=W>H,hm=VH*(land?.86:W<560?.4:.5),w=Math.min(land?VW*.56:VW*.92,land?hm*Math.min(q,1):hm*q),h=w/q,x=(land?VW*.75:VW*.54)-w/2,y=VH-h*.975,R=Math.max(h,w*1.02);
  // éclat manga derrière le portrait
  g.save();g.translate(x+w/2,y+h*.52);g.fillStyle='#fff';g.beginPath();for(let i=0;i<56;i++){const r=(i%2?.53:.61+hash(i)*.13)*R,a=i*TAU/56;g.lineTo(Math.cos(a)*r,Math.sin(a)*r)}g.closePath();g.fill();g.strokeStyle=INK;g.lineWidth=4;g.stroke();
  g.fillStyle=CV.ronds[TS.st];circ(0,0,R*.49);g.fill();g.fillStyle=tone1;g.fill();g.restore();
  if(im.complete&&im.naturalWidth){const br=1+Math.sin(T*2)*.004;g.save();g.translate(x,y+h);g.scale(1,br);g.translate(0,-h);g.drawImage(im,0,0,w,h);for(const[a,b,r,o]of CP.yeux){g.save();g.translate(a*w,b*w);g.rotate(o);CP.eye(0,0,r*w,T%4<.14?'happy':'');g.restore()}g.restore()}
  const bk=1+Math.max(0,woofT-T)*.9;g.save();g.translate(land?VW*.53:VW*.2,land?VH*.17:VH*.93);g.rotate(-.12);g.scale(bk,bk);text(CP.mot,0,0,Math.min(56,VW*.075),'#fff');g.restore();
}
function frame(now){
  requestAnimationFrame(frame);const dt=Math.min(.034,Math.max(0,(now-last)/1000));last=now;if(mode!=='pause')T+=dt;
  if(toastT>0&&mode==='play'&&(toastT-=dt)<=0)$('toast').classList.remove('on');
  if(mode==='play'){
    if(S.wipe){const a=S.wipe;S.wipe+=dt/1.1;if(a<.5&&S.wipe>=.5){if(S.stage>4)finish(true);else{load(S.stage+1);cam=S.dog.x-DX;toast('Les '+CV.ennemi.des+' se cachent dans '+CV.caches[S.stage],3)}}if(S.wipe>=1)S.wipe=0;fx(dt)}
    else if(S.stop>0){S.stop-=dt;S.flash-=dt}
    else if(S.dead){S.dead-=dt;S.dog.ph+=0;const d=S.dog;if(!d.on){d.vy+=1750*dt;d.y=Math.min(0,d.y+d.vy*dt);if(d.y>=0)d.on=true}for(const r of S.rats){r.x+=r.vx*dt;r.vy+=1600*dt;r.y=Math.min(r.dead?999:0,r.y+r.vy*dt)}fx(dt*.6);if(S.dead<=0)finish(false)}
    else{for(let i=0;i<2;i++)if(!S.dead&&!S.wipe)update(dt/2);fx(dt)}
    $('ink').style.transform=`scaleX(${S.ink/INKMAX})`;$('prog').style.transform=`scaleX(${clamp(S.dog.x/S.lv.L,0,1)})`;
  }
  if(ac){scr*=Math.exp(-dt*12);scratch.gain.setTargetAtTime(mode==='play'?scr:0,ac.currentTime,.02);music()}
  if(mode==='over')return; // l'écran de fin couvre tout le canvas
  g.setTransform(D*U,0,0,D*U,0,0);mode==='title'?drawTitle():drawPlay();
}
function resize(){
  W=innerWidth;H=innerHeight;if(!W||!H)return;D=Math.min(devicePixelRatio||1,2.5);cv.width=Math.round(W*D);cv.height=Math.round(H*D);
  U=Math.min(H/720,W/640);VW=W/U;VH=H/U;G=VH*.8;CX=VW/2;DX=VW*.24;makeTones();makeSprites();if(S)cam=S.dog.x-DX;
}
/* ---------- Doigt et stylet ---------- */
let pid=null,ptype='',penAt=-1e9,down=null;
const wp=e=>({x:e.clientX/U+cam,y:clamp(e.clientY/U-G,-(G-110),3)});
function endLine(){const l=S&&S.cur;if(l){S.cur=null;if(l.p.length<2)S.lines=S.lines.filter(o=>o!==l)}pid=null;down=null}
function add(e){
  if(!down)return;down.mv=Math.max(down.mv,hyp(e.clientX-down.cx,e.clientY-down.cy));if(down.mv<12&&!S.cur)return;
  const p=wp(e);
  if(!S.cur){const d=S.dog,a={x:down.w.x,y:down.w.y};if(hyp(a.x-d.x,a.y-d.y+50)<120&&d.on){a.x=d.x+8;a.y=d.y+1}else if(a.y>-46)a.y=2;
    S.cur={p:[a],x0:a.x,x1:a.x,l:5};S.lines.push(S.cur)}
  const l=S.cur,q=l.p[l.p.length-1],r=hyp(p.x-q.x,p.y-q.y);if(r<9)return;if(S.ink<r){S.ink=0;endLine();toast('Plus d’encre, elle revient vite',1.2);return}
  S.ink-=r;l.p.push(p);l.x0=Math.min(l.x0,p.x);l.x1=Math.max(l.x1,p.x);scr=Math.min(.14,scr+r*.001);
}
cv.addEventListener('pointerdown',e=>{e.preventDefault();audio();if(mode!=='play'||S.dead||S.wipe)return;const pen=e.pointerType==='pen';if(pen)penAt=e.timeStamp;
  if(e.pointerType==='touch'&&e.timeStamp-penAt<2500)return; // paume posée
  if(pid!==null){if(pen&&ptype!=='pen')endLine();else{if(e.pointerType==='touch')jump();return}} // second doigt : saut
  pid=e.pointerId;ptype=e.pointerType;try{cv.setPointerCapture(pid)}catch(_){}down={cx:e.clientX,cy:e.clientY,w:wp(e),t:e.timeStamp,mv:0}});
cv.addEventListener('pointermove',e=>{if(e.pointerType==='pen')penAt=e.timeStamp;if(e.pointerId!==pid||mode!=='play'||S.dead)return;e.preventDefault();const c=e.getCoalescedEvents?e.getCoalescedEvents():[];(c.length?c:[e]).forEach(add)});
cv.addEventListener('pointerup',e=>{if(mode==='title'){audio();CP.cri();woofT=T+.5;return}if(e.pointerId!==pid)return;const t=down&&!S.cur&&down.mv<12&&e.timeStamp-down.t<450;endLine();if(t&&mode==='play'&&!S.dead&&!S.wipe)jump()});
for(const n of['pointercancel','lostpointercapture'])cv.addEventListener(n,e=>{if(e.pointerId===pid)endLine()});
for(const n of['pointerup','click','touchend'])addEventListener(n,audio,{passive:true});
for(const n of['touchstart','touchmove'])cv.addEventListener(n,e=>e.preventDefault(),{passive:false});
for(const n of['gesturestart','contextmenu','dblclick','selectstart'])document.addEventListener(n,e=>e.preventDefault());
/* ---------- Menu ---------- */
const garde=(k,v)=>{try{localStorage.setItem(k,v)}catch(e){}};
function setVille(id){CV=VILLES[id]||VILLES.mrs;({KIND,drawRat,SHOPS,TAGS}=CV);if(U)makeSprites()}
function opts(){const v={perso:CP.id,ville:CV.id,chap:String(chap),diff:String(diff)};for(const b of document.querySelectorAll('.opt button'))b.setAttribute('aria-pressed',b.dataset.v===v[b.dataset.k]);
  document.querySelectorAll('[data-k=chap]').forEach((b,i)=>b.setAttribute('aria-label','Chapitre '+(i+1)+', '+CV.PLACES[i]));
  if(!TS||TS.st!==chap||TS.v!==CV.id)TS={...CV.titleScene(chap),v:CV.id,t:T,w:!!TS};
  $('hint').textContent=CP.desc+'\n'+CV.nom+', départ : '+CV.PLACES[chap]+'.\n'+(diff?'Normal : guettez les cachettes qui bougent.':'Facile : une bulle annonce les '+CV.ennemi.des+'.')}
for(const b of document.querySelectorAll('.opt button'))b.onclick=()=>{const{k,v}=b.dataset;
  if(k==='perso'&&v!==CP.id){CP=PERSOS[v];garde('ventre-perso',v);audio();CP.cri();woofT=T+.5}
  if(k==='ville'&&v!==CV.id){setVille(v);chap=0;garde('ventre-ville',v)}
  if(k==='chap')chap=+v;if(k==='diff'){diff=+v;garde('ventre-diff',v)}opts()};
$('menu').onclick=()=>{mode='title';S=null;$('over').hidden=$('hud').hidden=true;$('title').hidden=false;opts()};
$('play').onclick=start;
$('again').onclick=()=>{if(mode==='pause'){mode='play';$('over').hidden=true;$('hud').hidden=false}else start()};
$('pause').onclick=pause;
const setMute=()=>{$('waves').style.display=muted?'none':'';$('mute').setAttribute('aria-label',muted?'Activer le son':'Couper le son');if(ac)out.gain.setTargetAtTime(muted?0:1.5,ac.currentTime,.02)};
$('mute').onclick=()=>{muted=!muted;garde('ventre-mute',muted?'1':'0');setMute()};
/* ---------- Démarrage ---------- */
let v0='mrs',p0='vera';try{diff=localStorage.getItem('ventre-diff')==='0'?0:1;muted=localStorage.getItem('ventre-mute')==='1';v0=localStorage.getItem('ventre-ville')||v0;p0=localStorage.getItem('ventre-perso')||p0}catch(e){}
for(const k in PERSOS)PERSOS[k].photo=$('ph-'+k);
CP=Object.hasOwn(PERSOS,p0)?PERSOS[p0]:PERSOS.vera;setVille(Object.hasOwn(VILLES,v0)?v0:'mrs');setMute();$('ver').textContent='v'+VERSION;opts();
document.addEventListener('visibilitychange',()=>{if(document.hidden){pause();ac&&ac.suspend();silent&&silent.pause()}else if(ac)ac.resume().catch(()=>{})});
addEventListener('resize',resize);
resize();document.fonts&&document.fonts.load('20px Dela').then(makeSprites).catch(()=>{});
requestAnimationFrame(t=>{last=t;frame(t)});
/*DBG*/
