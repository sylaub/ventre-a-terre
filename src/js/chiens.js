/* ---------- Hector et Prune (d'après les photos) ---------- */
/* touffe : contour hérissé de mèches, à partir d'un polygone tourné dans le sens horaire */
function touffe(pts,amp,lean=-.25){const p=new Path2D();pts.forEach((a,i)=>{const b=pts[(i+1)%pts.length];i?p.lineTo(...a):p.moveTo(...a);const dx=b[0]-a[0],dy=b[1]-a[1],l=hyp(dx,dy)||1,n=Math.max(1,Math.round(l/15));for(let k=0;k<n;k++){const t=(k+.45)/n,u=(k+1)/n,m=amp*(.65+hash(i*7+k)*.7);p.lineTo(a[0]+dx*t+dy/l*m+lean*m,a[1]+dy*t-dx/l*m+m*.35);if(k<n-1)p.lineTo(a[0]+dx*u,a[1]+dy*u)}});p.closePath();return p}
const meches=(L,c,w=2)=>{g.strokeStyle=c;g.lineWidth=w;g.lineCap='round';g.beginPath();for(const[a,b,dx,dy]of L){g.moveTo(a,b);g.quadraticCurveTo(a+dx*.2-3,b+dy*.6,a+dx,b+dy)}g.stroke()};
function oeil(x,y,r,m,ring,iris='#6b3f1e'){
  if(m==='hurt'){g.strokeStyle=INK;g.lineWidth=r*.44;g.lineCap='round';const s=x<8?1:-1;g.beginPath();g.moveTo(x-s*r*.7,y-r*.65);g.lineTo(x+s*r*.6,y);g.lineTo(x-s*r*.7,y+r*.65);g.stroke();return}
  if(m==='happy'){if(ring){g.fillStyle=ring;circ(x,y,r*1.25);g.fill()}g.strokeStyle=ring?INK:'#111';if(!ring){g.fillStyle='#fff';circ(x,y,r*1.2);g.fill()}g.lineWidth=r*.38;g.lineCap='round';g.beginPath();g.arc(x,y+r*.42,r*.82,Math.PI+.2,-.2);g.stroke();return}
  if(ring){g.fillStyle=ring;circ(x,y,r*1.3,r*1.34);g.fill()}g.fillStyle='#140d09';circ(x,y,r*1.06,r*1.14);g.fill();g.fillStyle=iris;circ(x+r*.05,y+r*.3,r*.78,r*.68);g.fill();g.fillStyle='#c98a4a';circ(x+r*.05,y+r*.62,r*.46,r*.26);g.fill();g.fillStyle='#0b0706';circ(x+r*.05,y,r*.54,r*.64);g.fill();
  g.fillStyle='#fff';circ(x-r*.3,y-r*.42,r*.37,r*.41);g.fill();circ(x+r*.42,y+r*.42,r*.16);g.fill();g.strokeStyle=INK;g.lineWidth=r*.2;g.lineCap='round';g.beginPath();g.ellipse(x,y,r*1.1,r*1.2,0,Math.PI+.12,-.12);g.stroke();
}
function patteC(x,y,a,len,far,c){ // patte poilue, len : longueur
  g.save();g.translate(x,y);g.rotate(a);const k=Math.max(0,Math.sin(a*1.6))*4,l=len-k;g.beginPath();g.moveTo(-13,-12);g.lineTo(-16,l*.35);g.lineTo(-12,l*.4);g.lineTo(-17,l*.72);g.lineTo(-10,l*.72);g.lineTo(-13,l);g.lineTo(18,l);g.quadraticCurveTo(21,l-11,11,l-12);g.lineTo(15,l*.45);g.lineTo(11,l*.4);g.lineTo(13,-12);g.fillStyle=far?c[2]:c[0];g.fill();g.strokeStyle=INK;g.lineWidth=3.4;g.stroke(); // ouverte en haut, fondue dans le pelage
 
  g.strokeStyle=c[3];g.lineWidth=2;g.beginPath();g.moveTo(-5,l*.1);g.quadraticCurveTo(-9,l*.4,-5,l*.66);g.moveTo(5,l*.1);g.quadraticCurveTo(2,l*.4,6,l*.66);g.moveTo(8,l-7);g.lineTo(9,l-1);g.moveTo(2,l-7);g.lineTo(2,l-1);g.stroke();g.restore()}
