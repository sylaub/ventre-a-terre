/* ========== Véra, le cocker bleu rouan ========== */
PERSOS.vera=(()=>{
const C={
  body:P('M-64-60C-66-82-48-90-28-88C-6-86 14-92 34-88C52-82 58-64 54-46L57-34L47-38L45-24L36-34L28-20L20-32L10-18L2-30L-8-18L-17-31L-28-19L-35-31L-46-20L-52-32L-62-28L-61-42L-69-44Z'),
  saddle:P('M-22-90C-8-86 16-94 34-90L38-70L30-60L31-48L22-55L18-38L10-52L2-42L-1-58L-13-52L-11-66L-24-66L-18-76L-30-80Z'),
  rump:P('M-70-64C-66-86-52-92-44-88L-42-78L-50-74L-46-66L-58-66L-57-56Z'),
  tail:P('M-58-80C-66-88-70-98-68-108L-62-101L-59-107L-54-98L-50-100C-46-92-46-86-48-80Z'),
  skull:P('M-28 0C-32-26-14-42 5-42C26-42 38-24 35-2C35 14 30 30 14 35C-6 38-26 22-28 0Z'),
  blaze:P('M-6-43L2-34L4-20L9-8L13-7L16-22L15-32L22-41C14-45 2-45-6-43Z'),
  tuftL:P('M-6-41C-20-37-28-24-29-6L-23-13L-21-3L-16-19L-11-13L-6-28L-1-24Z'),
  browR:P('M17-38C27-34 33-22 34-10L29-16L26-9L22-22L18-18Z'),
  muzzle:P('M4-6C8-12 18-12 21-6C28 2 33 12 30 22C26 34 0 35-3 23C-6 12 0 2 4-6Z'),
  earN:P('M-14-36C-34-36-44-16-46 6C-52 14-54 24-49 31C-56 38-51 48-43 47C-42 56-31 58-27 51C-20 57-10 52-11 43C-3 40-3 30-9 25C-4 10-8-8-10-20Z'),
  earF:P('M26-32C40-30 47-12 47 6C53 14 53 24 48 30C53 38 46 46 39 44C35 51 26 49 25 41C18 38 20 28 26 24C30 8 28-14 26-32Z')
};
function leg(x,a,far,s=1){
  g.save();g.translate(x,-40);g.rotate(a);g.scale(s,1);const k=Math.max(0,Math.sin(a*1.6))*4;
  g.beginPath();g.moveTo(-13,-10);g.lineTo(-17,10);g.lineTo(-13,12);g.lineTo(-19,24-k);g.lineTo(-12,25-k);g.lineTo(-13,33-k);g.lineTo(17,33-k);g.lineTo(18,22-k);g.lineTo(13,20-k);g.lineTo(16,4);g.lineTo(12,-10);g.closePath();ink(0,far?'#9a9da6':'#eceef2',3.5);
  g.fillStyle=far?'#777a84':'#b9bdc8';path(3,-8,12,-8,16,4,13,20,17,30,6,30,8,12);g.fill();
  g.beginPath();g.moveTo(-15,40-k);g.quadraticCurveTo(-18,27-k,-7,28-k);g.lineTo(-3,24-k);g.lineTo(3,29-k);g.lineTo(9,25-k);g.quadraticCurveTo(24,28-k,22,40-k);g.closePath();ink(0,'#1b1b20',3);
  g.strokeStyle='#8d92a0';g.lineWidth=2;g.beginPath();g.moveTo(12,33-k);g.lineTo(13,39-k);g.moveTo(5,34-k);g.lineTo(5,39-k);g.stroke();g.restore();
}
function eye(x,y,r,m){ // yeux ambrés, paupière lourde
  if(m==='hurt'){g.strokeStyle='#fff';g.lineWidth=r*.42;const s=x<8?1:-1;g.beginPath();g.moveTo(x-s*r*.7,y-r*.6);g.lineTo(x+s*r*.6,y);g.lineTo(x-s*r*.7,y+r*.6);g.stroke();return}
  if(m==='happy'){g.strokeStyle='#fff';g.lineWidth=r*.4;g.beginPath();g.arc(x,y+r*.4,r*.8,Math.PI+.2,-.2);g.stroke();return}
  g.fillStyle='#fff';circ(x,y,r*1.02,r*1.12);g.fill();g.fillStyle='#8a4a12';circ(x+r*.12,y+r*.05,r*.84,r*.98);g.fill();g.fillStyle='#e29a2e';circ(x+r*.12,y+r*.42,r*.6,r*.5);g.fill();g.fillStyle='#0b0b0b';circ(x+r*.14,y,r*.48,r*.62);g.fill();
  g.fillStyle='#fff';circ(x-r*.22,y-r*.34,r*.32);g.fill();circ(x+r*.42,y+r*.42,r*.15);g.fill();
  g.fillStyle='#17171b';g.beginPath();g.ellipse(x,y,r*1.2,r*1.3,0,Math.PI+.25,-.1);g.quadraticCurveTo(x,y-r*.62,x-r*1.15,y-r*.32);g.fill();g.strokeStyle='#c9cdd8';g.lineWidth=r*.13;g.beginPath();g.ellipse(x,y-r*.1,r*1.12,r*1.05,0,Math.PI+.4,-.45);g.stroke();
}
function head(m,flap,run){
  g.save();g.translate(28,-28);g.rotate(-flap*.7);g.translate(-28,28);ink(C.earF,'#17171b',3);g.strokeStyle='#7d8292';g.lineWidth=2;for(const[a,b]of[[33,-14],[39,0]]){g.beginPath();g.moveTo(a,b);g.bezierCurveTo(a+5,b+12,a-3,b+22,a+4,b+34);g.stroke()}g.restore();
  ink(C.skull,'#1b1b20',3.5);
  g.save();g.clip(C.skull);
  g.fillStyle='#f6f7fa';g.fill(C.blaze);g.fillStyle='#d2d6e0';g.fill(C.browR);g.fillStyle='#5b606e';g.fill(C.tuftL);g.strokeStyle='#d2d6e0';g.lineWidth=2;for(const[a,b,c,d]of[[-8,-39,-24,-14],[-3,-38,-16,-16],[2,-36,-8,-18]]){g.beginPath();g.moveTo(a,b);g.quadraticCurveTo(c,b+3,c,d);g.stroke()}
  g.restore();
  ink(C.muzzle,'#c3c7d2',3);g.save();g.clip(C.muzzle);g.fillStyle='#eef0f4';circ(8,20,13,9);g.fill();g.fillStyle='#3a3c46';for(let i=0;i<20;i++){circ(-1+hash(i)*30,-6+hash(i+30)*36,.9+hash(i+60)*1.2);g.fill()}g.restore();
  // truffe et bouche
  if(m!=='hurt'&&run){g.beginPath();g.moveTo(8,28);g.quadraticCurveTo(7,44,15,44);g.quadraticCurveTo(23,43,21,28);g.closePath();ink(0,'#ff7d8c',3)}
  if(m==='hurt'){circ(14,28,7,6);ink(0,'#5a1515',3)}else{g.strokeStyle=INK;g.lineWidth=3;g.beginPath();g.moveTo(3,24);g.quadraticCurveTo(9,31,15,25);g.quadraticCurveTo(21,31,27,23);g.stroke()}
  g.beginPath();g.moveTo(5,9);g.quadraticCurveTo(15,4,26,9);g.quadraticCurveTo(26,18,15,20);g.quadraticCurveTo(5,18,5,9);g.closePath();ink(0,'#111',2);g.fillStyle='#fff';circ(12,10.5,4.5,1.7,-.1);g.fill();
  eye(-9,-3,8.6,m);eye(25,-5,7.6,m);
  g.save();g.translate(-16,-32);g.rotate(flap);g.translate(16,32);ink(C.earN,'#17171b',3.5);g.strokeStyle='#8a90a2';g.lineWidth=2.3;for(const[a,b,l]of[[-22,-24,62],[-31,-14,56],[-39,2,40]]){g.beginPath();g.moveTo(a,b);g.bezierCurveTo(a-7,b+l*.3,a+7,b+l*.5,a-2,b+l*.8);g.quadraticCurveTo(a-6,b+l,a+2,b+l*.97);g.stroke()}g.restore();
}
function drawDog(x,y,s,run,ph,tilt,vy,m){
  g.save();g.translate(x,y);g.scale(s,s);g.lineJoin='round';g.lineCap='round';g.rotate(tilt);
  const air=vy!==0,b=air?0:Math.abs(Math.sin(ph))*7*run,A=.62*run,L=o=>air?(o>0?-.55:.6):Math.sin(ph+o)*A;g.translate(0,-b);
  leg(-40,air?.75:Math.sin(ph+2.7)*A,1,.9);leg(36,air?-.7:Math.sin(ph+3.6)*A,1,.9);
  g.save();g.translate(-56,-82);g.rotate(Math.sin(T*22)*.3);g.translate(56,82);ink(C.tail,'#b9bdc8',3);g.restore();
  ink(C.body,'#eceef2',3.5);g.save();g.clip(C.body);g.fillStyle='#b4b8c4';path(-70,-44,-40,-48,0,-42,60,-50,60,-10,-70,-10);g.fill();
  g.fillStyle='#eceef2';for(let i=0;i<9;i++){const q=-62+i*14;path(q,-50,q+9,-50,q+3,-26);g.fill()}
  g.fillStyle='#17171b';g.fill(C.rump);g.fill(C.saddle);g.strokeStyle='#767b8b';g.lineWidth=2.2;for(const[a,q]of[[-10,-82],[2,-84],[14,-82],[24,-80]]){g.beginPath();g.moveTo(a,q);g.quadraticCurveTo(a-9,q+9,a-4,q+20);g.stroke()}
  g.strokeStyle='#3b3e49';g.lineWidth=2;for(let i=0;i<11;i++){const a=-58+i*10+hash(i)*4,q=-62+hash(i+5)*22;if(a>-22&&q<-52)continue;g.beginPath();g.moveTo(a,q);g.quadraticCurveTo(a-6,q+7,a,q+15);g.stroke()}g.restore();
  leg(-46,air?.85:Math.sin(ph)*A,0);leg(27,air?-.85:Math.sin(ph+.9)*A,0);
  // collier orange et médaille
  g.strokeStyle=INK;g.lineWidth=11;g.beginPath();g.moveTo(30,-74);g.quadraticCurveTo(46,-60,64,-70);g.stroke();g.strokeStyle='#f28a1c';g.lineWidth=6;g.stroke();circ(54,-56+Math.sin(ph*2)*2*run,6,7.5);ink(0,'#e6e8ee',2.5);
  g.translate(50,-104);g.rotate(-tilt*.6+(run?Math.sin(ph*2)*.05:Math.sin(T*2)*.03)+(m==='hurt'?.2:0));
  head(m,run*(.32+Math.sin(ph*2)*.22)+clamp(vy/900,-.3,.75)+(run?0:Math.sin(T*2)*.03),run);g.restore();
}
return{id:'vera',nom:'Véra',vit:1,saut:1,regime:'chien',desc:'Véra : équilibrée, à l’aise partout.',mot:'OUAF !',draw:drawDog,head,eye,yeux:[[.618,.245,.04,.12],[.805,.224,.0354,-.12]],taille:1,cri(at=0,p=1,n=2){for(let i=0;i<n;i++)woof(at+i*.27,p*(i?1.06:1))}}})();
