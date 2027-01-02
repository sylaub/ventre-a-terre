/* ========== Marseille ========== */
VILLES.mrs=(()=>{
const LEN=[14500,17500,16500,17500,16500,18500],PLACES=['Le parc du Corbusier','Une rue de Marseille','Le Vieux-Port','La Corniche','Le bateau','Les calanques'];
/* chapitre 1 : petite boucle funk pentatonique */
function funk(at){const b=step%8,root=[110,87.3,130.8,98][(step>>3)%4];
  if([0,3,6].includes(b))tone(root,root*.99,.17,.17,'triangle',at);if(b%4===2)hiss(1800,900,.07,.09,at);if(b%2)hiss(7000,6000,.03,.04,at);
  if([1,4,5,7].includes((step*5+(step>>4))%11)){const f=root*[4,4.8,5.33,6,7.2][(step*7)%5];tone(f,f,.1,.035,'square',at)}}
const WALL=[['#f0cd8c','#b98f4f'],['#eab594','#ae7556'],['#f7e6c4','#b9a47c'],['#e0a56a','#a06d3a'],['#ecdccb','#a99884'],['#f4c9ab','#b5846a']];
const REG=[[146.8,174.6,220],[146.8,174.6,220],[116.5,146.8,174.6],[130.8,164.8,196]],ACC=[9,-1,8,7,-1,5,7,-1,8,-1,7,5,-1,4,5,-1,9,-1,10,9,-1,8,7,5,7,-1,-1,5,4,-1,2,-1],DMIN=[146.8,164.8,174.6,196,220,233.1,261.6,293.7,329.6,349.2,392];
function reggae(at){const b=step%16,bar=step>>4,c=REG[bar%4];
  if(b===8){tone(150,48,.2,.42,'sine',at);hiss(2300,1500,.07,.24,at)}
  if(b%8===4)for(const f of c)tone(f*2,f*2,.09,.055,'square',at);
  if(b%4===2)hiss(8000,7000,.03,.07,at);
  const l=[1,0,1,1.5,0,1.19,1,0][b>>1];if(b%2===0&&l)tone(c[0]/2*l,c[0]/2*l*.99,.21,.26,'triangle',at);
  if(b%2===0&&(bar>>2)%2===0||b%2===0&&bar%8>5){const k=ACC[((bar%4)*8+(b>>1))%32];if(k>=0)reed(DMIN[k]*2,at,.2,.022)}
}
const SKA=[[196,246.9,293.7],[164.8,196,246.9],[130.8,164.8,196],[146.8,185,220]],HORN=[[0,392],[3,440],[4,493.9],[6,587.3],[10,493.9],[12,440],[16,392],[19,329.6],[20,392],[22,440],[26,392],[32,523.3],[35,493.9],[36,440],[38,392],[42,440],[48,493.9],[50,440],[52,370],[56,440],[60,587.3]];
function ska(at){const b=step%16,bar=step>>4,c=SKA[bar%4];
  if(b===0||b===8||b===10)tone(155,50,.13,.38,'sine',at);if(b===4||b===12)hiss(2200,1300,.1,.26,at);
  if(b%4===2){for(const f of c)tone(f*2,f*2,.07,.05,'square',at);hiss(7600,7000,.03,.08,at)}else if(b%2===0)hiss(8600,8000,.02,.04,at);
  if(b%4===0)tone(c[[0,1,2,1][b/4]]/2,c[[0,1,2,1][b/4]]/2*.99,.17,.26,'triangle',at);
  if(bar%8>3||bar%8<2&&bar>7){const n=HORN.find(h=>h[0]===step%64);if(n){tone(n[1]*.98,n[1],.17,.045,'sawtooth',at);tone(n[1]*1.5,n[1]*1.5,.14,.02,'sawtooth',at)}}
}
const FAR=[7,-1,9,11,-1,9,7,-1,4,5,-1,7, 9,-1,7,5,-1,4,2,-1,-1,4,5,-1, 7,-1,9,11,-1,12,14,-1,12,11,-1,9, 7,-1,5,4,-1,2,0,-1,-1,-1,-1,-1],GAL=[392,0,440,0,493.9,523.3,0,587.3,0,659.3,0,740,784,0,880],FCH=[[196,246.9],[146.8,220],[196,293.7],[146.8,185],[196,246.9],[130.8,196],[146.8,220],[196,246.9]];
function farandole(at){const b=step%12,bar=(step/12)|0,c=FCH[bar%8];
  if(b%6===0)tone(120,62,.2,.4,'sine',at);if(b===3||b===9||b===11)tone(210,150,.08,.16,'triangle',at);if(b===6)hiss(1500,900,.09,.16,at);
  hiss(5300+(step%2)*350,5100,.075,.028,at);hiss(6700,6500,.04,.02,at+.09); // cigales
  if(b%3===0)tone(c[b%6?1:0]/2*(b%6?2:1),c[b%6?1:0]/2*(b%6?2:1)*.995,.2,.2,'triangle',at);
  if(b===4||b===10)for(const f of c)tone(f*2,f*2,.08,.03,'square',at);
  if(bar%8<6||bar%16>7){const k=FAR[step%48],f=k>=0&&(GAL[k]||GAL[k-1]*1.122);if(f){tone(f*2*.985,f*2,.2,.085,'sine',at);tone(f*4,f*4,.12,.014,'sine',at);hiss(f*4,f*3.6,.04,.03,at)}}
}
const LOG=[RED,YEL,BLU,'#f4f4f0',GRN,'#f4f4f0',YEL,RED,BLU,GRN];
function unite(){ // l'Unité d'habitation : pilotis, loggias polychromes, toit-terrasse
  const N=24,R=8,c=150,L=N*c,pil=240,sc=F/(F+Z),lo=(-CX-60)/sc+VX,hi=(VW-CX+60)/sc+VX,top=-pil-R*c;
  quad(dp(0,0,60),dp(L,0,60),dp(L,-pil,60),dp(0,-pil,60),'#6d6d6d');
  for(const d of[330,40])for(let i=0;i<13;i++){const x=70+i*(L-140)/12,a=dp(x-26,0,d),b=dp(x+26,0,d),e=dp(x+62,-pil,d),f=dp(x-62,-pil,d);quad(a,b,e,f,d>99?'#8b8b8b':'#dedede',d>99?0:6);if(d<99){const m=dp(x+8,0,d),n=dp(x+20,-pil,d);quad(m,b,e,n,'#a8a8a8')}}
  box(0,-pil,L,R*c,0,420,'#d9d9d6','#9a9a98','#777',7);
  for(let i=Math.max(0,Math.floor(lo/c));i<Math.min(N,Math.ceil(hi/c));i++)for(let j=0;j<R;j++){
    const x=i*c+9,x2=x+c-18,y=-pil-j*c-10,t=y-c+20;
    if(j===3){g.fillStyle='#444';g.fillRect(x-9,t,c,c-20);g.fillStyle='#efefec';for(let k=0;k<5;k++)g.fillRect(x-4+k*30,t,13,c-20);continue}
    const col=LOG[(i*7+j*3+(i*j)%5)%10];g.fillStyle='#3a3a3a';g.fillRect(x,t,x2-x,y-t);
    const ip=dp(x,y,70),iq=dp(x2,t,70);g.fillStyle='#8d8d8d';g.fillRect(ip[0],iq[1],(iq[0]-ip[0])*.46,ip[1]-iq[1]);
    if(x>VX)quad([x2,y],[iq[0],ip[1]],iq,[x2,t],col);else if(x2<VX)quad([x,y],ip,[ip[0],iq[1]],[x,t],col);
    if(t<-E)quad([x,t],[ip[0],iq[1]],iq,[x2,t],col==='#f4f4f0'?'#c4c4c0':col);
    g.fillStyle='#f1f1ee';g.fillRect(x,y-54,x2-x,54);g.fillStyle='#8a8a86';for(let k=0;k<4;k++)g.fillRect(x+12+k*31,y-40,17,22);
    g.strokeStyle=INK;g.lineWidth=4;g.strokeRect(x,t,x2-x,y-t);g.beginPath();g.moveTo(x,y-54);g.lineTo(x2,y-54);g.stroke();
  }
  // toit-terrasse
  g.save();g.translate(0,top);
  for(const x of[620,2500]){path(x-55,0,x-34,-150,x-74,-250,x+74,-250,x+34,-150,x+55,0);ink(0,'#e6e6e3',7);path(x+12,0,x+8,-150,x+30,-250,x+74,-250,x+34,-150,x+55,0);g.fillStyle='#a5a5a2';g.fill()}
  g.beginPath();g.moveTo(1150,0);g.quadraticCurveTo(1160,-170,1420,-170);g.quadraticCurveTo(1690,-170,1700,0);ink(0,'#efefec',7);
  g.fillStyle='#cfcfcc';g.fillRect(1950,-190,170,190);g.strokeRect(1950,-190,170,190);g.fillStyle='#fff';g.fillRect(-10,-34,L+20,34);g.strokeRect(-10,-34,L+20,34);g.restore();
}
function facade(b){ // le « trois fenêtres » marseillais : étroit, haut, volets persiennes, enduit fatigué
  const{w,h,sd,f:fl}=b,[wall,side]=WALL[sd%6],sh=VOLET[(sd*3)%5];
  box(0,0,w,h,0,260,wall,side,'#888',4);
  g.fillStyle='#00000012';for(let i=0;i<5;i++){cloudPath(g,hash(sd+i)*w,-h*hash(sd+i*3),30+hash(i)*30,24,9,sd+i);g.fill()}
  g.fillStyle='#0000001c';g.fillRect(0,-200,w,200);g.strokeStyle='#0007';g.lineWidth=2.4;g.beginPath();for(let i=0;i<3;i++){let x=hash(sd+i*7)*w,y=-h*(.35+hash(sd+i)*.6);g.moveTo(x,y);for(let k=0;k<4;k++)g.lineTo(x+=(hash(sd+i+k)-.5)*26,y+=13)}g.stroke();
  // génoise, bandeaux, descente d'eau
  for(let k=0;k<2;k++)box(-6-k*7,-h-k*11,w+12+k*14,11,-12-k*10,30,k?'#c9683d':'#e9d3b4','#8a5636','#a8623f',3);
  g.fillStyle='#fff6';g.fillRect(0,-206,w,8);g.strokeStyle=INK;g.lineWidth=2.5;g.beginPath();g.moveTo(0,-206);g.lineTo(w,-206);g.stroke();
  g.fillStyle='#8c8f94';g.fillRect(w-15,-h,9,h);g.strokeRect(w-15,-h,9,h);
  const st=(w-16)/3;for(let f=0;f<fl;f++)for(let i=0;i<3;i++){const x=st*(i+.5)-20,y=-222-f*118,m=(i*5+f*3+sd)%9,wh=88-f*5;
    if(m===4){g.fillStyle=sh;g.fillRect(x-1,y-wh,42,wh);g.strokeStyle=INK;g.lineWidth=3;g.strokeRect(x-1,y-wh,42,wh);g.lineWidth=1.6;g.beginPath();for(let k=1;k<11;k++){g.moveTo(x+3,y-wh+k*wh/11);g.lineTo(x+37,y-wh+k*wh/11)}g.moveTo(x+20,y-wh);g.lineTo(x+20,y);g.stroke()}
    else windowAt(x,y,40,wh,sh,sd);
    box(x-8,y+7,56,6,-9,0,'#f6ead6','#a89',"#987",2);
    if(m===1){box(x-24,y+8,90,8,-32,0,'#e8dcc8','#887','#776',2.5);const a=dp(x-24,y+1,-32),e=dp(x+66,y-32,-32);g.strokeStyle=INK;g.lineWidth=2.4;g.strokeRect(a[0],e[1],e[0]-a[0],a[1]-e[1]);g.beginPath();for(let k=1;k<9;k++){const q=a[0]+(e[0]-a[0])*k/9;g.moveTo(q,a[1]);g.lineTo(q,e[1])}g.stroke()}
    else if(m===6){box(x-2,y+3,44,28,-24,0,'#f3f3f0','#999','#777',2.5);const c=dp(x+14,y-11,-24);circ(c[0],c[1],10);ink(0,'#777',2.4)} // climatiseur
    else if(m===8){g.strokeStyle=INK;g.lineWidth=3;g.beginPath();g.moveTo(x+52,y-20);g.lineTo(x+60,y-34);g.stroke();circ(x+62,y-38,17,15,-.5);ink(0,'#f2f2f2',3);circ(x+58,y-35,3);ink(0,INK,1)} // parabole
    else if(m===2||m===5){g.strokeStyle=INK;g.lineWidth=2;g.beginPath();g.moveTo(x-26,y+13);g.quadraticCurveTo(x+20,y+21,x+66,y+13);g.stroke();for(let k=0;k<4;k++){const q=x-20+k*22,v=Math.sin(T*3+k+sd)*3;path(q,y+16,q+16,y+16,q+16+v,y+42,q+1+v,y+42);ink(0,[RED,'#fff',BLU,YEL][(k+sd)%4],2.4)}}}
  const ty=sd%4,dx=w-76;
  if(ty===0)shop(b,w,sh);
  else{const a=20,z=ty===2?w-22:dx-14;shutter(a,z-a,ty===2?168:150,sd>>1);
    if(ty!==2){g.fillStyle=VOLET[(sd+2)%5];g.fillRect(dx,-152,54,152);g.strokeStyle=INK;g.lineWidth=4;g.strokeRect(dx,-152,54,152);g.lineWidth=2.5;g.strokeRect(dx+8,-140,38,56);g.strokeRect(dx+8,-72,38,60);tag(sd+3,dx+27,-42,.42)}
    if(ty===3){g.save();g.translate(a+60,-181);g.rotate(-.03);g.fillStyle='#fff';g.fillRect(-48,-13,118,26);g.strokeStyle=INK;g.lineWidth=3;g.strokeRect(-48,-13,118,26);g.fillStyle=INK;g.font='16px '+FONT;g.textAlign='center';g.textBaseline='middle';g.fillText('BAIL À CÉDER',11,1,108);g.restore()}}
  tag(sd,w*.3,-168-(ty?6:36),.62);tag(sd+5,w*.74,ty?-160:-203,.55);if(ty!==2)tag(sd+2,w-46,-4,.5);
}
function towers(){ // barres et tours au loin
  for(let i=0;i<9;i++){const w=46+hash(i)*50,h=70+hash(i+20)*120,x=((i*190-cam*.03)%(1710)+1710)%1710-200,y=G-E+46;g.fillStyle=i%2?'#dcd8d6':'#cfd3da';g.fillRect(x,y-h,w,h);g.strokeStyle='#6c7078';g.lineWidth=2.5;g.strokeRect(x,y-h,w,h);g.fillStyle='#8d939d';for(let a=8;a<w-8;a+=12)for(let c=10;c<h-10;c+=15)g.fillRect(x+a,y-h+c,6,7)}
}
function bin(b){for(const x of[-38,38]){circ(x,-7,8);ink(0,'#222',3)}for(const[x,k,c]of[[-22,.62,'#3c3c44'],[20,.7,'#55555f']]){g.beginPath();g.moveTo(x-30*k,-84);g.quadraticCurveTo(x-30*k,-122,x,-124);g.quadraticCurveTo(x+30*k,-122,x+30*k,-84);g.closePath();ink(0,c,3)}
  box(-50,-10,100,72,-24,24,b.c,'#444','#777',3.8);g.save();g.translate(-54,-82);g.rotate(-.1);g.fillStyle=b.lid;g.fillRect(0,-9,112,11);g.strokeStyle=INK;g.lineWidth=3.5;g.strokeRect(0,-9,112,11);g.restore();g.fillStyle='#0003';for(const x of[-30,0,30])g.fillRect(x-2,-74,4,56);tag(b.sd,0,-14,.55)}
function swing(){g.strokeStyle=INK;g.lineCap='round';for(const d of[60,0]){const a=dp(0,0,d),b=dp(45,-230,d),c=dp(90,0,d);g.lineWidth=11;g.beginPath();g.moveTo(...a);g.lineTo(...b);g.lineTo(...c);g.stroke();g.lineWidth=5;g.strokeStyle=RED;g.stroke();g.strokeStyle=INK;const e=dp(330,0,d),f=dp(285,-230,d),h=dp(240,0,d);g.lineWidth=11;g.beginPath();g.moveTo(...e);g.lineTo(...f);g.lineTo(...h);g.stroke();g.lineWidth=5;g.strokeStyle=RED;g.stroke();g.strokeStyle=INK}
  g.lineWidth=10;g.beginPath();g.moveTo(...dp(45,-230,30));g.lineTo(...dp(285,-230,30));g.stroke();for(const x of[120,210]){const s=Math.sin(T*2+x)*26;g.lineWidth=3;g.beginPath();g.moveTo(x-16,-226);g.lineTo(x-16+s,-70);g.moveTo(x+16,-226);g.lineTo(x+16+s,-70);g.stroke();g.fillStyle=YEL;g.fillRect(x-24+s,-72,48,10);g.strokeRect(x-24+s,-72,48,10)}}
function pointu(b){ // barque marseillaise
  g.translate(0,30+wobble(b)*4);g.rotate(wobble(b)*.02);g.strokeStyle=INK;g.lineCap='round';g.lineWidth=8;g.beginPath();g.moveTo(-10,-50);g.lineTo(-4,-190);g.stroke();g.lineWidth=5;g.beginPath();g.moveTo(-90,-96);g.lineTo(80,-236);g.stroke();g.lineWidth=2;g.beginPath();g.moveTo(80,-236);g.lineTo(112,-60);g.moveTo(-90,-96);g.lineTo(-112,-52);g.stroke();
  path(-70,-104,64,-216,50,-196,-60,-90);ink(0,'#f3ead9',3);
  g.beginPath();g.moveTo(-124,-66);g.quadraticCurveTo(0,-34,124,-72);g.lineTo(120,-88);g.lineTo(132,-88);g.quadraticCurveTo(112,4,60,8);g.lineTo(-64,8);g.quadraticCurveTo(-112,2,-124,-66);g.closePath();ink(0,b.c,4);
  g.save();g.clip();g.fillStyle='#fff';g.beginPath();g.moveTo(-130,-54);g.quadraticCurveTo(0,-22,130,-60);g.lineTo(130,-48);g.quadraticCurveTo(0,-10,-130,-42);g.fill();g.fillStyle='#0003';g.fillRect(-140,-14,280,30);g.restore();
  g.fillStyle='#fff';g.fillRect(-46,-76,52,30);g.lineWidth=3;g.strokeRect(-46,-76,52,30);g.fillStyle='#345';g.fillRect(-38,-70,14,12);g.fillRect(-16,-70,14,12)}
function ferry(b){g.translate(((T*22+b.x)%700)-350,30+wobble(b)*2);path(-190,-50,190,-50,166,10,-166,10);ink(0,'#fff',5);g.fillStyle=BLU;path(-186,-38,186,-38,181,-24,-181,-24);g.fill();g.fillStyle='#fff';g.fillRect(-140,-116,280,66);g.strokeStyle=INK;g.lineWidth=4;g.strokeRect(-140,-116,280,66);g.fillStyle='#4a6a7c';for(let i=0;i<7;i++)g.fillRect(-128+i*37,-106,28,30);g.fillStyle=YEL;g.fillRect(-158,-130,316,14);g.strokeRect(-158,-130,316,14);g.fillRect(-28,-166,56,36);g.strokeRect(-28,-166,56,36);g.fillStyle=INK;g.font='17px '+FONT;g.textAlign='center';g.textBaseline='middle';g.fillText('FERRY-BOAT',0,-62,150)}
function ombriere(){ // grand auvent miroir : le quai s'y reflète à l'envers
  const w=1150,y=-440;for(const d of[150,-20])for(const x of[60,430,790,1090]){const a=dp(x,0,d),b=dp(x,y,d);g.strokeStyle=INK;g.lineWidth=11;g.beginPath();g.moveTo(...a);g.lineTo(...b);g.stroke();g.strokeStyle='#f4f6f8';g.lineWidth=5;g.stroke()}
  const A=dp(0,y,-40),B=dp(w,y,-40),C=dp(w,y,170),Q=dp(0,y,170);quad(A,B,C,Q,'#cfeaf4',4);g.save();path(...A,...B,...C,...Q);g.clip();
  for(let i=0;i<26;i++){const x=i*46+20,a=dp(x,y,150),b=dp(x+hash(i)*10,y,60+hash(i)*60);g.strokeStyle=['#e98b6a','#6aa9c9','#f2d37a','#8fb8a0'][i%4];g.lineWidth=13;g.beginPath();g.moveTo(...a);g.lineTo(...b);g.stroke()}
  g.restore();quad(A,B,[B[0],B[1]-13],[A[0],A[1]-13],'#fff',4)}
function fort(){const c='#efc79b',d='#b98a5f';box(0,20,620,190,0,300,c,d,'#d9ae7f',7);box(620,20,360,130,40,300,'#e6b98a',d,'#d9ae7f',7);box(70,-170,170,240,20,190,c,d,'#d9ae7f',7);for(let i=0;i<4;i++)box(70+i*47,-410,29,22,20,60,c,d,'#d9ae7f',5);g.fillStyle='#5b3d28';for(const[x,y]of[[130,-350],[180,-350],[155,-260],[330,-110],[450,-110],[560,-110],[720,-70],[850,-70]])g.fillRect(x,y,14,34);g.strokeStyle='#b98a5f';g.lineWidth=3;for(let i=0;i<34;i++){const x=20+hash(i)*560,y=10-hash(i+50)*160;g.beginPath();g.moveTo(x,y);g.lineTo(x+30,y);g.stroke()}
  g.strokeStyle=INK;g.lineWidth=5;g.beginPath();g.moveTo(155,-430);g.lineTo(155,-520);g.stroke();const f=Math.sin(T*4)*5;path(155,-520,215,-516+f,215,-476+f,155,-480);ink(0,'#fff',4);g.fillStyle='#2f7ec9';g.fillRect(180,-517+f*.5,10,38);g.fillRect(157,-503+f*.4,56,9)}
function bitte(b){g.beginPath();g.moveTo(-15,0);g.lineTo(-11,-34);g.lineTo(-21,-38);g.lineTo(-19,-50);g.lineTo(19,-50);g.lineTo(21,-38);g.lineTo(11,-34);g.lineTo(15,0);g.closePath();ink(0,'#3b4048',3.5);if(b.g)gabian(0,-50,b.g)}
function caisses(b){ // cachette : caisses de pêche et filet
  box(-52,0,104,34,-24,24,'#4aa3df','#2c6f9e','#8ccaf0',3.6);box(-46,-34,92,32,-22,22,b.lid===YEL?'#f2a33a':'#f3f3ee','#99917f','#ffe0a8',3.6);g.fillStyle='#0004';for(const y of[-22,-54])for(let i=0;i<4;i++)g.fillRect(-38+i*21,y,12,10);
  g.save();g.beginPath();g.moveTo(-40,-66);g.quadraticCurveTo(-20,-104,6,-88);g.quadraticCurveTo(44,-92,40,-66);g.closePath();ink(0,'#3f9c8c',3.5);g.clip();g.strokeStyle='#d8fff3';g.lineWidth=1.8;g.beginPath();for(let i=-8;i<9;i++){g.moveTo(i*11-20,-110);g.lineTo(i*11+20,-60);g.moveTo(i*11+20,-110);g.lineTo(i*11-20,-60)}g.stroke();g.restore();circ(-26,-66,8);ink(0,RED,3);circ(22,-68,8);ink(0,YEL,3)}
function palette(){for(const y of[0,-30])box(-95,y,190,22,-24,24,y?'#d9a765':'#c58f4e','#8a5f2f','#eec48a',3.6);box(-88,-22,24,8,-24,24,'#8a5f2f','#6b4720');box(64,-22,24,8,-24,24,'#8a5f2f','#6b4720');g.fillStyle=INK;g.font='17px '+FONT;g.textAlign='center';g.textBaseline='middle';g.fillText('MARÉE DU JOUR',0,-40,150)}
function palmier(b){g.save();g.scale(b.s,b.s);g.beginPath();g.moveTo(-17,0);g.quadraticCurveTo(-4,-210,14,-420);g.lineTo(36,-420);g.quadraticCurveTo(22,-200,19,0);g.closePath();ink(0,'#a8754d',4.5);g.lineWidth=3;g.beginPath();for(let i=1;i<15;i++){const x=-14+i*2,y=-i*28;g.moveTo(x,y);g.quadraticCurveTo(x+16,y+11,x+32,y)}g.stroke();
  g.translate(26,-424);for(const[a,l]of[[-2.75,150],[-.4,150],[-2.3,165],[-.85,165],[-1.85,150],[-1.3,150],[-3.3,120],[.15,120]]){const v=Math.sin(T*1.4+a*3)*.03,k=Math.cos(a)<0?-1:1,ex=Math.cos(a+v)*l,ey=Math.sin(a+v)*l*.75+46,mx=ex*.55,my=Math.sin(a)*l*.95-26;
    const at=t=>[2*t*(1-t)*mx+t*t*ex,2*t*(1-t)*my+t*t*ey];g.beginPath();g.moveTo(0,0);for(let i=1;i<=10;i++){const[x,y]=at(i/10);g.lineTo(x,y-7*Math.sin(i/10*Math.PI))}for(let i=10;i>0;i--){const[x,y]=at(i/10-.03),d=34*Math.sin(Math.min(1,i/10+.12)*Math.PI*.92)+6;g.lineTo(x+k*5,y+d);g.lineTo(x-k*3,y+d*.42)}g.closePath();ink(0,a>-1.9&&a<-1.2?'#7dbb5a':'#3f8f4c',3.5);
    g.strokeStyle='#d5efa8';g.lineWidth=2;g.beginPath();for(let i=1;i<10;i++)g.lineTo(...at(i/10));g.stroke()}
  for(const x of[-10,6,16]){circ(x,8,9);ink(0,'#e08a2c',3)}g.restore()}
function agave(b){path(-40,-52,40,-52,29,0,-29,0);ink(0,'#d9794a',4);g.fillStyle='#b55a30';path(12,-50,38,-50,28,-2,14,-2);g.fill();g.fillStyle='#e8926a';g.fillRect(-46,-64,92,14);g.strokeStyle=INK;g.lineWidth=3.5;g.strokeRect(-46,-64,92,14);for(const[a,l]of[[-1.25,60],[1.25,60],[-.85,70],[.85,70],[-.45,76],[.45,76],[0,80]]){g.save();g.translate(0,-62);g.rotate(a);g.beginPath();g.moveTo(-11,4);g.quadraticCurveTo(-14,-l*.5,0,-l);g.quadraticCurveTo(14,-l*.5,11,4);g.closePath();ink(0,Math.abs(a)>.6?'#4f9668':'#7cc48c',3.2);g.strokeStyle='#e9f7c4';g.lineWidth=2;g.beginPath();g.moveTo(-6,-2);g.quadraticCurveTo(-7,-l*.5,-1,-l*.86);g.stroke();g.restore()}}
function muret(b){box(-95,0,190,52,-24,24,'#fff3df','#b99a7d','#fffaf0',4);for(let i=0;i<8;i++){g.fillStyle=['#2aa7b8','#f2766b','#f8cf22','#fff'][(i+b.sd)%4];path(-88+i*22.5,-10,-77+i*22.5,-42,-66+i*22.5,-10);ink(0,g.fillStyle,2.2)}}
function planche(b){const x=((T*46+b.x)%900)-450;g.translate(x,20+wobble(b)*5);path(-52,0,60,-3,48,9,-46,9);ink(0,'#fff',3.5);g.beginPath();g.moveTo(2,-2);g.quadraticCurveTo(76,-70,10,-190);g.quadraticCurveTo(-12,-90,2,-2);ink(0,b.c,4);g.fillStyle='#fff8';path(12,-60,44,-74,30,-130,10,-120);g.fill();g.strokeStyle=INK;g.lineWidth=9;g.lineCap='round';g.beginPath();g.moveTo(-20,-2);g.lineTo(-24,-38);g.lineTo(-10,-66);g.lineTo(6,-62);g.stroke();circ(-12,-80,9);ink(0,'#c98d63',3)}
function arches(){ // viaduc et cabanons d'une calanque
  const w=1080;for(let i=0;i<7;i++){const x=70+i*140,h=120+hash(i)*60;g.fillStyle=['#f6d9a8','#ef9f86','#9fd3dc','#fff2d8'][i%4];g.fillRect(x,-h,112,h+26);g.strokeStyle=INK;g.lineWidth=4;g.strokeRect(x,-h,112,h+26);path(x-8,-h,x+56,-h-30,x+120,-h);ink(0,'#d0683f',4);g.fillStyle='#2f5a72';g.fillRect(x+18,-h+22,24,30);g.fillRect(x+68,-h+22,24,30)}
  g.beginPath();g.moveTo(0,30);g.lineTo(0,-250);g.lineTo(w,-250);g.lineTo(w,30);for(let i=2;i>=0;i--){const a=60+i*340;g.lineTo(a+280,30);g.lineTo(a+280,-70);g.arc(a+140,-70,140,0,Math.PI,true);g.lineTo(a,30)}g.closePath();ink(0,'#ecd3a7',6);g.strokeStyle='#b8986a';g.lineWidth=2.5;for(let i=0;i<40;i++){const x=hash(i)*w*.97,y=-236+hash(i+9)*26;g.beginPath();g.moveTo(x,y);g.lineTo(x+26,y);g.stroke()}
  g.fillStyle='#fff3dc';g.fillRect(-10,-272,w+20,24);g.strokeStyle=INK;g.lineWidth=5;g.strokeRect(-10,-272,w+20,24)}
function lampC(){g.strokeStyle=INK;g.lineCap='round';g.lineWidth=12;g.beginPath();g.moveTo(0,0);g.lineTo(0,-300);g.quadraticCurveTo(0,-350,50,-350);g.stroke();g.strokeStyle='#e9f1ee';g.lineWidth=5;g.stroke();path(40,-354,84,-354,92,-332,32,-332);ink(0,'#fff0a8',3.5)}
function coast(st){
  const hz=G-E,row=z=>G-E+E*F/(F+z),px=(x,z)=>CX+(x-cam-CX)*F/(F+z),port=st===2,z1=172,z2=-95;
  const q=g.createLinearGradient(0,0,0,hz);if(port){q.addColorStop(0,'#58b7e6');q.addColorStop(1,'#d9f1f4')}else{q.addColorStop(0,'#6a4fa3');q.addColorStop(.45,'#ef6f7f');q.addColorStop(.8,'#ffb066');q.addColorStop(1,'#ffe08a')}g.fillStyle=q;g.fillRect(0,0,VW,hz+2);
  const sx=VW*(port?.84:.66),sy=port?Math.max(110,G*.22):hz-34,R=port?52:96;g.save();g.translate(sx,sy);g.fillStyle=port?'#ffffff55':'#ffe9a044';for(let i=0;i<18;i++){g.rotate(TAU/18);path(R+16,-6,R*5,-44,R*5,44,R+16,6);g.fill()}circ(0,0,R);ink(0,port?'#fff2a0':'#fff0a6',4);g.restore();
  for(let i=0;i<4;i++){const x=((i*430+90-cam*.05-T*6)%(VW+700)+VW+700)%(VW+700)-300;if(port)put(spr.cloud,x,G*.2+hash(i+4)*G*.16,.6+hash(i)*.4);else{g.fillStyle=i%2?'#ffd0a0':'#c85f8f';const y=G*(.14+hash(i+4)*.26);g.beginPath();g.ellipse(x,y,170,9,0,0,TAU);g.ellipse(x+50,y-11,95,9,0,0,TAU);g.fill()}}
  if(port){basilica(VW*.52-cam*.007,hz-Math.min(215,G*.3));
    for(let i=-1;i<4;i++){const w=spr.quai.w*.74;put(spr.quai,((i*w-cam*.2)%(w*4)+w*4)%(w*4)-w*.9,row(2600)+8,.74)}
    sea(row(2600)+6,z1,'#2f8fbd','#36b3c4',['#ffffffaa','#1c6f9d88'])}
  else{ // archipel et château
    const x=VW*.2-cam*.006,y=hz+3;path(x-150,y,x-110,y-34,x-40,y-52,x+30,y-40,x+90,y-56,x+190,y-30,x+260,y);ink(0,'#a2648c',3);path(x+330,y,x+345,y-20,x+470,y-22,x+490,y);ink(0,'#b9789a',3);g.fillStyle='#e8b49c';g.fillRect(x+362,y-50,92,30);g.strokeRect(x+362,y-50,92,30);for(const[a,h]of[[356,64],[402,74],[446,60]]){g.fillStyle='#f0c4a4';g.fillRect(x+a,y-h,20,h-19);g.strokeRect(x+a,y-h,20,h-19)}
    sea(hz,z1,'#f0906e','#3b6fa8',['#ffe3a0cc','#2b4f8a77']);g.fillStyle='#ffeaa0';for(let i=0;i<15;i++){const y2=hz+5+i*i*.62,w=(R*1.5-i*3)*(.65+.35*Math.sin(T*3+i*1.7));if(y2<row(z1))g.fillRect(sx-w/2,y2,w,2+i*.3)}}
}
function quayFront(st){ // sol, bordure et banc continu ; dessiné après les bateaux
  const row=z=>G-E+E*F/(F+z),px=(x,z)=>CX+(x-cam-CX)*F/(F+z),port=st===2,z1=172,z2=-95;
  g.fillStyle=port?'#d9d2c4':'#f3dcc0';g.fillRect(0,row(z1),VW,VH);g.fillStyle=INK;g.fillRect(0,row(z1)-2,VW,4);
  if(port){g.fillStyle='#f4efe4';g.fillRect(0,row(z1)+2,VW,8);g.fillStyle=INK;g.fillRect(0,row(z1)+10,VW,2)}
  g.strokeStyle=port?'#b3ab9b':'#d5b592';g.lineWidth=2.5;g.beginPath();const w=port?120:170;for(let x=Math.floor((cam-700)/w)*w;x<cam+VW+700;x+=w){g.moveTo(px(x,z1),row(z1)+12);g.lineTo(px(x,z2),row(z2))}for(const z of port?[100,40,-20]:[40]){g.moveTo(0,row(z));g.lineTo(VW,row(z))}g.stroke();
  g.fillStyle='#fff';g.fillRect(0,row(z2),VW,14);g.fillStyle=port?'#8a9097':'#7b6f86';g.fillRect(0,row(z2)+14,VW,VH);g.fillStyle=tone1;g.fillRect(0,row(z2)+14,VW,VH);g.fillStyle=port?'#fff':'#9be0a8';if(port)for(let x=Math.floor((cam-700)/360)*360;x<cam+VW+700;x+=360)quad([px(x,-300),row(-300)],[px(x+190,-300),row(-300)],[px(x+190,-325),row(-325)],[px(x,-325),row(-325)],'#fff');else{const a=row(-290);g.fillRect(0,a,VW,9)}
  g.fillStyle=INK;g.fillRect(0,row(z2)-1.5,VW,3.5);g.fillRect(0,row(z2)+13,VW,3);
  if(!port){ // le long banc de la Corniche
    const zb=140,s=F/(F+zb),y=row(zb);g.fillStyle='#fff6e6';g.fillRect(0,y-92*s,VW,56*s);g.fillStyle='#ecd2b2';g.fillRect(0,y-46*s,VW,14*s);g.fillStyle='#cfae8c';g.fillRect(0,y-32*s,VW,32*s);g.fillStyle=INK;for(const h of[92,46,32,0])g.fillRect(0,y-h*s-1.5,VW,3.5);g.strokeStyle='#a98a6c';g.lineWidth=2.5;g.beginPath();for(let x=Math.floor((cam-400)/210)*210;x<cam+VW+400;x+=210){const a=px(x,zb);g.moveTo(a,y-92*s);g.lineTo(a,y)}g.stroke()}
}
function cliff(b){ // falaise calcaire : facettes claires et ombrées, fissures, pins accrochés
  const{w,h,sd}=b,n=9,p=[];for(let i=0;i<=n;i++){const t=i/n;p.push([w*t+(i&&i<n?(hash(sd+i)-.5)*w*.07:0),-h*Math.pow(Math.sin(Math.PI*(.06+t*.88)),.55)*(.62+hash(sd+i*3)*.38)])}
  g.beginPath();g.moveTo(-w*.05,26);p.forEach(q=>g.lineTo(...q));g.lineTo(w*1.05,26);g.closePath();ink(0,b.far?'#e3e3ea':'#f6f0e2',b.far?5:5.5);g.save();g.clip();
  for(let i=0;i<n;i++){const a=p[i],c=p[i+1];if(i%2){path(...a,...c,c[0]+w*.03,30,a[0]-w*.05,30);g.fillStyle=b.far?'#c3c6d6':'#cfcdd8';g.fill()}else if(hash(sd+i*5)>.45){path(...a,(a[0]+c[0])/2,a[1]*.55,a[0]+w*.02,30,a[0]-w*.03,30);g.fillStyle=b.far?'#d3d5e0':'#e6d9bd';g.fill()}}
  g.strokeStyle='#8f8a94';g.lineWidth=3;g.beginPath();for(let i=0;i<16;i++){let x=w*(.06+hash(sd+i*7)*.88),y=-h*hash(sd+i*11)*.72;g.moveTo(x,y);for(let k=0;k<3;k++)g.lineTo(x+=(hash(sd+i+k*3)-.5)*22,y+=h*.05)}g.stroke();
  g.fillStyle=b.far?'#9fb79a':'#6fa052';for(let i=0;i<7;i++){const x=w*(.1+hash(sd+i*13)*.8),y=-h*(.05+hash(sd+i*17)*.5);cloudPath(g,x,y,w*.045,w*.02,8,sd+i);g.fill();if(!b.far){g.lineWidth=2.5;g.strokeStyle='#2f5a2c';g.stroke()}}
  g.fillStyle='#b9a78a';g.fillRect(-w,-8,w*3,40);g.restore()}
function dauphin(b){const t=(T*.42+hash(b.x))%1;if(t>.62)return;const u=t/.62,x=-170+340*u,y=40-Math.sin(u*Math.PI)*210;g.save();g.beginPath();g.rect(-420,-600,840,626);g.clip();g.translate(x,y);g.rotate(-.95+1.9*u);
  g.beginPath();g.moveTo(-78,6);g.quadraticCurveTo(-20,-40,44,-22);g.quadraticCurveTo(58,-16,82,-8);g.quadraticCurveTo(84,0,58,2);g.quadraticCurveTo(10,26,-78,6);g.closePath();ink(0,'#5f93b8',4);g.beginPath();g.moveTo(66,0);g.quadraticCurveTo(10,24,-50,8);g.quadraticCurveTo(10,8,66,0);g.fillStyle='#e8f4fa';g.fill();path(-8,-29,-26,-54,-30,-24);ink(0,'#4d7fa3',3.5);path(-72,6,-108,-14,-96,6,-110,24);ink(0,'#4d7fa3',3.5);path(14,8,2,30,28,10);ink(0,'#4d7fa3',3);circ(48,-10,3);g.fillStyle=INK;g.fill();g.restore();
  if(u<.18||u>.82){const X=u<.5?-165:165;g.fillStyle='#fff';for(let i=0;i<7;i++){circ(X+(i-3)*15,20-hash(i+b.x)*46,6+hash(i)*5);g.fill()}}}
function cabine(b){ // superstructure du bateau
  const w=560;box(0,0,w,196,0,50,'#fdfcf7','#a9b4bd','#dfe6ea',4.5);g.fillStyle=BLU;g.fillRect(0,-58,w,14);g.fillStyle=INK;g.fillRect(0,-59,w,2.5);g.fillRect(0,-45,w,2.5);
  for(let i=0;i<4;i++){const x=34+i*88;g.fillStyle='#29495c';g.fillRect(x,-150,66,56);g.strokeStyle=INK;g.lineWidth=4;g.strokeRect(x,-150,66,56);g.fillStyle='#8fc8de';path(x+8,-148,x+32,-148,x+14,-98,x+2,-98);g.fill()}
  g.fillStyle='#e8c17c';g.fillRect(412,-158,66,158);g.strokeRect(412,-158,66,158);circ(445,-116,17);ink(0,'#29495c',4);circ(466,-72,4);ink(0,YEL,2);circ(520,-118,22);ink(0,RED,4);circ(520,-118,11);ink(0,'#fdfcf7',3.5);
  g.fillStyle=INK;g.font='24px '+FONT;g.textAlign='center';g.textBaseline='middle';g.fillText(b.n,205,-22,350);box(-14,-196,w+28,14,-20,60,'#fff','#99a','#c9d3da',4);
  if(b.f){path(150,-210,162,-330,248,-330,260,-210);ink(0,RED,4.5);g.fillStyle='#fff';path(157,-266,161,-296,249,-296,253,-266);g.fill();g.fillStyle=INK;g.fillRect(158,-342,94,16);for(let i=0;i<4;i++){const t=(T*.4+i/4)%1;g.globalAlpha=.7*(1-t);circ(200-t*150,-356-t*90,14+t*26);ink(0,'#fff',3)}g.globalAlpha=1}
  else{g.strokeStyle=INK;g.lineWidth=7;g.beginPath();g.moveTo(330,-210);g.lineTo(330,-380);g.stroke();const v=Math.sin(T*5)*6;path(330,-380,420,-372+v,418,-322+v,330,-328);ink(0,'#fff',4);g.fillStyle='#2f9bd8';path(367,-378+v*.4,381,-377+v*.5,380,-325+v*.5,366,-326+v*.4);g.fill();path(332,-361,419,-354+v,419,-341+v,332,-347);g.fill()}}
function bouee(){g.strokeStyle=INK;for(const[w,c]of[[22,INK],[15,'#fff']]){g.lineWidth=w;g.strokeStyle=c;g.beginPath();g.arc(0,-56,26,0,TAU);g.stroke()}g.strokeStyle=RED;g.lineWidth=15;for(let i=0;i<4;i++){g.beginPath();g.arc(0,-56,26,i*TAU/4+.3,i*TAU/4+1);g.stroke()}}
function cordage(b){ // cachette : tas de cordages sur un coffre
  box(-50,0,100,46,-24,24,'#d2965a','#8a5a2c','#e8b47c',3.8);g.fillStyle=INK;g.fillRect(-12,-32,24,7);for(let i=0;i<4;i++){const y=-52-i*11,q=43-i*4;circ((i%2)*3,y,q,11);ink(0,i%2?'#e9d3a4':'#f3e3bd',3.4);g.strokeStyle='#a5834c';g.lineWidth=2;g.beginPath();for(let k=-3;k<4;k++){g.moveTo(k*q/4,y+2);g.lineTo(k*q/4+5,y+9)}g.stroke()}circ(1,-88,15,4.5);ink(0,'#6b5230',2.5)}
function banquette(){box(-95,-34,190,18,-24,24,'#e8b573','#9a6a34','#f6d3a0',4);for(const x of[-84,62])box(x,0,22,34,-18,18,'#fdfcf7','#9aa','#dde',3.4);g.strokeStyle='#a87436';g.lineWidth=2;g.beginPath();g.moveTo(-92,-43);g.lineTo(92,-43);g.stroke()}
function dalle(b){path(-104,0,-92,-44,-60,-54,66,-54,98,-40,106,0);ink(0,'#efe5cf',4);path(20,-52,66,-54,98,-40,106,0,40,0);g.fillStyle='#cbbfae';g.fill();path(-92,-44,-60,-54,66,-54,54,-44);g.fillStyle='#fffaf0';g.fill();g.strokeStyle=INK;g.lineWidth=2.4;g.beginPath();g.moveTo(-40,-30);g.lineTo(-28,-14);g.lineTo(-34,-2);g.moveTo(30,-42);g.lineTo(38,-22);g.stroke()}
function garrigue(b){ // cachette : romarin et lavande dans les rochers
  path(-62,0,-56,-26,-30,-36,-8,-22,-4,0);ink(0,'#e4d8c0',3.6);path(10,0,14,-24,40,-32,62,-18,64,0);ink(0,'#cfc3b2',3.6);for(const[x,l,k]of[[-34,62,-.35],[-18,78,-.16],[0,86,0],[18,78,.16],[34,64,.36]])for(const e of[-9,0,9]){g.save();g.translate(x*.55+e*.6,-14);g.rotate(k+e*.022);g.strokeStyle=INK;g.lineCap='round';g.lineWidth=7;g.beginPath();g.moveTo(0,0);g.lineTo(0,-l);g.stroke();g.strokeStyle='#6d9a4e';g.lineWidth=3.6;g.stroke();for(let i=0;i<4;i++){circ(0,-l+i*8,5.5-i*.4,5);ink(0,(b.sd+x)%2?'#a47be0':'#8f6bd0',2)}g.restore()}
  cloudPath(g,0,-18,46,17,10,b.sd);ink(0,'#7fae5a',3.6)}
function cabanon(b){path(-190,26,-170,-26,-90,-40,120,-36,200,-14,214,26);ink(0,'#d9cbb0',4.5);for(const[x,w,h,c]of[[-140,120,92,b.c],[0,136,108,'#fff2dc']]){g.fillStyle=c;g.fillRect(x,-34-h,w,h);g.strokeStyle=INK;g.lineWidth=4;g.strokeRect(x,-34-h,w,h);path(x-12,-34-h,x+w/2,-68-h,x+w+12,-34-h);ink(0,'#cf6a3c',4);g.fillStyle='#2f8fa5';g.fillRect(x+16,-h-8,28,36);g.strokeRect(x+16,-h-8,28,36);g.fillRect(x+w-46,-88,30,54);g.strokeRect(x+w-46,-88,30,54)}}
function largo(st){ // haute mer (5) et calanques (6)
  const hz=G-E,row=z=>G-E+E*F/(F+z),boat=st===4,M=boat?40:0,q=g.createLinearGradient(0,-M,0,hz);q.addColorStop(0,boat?'#2f9be0':'#1f86d6');q.addColorStop(1,boat?'#d6f1f7':'#bfeaf5');g.fillStyle=q;g.fillRect(-M,-M,VW+M*2,hz+M+4);
  g.save();g.translate(VW*.2,Math.max(118,G*.2));g.fillStyle='#ffffff3a';for(let i=0;i<18;i++){g.rotate(TAU/18);path(70,-6,300,-34,300,34,70,6);g.fill()}circ(0,0,50);ink(0,'#fff2a0',4);g.restore();
  for(let i=0;i<3;i++){const x=((i*520+260-cam*.05-T*6)%(VW+700)+VW+700)%(VW+700)-300;put(spr.cloud,x,G*.22+hash(i+4)*G*.14,.5+hash(i)*.4)}
  g.strokeStyle=INK;g.lineWidth=3;g.lineCap='round';for(let i=0;i<5;i++){const x=((i*310+T*(26+i*5)-cam*.08)%(VW+200)+VW+200)%(VW+200)-100,y=G*(.16+hash(i+2)*.24)+Math.sin(T*2+i)*8,f=Math.sin(T*7+i*2)*6;g.beginPath();g.moveTo(x-17,y-5-f);g.quadraticCurveTo(x-7,y-9,x,y);g.quadraticCurveTo(x+7,y-9,x+17,y-5-f);g.stroke()}
  const at=(x,y,k,b)=>{if(x>VW+60||x+b.w*k<-60)return;g.save();g.translate(x,y);g.scale(k,k);cliff(b);g.restore()};
  if(boat){ // la ville s'éloigne, les falaises approchent
    const c=cam*.07;if(c<VW+500){basilica(VW*.42-c,hz-Math.min(170,G*.22));for(let i=0;i<2;i++)put(spr.quai,VW*.12+i*560-c,hz+20,.47)}
    for(let i=0;i<7;i++)at(VW*1.02+i*330-c,hz+10,.5+Math.min(.35,cam/40000),{w:760,h:300+hash(i)*260,sd:i*9+4,far:1});
    sea(hz+4,150,'#2477b8','#1f9fc4',['#ffffffb0','#155a8f88']);g.fillStyle='#1f9fc4';g.fillRect(-M,row(150),VW+M*2,60);g.fillRect(-M,hz+4,M+1,200);g.fillRect(VW-1,hz+4,M+1,200)}
  else{for(let i=-1;i<6;i++){const n=7*330;at(((i*330-cam*.09)%n+n)%n-480,hz+8,.62,{w:900,h:380+hash(i+3)*240,sd:i*7+30,far:1})}
    sea(hz+4,172,'#1f7fc0','#3fe0cf',['#ffffffc0','#1592b088'])}
}
function deck(st){
  const row=z=>G-E+E*F/(F+z),px=(x,z)=>CX+(x-cam-CX)*F/(F+z),boat=st===4,z1=172,z2=-95,y2=row(z2);
  if(boat){
    g.fillStyle='#d9a566';g.fillRect(0,row(z1),VW,VH);for(let i=0,z=z1;z>z2;z-=30,i++){g.fillStyle=i%2?'#e3b276':'#d49f5e';g.fillRect(0,row(z),VW,row(z-30)-row(z)+1);g.fillStyle='#9a6b34';g.fillRect(0,row(z),VW,2)}
    g.strokeStyle='#9a6b34';g.lineWidth=2.5;g.beginPath();for(let x=Math.floor((cam-700)/90)*90,k;x<cam+VW+700;x+=90){k=((x/90)%5+5)%5;const a=z1-k*54,c=a-27;g.moveTo(px(x,a),row(a));g.lineTo(px(x,c),row(c))}g.stroke();
    // bastingage
    const zr=160,s=F/(F+zr),y=row(zr);g.lineCap='round';for(const[w,c]of[[10,INK],[5,'#fff']]){g.strokeStyle=c;g.lineWidth=w;g.beginPath();for(let x=Math.floor((cam-400)/120)*120;x<cam+VW+400;x+=120){const a=px(x,zr);g.moveTo(a,y);g.lineTo(a,y-104*s)}for(const h of[104,70,36]){g.moveTo(-9,y-h*s);g.lineTo(VW+9,y-h*s)}g.stroke()}
    g.fillStyle=INK;g.fillRect(0,row(z1)-3,VW,4);
    // coque et mer au premier plan
    g.fillStyle='#fff';g.fillRect(0,y2,VW,17);g.fillStyle=BLU;g.fillRect(0,y2+17,VW,22);g.fillStyle='#fdfcf7';g.fillRect(0,y2+39,VW,VH);g.fillStyle=INK;for(const h of[-2,15,37])g.fillRect(0,y2+h,VW,3.5);
    for(let x=Math.floor((cam-300)/260)*260;x<cam+VW+500;x+=260){const a=CX+(x-cam-CX)*1.12;circ(a,y2+28,7);ink(0,'#fff',3)}
    for(const[o,c,sp,a]of[[58,'#1b86b4',1.35,9],[80,'#2fb4cf',1.5,8],[106,'#1f97bd',1.7,9]]){g.beginPath();g.moveTo(-10,VH+10);for(let x=-10;x<=VW+20;x+=16)g.lineTo(x,y2+o+Math.sin((x+cam*sp)*.021+T*2)*a+Math.sin((x+cam*sp)*.047)*a*.45);g.lineTo(VW+20,VH+10);g.closePath();g.fillStyle=c;g.fill();g.strokeStyle='#fff';g.lineWidth=5;g.stroke()}
  }else{
    g.fillStyle='#f3e9d3';g.fillRect(0,row(z1),VW,VH);g.fillStyle='#fffaf0';g.fillRect(0,row(z1)+2,VW,9);g.fillStyle=INK;g.fillRect(0,row(z1)-2,VW,4);
    g.lineWidth=2.6;for(let x=Math.floor((cam-700)/130)*130;x<cam+VW+700;x+=130){const h=hash(x),a=z1-h*150,L=[[x,a],[x+40+h*40,a-34],[x+30,a-70-h*30],[x+80,a-120]];g.strokeStyle='#b7a686';g.beginPath();for(const[u,z]of L)if(z>z2+6)g.lineTo(px(u,z),row(z));g.stroke();
      const gx=px(x+70,z1-h*200),gy=row(z1-h*200);if(h>.45){g.fillStyle='#d8caac';circ(gx,gy,9+h*8,4+h*2);g.fill()}else{g.strokeStyle='#7c9a4a';g.beginPath();for(const e of[-8,-2,5,11]){g.moveTo(gx+e*.4,gy);g.lineTo(gx+e,gy-13)}g.stroke()}}
    // lèvre rocheuse puis eau turquoise
    const lip=(o,k)=>{g.beginPath();g.moveTo(-10,VH+10);for(let i=Math.floor(cam*1.12/58)-1,x;(x=i*58-cam*1.12)<VW+80;i++)g.lineTo(x+hash(i)*18,y2+o+hash(i*3+k)*24);g.lineTo(VW+90,VH+10);g.closePath()};
    lip(-6,0);ink(0,'#cdbd9f',4);lip(20,5);ink(0,'#a8977c',3.5);
    g.beginPath();g.moveTo(-10,VH+10);for(let x=-10;x<=VW+20;x+=18)g.lineTo(x,y2+58+Math.sin((x+cam*1.2)*.02+T*1.6)*6);g.lineTo(VW+20,VH+10);g.closePath();ink(0,'#35d6cb',0);g.strokeStyle='#fff';g.lineWidth=6;g.stroke();g.strokeStyle='#c9fff4';g.lineWidth=3;g.beginPath();for(let i=0;i<22;i++){const x=((i*97-cam*1.25+Math.sin(T+i)*10)%(VW+120)+VW+120)%(VW+120)-60,y=y2+76+hash(i)*Math.max(40,VH-y2-84);g.moveTo(x,y);g.quadraticCurveTo(x+16,y-8,x+34,y);g.quadraticCurveTo(x+20,y+7,x,y)}g.stroke()}
}
function basilica(x,y){ // Notre-Dame de la Garde sur sa colline
  g.save();g.translate(x,y);g.scale(.72,.72);g.beginPath();g.moveTo(-620,420);g.bezierCurveTo(-420,210,-260,120,-130,70);g.lineTo(150,70);g.bezierCurveTo(300,130,480,260,700,420);ink(0,'#d4d4d4',4);g.fillStyle=tone1;g.fill();
  g.strokeStyle='#777';g.lineWidth=3;for(let i=0;i<15;i++){const a=-330+i*48,b=150+hash(i)*120;g.beginPath();g.moveTo(a,b);g.lineTo(a+18,b+26);g.stroke()}
  path(-135,72,-120,22,140,22,155,72);ink(0,'#eee',4);
  for(let i=0;i<8;i++){g.fillStyle='#555';g.fillRect(-108+i*31,36,11,24)}
  g.fillStyle='#fff';g.fillRect(-50,-42,165,64);g.strokeStyle=INK;g.lineWidth=3.5;g.strokeRect(-50,-42,165,64);g.fillStyle='#999';for(let i=0;i<8;i++)g.fillRect(-50,-36+i*8,165,3);
  g.beginPath();g.arc(76,-42,27,Math.PI,0);ink(0,'#ccc',3.5);
  g.fillStyle='#fff';g.fillRect(-84,-150,44,172);g.strokeRect(-84,-150,44,172);g.fillStyle='#999';for(let i=0;i<20;i++)g.fillRect(-84,-144+i*8,44,3);g.fillStyle='#222';for(const b of[-118,-70])g.fillRect(-69,b,14,28);
  path(-88,-150,-36,-150,-44,-176,-80,-176);ink(0,'#fff',3.5);
  path(-70,-176,-54,-176,-55,-206,-69,-206);ink(0,YEL,3);circ(-62,-212,6.5);ink(0,YEL,3);g.restore();
}
function backdrop(st){
  if(st>3)return largo(st);
  if(st>1)return coast(st);
  g.fillStyle=st?'#a9dcf0':'#fff';g.fillRect(0,0,VW,VH);
  const hz=G-E;
  // soleil rayonnant
  const sx=VW*.8,sy=Math.max(110,G*.24);g.save();g.translate(sx,sy);g.fillStyle=st?'#d8f0f8':'#ececec';for(let i=0;i<18;i++){g.rotate(TAU/18);path(80,-5,270,-26,270,26,80,5);g.fill()}circ(0,0,58);ink(0,st?'#ffe45c':'#fff',4);g.restore();
  for(let i=0;i<4;i++){const x=((i*430+90-cam*.05-T*6)%(VW+700)+VW+700)%(VW+700)-300;put(spr.cloud,x,G*.22+hash(i+4)*G*.22,.6+hash(i)*.5)}
  if(st){basilica(VW*.6-cam*.004,G-E-Math.min(210,G*.24));towers()}
  else{ // massif calcaire au loin
    g.beginPath();g.moveTo(-10,hz+10);for(let i=0;i<=14;i++)g.lineTo(i*VW/14,hz-40-hash(i+3)*90-(i>7?40:0));g.lineTo(VW+10,hz+10);g.closePath();ink(0,'#ededed',3);g.strokeStyle='#aaa';g.lineWidth=2;for(let i=0;i<26;i++){const x=hash(i)*VW,y=hz-20-hash(i+9)*60;g.beginPath();g.moveTo(x,y);g.lineTo(x+14,y+22);g.stroke()}}
  // sol en perspective
  const row=z=>G-E+E*F/(F+z),px=(x,z)=>CX+(x-cam-CX)*F/(F+z);
  if(!st){
    g.fillStyle='#d6d6d6';g.fillRect(0,hz,VW,VH-hz);
    Z=1700;const s=F/(F+Z),X=CX+(1500+cam*.72-cam-CX)*s;for(let i=-1;i<4;i++)put(spr.far,((i*820-cam*.2)%3280+3280)%3280-600,row(2500),.8);
    VX=(CX-X)/s;g.save();g.translate(X,row(Z));g.scale(s,s);unite();g.restore();
    for(let i=0;i<5;i++)put(spr.far,((i*560-cam*.42)%2800+2800)%2800-500,row(1100),.55);
  }else{g.fillStyle='#e8e8e8';g.fillRect(0,row(330),VW,VH);}
  const z1=st?170:120,z2=st?-95:-150;
  g.fillStyle=st?'#e9e2d5':'#fafafa';g.fillRect(0,row(z1),VW,VH);g.fillStyle=INK;g.fillRect(0,row(z1)-2,VW,4);
  g.strokeStyle='#b9b9b9';g.lineWidth=2.5;const st0=Math.floor((cam-700)/170)*170;g.beginPath();for(let x=st0;x<cam+VW+700;x+=170){g.moveTo(px(x,z1),row(z1));g.lineTo(px(x,z2),row(z2))}g.moveTo(0,row(40));g.lineTo(VW,row(40));g.stroke();
  g.fillStyle=st?'#8e8e8e':'#cfcfcf';g.fillRect(0,row(z2)+(st?12:0),VW,VH);if(st){g.fillStyle='#fff';g.fillRect(0,row(z2),VW,14);g.fillStyle=tone1;g.fillRect(0,row(z2)+14,VW,VH);g.fillStyle='#fff';for(let x=Math.floor((cam-700)/360)*360;x<cam+VW+700;x+=360)quad([px(x,-300),row(-300)],[px(x+190,-300),row(-300)],[px(x+190,-325),row(-325)],[px(x,-325),row(-325)],'#fff')}
  g.fillStyle=INK;g.fillRect(0,row(z2)-1.5,VW,3.5);if(st)g.fillRect(0,row(z2)+13,VW,3);
  else{g.lineWidth=3;g.strokeStyle=INK;g.beginPath();for(let x=Math.floor(cam/46)*46-300;x<cam+VW+300;x+=46){const a=px(x,z2),y=row(z2)+4+hash(x)*70;g.moveTo(a,y);g.lineTo(a-5,y-13);g.moveTo(a+4,y);g.lineTo(a+4,y-17);g.moveTo(a+8,y);g.lineTo(a+14,y-12)}g.stroke()}
}
function drawRat(r){
  g.save();g.translate(r.x-cam,G+r.y);g.scale(r.f,1);g.rotate(r.dead?r.rot:r.y<0?.25:0);g.lineJoin=g.lineCap='round';const w=Math.sin(T*34)*9;
  g.strokeStyle=INK;g.lineWidth=8;g.beginPath();g.moveTo(26,-14);g.bezierCurveTo(50,-8,52,-38+w*.4,74,-24+w*.6);g.stroke();g.strokeStyle='#e9a4a4';g.lineWidth=3.5;g.stroke();
  g.strokeStyle=INK;g.lineWidth=7;for(const[a,s]of[[-14,1],[16,-1]]){g.beginPath();g.moveTo(a,-10);g.lineTo(a+w*s*.8,-2);g.stroke()}
  g.beginPath();g.moveTo(-50,-20);g.quadraticCurveTo(-34,-42,-14,-40);g.lineTo(-10,-46);g.lineTo(-4,-41);g.lineTo(4,-48);g.lineTo(9,-41);g.lineTo(18,-44);g.quadraticCurveTo(36,-32,32,-10);g.lineTo(-24,-7);g.quadraticCurveTo(-42,-8,-50,-20);g.closePath();ink(0,'#4c4c52',3.5);
  g.fillStyle='#8a8a92';path(-22,-9,28,-11,24,-20,14,-14,4,-21,-6,-14,-16,-20);g.fill();
  circ(-16,-42,10,11);ink(0,'#6b6b72',3);circ(-16,-41,5,6);g.fillStyle='#e9a4a4';g.fill();circ(-50,-20,4);ink(0,'#e9a4a4',2);
  if(r.dead){g.strokeStyle='#fff';g.lineWidth=3;g.beginPath();g.moveTo(-36,-30);g.lineTo(-28,-22);g.moveTo(-28,-30);g.lineTo(-36,-22);g.stroke()}else{path(-39,-31,-25,-28,-28,-21,-36,-22);g.fillStyle='#fff';g.fill();g.fillStyle=RED;circ(-32,-25.5,3.2);g.fill()}
  path(-46,-14,-30,-11,-30,-5,-42,-7);ink(0,'#7c1717',2.4);path(-45,-14,-38,-13,-41,-4);ink(0,'#fff',2);g.restore();
}
const KIND={
  cliff:{w:1100,d:cliff},kayak:{w:380,d:kayak},dauphin:{w:260,d:dauphin},cabine:{w:600,d:cabine},bouee:{w:50,d:bouee},cordage:{w:80,d:shaky(cordage)},banquette:{w:120,d:banquette},dalle:{w:130,d:dalle},garrigue:{w:90,d:shaky(garrigue)},cabanon:{w:260,d:cabanon},
  pointu:{w:150,d:pointu},voilier:{w:170,d:voilier},ferry:{w:560,d:ferry},ombriere:{w:1190,d:ombriere},etal:{w:270,d:etal},roue:{w:340,d:roue},fort:{w:1000,d:fort},bitte:{w:60,d:bitte},caisses:{w:70,d:shaky(caisses)},palette:{w:120,d:palette},
  palmier:{w:200,d:palmier},agave:{w:90,d:shaky(agave)},muret:{w:120,d:muret},parasol:{w:170,d:parasol},planche:{w:520,d:planche},arches:{w:1100,d:arches},lampC:{w:110,d:lampC},
  tree:{w:260,d:o=>put(spr[o.k],0,0,o.s)},bush:{w:100,d:o=>{const a=o.shake>0?Math.sin(T*60)*5:0;put(spr.bush,a,0,1)}},
  bin:{w:60,d:o=>{g.rotate(o.shake>0?Math.sin(T*60)*.05:0);bin(o)}},bench:{w:110,d:bench},lamp:{w:40,d:lamp},swing:{w:340,d:swing},house:{w:480,d:facade},car:{w:270,d:car},wall:{w:640,d:fresque},mural:{w:400,d:mural},stairs:{w:300,d:stairs},wire:{w:720,d:wire},scooter:{w:90,d:scooter},van:{w:290,d:van},bags:{w:100,d:bags},bloc:{w:120,d:bloc},gate:{w:200,d:gate}};
function drawScene(st,sc){ // décor complet d'un chapitre, partagé par le jeu et l'écran d'accueil
  if(st<2){backdrop(st);scenery(sc,true);return}
  if(st===4&&!RM){g.save();g.translate(CX,G-E);g.rotate(Math.sin(T*.9)*.011);g.translate(-CX,E-G+Math.sin(T*1.3)*5);backdrop(4);scenery(sc,true,175);g.restore()} // tangage
  else{backdrop(st);scenery(sc,true,175)}
  st>3?deck(st):quayFront(st);scenery(sc,true,-1e9,175);
}
function titleScene(st){ // décor d'accueil : l'immeuble (1) et l'escalier peint (2) dégagés et bien en vue
  let sc=build(st).sc,x0=0;
  if(!st)sc=sc.filter((o,i)=>o.t!=='tree'||o.z>560&&i%2);
  if(st===1){const e=sc.filter(o=>o.t==='stairs'&&o.x>1200).sort((a,b)=>a.x-b.x)[0],add=830;x0=e.x;e.w+=add;e.n=34;e.r=24;
    for(const o of sc)if(o!==e&&o.x>x0&&(o.z===190||o.z===300))o.x+=add;
    sc=sc.filter(o=>o===e||(o.z>=190?o.x>x0:o.x>x0+e.w+160))}
  return{st,sc,x0}}
function titleCam(){const t=T-TS.t,at=(x,z,X)=>x-CX+(CX-X)*(F+z)/F; // place l'abscisse x, à la profondeur z, en X à l'écran
  if(!TS.st)return(1500-CX+(CX+40)*(F+1700)/F)/.28+t*22%4200;
  if(TS.st===1)return at(TS.x0,190,-130)+t*9%6000;
  return[0,0,1500,3200,900,1200][TS.st]+t*26%9000}
return{id:'mrs',nom:'Marseille',LEN,PLACES,KIND,drawRat,drawScene,titleScene,titleCam,
  BEAT:[[funk,76,1],[rap,90,1.16],[reggae,84,1.1],[sunset,112,1],[ska,138,1],[farandole,80,1]],SHOPS:['SNACK KEBAB','TAXIPHONE','PIZZA','ALIMENTATION','BARBIER','BAR TABAC','PANISSES','NAVETTES'],TAGS:[['FADA',INK],['MINOT','#c2185b'],['13',BLU],['DEGUN',INK],['OUAF',RED],['CROC',INK],['RATS','#6a2fa0'],['MIAM',GRN],['SUD',INK]],
  PIECES:[['MARS','#35c6e8','#1d62d1','#ffd6ec'],['OUAF','#ffd52e','#f2601d','#bdeaf5'],['FADA','#ff6fb1','#8a2be2','#f8f29a'],['MINOT','#a4e63a','#17904a','#ffe0b8'],['1.3','#ff5a4a','#a5122a','#d9f3ff'],['SOLEU','#fff06a','#ff9d1c','#c9b6f2'],['MIAM','#6ff0d0','#0f8c93','#ffc9c0']],
  ennemi:{un:'rat',des:'rats',verbe:'écrasé',son(){for(const a of[0,.08,.16])tone(1900,2700,.06,.1,'square',a)}},caches:['','les conteneurs','les caisses de pêche','les pots d’agaves','les tas de cordages','la garrigue'],eclats:[['#555','#ddd'],['#fff','#777'],['#5fb0e8','#fff'],['#5c9a4a','#d9794a'],['#e8c27a','#fff'],['#7fae5a','#b58ad6']],
  gates:['SORTIE','PORT','BORD DE MER','BATEAU','À TERRE','NICHE'],plat:['bench','bloc','palette','muret','banquette','dalle'],cache:['bush','bin','caisses','agave','cordage','garrigue'],ronds:[YEL,'#ff9ac0','#ffd44a','#8fd8e6','#ffb84d','#ffe05c'],
  menu:{chien:[['croissant','navette','navette','sardine'],['navette','navette','sardine','pizza','croissant'],['sardine','sardine','frites','navette'],['glace','glace','frites','pizza','sardine'],['sardine','oursin','navette','frites'],['melon','oursin','melon','navette','glace']],lapin:[['carotte','radis'],['carotte','melon','radis'],['salade','carotte','fraise'],['melon','fraise','carotte'],['salade','carotte','melon'],['melon','fraise','salade','melon']]},bonus:'viande',
  sprites(){
spr.pine=sprite(520,560,q=>{trunk(q,[30,-400],17,'#777');q.lineWidth=10;q.strokeStyle=INK;for(const[a,b]of[[-110,-440],[130,-430]]){q.beginPath();q.moveTo(22,-330);q.quadraticCurveTo(a*.4,-360,a,b);q.stroke()}leaves(q,-105,-440,120,42,3,'#c9c9c9','#4a4a4a');leaves(q,130,-430,110,40,8,'#c9c9c9','#4a4a4a');leaves(q,20,-485,165,55,14,'#e4e4e4','#5a5a5a')});
  spr.plane=sprite(420,560,q=>{trunk(q,[-8,-260],20,'#e9e9e9');q.fillStyle='#999';for(let i=0;i<7;i++){q.beginPath();q.ellipse(-10+hash(i)*16,-30-i*32,6,11,.3,0,TAU);q.fill()}leaves(q,-85,-300,105,82,21,'#cfcfcf','#555');leaves(q,88,-310,100,80,25,'#cfcfcf','#555');leaves(q,0,-420,130,105,30,'#ededed','#666')});
  spr.planeC=sprite(420,560,q=>{trunk(q,[-8,-260],20,'#ddd3b4');q.fillStyle='#a08f63';for(let i=0;i<7;i++){q.beginPath();q.ellipse(-10+hash(i)*16,-30-i*32,6,11,.3,0,TAU);q.fill()}leaves(q,-85,-300,105,82,21,'#8fbf62','#3f7a45');leaves(q,88,-310,100,80,25,'#8fbf62','#3f7a45');leaves(q,0,-420,130,105,30,'#b4d87c','#4f8f4c')});
  spr.quai=sprite(1200,250,q=>{q.lineWidth=3.5;for(let i=0,x=-600;x<600;i++){const w=Math.min(600-x,58+hash(i+3)*34),h=130+hash(i+8)*80;q.fillStyle=['#f0cd8c','#eab594','#f7e6c4','#e8a07c','#f4d9b8','#dcd6c8'][i%6];q.fillRect(x,-h,w,h);q.strokeStyle=INK;q.strokeRect(x,-h,w,h);q.fillStyle='#c9683d';q.fillRect(x-1,-h-9,w+2,9);q.strokeRect(x-1,-h-9,w+2,9);q.fillStyle='#4c5b66';for(let a=9;a<w-10;a+=18)for(let c=14;c<h-36;c+=25)q.fillRect(x+a,-h+c,8,14);q.fillStyle=[RED,BLU,GRN,'#fff'][i%4];q.fillRect(x+4,-26,w-8,9);q.fillStyle='#333';q.fillRect(x+6,-17,w-12,17);x+=w}
    q.lineWidth=2;q.strokeStyle='#38434c';q.beginPath();for(let i=0;i<46;i++){const x=-590+i*26+hash(i)*10;q.moveTo(x,0);q.lineTo(x,-50-hash(i+4)*70)}q.stroke();q.fillStyle='#fff';for(let i=0;i<23;i++){q.beginPath();q.moveTo(-596+i*52,-10);q.lineTo(-552+i*52,-10);q.lineTo(-560+i*52,0);q.lineTo(-590+i*52,0);q.closePath();q.fill();q.stroke()}});
  spr.pineC=sprite(520,560,q=>{trunk(q,[34,-400],16,'#b0785a');q.lineWidth=10;q.strokeStyle=INK;for(const[a,b]of[[-110,-440],[130,-430]]){q.beginPath();q.moveTo(24,-330);q.quadraticCurveTo(a*.4,-360,a,b);q.stroke()}leaves(q,-105,-440,120,42,3,'#79b356','#2f6b3d');leaves(q,130,-430,110,40,8,'#79b356','#2f6b3d');leaves(q,20,-485,165,55,14,'#a2d071','#3f8047')});
  spr.bush=sprite(200,120,q=>{leaves(q,-38,-38,52,36,40,'#b5b5b5','#333');leaves(q,36,-40,56,38,44,'#c5c5c5','#333');leaves(q,0,-56,50,38,47,'#dadada','#444')});
  spr.cloud=sprite(460,200,q=>{cloudPath(q,0,-85,190,58,12,60);q.fillStyle='#fff';q.fill();q.strokeStyle=INK;q.lineWidth=4;q.stroke();q.save();q.clip();q.fillStyle='#dcdcdc';cloudPath(q,20,-50,200,34,12,66);q.fill();q.restore()});
  spr.far=sprite(1130,170,q=>{for(let i=0;i<9;i++)leaves(q,-430+i*108,-52-hash(i+70)*22,74,52,80+i*9,'#d9d9d9','#a5a5a5')});
  },
  decor(st,sc,L){
  if(!st){
    for(let x=-600;x<L+2500;x+=rnd(260,520)){const z=rnd(230,900);sc.push({t:'tree',k:Math.random()<.62?'pine':'plane',x,z,s:rnd(.85,1.15)})}
    for(let x=500;x<L+1500;x+=rnd(900,1500))sc.push({t:'lamp',x,z:128});
    for(let x=1900;x<L;x+=rnd(3600,5000))sc.push({t:'swing',x,z:190});
  }else if(st===2){
    for(let x=-300;x<L*.75+2500;x+=rnd(230,390)){const z=rnd(290,880);sc.push({t:Math.random()<.5?'pointu':'voilier',x,z,c:pick([RED,BLU,'#2aa7b8',YEL,GRN,'#f2811d'])})}
    sc.push({t:'fort',x:5200,z:1500},{t:'roue',x:2600,z:1750},{t:'roue',x:L*.62+1200,z:1750},{t:'ferry',x:3300,z:1000},{t:'ferry',x:9200,z:1000});
    for(const x of[2300,9800])sc.push({t:'ombriere',x,z:0});
    for(let x=300,i=0;x<L+1500;i++,x+=rnd(330,480))sc.push({t:'bitte',x,z:160,g:i%3===0?pick([1,-1]):0});
    for(let x=900,i=0;x<L+600;i++,x+=rnd(700,1250))sc.push({t:'etal',x,z:118,c:pick([RED,BLU,'#2aa7b8','#f2811d']),n:['POISSONS','OURSINS','PANISSES','SARDINES'][i%4]});
    for(let x=650;x<L+900;x+=rnd(1500,2300))sc.push({t:'lamp',x,z:150});
  }else if(st===4){
    for(let x=500,i=0;x<L+1200;i++,x+=rnd(1500,2300))sc.push({t:'cabine',x,z:112,f:i%2,n:['LE COCKER DES MERS','NAVETTE DES CALANQUES'][i%2]});
    for(let x=240;x<L+1500;x+=rnd(420,760))sc.push({t:'bouee',x,z:158});
    for(let x=700;x<L+1500;x+=rnd(700,1300))sc.push({t:'dauphin',x,z:rnd(230,620)});
    for(let x=900;x<L+2000;x+=rnd(900,1600))sc.push({t:pick(['voilier','voilier','pointu']),x,z:rnd(700,1700),c:pick([RED,BLU,YEL,'#2aa7b8'])});
  }else if(st===5){
    for(let x=-600,i=0;x<L*.8+3000;i++,x+=rnd(1000,1700))sc.push({t:'cliff',x,z:rnd(620,1300),w:rnd(560,980),h:rnd(420,860),sd:i*5+(Math.random()*40|0)});
    for(let x=300;x<L+1500;x+=rnd(700,1300))sc.push({t:'kayak',x,z:rnd(260,560),c:pick([RED,YEL,'#f2558f','#f2811d'])});
    for(let x=1200;x<L+1500;x+=rnd(1700,2800))sc.push({t:pick(['voilier','pointu']),x,z:rnd(330,600),c:pick([RED,BLU,YEL])});
    for(let x=2600;x<L;x+=rnd(3600,5000))sc.push({t:'cabanon',x,z:400,c:pick(['#9fd3dc','#f6d9a8','#ef9f86'])});
    for(let x=150;x<L+1500;x+=rnd(480,900))sc.push({t:'tree',k:'pineC',x,z:140,s:rnd(.78,1)});
  }else if(st===3){
    for(let x=100;x<L+1500;x+=rnd(560,900))sc.push({t:'palmier',x,z:128,s:rnd(.92,1.14)});
    for(let x=420;x<L+1500;x+=rnd(1000,1400))sc.push({t:'lampC',x,z:133});
    for(let x=750;x<L+900;x+=rnd(1100,1900))sc.push({t:'parasol',x,z:90,c:pick([RED,BLU,'#2aa7b8',YEL])});
    for(let x=300;x<L+1500;x+=rnd(900,1500))sc.push({t:'planche',x,z:rnd(420,1100),c:pick([RED,'#2aa7b8',YEL,'#fff'])});
    for(let x=900;x<L+1500;x+=rnd(1200,2100))sc.push({t:'voilier',x,z:rnd(800,1700),c:pick([RED,BLU,'#2aa7b8'])});
    for(const x of[3900,11200])sc.push({t:'arches',x,z:520});
    for(let x=1700;x<L;x+=rnd(2200,3600))sc.push({t:pick(['scooter','car']),x,z:100,c:pick([RED,'#fff',BLU,YEL])});
  }else{
    const SEQ=['h','h','m','h','w','h','s','h','h','w','h','s'],o0=Math.random()*6|0;
    for(let x=-700,i=0;x<L+2600;i++){const k=SEQ[(i+o0)%12],sd=i+o0;
      if(k==='w'){for(const a of[150,470])sc.push({t:'tree',k:'planeC',x:x+a,z:300,s:1});sc.push({t:'wall',x,z:190,w:620,sd});x+=624}
      else if(k==='s'){sc.push({t:'stairs',x,z:190,w:270});x+=272}
      else if(k==='m'){sc.push({t:'mural',x,z:190,w:370,h:640,sd});x+=372}
      else{const w=pick([312,330,350]),f=pick([2,3,3,4]);sc.push({t:'house',x,z:190,w,f,h:232+f*118,a:pick([RED,GRN,BLU,'#f2811d']),sd:sd*5+(Math.random()*4|0)});x+=w}}
    for(let x=700;x<L+1500;x+=rnd(1100,1700))sc.push({t:'lamp',x,z:140});
    for(let x=300;x<L+1500;x+=rnd(700,1500))sc.push({t:'wire',x,z:70,w:rnd(560,700),c:pick([RED,'#fff',BLU,'#ffd52e'])});
    for(let x=620,i=0;x<L+900;i++,x+=rnd(420,760)){const t=pick(['scooter','scooter','van','car','bags','bags']);sc.push({t,x,z:t==='van'||t==='car'?112:128,sd:i,c:pick([RED,'#fff',BLU,YEL,'#ccc','#26a69a'])})}
  }
  }};
})();