function silhouette(o,head){return function(x,y,s,run,ph,tilt,vy,m){
  g.save();g.translate(x,y);g.scale(s,s);g.lineJoin=g.lineCap='round';g.rotate(tilt);const air=vy!==0,b=air?0:Math.abs(Math.sin(ph*o.cad))*o.bond*run,A=o.pas*run,p=ph*o.cad;g.translate(0,-b);
  patteC(o.x[0]+7,-o.hanche,air?.75:Math.sin(p+2.7)*A,o.hanche,1,o.c);patteC(o.x[1]+10,-o.hanche,air?-.7:Math.sin(p+3.6)*A,o.hanche,1,o.c);
  g.save();g.translate(...o.queue);g.rotate(Math.sin(T*o.remue)*.26);g.translate(-o.queue[0],-o.queue[1]);ink(o.tail,o.c[0],3.4);meches(o.mq,o.c[3]);g.restore();
  ink(o.body,o.c[0],3.6);g.save();g.clip(o.body);g.fillStyle=o.c[2];g.fill(o.dos);g.fillStyle=o.c[1];g.fill(o.ventre);meches(o.m,o.c[3],2.2);meches(o.m2,o.c[1],2.4);g.restore();
  patteC(o.x[0],-o.hanche,air?.85:Math.sin(p)*A,o.hanche,0,o.c);patteC(o.x[1],-o.hanche,air?-.85:Math.sin(p+.9)*A,o.hanche,0,o.c);
  g.fillStyle=o.c[1];g.strokeStyle=INK;g.lineWidth=3;g.fill(o.jabot);if(o.collier)o.collier(ph,run);
  g.translate(...o.tete);g.rotate(-tilt*.6+(run?Math.sin(p*2)*.05:Math.sin(T*2)*.03)+(m==='hurt'?.2:0));head(m,run*(.3+Math.sin(p*2)*.2)+clamp(vy/900,-.3,.7)+(run?0:Math.sin(T*2)*.03),run);g.restore()}}
const truffe=(x,y,k=1)=>{g.save();g.translate(x,y);g.scale(k,k);g.beginPath();g.moveTo(-10,-5);g.quadraticCurveTo(0,-11,11,-5);g.quadraticCurveTo(11,5,1,8);g.quadraticCurveTo(-10,5,-10,-5);g.closePath();ink(0,'#15110f',2);g.fillStyle='#fff';circ(-3,-4,4.4,1.8,-.1);g.fill();g.restore()};
const langue=(x,y)=>{g.beginPath();g.moveTo(x-7,y);g.quadraticCurveTo(x-8,y+17,x,y+17+Math.sin(T*13)*2);g.quadraticCurveTo(x+8,y+16,x+6,y);g.closePath();ink(0,'#ff7d8c',3)};

