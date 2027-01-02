/* ========== Croquis, le lapin gris ========== */
PERSOS.croquis=(()=>{
const GR='#a3a4ab',GD='#73757e',GL='#d3d3d7',BE='#e9d6bd';
const C={
  body:P('M-64-34L-70-42L-63-48C-62-74-42-92-10-92C22-92 48-76 53-50L60-42L53-37C54-22 46-12 36-10L30-4L22-9L10-5L-2-9L-14-5L-28-9L-42-7C-56-10-63-20-64-34Z'),
  belly:P('M-58-22C-30-34 20-36 54-46L54-4L-50-4Z'),
  dos:P('M-62-50C-58-76-38-92-10-92C14-92 34-84 46-70C20-78-20-80-38-66C-48-60-54-54-62-50Z'),
  cuisse:P('M-58-22C-60-46-42-60-22-54C-4-48 0-28-8-14L-16-8L-44-6C-54-8-58-14-58-22Z'),
  tete:P('M-36 4L-42-2L-35-8C-36-30-18-42 4-42C28-42 42-28 41-6L47 0L40 6C40 24 28 34 8 36C-14 37-34 26-36 4Z'),
  earN:P('M-26-28C-42-54-44-88-31-100C-17-108-6-74-4-38C-10-30-20-26-26-28Z'),earNi:P('M-23-34C-33-56-35-80-29-90C-21-90-14-66-12-40C-16-35-20-33-23-34Z'),
  earF:P('M12-38C16-68 30-96 43-92C54-86 46-50 32-28C24-26 14-30 12-38Z'),earFi:P('M19-40C24-62 34-82 40-82C44-76 38-52 29-34C25-33 21-35 19-40Z')
};
function patte(x,y,a,far){g.save();g.translate(x,y);g.rotate(a);g.lineCap='round';for(const[w,c]of[[20,INK],[13,far?GD:GR]]){g.strokeStyle=c;g.lineWidth=w;g.beginPath();g.moveTo(0,-8);g.quadraticCurveTo(2,8,3,20);g.lineTo(9,21);g.stroke()}g.strokeStyle=INK;g.lineWidth=2;g.beginPath();g.moveTo(8,17);g.lineTo(8,24);g.stroke();g.restore()}
function grandePatte(x,y,a,far){g.save();g.translate(x,y);g.rotate(a);g.beginPath();g.moveTo(-14,-8);g.quadraticCurveTo(-20,6,-6,7);g.lineTo(32,7);g.quadraticCurveTo(44,4,36,-5);g.quadraticCurveTo(16,-10,-14,-8);g.closePath();ink(0,far?GD:GL,3.4);g.lineWidth=2;g.beginPath();g.moveTo(30,-3);g.lineTo(32,5);g.moveTo(23,-3);g.lineTo(24,5);g.stroke();g.restore()}
function eye(x,y,r,m){ // grand œil sombre de lapin, cerné de beige
  if(m==='hurt'){g.strokeStyle=INK;g.lineWidth=r*.42;g.lineCap='round';const s=x<8?1:-1;g.beginPath();g.moveTo(x-s*r*.7,y-r*.65);g.lineTo(x+s*r*.6,y);g.lineTo(x-s*r*.7,y+r*.65);g.stroke();return}
  if(m==='happy'){g.fillStyle=BE;circ(x,y,r*1.3,r*1.25);g.fill();g.strokeStyle=INK;g.lineWidth=r*.36;g.lineCap='round';g.beginPath();g.arc(x,y+r*.42,r*.82,Math.PI+.2,-.2);g.stroke();return}
  g.fillStyle=BE;circ(x,y,r*1.38,r*1.42);g.fill();g.fillStyle='#120d0c';circ(x,y,r*1.06,r*1.16);g.fill();g.fillStyle='#4a2c1c';circ(x+r*.05,y+r*.42,r*.74,r*.56);g.fill();g.fillStyle='#a8683a';circ(x+r*.05,y+r*.64,r*.44,r*.26);g.fill();g.fillStyle='#0b0808';circ(x+r*.04,y+r*.05,r*.56,r*.68);g.fill();
  g.fillStyle='#fff';circ(x-r*.3,y-r*.42,r*.37,r*.42);g.fill();circ(x+r*.42,y+r*.42,r*.17);g.fill();circ(x+r*.4,y-r*.5,r*.1);g.fill();
  g.strokeStyle=INK;g.lineCap='round';g.lineWidth=r*.2;g.beginPath();g.ellipse(x,y,r*1.12,r*1.22,0,Math.PI+.12,-.12);g.stroke();g.lineWidth=r*.13;const s=x<8?-1:1;g.beginPath();g.moveTo(x+s*r*1.05,y-r*.42);g.lineTo(x+s*r*1.42,y-r*.72);g.moveTo(x+s*r*.84,y-r*.82);g.lineTo(x+s*r*1.12,y-r*1.16);g.stroke();
}
function head(m,flap,run){
  g.save();g.translate(24,-32);g.rotate(-flap*.55);g.translate(-24,32);ink(C.earF,GR,3.5);g.fillStyle='#c9b6b0';g.fill(C.earFi);g.strokeStyle='#f1f0f2';g.lineWidth=2.6;g.beginPath();g.moveTo(43,-88);g.quadraticCurveTo(50,-66,35,-38);g.stroke();g.restore();
  g.save();g.translate(-15,-32);g.rotate(-flap*.8);g.translate(15,32);ink(C.earN,GR,3.5);g.fillStyle='#d9c3ba';g.fill(C.earNi);g.strokeStyle='#f1f0f2';g.lineWidth=2.8;g.beginPath();g.moveTo(-26,-34);g.quadraticCurveTo(-40,-66,-33,-94);g.stroke();g.restore();
  ink(C.tete,GR,3.5);g.save();g.clip(C.tete);
  g.fillStyle=GD;for(const[a,b,c]of[[-5,-44,-18],[6,-44,-12],[16,-43,-19]]){path(a-5,b,a+6,b,a+1,c+4);g.fill()}
  g.fillStyle=GL;circ(-26,18,17,13,.4);g.fill();circ(38,17,15,12,-.4);g.fill();g.fillStyle='#f3ebe0';circ(8,22,18,14);g.fill();g.fillStyle=BE;circ(9,10,11,9);g.fill();
  g.strokeStyle=GD;g.lineWidth=2;for(const[a,b]of[[-30,-6],[-28,4],[33,-8],[36,2],[-6,-16],[14,-18]]){g.beginPath();g.moveTo(a,b);g.quadraticCurveTo(a-3,b+4,a-1,b+9);g.stroke()}g.restore();
  eye(-13,-3,9.4,m);eye(27,-5,8.4,m);
  // nez, bouche, dents, moustaches
  if(m==='hurt'){circ(10,28,6.5,5.5);ink(0,'#6a2020',3)}else{g.fillStyle='#fff';g.fillRect(6.5,23,8,8);g.strokeStyle=INK;g.lineWidth=2;g.strokeRect(6.5,23,8,8);g.beginPath();g.moveTo(10.5,23);g.lineTo(10.5,31);g.stroke();g.lineWidth=3;g.lineCap='round';g.beginPath();g.moveTo(-2,20);g.quadraticCurveTo(5,27,10,20);g.quadraticCurveTo(16,27,22,19);g.stroke()}
  const n=Math.sin(T*16)*.8;g.beginPath();g.moveTo(4,10+n);g.quadraticCurveTo(10,6+n,16,10+n);g.quadraticCurveTo(15,16+n,10,18+n);g.quadraticCurveTo(5,16+n,4,10+n);g.closePath();ink(0,'#e88f95',2.4);g.beginPath();g.moveTo(10,17);g.lineTo(10,21);g.stroke();
  g.strokeStyle='#fff';g.lineWidth=1.8;for(const[a,b]of[[-6,-4],[0,0],[6,4]]){g.beginPath();g.moveTo(-10,16+a*.5);g.quadraticCurveTo(-26,13+a,-46,12+a*1.6);g.moveTo(27,15+b*.7);g.quadraticCurveTo(42,12+b,56,10+b*1.9);g.stroke()}
}
function drawDog(x,y,s,run,ph,tilt,vy,m){ // le lapin bondit : corps qui s'étire puis se ramasse
  g.save();g.translate(x,y);g.scale(s,s);g.lineJoin='round';g.lineCap='round';g.rotate(tilt);
  const air=vy!==0,p=ph*.62,h=air?1:Math.max(0,Math.sin(p))*run,q=air?(vy<0?1:-.3):Math.cos(p)*run,st=1+.07*h;
  g.translate(0,air?0:-h*17);g.rotate(air?0:-q*.11);
  const av=air?(vy<0?-.9:-.45):-.75*h+.3*run*(1-h)*-Math.cos(p),ar=air?(vy<0?.75:.1):.6*h;
  patte(44,-22,av-.15,1);grandePatte(-26,-7-h*2,ar*.8+.05,1);
  g.save();g.translate(-62,-44);g.rotate(Math.sin(T*9)*.12);cloudPath(g,-5,0,15,14,9,4);ink(0,'#fff',3.4);g.fillStyle='#d9dae0';circ(-1,6,9,5);g.fill();g.restore();
  g.save();g.scale(st,2-st);ink(C.body,GR,3.6);g.save();g.clip(C.body);g.fillStyle=GD;g.fill(C.dos);g.fillStyle=GL;g.fill(C.belly);g.fillStyle=GR;for(let i=0;i<9;i++){const a=-56+i*13;path(a,-36,a+10,-37,a+3,-22);g.fill()}
  g.strokeStyle='#5c5e67';g.lineWidth=2.1;for(let i=0;i<13;i++){const a=-50+i*7.6+hash(i)*4,b=-78+hash(i+5)*34;g.beginPath();g.moveTo(a,b);g.quadraticCurveTo(a-7,b+5,a-5,b+12);g.stroke()}g.restore();
  g.fillStyle=GR;g.fill(C.cuisse);g.strokeStyle=INK;g.lineWidth=3;g.beginPath();g.moveTo(-54,-34);g.bezierCurveTo(-46,-60,-14,-60,-6,-34);g.quadraticCurveTo(-3,-20,-10,-12);g.stroke();g.strokeStyle='#5c5e67';g.lineWidth=2;for(const[a,b]of[[-40,-42],[-28,-46],[-18,-38]]){g.beginPath();g.moveTo(a,b);g.quadraticCurveTo(a-5,b+6,a-1,b+12);g.stroke()}g.restore();
  grandePatte(-36,-7,ar,0);patte(32,-22,av,0);
  // plastron
  g.beginPath();g.moveTo(28,-66);g.lineTo(26,-48);g.lineTo(34,-52);g.lineTo(37,-38);g.lineTo(45,-49);g.lineTo(53,-40);g.lineTo(56,-62);g.closePath();g.fillStyle='#efedee';g.fill();
  g.translate(44,-92);g.rotate(-tilt*.6+q*.07+(run?0:Math.sin(T*2)*.03)+(m==='hurt'?.2:0));
  head(m,run*(.34+h*.3)+clamp(vy/1100,-.25,.35)*-1+(run?0:Math.sin(T*2)*.04),run);g.restore();
}
return{id:'croquis',nom:'Croquis',vit:1,saut:1,regime:'lapin',desc:'Croquis : équilibré, et il ne mange que des légumes et des fruits.',mot:'COUIC !',draw:drawDog,head,eye,yeux:[[.1767,.583,.0417,.16],[.478,.627,.0367,-.2]],taille:1,cri(at=0,p=1,n=2){for(let i=0;i<n;i++)couic(at+i*.24,p*(i?1.12:1))}}})();
