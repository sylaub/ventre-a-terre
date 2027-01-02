/* ========== Bruxelles ========== */
VILLES.bxl=(()=>{
const LEN=[14500,17500,16500,17000,16500,18500],PLACES=['La Grand-Place', 'Les Marolles', 'Le canal', 'Les étangs d’Ixelles', 'Le toit du tram', 'L’Atomium'];
const CAR=[[4,-1,5,7,-1,5],[4,-1,2,4,-1,-1],[5,-1,7,9,-1,7],[7,-1,-1,4,-1,-1],[9,-1,7,5,-1,7],[4,-1,5,2,-1,-1],[1,-1,2,4,-1,2],[0,-1,-1,-1,-1,-1]],MAJ=[523.3,587.3,659.3,698.5,784,880,987.8,1046.5,1174.7,1318.5],WAL=[[130.8,164.8,196],[110,130.8,164.8],[87.3,130.8,174.6],[98,146.8,196],[87.3,130.8,174.6],[110,164.8,220],[98,146.8,196],[130.8,164.8,196]];
function bell(f,at,v){tone(f,f,.9,v,'sine',at);tone(f*2.01,f*2,.5,v*.45,'sine',at);tone(f*2.76,f*2.75,.28,v*.3,'sine',at);tone(f*5.4,f*5.4,.08,v*.2,'sine',at)}
function carillon(at){const b=step%6,bar=((step/6)|0)%8,c=WAL[bar],k=CAR[bar][b],hi=((step/48)|0)%2;
  if(b===0){tone(c[0],c[0]*.99,.26,.26,'triangle',at);tone(110,60,.12,.22,'sine',at)}else if(b===2||b===4){for(const f of c.slice(1))tone(f*2,f*2,.1,.05,'triangle',at);hiss(6500,6000,.03,.05,at)}
  if(k>=0)bell(MAJ[k]*(hi?2:1),at,.12);if(hi&&b%2)bell(c[(b>>1)%3]*4,at,.035)}
const POM=[[220,261.6,329.6],[220,261.6,329.6],[146.8,220,349.2],[164.8,246.9,415.3]],CLA=[12,-1,11,12,-1,15,-1,12, 10,-1,8,7,-1,-1,3,5, 8,-1,7,8,-1,12,-1,10, 8,7,5,4,-1,7,11,-1];
function manouche(at){const b=step%8,bar=step>>3,c=POM[(bar>>1)%4];
  if(b%2===0){const ac2=b%4===2;for(const f of c)tone(f*(ac2?2:1),f*(ac2?2:1),ac2?.055:.1,ac2?.075:.045,'sawtooth',at);hiss(ac2?3200:1200,900,ac2?.05:.03,ac2?.13:.05,at)}
  if(b%4===0)tone(c[b?2:0]/2,c[b?2:0]/2*.99,.2,.26,'triangle',at);
  if((bar>>3)%3<2){const k=CLA[step%32];if(k>=0){const f=440*Math.pow(2,(k-(((bar>>2)%2)?0:0))/12);tone(f*.97,f,.13,.05,'square',at);tone(f,f,.15,.06,'sine',at)}}}
function newbeat(at){const b=step%16,bar=step>>4,n=[55,55,65.4,49][(bar>>1)%4];
  if(b%4===0)tone(150,44,.19,.46,'sine',at);if(b===4||b===12)hiss(1500,900,.17,.28,at);if(b%4===2)hiss(8200,7400,.06,.1,at);
  const l=[1,0,1,2,0,1,0,2,1,0,1,1.5,0,2,1,0][b];if(l){tone(n*2*l,n*2*l*.99,.1,.15,'sawtooth',at);tone(n*l,n*l,.1,.14,'square',at)}
  if(bar%4>1&&[0,3,6,10].includes(b))for(const m of[4,4.76,6])tone(n*m,n*m,.12,.03,'sawtooth',at);
  if(bar%8===7&&b>11)tone(n*8*(1+(b-12)*.12),n*8,.09,.06,'square',at)}
const EUR=[[110,130.8,164.8],[87.3,110,130.8],[130.8,164.8,196],[98,123.5,146.8]],LEA=[7,-1,-1,7,-1,-1,5,-1,3,-1,5,-1,7,-1,10,-1, 8,-1,-1,8,-1,-1,7,-1,5,-1,3,-1,5,-1,-1,-1];
function atome(at){const b=step%16,bar=step>>4,c=EUR[bar%4];
  if(b%4===0)tone(165,48,.15,.46,'sine',at);if(b===4||b===12)hiss(2300,1300,.11,.24,at);if(b%4===2){hiss(8800,8000,.06,.11,at);tone(c[0]/2,c[0]/2,.12,.26,'triangle',at);tone(c[0],c[0],.1,.09,'sawtooth',at)}
  const f=c[[0,1,2,1][b%4]]*(b%8>3?8:4);tone(f,f,.08,.035,'square',at);
  if(bar%8>1){const k=LEA[(bar%2)*16+b];if(k>=0){const n=440*Math.pow(2,k/12);tone(n,n,.16,.045,'sawtooth',at);tone(n*1.007,n*1.007,.16,.035,'square',at)}}}
function entrepot(q,x,w,h,i,c){ // entrepôts, silos et tours du canal
  q.lineWidth=3.2;q.strokeStyle=INK;q.fillStyle=c;const k=i%5;
  if(k===2){for(let a=0;a<4;a++){q.fillStyle='#d5d2ca';q.fillRect(x+a*w/4,-h-40,w/4,h+40);q.strokeRect(x+a*w/4,-h-40,w/4,h+40);q.fillStyle='#b3afa5';q.fillRect(x+(a+.62)*w/4,-h-38,w/12,h+36)}return}
  if(k===4){q.fillStyle='#8fa6b8';q.fillRect(x+w*.2,-h-110,w*.6,h+110);q.strokeRect(x+w*.2,-h-110,w*.6,h+110);q.fillStyle='#d6e8f2';for(let r=0;r<13;r++)q.fillRect(x+w*.26,-h-100+r*19,w*.48,8);return}
  q.beginPath();q.moveTo(x,0);q.lineTo(x,-h*.62);const n=3;for(let a=0;a<n;a++){q.lineTo(x+w*(a+.5)/n,-h*.62-w*.13);q.lineTo(x+w*(a+1)/n,-h*.62)}q.lineTo(x+w,0);q.closePath();q.fill();q.stroke();
  for(let a=0;a<n;a++){q.fillStyle='#33414d';q.beginPath();q.arc(x+w*(a+.5)/n,-h*.4,w*.09,Math.PI,0);q.rect(x+w*(a+.5)/n-w*.09,-h*.4,w*.18,h*.22);q.fill();q.strokeStyle='#fff';q.lineWidth=2;q.beginPath();q.moveTo(x+w*(a+.5)/n,-h*.4-w*.08);q.lineTo(x+w*(a+.5)/n,-h*.18);q.stroke();q.strokeStyle=INK;q.lineWidth=3.2}}
function palette(){for(const y of[0,-30])box(-95,y,190,22,-24,24,y?'#d9a765':'#c58f4e','#8a5f2f','#eec48a',3.6);box(-88,-22,24,8,-24,24,'#8a5f2f','#6b4720');box(64,-22,24,8,-24,24,'#8a5f2f','#6b4720');g.fillStyle=INK;g.font='17px '+FONT;g.textAlign='center';g.textBaseline='middle';g.fillText('BRASSERIE',0,-40,150)}
function gothique(b){ // hôtel de ville (et maison du roi) : arcades, fenêtres en ogive, flèche
  const{w,h,tx,th}=b,c='#f3f3f1',n=Math.round(w/92),u=w/n;
  box(0,0,w,h,0,260,c,'#a9a9a9','#888',5);g.fillStyle='#6d7480';path(0,-h,46,-h-150,w-46,-h-150,w,-h);ink(0,'#7b828d',5);
  for(let j=0;j<2;j++)for(let i=0;i<n/1.5;i++){const x=60+j*34+i*u*1.5,y=-h-22-j*62;if(x>w-90-j*34)break;path(x-13,y,x-13,y-22,x,y-40,x+13,y-22,x+13,y);ink(0,'#e9e9e9',3)}
  g.fillStyle='#fff';g.fillRect(-6,-h-18,w+12,20);g.strokeStyle=INK;g.lineWidth=3.5;g.strokeRect(-6,-h-18,w+12,20);
  for(let i=0;i<n;i++){const x=i*u;g.fillStyle='#d9d9d6';g.fillRect(x-5,-h,10,h);g.strokeStyle='#666';g.lineWidth=2;g.strokeRect(x-5,-h,10,h);path(x-6,-h-16,x+6,-h-16,x,-h-56);ink(0,'#fff',2.6);fen(x+14,-h+118,u-28,96,2);fen(x+14,-h+236,u-28,92,2);
    g.beginPath();g.moveTo(x+9,0);g.lineTo(x+9,-84);g.quadraticCurveTo(x+14,-124,x+u/2,-140);g.quadraticCurveTo(x+u-14,-124,x+u-9,-84);g.lineTo(x+u-9,0);g.closePath();ink(0,'#4a4a4e',3.4)}
  g.fillStyle=YEL;g.fillRect(0,-h+4,w,6);g.fillRect(0,-150,w,6);
  for(const x of[0,w]){path(x-22,-h+80,x-22,-h-90,x,-h-190,x+22,-h-90,x+22,-h+80);ink(0,'#ececea',4);circ(x,-h-196,7);ink(0,YEL,3)}
  // tour
  const W2=66;g.fillStyle='#fbfbf9';g.fillRect(tx-W2,-h-190,W2*2,h+190);g.strokeStyle=INK;g.lineWidth=5;g.strokeRect(tx-W2,-h-190,W2*2,h+190);g.fillStyle='#d2d2d2';g.fillRect(tx+W2*.4,-h-186,W2*.55,h+184);for(let j=0;j<5;j++)for(const s of[-1,1])fen(tx+s*31-17,-150-j*((h+20)/5),34,(h+20)/5-26,2);
  for(const s of[-1,1]){path(tx+s*W2-12,-h-150,tx+s*W2-9,-h-250,tx+s*W2,-h-300,tx+s*W2+9,-h-250,tx+s*W2+12,-h-150);ink(0,'#fff',3.5)}
  const t0=-h-190,q=(th-h-190)/3;for(const[r1,r2,a,z]of[[50,44,0,1],[38,30,1,2]]){path(tx-r1,t0-q*a,tx-r2,t0-q*z,tx+r2,t0-q*z,tx+r1,t0-q*a);ink(0,'#f7f7f5',4);for(const s of[-.5,.5])fen(tx+s*r2-9,t0-q*a-8,18,q*.76,2);for(const s of[-1,1]){path(tx+s*r1-7,t0-q*a,tx+s*r1,t0-q*a-q*.62,tx+s*r1+7,t0-q*a);ink(0,'#fff',2.6)}}
  path(tx-29,t0-q*2,tx-3,-th,tx+3,-th,tx+29,t0-q*2);ink(0,'#e9e9e9',4);g.strokeStyle='#777';g.lineWidth=2.4;g.beginPath();for(let i=1;i<6;i++){const y=t0-q*2-i*q/6,r=29*(1-i/6);g.moveTo(tx-r,y);g.lineTo(tx+r,y)}g.stroke();
  path(tx-5,-th,tx+5,-th,tx+11,-th-26,tx+2,-th-44,tx-9,-th-24);ink(0,YEL,3.4);
}
function palaisJustice(x,y,k){ // le mastodonte de la place Poelaert, dominant les Marolles
  g.save();g.translate(x,y);g.scale(k,k);const B=(a,b,w,h,c)=>{g.fillStyle=c;g.fillRect(a,b-h,w,h);g.strokeStyle='#4d535c';g.lineWidth=4;g.strokeRect(a,b-h,w,h)};
  B(-330,40,660,130,'#cfcdc8');B(-250,-90,500,70,'#dad8d2');B(-150,-160,300,76,'#cfcdc8');B(-86,-236,172,84,'#e2e0da');g.fillStyle='#8a8d92';for(let i=0;i<16;i++)g.fillRect(-312+i*40,-74,14,100);for(let i=0;i<12;i++)g.fillRect(-232+i*40,-148,12,48);for(let i=0;i<7;i++)g.fillRect(-134+i*41,-224,14,52);for(let i=0;i<5;i++)g.fillRect(-70+i*31,-310,13,62);
  g.beginPath();g.moveTo(-70,-320);g.quadraticCurveTo(-62,-420,0,-430);g.quadraticCurveTo(62,-420,70,-320);g.closePath();g.fillStyle='#e9b73a';g.fill();g.stroke();g.beginPath();for(const a of[-38,-13,13,38]){g.moveTo(a,-322);g.quadraticCurveTo(a*.9,-400,a*.2,-428)}g.lineWidth=2.5;g.stroke();B(-13,-428,26,34,'#e2e0da');path(-13,-462,13,-462,0,-500);g.fillStyle='#e9b73a';g.fill();g.stroke();g.restore()}
function koekelberg(x,y,k){ // basilique au dôme vert
  g.save();g.translate(x,y);g.scale(k,k);g.strokeStyle='#4d535c';g.lineWidth=4;g.fillStyle='#c9906b';g.fillRect(-260,-110,520,140);g.strokeRect(-260,-110,520,140);for(const s of[-1,1]){g.fillStyle='#d6a07c';g.fillRect(s*150-32,-250,64,250);g.strokeRect(s*150-32,-250,64,250);path(s*150-34,-250,s*150,-316,s*150+34,-250);g.fillStyle='#5fae95';g.fill();g.stroke()}
  g.fillStyle='#e6ddcf';g.fillRect(-92,-190,184,84);g.strokeRect(-92,-190,184,84);g.fillStyle='#7a6a5c';for(let i=0;i<7;i++)g.fillRect(-80+i*25,-180,11,64);g.beginPath();g.moveTo(-98,-190);g.bezierCurveTo(-96,-330,96,-330,98,-190);g.closePath();g.fillStyle='#5fae95';g.fill();g.stroke();g.fillStyle='#8ed0b8';circ(-38,-240,16,36,.4);g.fill();g.fillStyle='#e6ddcf';g.fillRect(-15,-328,30,34);g.strokeRect(-15,-328,30,34);g.restore()}
const ATO=(()=>{const a=[[0,-92]],b=[[0,-928]];return{bas:a[0],haut:b[0],c:[0,-510],l:[[-276,-342],[250,-342],[26,-402]],u:[[276,-678],[-250,-678],[-26,-618]]}})();
function atomium(x,y,k){ // neuf sphères reliées par des tubes, éclairées pour la nuit
  g.save();g.translate(x,y);g.scale(k,k);g.lineCap='butt';const A=ATO,tube=(p,q,w=30)=>{for(const[u,c]of[[w,INK],[w-9,'#8fa0c4'],[w-21,'#e8f0ff']]){g.strokeStyle=c;g.lineWidth=u;g.beginPath();g.moveTo(...p);g.lineTo(...q);g.stroke()}};
  const ball=([a,b],n)=>{const R=94,q=g.createRadialGradient(a-34,b-40,8,a,b,R*1.05);q.addColorStop(0,'#fff');q.addColorStop(.35,'#c9d6f0');q.addColorStop(.75,'#6f80ad');q.addColorStop(1,'#39457a');circ(a,b,R);ink(0,q,6);g.strokeStyle='#2f3a6a88';g.lineWidth=2.6;for(const f of[.35,.72]){circ(a,b,R*f,R-3);g.stroke();circ(a,b,R-3,R*f);g.stroke()}g.fillStyle='#ffe98a';for(let i=0;i<12;i++){circ(a+(i-5.5)*13.5,b+Math.sin(i*.6+1)*5+4,4.4,5.5);g.fill()}
    for(let i=0;i<9;i++){const t=i*TAU/9+n,z=.5+.5*Math.sin(T*3+i*2+n*3);g.fillStyle=`rgba(255,255,255,${.35+z*.65})`;circ(a+Math.cos(t)*R*.8,b+Math.sin(t)*R*.8,3+z*2.6);g.fill()}};
  for(const p of[A.l[0],A.l[1]])for(const d of[-34,34]){g.strokeStyle=INK;g.lineWidth=17;g.beginPath();g.moveTo(...p);g.lineTo(p[0]*1.05+d,20);g.stroke();g.strokeStyle='#9fb0d6';g.lineWidth=8;g.stroke()}
  tube(A.l[2],A.u[0]);tube(A.l[2],A.u[1]);tube(A.u[2],A.haut);tube(A.bas,A.l[2]);ball(A.l[2],1);tube(A.bas,A.haut,36);for(const p of[...A.l,...A.u])tube(A.c,p,26);ball(A.u[2],2);
  tube(A.l[0],A.u[1]);tube(A.l[1],A.u[0]);tube(A.l[0],A.u[2]);tube(A.l[1],A.u[2]);tube(A.bas,A.l[0]);tube(A.bas,A.l[1]);tube(A.haut,A.u[0]);tube(A.haut,A.u[1]);
  ball(A.c,3);[A.l[0],A.l[1],A.u[0],A.u[1],A.bas,A.haut].forEach((p,i)=>ball(p,i+4));
  path(-120,20,-96,-18,96,-18,120,20);ink(0,'#5a6796',5);g.restore()}
function caleche(b){g.strokeStyle=INK;for(const[x,q]of[[-46,30],[52,36]]){circ(x,-q,q);g.lineWidth=7;g.stroke();g.lineWidth=2.6;g.beginPath();for(let i=0;i<4;i++){const a=i*TAU/8+cam*.01;g.moveTo(x-Math.cos(a)*q,-q-Math.sin(a)*q);g.lineTo(x+Math.cos(a)*q,-q+Math.sin(a)*q)}g.stroke()}
  g.beginPath();g.moveTo(-84,-92);g.quadraticCurveTo(-60,-44,0,-46);g.quadraticCurveTo(66,-44,86,-104);g.lineTo(60,-108);g.quadraticCurveTo(44,-80,0,-80);g.quadraticCurveTo(-44,-80,-56,-98);g.closePath();ink(0,'#4a4a4e',4);g.beginPath();g.moveTo(30,-88);g.bezierCurveTo(16,-150,60,-186,104,-160);g.quadraticCurveTo(98,-120,80,-90);g.closePath();ink(0,'#fff',4);g.strokeStyle='#999';g.lineWidth=2.6;g.beginPath();g.moveTo(44,-92);g.quadraticCurveTo(48,-140,86,-168);g.moveTo(60,-92);g.quadraticCurveTo(70,-130,98,-160);g.stroke()}
function ascenseur(){ // ascenseur panoramique vers la place Poelaert
  const H2=620;for(const x of[0,118])box(x,0,16,H2,-30,60,'#c9d0d6','#7f8a94','#aab',4);g.strokeStyle='#8b98a4';g.lineWidth=5;g.beginPath();for(let i=0;i<8;i++){const y=-i*78;g.moveTo(16,y);g.lineTo(118,y-78);g.moveTo(118,y);g.lineTo(16,y-78)}g.stroke();g.strokeStyle=INK;g.lineWidth=3;for(let i=1;i<8;i++){g.beginPath();g.moveTo(16,-i*78);g.lineTo(118,-i*78);g.stroke()}const y=-150-(.5+.5*Math.sin(T*.5))*330;box(18,y,98,112,-26,40,'#bfe9f5','#7fb4c6','#dff6fb',4);g.fillStyle='#fff9';path(26,y-104,58,y-104,30,y-30,26,y-30);g.fill();g.fillStyle='#e08a5a';circ(76,y-58,9);ink(0,'#e9b48c',2.4);path(62,y-6,66,y-48,86,y-48,90,y-6);ink(0,RED,2.6);box(-14,-H2,162,26,-40,66,RED,'#8a1a14','#f07a70',4)}
function futs(b){ // cachette du canal : fûts de bière
  for(const[x,y]of[[-28,0],[28,0],[0,-50]]){g.beginPath();g.roundRect(x-26,y-50,52,50,9);ink(0,'#c3cad1',3.6);g.fillStyle='#f0f3f6';g.fillRect(x-19,y-45,9,40);g.fillStyle='#8b949d';g.fillRect(x+12,y-45,8,40);g.strokeStyle=INK;g.lineWidth=3;g.beginPath();g.moveTo(x-26,y-36);g.lineTo(x+26,y-36);g.moveTo(x-26,y-15);g.lineTo(x+26,y-15);g.stroke();circ(x,y-25.5,6);ink(0,y?RED:YEL,2.4)}}
function grue(b){g.strokeStyle=INK;g.lineJoin='miter';const T2=(p,q)=>{for(const[w,c]of[[13,INK],[7,YEL]]){g.strokeStyle=c;g.lineWidth=w;g.beginPath();g.moveTo(...p);g.lineTo(...q);g.stroke()}};T2([-60,30],[-20,-420]);T2([60,30],[20,-420]);for(let i=0;i<5;i++){const y=-10-i*82,a=56-i*8;T2([-a,y],[a-8,y-82]);}T2([-190,-430],[430,-560]);T2([-20,-420],[60,-620]);T2([60,-620],[430,-560]);T2([60,-620],[-190,-430]);g.fillStyle='#4a5560';g.fillRect(-220,-450,80,54);g.strokeStyle=INK;g.lineWidth=5;g.strokeRect(-220,-450,80,54);const s=Math.sin(T*.7+b.x)*14;g.lineWidth=3;g.beginPath();g.moveTo(330,-540);g.lineTo(330+s,-300);g.stroke();g.fillStyle=RED;g.fillRect(286+s,-300,90,46);g.strokeRect(286+s,-300,90,46)}
function roseaux(b){ // cachette des étangs
  g.lineCap='round';for(let i=0;i<13;i++){const x=-46+i*7.6,l=74+hash(i+b.sd%9)*48,a=(hash(i*3)-.5)*.34;g.save();g.translate(x,0);g.rotate(a);for(const[w,c]of[[8,INK],[4,i%2?'#8fae3e':'#b9c957']]){g.strokeStyle=c;g.lineWidth=w;g.beginPath();g.moveTo(0,0);g.quadraticCurveTo(3,-l*.5,0,-l);g.stroke()}if(i%3===0){g.beginPath();g.roundRect(-5,-l-22,10,28,5);ink(0,'#8a4f24',2.6)}g.restore()}cloudPath(g,0,-10,56,14,11,7);ink(0,'#9fb24a',3.4)}
function paquebot(){ // immeuble de la place Flagey, en brique jaune, façon paquebot
  const c='#e8c06a',d='#a9803a';box(0,20,760,300,0,240,c,d,'#caa',7);g.fillStyle='#4b5560';for(let r=0;r<5;r++){g.fillRect(24,-256+r*56,712,24);g.fillStyle='#f6e9c6';for(let i=0;i<20;i++)g.fillRect(24+i*37,-256+r*56,4,24);g.fillStyle='#4b5560'}box(620,-270,120,330,-10,110,c,d,'#caa',7);g.fillStyle='#4b5560';for(let r=0;r<6;r++)circ(680,-320-r*42,11),g.fill();box(606,-600,148,18,-24,124,'#f6e9c6',d,'#caa',5);g.strokeStyle=INK;g.lineWidth=6;g.beginPath();g.moveTo(680,-618);g.lineTo(680,-740);g.stroke()}
function trappe(b){ // cachette du tram : trappe de toit
  box(-54,0,108,34,-24,24,'#dfe3e6','#8b9096','#f3f5f6',3.8);g.fillStyle='#555c63';for(let i=0;i<6;i++)g.fillRect(-44+i*16,-26,9,18);g.save();g.translate(-54,-34);g.rotate(-.42);g.beginPath();g.roundRect(0,-12,110,13,4);ink(0,YEL,3.6);g.restore();path(-50,-34,48,-34,40,-60,-36,-42);g.fillStyle='#23272b';g.fill()}
function coffre(){box(-95,0,190,52,-24,24,'#c9ced2','#858b91','#eef1f3',4);g.fillStyle='#8a9096';for(let i=0;i<11;i++)g.fillRect(-84+i*16,-40,8,28);g.fillStyle=YEL;path(66,-14,88,-14,77,-38);ink(0,YEL,2.6);g.fillStyle=INK;path(78,-34,72,-24,77,-24,75,-16,82,-27,77,-27);g.fill()}
function panto(b){g.strokeStyle=INK;g.lineCap='round';box(-60,0,120,14,-22,22,'#6d757c','#444','#99a',3);const y=-262;for(const[w,c]of[[11,INK],[5,'#e0322b']]){g.strokeStyle=c;g.lineWidth=w;g.beginPath();g.moveTo(-44,-14);g.lineTo(46,-130);g.lineTo(-8,y);g.moveTo(44,-14);g.lineTo(-40,-120);g.lineTo(8,y);g.stroke()}g.strokeStyle=INK;g.lineWidth=11;g.beginPath();g.moveTo(-50,y);g.lineTo(50,y);g.stroke();if(Math.sin(T*9+b.x)>.86&&!RM){g.fillStyle='#fff9b0';for(let i=0;i<7;i++){const a=i*TAU/7+T*9;path(0,y-4,Math.cos(a)*26,y-4+Math.sin(a)*26,Math.cos(a+.3)*9,y-4+Math.sin(a+.3)*9);g.fill()}}}
function fond(st){
  const hz=G-E,row=z=>G-E+E*F/(F+z),land=W>H,ti=mode==='title';
  const SKY=[['#fff','#fff'],['#8fc3e6','#e9f3f4'],['#8b9aa8','#d5dbdc'],['#5d4a94','#ffc47a'],['#6fb9ea','#e3f3f6'],['#0d1240','#4a3f8f']][st],q=g.createLinearGradient(0,0,0,hz);q.addColorStop(0,SKY[0]);if(st===3){q.addColorStop(.5,'#e8718a')}q.addColorStop(1,SKY[1]);g.fillStyle=q;g.fillRect(0,0,VW,hz+3);
  if(st!==2&&st!==5){const sx=VW*(st===3?.62:.82),sy=st===3?hz-70:Math.max(110,G*.2),R=st===3?88:52;g.save();g.translate(sx,sy);g.fillStyle=st?'#ffffff40':'#eee';for(let i=0;i<18;i++){g.rotate(TAU/18);path(R+18,-6,R*5,-34,R*5,34,R+18,6);g.fill()}circ(0,0,R);ink(0,st?'#fff0a0':'#fff',4);g.restore()}
  if(st===5){g.fillStyle='#fff';for(let i=0;i<70;i++){const z=.5+.5*Math.sin(T*2+i*3);g.globalAlpha=.35+.65*z;circ(hash(i)*VW,hash(i+90)*hz*.92,1.1+hash(i+7)*1.8);g.fill()}g.globalAlpha=1;circ(VW*.16,Math.max(110,G*.2),40);ink(0,'#fff3c4',4);g.fillStyle='#e8d79a';circ(VW*.16-12,Math.max(110,G*.2)-8,8);g.fill();circ(VW*.16+13,Math.max(110,G*.2)+10,6);g.fill();
    for(let k=0;k<3;k++){const p=(T*.42+k*.37)%1,n=Math.floor(T*.42+k*.37)+k*17,x=VW*(.1+hash(n)*.85),y=G*(.12+hash(n+5)*.26),c=['#ff7ab8','#8fe3ff','#ffe066','#a5ff9a'][Math.floor(hash(n+3)*4)];if(p<.75){const e=1-Math.pow(1-p/.75,3);g.globalAlpha=1-p/.75;g.strokeStyle=c;g.lineCap='round';g.lineWidth=5;g.beginPath();for(let i=0;i<16;i++){const a=i*TAU/16,r=e*(74+hash(n+i)*24);g.moveTo(x+Math.cos(a)*r*.62,y+Math.sin(a)*r*.62+e*e*14);g.lineTo(x+Math.cos(a)*r,y+Math.sin(a)*r+e*e*18)}g.stroke();g.globalAlpha=1}}}
  else for(let i=0;i<(st===2?6:4);i++){const x=boucle(i*(st===2?260:430)+90-cam*.05-T*6,VW+700)-300;if(st===3){g.fillStyle=i%2?'#ffd3a8':'#b8588e';const y=G*(.14+hash(i+4)*.24);circ(x,y,170,9);g.fill();circ(x+50,y-11,95,9);g.fill()}else{if(st===2)g.globalAlpha=.75;put(spr.cloud,x,G*.2+hash(i+4)*G*.18,.6+hash(i)*.5);g.globalAlpha=1}}
  if(st===1)palaisJustice(VW*.5-cam*.006,hz+30,.86);
  if(st===2){koekelberg(VW*.3-cam*.004,hz-16,.42);rangee(spr.rowC,.78,.22,row(2300)+10);sea(row(2300)+8,172,'#5f7f8c','#7f9f9c',['#ffffff8a','#3c5a6890'])}
  if(st===3){rangee(spr.rowI,.8,.24,row(2100)+8);sea(row(2100)+6,172,'#e08a7c','#6a6fae',['#ffe3a8cc','#4a4a8a80']);const sx=VW*.62;g.fillStyle='#ffe9a8aa';for(let i=0;i<13;i++){const y=row(2100)+12+i*i*.8,w=(120-i*3)*(.65+.35*Math.sin(T*3+i*1.7));if(y<row(172))g.fillRect(sx-w/2,y,w,2+i*.3)}}
  if(st===4){koekelberg(VW*.7-cam*.008,hz+18,.62);const k=cam;cam=k+T*(ti?60:150);g.fillStyle='#a9c98a';g.fillRect(0,hz,VW,VH);rangee(spr.rowI,.7,.2,row(2300)+6);
    for(let i=Math.floor((cam-900)/262);i*262<cam+VW*1.8+900;i++){const w=262,sd=((i%97)+97)%97,x=i*w,z=520,s=F/(F+z),X=CX+(x-cam-CX)*s;if(X>VW+20||X<-w*s-150)continue;if(sd%6===5)continue;const P2=BRI[sd%6];Z=z;VX=cam+CX-x;g.save();g.translate(X,row(z));g.scale(s,s);maison({w:sd%6===4?252:250,h:430+hash(sd)*170,sd,c:P2[0],e:P2[1],acc:'#fff6e4',br:sd%3===0,an:sd%4===1,pg:sd%4===1?0:undefined});g.restore()}
    for(let i=Math.floor((cam-600)/520);i*520<cam+VW*1.5+600;i++){const z=360,s=F/(F+z);put(spr.planeC,CX+(i*520-cam-CX)*s,row(z),s*.95)}cam=k}
  if(st===5){g.fillStyle='#23305f';g.fillRect(0,hz,VW,VH);rangee(spr.rowN,.8,.14,row(2600)+6);atomium(ti?VW*(land?.45:.83):VW*.99-cam*.03,row(1300)+4,land||!ti?Math.min(.52,(row(1300)-64)/1060):.56)}
}
const BRI=[['#b9573f','#7d3526'],['#f3e8d2','#b5a98f'],['#cf7a52','#8f4e31'],['#ecc994','#a88a5c'],['#94503f','#5e2f24'],['#dfe5dd','#9ea69c']];
function sol(st){
  const row=z=>G-E+E*F/(F+z),px=(x,z)=>CX+(x-cam-CX)*F/(F+z),z2=-95,y2=row(z2),A=[['#f1f1f1','#bcbcbc',690,'#cfcfcf'],['#d5c9bb','#a2937f',172,'#83868c'],['#c5c2bb','#928e85',172,'#7d838a'],['#efcfa8','#c49a72',172,'#b98a86'],0,['#4d5c96','#36427a',150,'#2b3568']][st],[c,j,z1,rd]=A,pav=st<3;
  if(st===5){g.fillStyle='#1f4a58';g.fillRect(0,row(1300),VW,VH);g.fillStyle='#2b6266';for(let i=0;i<9;i++){const x=boucle(i*240-cam*.4,2160)-300;circ(x,row(700),150,9);g.fill()}}
  g.fillStyle=c;g.fillRect(0,row(z1),VW,VH);g.fillStyle=INK;g.fillRect(0,row(z1)-2,VW,4);
  if(st===2||st===3){g.fillStyle='#ffffff70';g.fillRect(0,row(z1)+2,VW,8);g.fillStyle=INK;g.fillRect(0,row(z1)+10,VW,2)}
  g.strokeStyle=j;g.lineWidth=2.2;g.beginPath();
  if(pav){let k=0;for(let z=z1;z>z2+4;k++){const d=Math.max(34,(z+260)*.16),n=Math.max(z2,z-d),y=row(z),yn=row(n),w=st?74:92;g.moveTo(0,y);g.lineTo(VW,y);const o=k%2*w/2,x0=Math.floor((cam+CX-(CX)*(F+z)/F-w*2)/w)*w;for(let x=x0+o;px(x,z)<VW+30;x+=w){g.moveTo(px(x,z),y);g.lineTo(px(x,n),yn)}z=n}}
  else{for(let x=Math.floor((cam-700)/150)*150;x<cam+VW+700;x+=150){g.moveTo(px(x,z1),row(z1)+10);g.lineTo(px(x,z2),y2)}for(const z of[60,-20]){g.moveTo(0,row(z));g.lineTo(VW,row(z))}}g.stroke();
  g.fillStyle=st===5?'#8fa0e0':'#fff';g.fillRect(0,y2,VW,14);g.fillStyle=rd;g.fillRect(0,y2+14,VW,VH);g.fillStyle=tone1;g.fillRect(0,y2+14,VW,VH);
  if(st===1||st===5||st===2){for(const z of[-215,-318]){const y=row(z);g.fillStyle=INK;g.fillRect(0,y-3,VW,12);g.fillStyle=st===5?'#9fb0ea':'#d9dde0';g.fillRect(0,y,VW,5)}} // rails de tram
  g.fillStyle=INK;g.fillRect(0,y2-1.5,VW,3.5);g.fillRect(0,y2+13,VW,3);
}
function tram(){ // le toit du tram au premier plan, la rue défile derrière
  const row=z=>G-E+E*F/(F+z),px=(x,z)=>CX+(x-cam-CX)*F/(F+z),z1=165,z2=-95,y1=row(z1),y2=row(z2),c0=cam+T*(mode==='title'?60:150);
  g.fillStyle='#b9b3a6';g.fillRect(0,row(330),VW,VH);g.fillStyle=INK;for(const z of[300,235])g.fillRect(0,row(z),VW,5);
  const q=g.createLinearGradient(0,y1,0,y2);q.addColorStop(0,'#a9b0b6');q.addColorStop(.45,'#e6eaec');q.addColorStop(1,'#c3c9cd');g.fillStyle=q;g.fillRect(0,y1,VW,VH);g.fillStyle=INK;g.fillRect(0,y1-2,VW,4);
  g.strokeStyle='#8a9198';g.lineWidth=2.6;g.beginPath();for(let x=Math.floor((cam-700)/210)*210;x<cam+VW+700;x+=210){g.moveTo(px(x,z1),y1);g.lineTo(px(x,z2),y2)}for(const z of[95,-40]){g.moveTo(0,row(z));g.lineTo(VW,row(z))}g.stroke();g.fillStyle='#8a9198';for(let x=Math.floor((cam-700)/210)*210;x<cam+VW+700;x+=210)for(const z of[130,30,-70]){circ(px(x+14,z),row(z),3,2);g.fill()}
  for(let x=Math.floor((cam-900)/1470)*1470;x<cam+VW+900;x+=1470){const a=px(x,z1),b=px(x,z2),e=px(x+90,z1),f=px(x+90,z2);path(a,y1,e,y1,f,y2,b,y2);ink(0,'#4a5057',3);g.strokeStyle='#23272b';g.lineWidth=4;g.beginPath();for(let k=1;k<6;k++){g.moveTo(a+(e-a)*k/6,y1);g.lineTo(b+(f-b)*k/6,y2)}g.stroke()} // soufflets
  // flanc : bandeau, vitres et voyageurs
  g.fillStyle='#d8c9a2';g.fillRect(0,y2,VW,VH);g.fillStyle='#8f7f58';g.fillRect(0,y2,VW,9);g.fillStyle=INK;g.fillRect(0,y2-2,VW,4);g.fillRect(0,y2+9,VW,3);const wy=y2+26,wh=Math.max(60,Math.min(96,VH-y2-36));
  for(let i=Math.floor(cam*1.12/190)-1,x;(x=i*190-cam*1.12+30)<VW+20;i++){g.beginPath();g.roundRect(x,wy,168,wh,12);ink(0,'#2b4658',4.5);g.save();g.clip();g.fillStyle='#ffe9a855';g.fillRect(x,wy,168,18);for(const k of[0,1]){const h=hash(i*2+k);if(h<.25)continue;const a=x+46+k*76,b=wy+wh*.62;g.fillStyle=[RED,'#3f8f5c','#f2b134','#7a5bd0','#e8e8e8'][Math.floor(h*50)%5];circ(a,b+46,28,34);g.fill();g.strokeStyle=INK;g.lineWidth=3;g.stroke();circ(a,b-4,17);ink(0,['#f0c8a4','#a8744e','#e3ae84','#6f4630'][Math.floor(h*90)%4],3);g.beginPath();g.arc(a,b-8,17,Math.PI*.95,TAU+.15);g.closePath();ink(0,['#2a1a14','#7a4a24','#e0b04a','#777'][Math.floor(h*70)%4],2.6)}g.fillStyle='#ffffff30';path(x+20,wy,x+60,wy,x+20,wy+wh,x-20,wy+wh);g.fill();g.restore()}
  // ligne aérienne
  g.strokeStyle=INK;g.lineWidth=4;const yl=row(60)-268*F/(F+60);g.beginPath();g.moveTo(0,yl);g.lineTo(VW,yl);g.moveTo(0,yl-34);for(let x=-boucle(c0,420);x<VW+420;x+=420){g.quadraticCurveTo(x+210,yl-6,x+420,yl-40)}g.stroke();
}
function drawRat(r){
  g.save();g.translate(r.x-cam,G+r.y);g.scale(r.f*1.06,1.06);g.rotate(r.dead?r.rot:r.y<0?.22:0);g.lineJoin=g.lineCap='round';const w=Math.sin(T*26)*11,O='#ee7a26',OD='#b9500f';
  g.save();g.translate(26,-26);g.rotate(Math.sin(T*12)*.12);g.beginPath();g.moveTo(-4,6);g.quadraticCurveTo(14,18,38,2);g.quadraticCurveTo(62,-16,66,-40);g.quadraticCurveTo(38,-42,20,-22);g.quadraticCurveTo(6,-14,-4,-6);g.closePath();ink(0,O,3.5);path(45,-6,51,-16,44,-20,54,-24,50,-33,66,-40,60,-20);ink(0,'#fff',2.6);g.restore();
  for(const[a,s,c]of[[-10,1,OD],[24,-1,OD],[-18,-1,O],[18,1,O]])for(const[u,k]of[[11,INK],[6,c]]){g.strokeStyle=k;g.lineWidth=u;g.beginPath();g.moveTo(a,-20);g.lineTo(a+w*s*.5,-11);g.stroke();g.strokeStyle=k===INK?INK:'#2a1a14';g.beginPath();g.moveTo(a+w*s*.5,-11);g.lineTo(a+w*s-2,-3);g.stroke()}
  g.beginPath();g.moveTo(-26,-40);g.quadraticCurveTo(0,-50,26,-42);g.quadraticCurveTo(40,-34,34,-18);g.quadraticCurveTo(6,-10,-24,-16);g.closePath();ink(0,O,3.5);g.fillStyle='#fff3e2';path(-26,-20,-10,-24,4,-18,18,-22,26,-15,0,-12,-22,-14);g.fill();
  // tête
  path(-20,-56,-14,-80,0,-60);ink(0,O,3.4);path(-15,-62,-12,-73,-5,-62);g.fillStyle='#2a1a14';g.fill();path(-42,-58,-44,-82,-24,-64);ink(0,O,3.4);path(-39,-64,-41,-75,-31,-66);g.fillStyle='#2a1a14';g.fill();
  g.beginPath();g.moveTo(-66,-32);g.quadraticCurveTo(-52,-42,-46,-58);g.quadraticCurveTo(-24,-70,-4,-56);g.quadraticCurveTo(6,-38,-10,-26);g.quadraticCurveTo(-34,-18,-66,-32);g.closePath();ink(0,O,3.6);
  g.beginPath();g.moveTo(-65,-32);g.quadraticCurveTo(-46,-38,-36,-34);g.quadraticCurveTo(-24,-46,-6,-40);g.quadraticCurveTo(-4,-30,-12,-26);g.quadraticCurveTo(-36,-19,-65,-32);g.fillStyle='#fff3e2';g.fill();
  circ(-65,-33,4.6,4);ink(0,INK,1);path(-54,-28,-34,-25,-36,-17,-50,-22);ink(0,'#7c1717',2.3);path(-52,-28,-47,-27,-50,-21);ink(0,'#fff',1.6);path(-42,-26,-37,-25,-40,-20);ink(0,'#fff',1.6);
  if(r.dead){g.strokeStyle=INK;g.lineWidth=3;g.beginPath();g.moveTo(-34,-52);g.lineTo(-24,-43);g.moveTo(-24,-52);g.lineTo(-34,-43);g.stroke()}else{path(-40,-53,-21,-48,-24,-40,-36,-43);g.fillStyle='#ffe94d';g.fill();g.strokeStyle=INK;g.lineWidth=2;g.stroke();g.fillStyle=INK;circ(-30,-46.5,2,3.8);g.fill();g.lineWidth=3.4;g.beginPath();g.moveTo(-43,-56);g.lineTo(-20,-50);g.stroke()}
  g.restore();
}
const KIND={
  maison:{w:420,d:maison},gothique:{w:2000,d:gothique},terrasse:{w:150,d:terrasse},caleche:{w:130,d:caleche},jardiniere:{w:80,d:shaky(jardiniere)},
  sacs:{w:80,d:shaky(sacs)},malles:{w:120,d:malles},puces:{w:270,d:puces},ascenseur:{w:200,d:ascenseur},wall:{w:640,d:fresque},mural:{w:400,d:mural},wire:{w:720,d:wire},scooter:{w:90,d:scooter},van:{w:290,d:van},bags:{w:100,d:bags},car:{w:270,d:car},
  futs:{w:80,d:shaky(futs)},palette:{w:120,d:palette},peniche:{w:900,d:peniche},grue:{w:520,d:grue},lampeQ:{w:40,d:lampeQ},kayak:{w:380,d:kayak},
  cygne:{w:320,d:cygne},roseaux:{w:80,d:shaky(roseaux)},bancV:{w:120,d:bancV},paquebot:{w:860,d:paquebot},eglise:{w:420,d:eglise},
  trappe:{w:80,d:shaky(trappe)},coffre:{w:120,d:coffre},panto:{w:90,d:panto},
  fontaine:{w:150,d:fontaine},drapeau:{w:110,d:drapeau},buisson:{w:100,d:o=>put(spr.bushN,o.shake>0?Math.sin(T*60)*5:0,0,1)},
  tree:{w:260,d:o=>put(spr[o.k],0,0,o.s)},bench:{w:110,d:bench},lamp:{w:40,d:lamp},gate:{w:200,d:gate}};
function drawScene(st,sc){ // décor complet d'un chapitre, partagé par le jeu et l'écran d'accueil
  fond(st);if(st===2||st===3)scenery(sc,true,175);
  st===4?tram():sol(st);scenery(sc,true,-1e9,st===2||st===3?175:1e9);if(st===2)pluie();
}
function titleScene(st){const sc=build(st).sc,e=sc.find(o=>o.t==='gothique'&&o.x>900);return{st,sc,x0:e?e.x+e.tx:0}}
function titleCam(){const t=T-TS.t,land=W>H;
  if(!TS.st)return TS.x0-CX+(CX-VW*(land?.46:.84))*(F+700)/F+t*12%5000; // la flèche de l'hôtel de ville bien en vue
  return[0,2100,1500,2600,900,1200][TS.st]+t*26%9000}
return{id:'bxl',nom:'Bruxelles',LEN,PLACES,KIND,drawRat,drawScene,titleScene,titleCam,
  BEAT:[[carillon,88,1],[manouche,104,1.12],[rap,90,1.16],[sunset,112,1],[newbeat,112,1],[atome,128,1]],SHOPS:['FRITKOT','BROCANTE','ESTAMINET','FRIPERIE','DISQUES','GAUFRES','PRALINES','CAFÉ'],TAGS:[['BXL',INK],['KET','#c2185b'],['1000',BLU],['ZINNE',INK],['LAPIN',RED],['CROC',INK],['ZOT','#6a2fa0'],['MIAM',GRN],['NORD',INK]],
  PIECES:[['BXL','#35c6e8','#1d62d1','#ffd6ec'],['LAPIN','#ffd52e','#f2601d','#bdeaf5'],['KET','#ff6fb1','#8a2be2','#f8f29a'],['ZOT','#a4e63a','#17904a','#ffe0b8'],['1000','#ff5a4a','#a5122a','#d9f3ff'],['SLURP','#fff06a','#ff9d1c','#c9b6f2'],['MIAM','#6ff0d0','#0f8c93','#ffc9c0']],
  ennemi:{un:'renard',des:'renards',verbe:'assommé',son(){for(const a of[0,.13])tone(620,980,.09,.09,'sawtooth',a)}},caches:['','les sacs-poubelle','les fûts de bière','les roseaux','les trappes du toit','les buissons'],eclats:[['#e0322b','#f8cf22'],['#fff','#5aa9e6'],['#c9ced4','#fff'],['#9fb24a','#e8d9a0'],['#fff','#8b9096'],['#58a093','#fff']],
  gates:['MAROLLES','CANAL','IXELLES','TRAM 92','HEYSEL','TERRIER'],plat:['bench','malles','palette','bancV','coffre','bench'],cache:['jardiniere','sacs','futs','roseaux','trappe','buisson'],ronds:[YEL,'#ff9ac0','#ffb84d','#8fd8e6','#ffd44a','#ff8f6b'],
  menu:{chien:[['speculoos','frites','boulette'],['frites','boulette','speculoos'],['frites','boulette','speculoos','frites'],['glace','speculoos','boulette'],['frites','boulette','speculoos'],['glace','frites','boulette','speculoos']],lapin:[['carotte','chicon','carotte','radis'],['chou','carotte','chicon','radis'],['chou','chicon','carotte','fraise'],['fraise','fraise','radis','carotte'],['chicon','chou','fraise','carotte'],['fraise','carotte','chou','radis']]},bonus:'gaufre',parasol:'BIÈRES  ·  GAUFRES',
  sprites(){
spr.planeC=sprite(420,560,q=>{trunk(q,[-8,-260],20,'#ddd3b4');q.fillStyle='#a08f63';for(let i=0;i<7;i++){q.beginPath();q.ellipse(-10+hash(i)*16,-30-i*32,6,11,.3,0,TAU);q.fill()}leaves(q,-85,-300,105,82,21,'#8fbf62','#3f7a45');leaves(q,88,-310,100,80,25,'#8fbf62','#3f7a45');leaves(q,0,-420,130,105,30,'#b4d87c','#4f8f4c')});
  spr.planeN=sprite(420,560,q=>{trunk(q,[-8,-260],20,'#4a4f78');q.fillStyle='#363b62';for(let i=0;i<7;i++){q.beginPath();q.ellipse(-10+hash(i)*16,-30-i*32,6,11,.3,0,TAU);q.fill()}leaves(q,-85,-300,105,82,21,'#2f6a6e','#1b3a56');leaves(q,88,-310,100,80,25,'#2f6a6e','#1b3a56');leaves(q,0,-420,130,105,30,'#4a8f86','#235065')});
  spr.bushN=sprite(200,120,q=>{leaves(q,-38,-38,52,36,40,'#2f6a6e','#1b3a56');leaves(q,36,-40,56,38,44,'#3b7c78','#1b3a56');leaves(q,0,-56,50,38,47,'#58a093','#1f4660')});
  spr.cloud=sprite(460,200,q=>{cloudPath(q,0,-85,190,58,12,60);q.fillStyle='#fff';q.fill();q.strokeStyle=INK;q.lineWidth=4;q.stroke();q.save();q.clip();q.fillStyle='#dcdcdc';cloudPath(q,20,-50,200,34,12,66);q.fill();q.restore()});
  spr.saule=sprite(460,540,q=>{trunk(q,[14,-300],22,'#8a6a4e');for(const[x,y,rx,ry,sd]of[[-80,-360,110,80,3],[90,-370,110,80,8],[0,-430,140,85,14]])leaves(q,x,y,rx,ry,sd,'#b9c65a','#6f8f3e');q.lineCap='round';for(let i=0;i<34;i++){const x=-190+i*11.5,y=-370+Math.abs(x)*.42-hash(i)*30,l=150+hash(i+5)*130;for(const[w,c]of[[9,INK],[4.5,i%3?'#a5b64c':'#ccd873']]){q.strokeStyle=c;q.lineWidth=w;q.beginPath();q.moveTo(x*.86,y);q.quadraticCurveTo(x*1.12,y+l*.4,x*1.08,Math.min(-12,y+l));q.stroke()}}});
  spr.rowI=rowSprite([64,34,130,60],['#f0c9a0','#c96f4e','#f6e6c6','#b5564a','#e8b27a','#f3d3c0','#a5c0a8'],flat);
  spr.rowC=rowSprite([120,70,120,50],['#a94f3b','#c98a5e','#fff','#8f4436','#fff'],entrepot);
  spr.rowN=rowSprite([70,40,70,60],['#3b3f73','#474b82','#33376a'],flat);
  },
  decor(st,sc,L){
  if(st===0){ // Grand-Place : maisons des corporations, hôtel de ville, terrasses
    for(let x=-1400,i=0;x<L*.72+3600;){for(let k=0;k<6;k++,i++){const w=pick([210,230,250,270]);sc.push({t:'maison',x,z:700,w,h:rnd(520,650),sd:i*3+(Math.random()*3|0),c:pick(['#fff','#ececec','#f7f7f7','#dedede']),e:'#9a9a9a',acc:i%3?'#fff':YEL,or:1,pg:pick([1,2,2,3])});x+=w}
      x+=70;const hv=(i/6|0)%2;sc.push(hv?{t:'gothique',x,z:700,w:1480,h:440,tx:610,th:1010}:{t:'gothique',x,z:700,w:900,h:400,tx:450,th:740});x+=(hv?1480:900)+70}
    for(let x=350;x<L+1500;x+=rnd(620,1000))sc.push({t:'terrasse',x,z:rnd(130,200),c:pick([RED,'#777','#444',YEL])});
    for(let x=900;x<L+1500;x+=rnd(1000,1600))sc.push({t:'lamp',x,z:110});
    for(let x=2300;x<L;x+=rnd(3000,4800))sc.push({t:'caleche',x,z:300});
  }else if(st===1){ // Marolles
    const SEQ=['h','h','p','h','f','h','a','h','h','m','h','p','h','f'],o0=Math.random()*5|0;
    for(let x=-700,i=0;x<L+2600;i++){const k=SEQ[(i+o0)%14],sd=i*3+(Math.random()*3|0),B=BRI[(i*5+o0)%6];
      if(k==='f'){for(const a of[150,470])sc.push({t:'tree',k:'planeC',x:x+a,z:300,s:1});sc.push({t:'wall',x,z:190,w:620,sd});x+=624}
      else if(k==='m'){sc.push({t:'mural',x,z:190,w:370,h:600,sd});x+=372}
      else if(k==='a'){sc.push({t:'ascenseur',x:x+60,z:220});x+=250}
      else{const w=pick([232,250,292,310]);sc.push({t:'maison',x,z:190,w,h:rnd(420,580),sd,c:B[0],e:B[1],acc:'#fff3dd',br:i%2,tg:1,ferme:k==='p',a:k==='h'&&i%2?pick([RED,GRN,BLU,'#f2811d']):0});x+=w}}
    for(let x=700,i=0;x<L+900;i++,x+=rnd(620,1000))sc.push({t:'puces',x,z:122,c:pick([RED,'#3f7f86','#f2b134','#7a5bd0']),n:['TOUT À 5 €','VIEUX MARCHÉ','BROL','ANTIQUITÉS'][i%4]});
    for(let x=300;x<L+1500;x+=rnd(800,1500))sc.push({t:'wire',x,z:70,w:rnd(560,700),c:pick([RED,'#fff',BLU,'#ffd52e'])});
    for(let x=1100;x<L+900;x+=rnd(1500,2400)){const t=pick(['scooter','van','car']);sc.push({t,x,z:t==='scooter'?130:112,sd:x|0,c:pick([RED,'#fff',BLU,YEL])})}
  }else if(st===2){ // canal sous la pluie
    for(let x=200;x<L+1500;x+=rnd(1000,1700))sc.push({t:'peniche',x,z:rnd(380,760),c:pick([RED,GRN,BLU,'#f2811d'])});
    for(let x=900;x<L;x+=rnd(2600,4200))sc.push({t:'grue',x,z:1250});
    for(let x=600;x<L+1500;x+=rnd(1500,2600))sc.push({t:'kayak',x,z:rnd(240,330),c:pick([RED,YEL,'#f2558f'])});
    for(let x=400;x<L+1500;x+=rnd(700,1000))sc.push({t:'lampeQ',x,z:150});
    for(let x=1000;x<L+900;x+=rnd(1500,2400)){const t=pick(['van','car','scooter','bags']);sc.push({t,x,z:t==='van'||t==='car'?110:135,sd:x|0,c:pick([RED,'#fff',BLU,YEL])})}
    for(let x=2600;x<L;x+=rnd(4200,6000))sc.push({t:'wall',x,z:160,w:620,sd:x|0});
  }else if(st===3){ // étangs d'Ixelles au couchant
    sc.push({t:'paquebot',x:3300,z:1500},{t:'eglise',x:4500,z:1500},{t:'paquebot',x:L*.75,z:1500},{t:'eglise',x:L*.75+1100,z:1500});
    for(let x=200;x<L+1500;x+=rnd(620,1050))sc.push({t:'cygne',x,z:rnd(210,520)});
    for(let x=100;x<L+1500;x+=rnd(620,1100))sc.push({t:'tree',k:Math.random()<.6?'saule':'planeC',x,z:140,s:rnd(.82,1.02)});
    for(let x=500;x<L+1500;x+=rnd(1000,1500))sc.push({t:'lamp',x,z:125});
  }else if(st===4){ // toit du tram
    for(let x=800;x<L+1500;x+=1470)sc.push({t:'panto',x,z:70});
  }else{ // Heysel, la nuit
    for(let x=-300;x<L+1800;x+=rnd(420,800))sc.push({t:'tree',k:'planeN',x,z:rnd(230,640),s:rnd(.7,.95)});
    for(let x=500,i=0;x<L+1500;i++,x+=rnd(520,820))sc.push({t:'drapeau',x,z:138,b:i%2});
    for(let x=1100;x<L+1000;x+=rnd(1500,2400))sc.push({t:'fontaine',x,z:175});
    for(let x=800;x<L+1500;x+=rnd(900,1300))sc.push({t:'lamp',x,z:115});
  }
  }};
})();