PERSOS.hector=(()=>{ // grandes oreilles droites, museau crème, court sur pattes
  const O='#5b3626',OL='#8a5a42',c=['#dca05a','#f7e2c0','#b87a3c','#8f5a28'],F='#fbeeda';
  const T1=touffe([[-29,-6],[-27,-26],[-10,-36],[14,-37],[32,-27],[37,-6],[34,14],[22,29],[6,35],[-12,31],[-26,16]],6.5),E1=P('M-27-20C-46-44-44-84-29-92C-14-84-2-58-5-32C-12-22-20-18-27-20Z'),E1i=P('M-25-27C-37-46-36-74-28-82C-18-72-11-52-12-34Z'),E2=P('M13-33C12-60 28-88 42-90C54-78 50-44 36-22C26-20 18-24 13-33Z'),E2i=P('M19-35C20-58 31-78 40-81C46-70 42-46 32-29Z'),MU=touffe([[-8,8],[0,-2],[20,-3],[31,7],[32,22],[20,34],[6,36],[-7,26]],5);
  function head(m,flap,run){
    g.save();g.translate(28,-28);g.rotate(-flap*.25);g.translate(-28,28);ink(E2,O,3.6);g.fillStyle=OL;g.fill(E2i);g.restore();g.save();g.translate(-18,-28);g.rotate(-flap*.35);g.translate(18,28);ink(E1,O,3.6);g.fillStyle=OL;g.fill(E1i);g.restore();
    ink(T1,F,3.5);g.save();g.clip(T1);g.fillStyle=c[0];for(const[a,b]of[[-14,-40],[-2,-43],[10,-43],[22,-38]]){path(a-7,b,a+8,b,a+1,b+25);g.fill()}g.fillStyle='#f0cfa0';circ(-24,16,12,16);g.fill();circ(36,16,10,15);g.fill();meches([[-22,-4,-6,14],[-20,10,-7,12],[33,-2,5,13],[32,10,5,12],[2,-22,0,12],[9,-22,1,11]],c[3]);g.restore();
    if(m!=='hurt'&&run)langue(13,27);ink(MU,'#fffaf0',3);g.fillStyle='#f0cfa0';circ(12,0,8,6);g.fill();meches([[0,14,-6,8],[2,22,-5,8],[24,14,6,7],[24,22,5,8]],'#b89264');
    if(m==='hurt'){circ(12,25,7,6);ink(0,'#5a1515',3)}else{g.strokeStyle=INK;g.lineWidth=3;g.beginPath();g.moveTo(3,22);g.quadraticCurveTo(8,28,13,22);g.quadraticCurveTo(18,28,24,21);g.moveTo(13,17);g.lineTo(13,22);g.stroke()}truffe(13,10,1.02);
    oeil(-9,-8,7.6,m,F);oeil(26,-9,7,m,F)}
  const draw=silhouette({c,hanche:25,cad:1.45,bond:5,pas:.72,remue:24,x:[-44,26],queue:[-60,-62],tete:[44,-82],
    body:touffe([[-68,-44],[-58,-70],[-30,-78],[6,-77],[36,-72],[56,-54],[54,-30],[36,-16],[4,-12],[-34,-12],[-60,-20]],8),dos:P('M-80-90L60-90L40-64C10-60-30-62-54-50L-80-40Z'),ventre:P('M-64-22C-30-32 14-34 60-38L60 0L-64 0Z'),
    tail:touffe([[-66,-58],[-76,-84],[-70,-106],[-58,-88],[-52,-64]],5),mq:[[-68,-88,2,14]],jabot:touffe([[30,-62],[58,-62],[60,-40],[46,-22],[34,-34]],6),
    m:[[-50,-62,-6,14],[-36,-66,-6,14],[-20,-67,-6,15],[-4,-66,-6,14],[12,-64,-6,14],[-54,-42,-6,14],[-30,-44,-6,13],[-8,-44,-7,14]],m2:[[-42,-54,-6,13],[-14,-55,-6,13],[4,-52,-6,13]],
    collier(ph,run){g.save();g.translate(46,-46);g.rotate(Math.sin(ph*2)*.2*run);g.fillStyle='#2c5fb3';g.beginPath();g.roundRect(-6,0,12,17,2.5);ink(0,'#2c5fb3',2.6);g.fillStyle='#fff';circ(0,9,3,4.6);g.fill();g.restore()}},head);
  return{id:'hector',nom:'Hector',vit:.88,saut:1.16,regime:'chien',desc:'Hector : court sur pattes, moins rapide, mais il saute plus haut.',mot:'WAF !',draw,head,eye:(x,y,r,m)=>oeil(x,y,r,m,0),yeux:[[.4256,.497,.05,.05],[.678,.51,.05,-.05]],taille:1,cri(at=0,p=1,n=2){for(let i=0;i<n;i++)woof(at+i*.2,p*1.32*(i?1.05:1))}}})();

PERSOS.prune=(()=>{ // longue, hirsute, frange sur les yeux et oreilles tombantes
  const c=['#d79749','#f3cf93','#ab6d2c','#85511f'],O='#8e5c32',OD='#5f3a1c';
  const T1=touffe([[-30,0],[-28,-24],[-12,-38],[12,-40],[32,-28],[37,-4],[34,18],[20,34],[2,36],[-18,30],[-29,16]],7),HU=touffe([[-12,-36],[-8,-50],[4,-56],[14,-48],[24,-52],[22,-36]],7),E1=touffe([[-22,-28],[-38,-12],[-46,18],[-42,44],[-30,50],[-20,36],[-14,6]],5.5,.1),E2=touffe([[28,-28],[42,-16],[50,10],[48,36],[38,44],[30,26],[28,0]],5.5,.1),MU=touffe([[-12,8],[-2,-4],[20,-5],[33,6],[36,24],[24,40],[6,43],[-10,32]],7),FR=[touffe([[-27,-28],[-3,-32],[-1,-19],[-11,-14],[-25,-16]],4.5,.3),touffe([[12,-32],[34,-28],[34,-17],[23,-15],[12,-19]],4.5,.3)];
  function head(m,flap,run){
    g.save();g.translate(32,-26);g.rotate(-flap*.8);g.translate(-32,26);ink(E2,O,3.4);meches([[38,-8,4,22],[42,12,1,20]],OD);g.restore();ink(HU,c[1],3.2);ink(T1,c[0],3.5);
    g.save();g.clip(T1);g.fillStyle=c[1];circ(4,-32,26,13);g.fill();meches([[-20,2,-7,14],[-16,14,-6,13],[32,2,5,14],[6,-26,0,16],[0,-24,-3,15],[12,-24,2,15]],c[3]);g.restore();
    oeil(-9,-6,7.8,m,'#f0c98c','#4f2c14');oeil(24,-7,7.2,m,'#f0c98c','#4f2c14');
    if(m!=='hurt'&&run)langue(13,32);ink(MU,c[0],3);g.save();g.clip(MU);g.fillStyle=c[1];circ(12,2,17,8);g.fill();g.restore();meches([[2,8,-9,12],[0,18,-8,13],[6,26,-5,12],[22,8,9,12],[24,18,7,13],[18,27,4,12],[12,-2,0,8]],c[3],2.2);
    if(m==='hurt'){circ(12,29,7,6);ink(0,'#5a1515',3)}else{g.strokeStyle=INK;g.lineWidth=2.8;g.beginPath();g.moveTo(5,24);g.quadraticCurveTo(13,31,22,23);g.stroke()}truffe(13,12,1.12);
    for(const f of FR){ink(f,c[1],2.8)}meches([[-18,-26,-3,10],[-10,-27,0,10],[20,-26,1,9],[27,-25,3,9]],c[3]);
    g.save();g.translate(-18,-28);g.rotate(flap);g.translate(18,28);ink(E1,O,3.5);meches([[-26,-16,-7,24],[-34,2,-4,24],[-26,8,-4,24]],OD,2.3);meches([[-30,-8,-6,22]],'#b98250',2.2);g.restore()}
  const draw=silhouette({c,hanche:33,cad:.92,bond:8,pas:.86,remue:15,x:[-72,30],queue:[-92,-72],tete:[52,-98],
    body:touffe([[-100,-52],[-90,-78],[-56,-86],[-10,-86],[34,-84],[60,-64],[58,-38],[38,-24],[-4,-20],[-60,-20],[-92,-30]],9),dos:P('M-120-100L70-100L44-74C0-68-56-70-86-58L-120-44Z'),ventre:P('M-96-30C-50-40 10-42 64-48L64 0L-96 0Z'),
    tail:touffe([[-92,-66],[-114,-80],[-132,-102],[-126,-110],[-108,-92],[-86,-80]],4),mq:[[-108,-84,-5,8]],jabot:touffe([[36,-76],[62,-74],[64,-50],[50,-28],[36,-42]],8),
    m:[[-82,-68,-7,15],[-66,-74,-7,15],[-48,-75,-7,16],[-30,-75,-7,16],[-12,-75,-7,16],[8,-73,-7,15],[-78,-46,-7,15],[-54,-50,-7,15],[-30,-50,-7,15],[-4,-50,-8,15]],m2:[[-74,-60,-7,14],[-40,-62,-7,14],[-20,-61,-7,14],[2,-60,-7,14]],
    collier(ph,run){g.strokeStyle=INK;g.lineWidth=10;g.beginPath();g.moveTo(36,-66);g.quadraticCurveTo(52,-52,68,-62);g.stroke();g.strokeStyle='#c8202c';g.lineWidth=5.5;g.stroke();circ(56,-49+Math.sin(ph*2)*2*run,6);ink(0,YEL,2.5)}},head);
  return{id:'prune',nom:'Prune',vit:1.13,saut:.89,regime:'chien',desc:'Prune : longue et rapide, mais elle saute moins haut.',mot:'WOUF !',draw,head,eye:(x,y,r,m)=>oeil(x,y,r,m,0,'#4f2c14'),yeux:[[.296,.288,.046,.14],[.536,.296,.046,-.1]],taille:.96,cri(at=0,p=1,n=2){for(let i=0;i<n;i++)woof(at+i*.31,p*.76*(i?1.04:1))}}})();
