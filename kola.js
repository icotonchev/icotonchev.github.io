/* „Вашата кола“: посетителят пише колата си, полира боята и фаровете и слага керамика. Нищо не се праща никъде. */
(function(){
"use strict";
var home=document.getElementById("v-nachalo"),view=document.getElementById("v-detailing"),spot=view&&view.querySelector("section");if(!spot)return;
var RM=matchMedia("(prefers-reduced-motion: reduce)").matches;
var css=".vk{position:relative;padding:64px 0 56px;background:radial-gradient(90% 60% at 50% 100%,#1b0506 0,transparent 70%),#050506;border-bottom:1px solid var(--ln);overflow:hidden}"
+".vk h2{font-size:clamp(28px,5.4vw,52px)!important;letter-spacing:-.02em;max-width:16ch}.vk h2 em{font-style:normal;color:var(--red2)}"
+"@media(max-width:859px){.vk>.w{display:flex;flex-direction:column}.vkf{order:9;margin:26px 0 0!important}.vk .lead{margin-bottom:18px}}.vk .lead{max-width:none}"
+".vkf{display:grid;gap:14px;margin:0 0 18px}.vkf label{display:block;font-weight:600;font-size:15px;margin-bottom:7px}"
+".vkf input{width:100%;min-height:54px;border-radius:12px;border:2px solid #3a3a42;background:#0c0c0e;color:#fff;font:600 18px 'Onest',sans-serif;padding:0 16px}.vkf input:focus{border-color:var(--red2);outline:none}"
+".vkf input::placeholder{color:#85858f;font-weight:500}"
+".vkt{display:flex;flex-wrap:wrap;gap:6px}.vkt button{min-height:44px;padding:0 13px;border-radius:999px;border:2px solid var(--ln);background:#0c0c0e;color:#fff;font:600 15px 'Onest',sans-serif;cursor:pointer}.vkt button[aria-pressed=true]{background:var(--red);border-color:var(--red)}"
+".vkc{display:flex;flex-wrap:wrap;gap:6px}.vkc button{width:44px;height:44px;border-radius:50%;border:3px solid #050506;box-shadow:0 0 0 2px #35353c;cursor:pointer;padding:0}.vkc button[aria-pressed=true]{box-shadow:0 0 0 3px #fff}"
+"@media(min-width:860px){.vkf{grid-template-columns:1fr 1.62fr 1.15fr;gap:22px;align-items:end}}"
+".vks{position:relative;border-radius:22px;overflow:hidden;border:1px solid var(--ln);background:#070708;aspect-ratio:1000/470;touch-action:pan-y;cursor:crosshair;user-select:none;-webkit-user-select:none}"
+"@media(max-width:700px){.vks{margin:0 -20px;border-radius:0;border-left:0;border-right:0;aspect-ratio:1000/640}}"
+".vks canvas{position:absolute;inset:0;width:100%;height:100%;display:block}"
+".vkh{position:absolute;left:50%;top:14px;transform:translateX(-50%);background:rgba(0,0,0,.72);border:1px solid #3a3a42;border-radius:999px;padding:8px 16px;font-weight:600;font-size:15px;white-space:nowrap;pointer-events:none;transition:opacity .4s}"
+".vkp{display:grid;grid-template-columns:repeat(3,1fr);gap:10px;margin:14px 0 0;padding:0;list-style:none}.vkp li{position:relative;font-weight:600;font-size:15px;color:#85858f;padding-top:12px;transition:color .3s}.vkp li::before,.vkp i{content:'';position:absolute;left:0;top:0;height:4px;border-radius:4px;width:100%;background:#26262c}.vkp i{width:0;background:var(--red2)}.vkp li.on{color:#fff}.vkp li.ok{color:#fff}.vkp li.ok i{width:100%!important;background:#2fbf71}"
+".vkd{display:flex;flex-wrap:wrap;gap:16px 26px;align-items:center;justify-content:space-between;margin-top:22px;min-height:54px}.vkd p{margin:0;font-size:18px;font-weight:600;max-width:46ch}.vkd p small{display:block;font-weight:400;font-size:15px;color:var(--mu);margin-top:4px}"
+".promos.p5 .promo{min-width:0}@media(min-width:1000px){.promos.p5{grid-template-columns:repeat(5,1fr)}.promos.p5 .promo{padding:20px 18px}.promos.p5 .promo b{font-size:23px}}";
var se=document.createElement("style");se.textContent=css;document.head.appendChild(se);
var pr=home&&home.querySelector(".promos");if(pr&&pr.children.length===5)pr.classList.add("p5");

var TYPES=[["sedan","Седан"],["hatch","Хечбек"],["wagon","Комби"],["suv","Джип"],["coupe","Купе"]];
var COL=[["#0d0e12","Черна"],["#dfe2e6","Бяла"],["#8a9099","Сива"],["#c4151b","Червена"],["#153e8f","Синя"],["#14513a","Зелена"]];
var FN=matchMedia("(hover:hover) and (pointer:fine)").matches?"мишката":"пръст";
var S={name:"",type:"sedan",c:0,step:0,done:false};

var sec=document.createElement("section");sec.className="vk";sec.id="vashata-kola";
sec.innerHTML='<div class="w"><h2 id="vkt">Полирайте колата си <em>тук.</em></h2><p class="lead">Изберете форма и цвят. После плъзгайте с '+FN+' и я направете като нова.</p>'
+'<div class="vkf"><div><label for="vkn">Каква кола карате?</label><input id="vkn" type="text" maxlength="22" autocomplete="off" placeholder="напр. BMW E46"></div>'
+'<div><label id="vkl1">Каква е на форма?</label><div class="vkt" role="group" aria-labelledby="vkl1">'+TYPES.map(function(t,i){return '<button type="button" data-t="'+t[0]+'" aria-pressed="'+(i===0)+'">'+t[1]+'</button>'}).join("")+'</div></div>'
+'<div><label id="vkl2">Какъв цвят е?</label><div class="vkc" role="group" aria-labelledby="vkl2">'+COL.map(function(c,i){return '<button type="button" data-c="'+i+'" aria-label="'+c[1]+'" title="'+c[1]+'" style="background:'+c[0]+'" aria-pressed="'+(i===0)+'"></button>'}).join("")+'</div></div></div>'
+'<div class="vks" id="vks"><canvas id="vkc" role="img" aria-label="Кола, която се полира и покрива с керамика"></canvas><span class="vkh" id="vkh"></span></div>'
+'<ol class="vkp" id="vkp"><li class="on"><i></i>1. Полиране</li><li><i></i>2. Фарове</li><li><i></i>3. Керамика</li></ol>'
+'<div class="vkd" id="vkd"><p id="vkm" aria-live="polite"></p><div class="btns" id="vkb"></div></div></div>';
spot.before(sec);
var $=function(i){return document.getElementById(i)},box=$("vks"),cv=$("vkc"),x=cv.getContext("2d");
var W=0,H=0,k=1,ox=0,oy=0,dpr=1;/* k: мащаб от чертежа (1000 x 470) към платното */
var bg,clean,dull,haze,wmask,tots=[1,1];/* слоеве */

/* ---------- чертеж на колата ---------- */
var CAR={
 sedan:{wr:225,wf:776,r:59,b:"M66 262C52 246 52 214 60 192C64 176 78 168 108 163L196 153C252 108 306 84 398 80L506 80C588 82 644 112 704 155C788 160 868 172 912 194C938 208 946 232 942 254C940 264 932 269 914 271L{F}L{R}L84 270Z",
  g:"M226 154C272 118 322 97 396 95L502 95C574 97 624 120 676 156Z",p:[452],hood:"M704 155C790 164 860 176 912 194",d:[[312,452],[452,672]]},
 coupe:{wr:226,wf:780,r:61,b:"M66 262C52 246 52 214 62 190C68 174 86 166 112 162L170 152C250 106 330 90 420 88L486 89C566 94 634 120 700 160C790 164 872 176 914 198C940 212 948 234 943 255C941 265 932 270 914 271L{F}L{R}L84 270Z",
  g:"M212 153C284 116 346 104 420 102L482 103C552 107 606 128 664 160Z",p:[412],hood:"M700 160C790 168 862 180 914 198",d:[[372,676]]},
 hatch:{wr:270,wf:744,r:60,b:"M142 264C128 248 126 216 132 188C137 166 150 146 170 126C200 94 246 78 316 74L474 73C552 77 612 108 676 154C752 160 826 174 864 196C888 210 894 234 890 256C888 266 880 270 864 271L{F}L{R}L156 271Z",
  g:"M190 150C206 116 246 94 318 90L470 88C540 92 588 116 644 155L300 156Z",p:[306,462],hood:"M676 154C752 164 820 178 864 196",d:[[342,462],[462,646]],lx:[132,890]},
 wagon:{wr:222,wf:778,r:59,b:"M62 264C52 248 50 214 58 184C64 158 80 128 104 104C124 84 160 77 214 75L492 75C578 78 638 110 702 155C788 160 868 172 912 194C938 208 946 232 942 254C940 264 932 269 914 271L{F}L{R}L80 271Z",
  g:"M104 152C116 122 132 98 166 93L488 91C564 94 616 118 672 156L240 157Z",p:[280,452],hood:"M702 155C788 164 860 176 912 194",d:[[308,452],[452,672]]},
 suv:{wr:228,wf:776,r:69,b:"M74 258C64 240 62 196 68 160C74 128 88 92 112 66C128 50 158 44 212 42L494 42C574 46 622 80 678 132C776 138 862 148 908 170C934 184 940 214 938 242C937 254 930 260 914 262L{F}L{R}L90 262Z",
  g:"M110 132C120 100 134 68 160 61L490 60C556 63 600 90 648 134L240 136Z",p:[284,452],hood:"M678 132C776 142 852 152 908 170",d:[[308,452],[452,660]]}
};
var GY=330;
function carPath(d){var y=d===CAR.suv?262:271,cy=GY-d.r,a=d.r+13,dy=y-cy,h=Math.sqrt(Math.max(0,a*a-dy*dy));
 function arch(c){return (c+h)+" "+y+"A"+a+" "+a+" 0 1 0 "+(c-h)+" "+y}
 var big=dy>0?1:0;function arc(c){return (c+h)+" "+y+"A"+a+" "+a+" 0 "+big+" 0 "+(c-h)+" "+y}
 return new Path2D(d.b.replace("{F}",arc(d.wf)).replace("{R}",arc(d.wr)))}
function hex(c){return [1,3,5].map(function(i){return parseInt(c.substr(i,2),16)})}
function mix(c,t,a){return "rgb("+c.map(function(v,i){return Math.round(v+(t[i]-v)*a)}).join(",")+")"}
function lay(){var c=document.createElement("canvas");c.width=cv.width;c.height=cv.height;var g=c.getContext("2d");g.setTransform(k,0,0,k,ox,oy);return [c,g]}
var seed=7;function rnd(){seed=(seed*16807)%2147483647;return seed/2147483647}

function wheel(g,cx,r){var cy=GY-r,i,a;
 g.fillStyle="#141417";g.beginPath();g.arc(cx,cy,r,0,7);g.fill();
 g.strokeStyle="#2b2b30";g.lineWidth=1.6;g.beginPath();g.arc(cx,cy,r-5,0,7);g.stroke();
 var R=r*.74,q=g.createRadialGradient(cx,cy,2,cx,cy,R);q.addColorStop(0,"#2a2b30");q.addColorStop(1,"#0a0a0c");g.fillStyle=q;g.beginPath();g.arc(cx,cy,R,0,7);g.fill();
 g.fillStyle="#54565d";g.beginPath();g.arc(cx,cy,R*.62,0,7);g.fill();g.fillStyle="#17181b";g.beginPath();g.arc(cx,cy,R*.3,0,7);g.fill();
 g.fillStyle="#d3191d";g.beginPath();g.arc(cx,cy,R*.7,-.75,.55);g.arc(cx,cy,R*.36,.55,-.75,true);g.closePath();g.fill();
 for(i=0;i<5;i++){a=i*Math.PI*2/5-Math.PI/2;[-.13,.13].forEach(function(o){g.save();g.translate(cx,cy);g.rotate(a+o);var s=g.createLinearGradient(0,-4,0,5);s.addColorStop(0,"#f4f5f7");s.addColorStop(1,"#7f838b");g.fillStyle=s;g.beginPath();g.moveTo(R*.12,-3);g.lineTo(R*.98,-3.6-o*8);g.lineTo(R*.98,3.6-o*8);g.lineTo(R*.12,3);g.closePath();g.fill();g.restore()})}
 var m=g.createLinearGradient(cx-R,cy-R,cx+R,cy+R);m.addColorStop(0,"#fafbfc");m.addColorStop(.5,"#777b83");m.addColorStop(1,"#d9dce0");g.strokeStyle=m;g.lineWidth=4;g.beginPath();g.arc(cx,cy,R,0,7);g.stroke();
 g.fillStyle="#c9ccd1";g.beginPath();g.arc(cx,cy,R*.17,0,7);g.fill();g.fillStyle="#d3191d";g.beginPath();g.arc(cx,cy,R*.09,0,7);g.fill()}

function drawCar(g,gloss){var d=CAR[S.type],P=carPath(d),G=new Path2D(d.g),c=hex(COL[S.c][0]),L=(c[0]*.3+c[1]*.59+c[2]*.11)/255,top=S.type==="suv"?42:76,bel=S.type==="suv"?136:158,bot=GY-55;
 var w=[255,255,255],b=[0,0,0];
 wheel(g,d.wr,d.r);wheel(g,d.wf,d.r);
 g.save();g.clip(P);
 var q=g.createLinearGradient(0,top,0,bot);
 if(gloss){q.addColorStop(0,mix(c,w,.5-L*.2));q.addColorStop(.18,mix(c,w,.12));q.addColorStop(.42,mix(c,w,L<.2?.3:.38));q.addColorStop(.5,mix(c,w,.06));q.addColorStop(.56,mix(c,b,.42));q.addColorStop(.78,mix(c,b,.2));q.addColorStop(.92,mix(c,b,.5));q.addColorStop(1,mix(c,b,.75))}
 else{q.addColorStop(0,mix(c,[150,150,150],.38));q.addColorStop(.5,mix(c,[128,128,128],.34));q.addColorStop(1,mix(c,[40,40,40],.55))}
 g.fillStyle=q;g.fillRect(0,0,1000,400);
 if(gloss){/* студийни лампи, отразени в лака */
  var s=g.createLinearGradient(60,0,940,0);s.addColorStop(0,"rgba(255,255,255,0)");s.addColorStop(.2,"rgba(255,255,255,.85)");s.addColorStop(.7,"rgba(255,255,255,.75)");s.addColorStop(1,"rgba(255,255,255,.1)");
  g.save();g.filter="blur("+(2.2*k)+"px)";g.strokeStyle=s;g.lineWidth=6;g.beginPath();g.moveTo(66,bel+30);g.bezierCurveTo(300,bel+12,640,bel+12,930,bel+44);g.stroke();
  g.lineWidth=2.4;g.globalAlpha=.55;g.beginPath();g.moveTo(80,bel+72);g.bezierCurveTo(330,bel+64,640,bel+64,930,bel+80);g.stroke();
  g.globalAlpha=.8;g.lineWidth=5;g.beginPath();g.moveTo(700,bel+4);g.quadraticCurveTo(810,bel+6,900,bel+30);g.stroke();
  g.globalAlpha=.9;g.lineWidth=5;g.beginPath();g.moveTo(290,top+8);g.quadraticCurveTo(440,top-2,600,top+20);g.stroke();
  g.strokeStyle="rgba(255,50,54,.75)";g.globalAlpha=.7;g.lineWidth=7;g.beginPath();g.moveTo(120,bot-12);g.quadraticCurveTo(500,bot-22,900,bot-14);g.stroke();g.restore()}
 /* праг */
 g.fillStyle="rgba(0,0,0,.55)";g.fillRect(0,GY-68,1000,14);
 g.restore();
 /* стъкла */
 g.save();g.clip(G);q=g.createLinearGradient(0,top,0,bel);q.addColorStop(0,"#0b0d11");q.addColorStop(1,gloss?"#39414c":"#2a2d32");g.fillStyle=q;g.fillRect(0,0,1000,400);
 if(gloss){g.fillStyle="rgba(255,255,255,.17)";[[300,60],[520,42],[600,14]].forEach(function(z){g.beginPath();g.moveTo(z[0]+70,top);g.lineTo(z[0]+70+z[1],top);g.lineTo(z[0]-20+z[1],bel);g.lineTo(z[0]-20,bel);g.fill()})}
 g.restore();
 g.strokeStyle=gloss?"#0a0a0c":"#1a1a1c";g.lineWidth=3;g.stroke(G);
 g.save();g.clip(G);g.fillStyle="#0a0a0c";d.p.forEach(function(p){g.beginPath();g.moveTo(p-5,top);g.lineTo(p+7,top);g.lineTo(p+5,bel+8);g.lineTo(p-9,bel+8);g.fill()});g.restore();
 /* врати, дръжки, огледало */
 g.strokeStyle="rgba(0,0,0,.5)";g.lineWidth=2;var y2=GY-70;
 d.d.forEach(function(z,i){var last=i===d.d.length-1;g.beginPath();g.moveTo(z[1],bel);g.quadraticCurveTo(z[1]+(last?10:2),bel+50,z[1]-(last?4:2),y2);if(i===0){g.moveTo(z[0]-14,bel);g.quadraticCurveTo(z[0]-22,bel+44,z[0]+6,y2)}g.stroke();
  g.fillStyle=gloss?mix(c,w,.35):mix(c,[120,120,120],.4);rr(g,z[0]+(z[1]-z[0])*.06,bel+17,34,7,3.5);g.fill();g.strokeStyle="rgba(0,0,0,.45)";g.lineWidth=1.2;g.stroke();g.lineWidth=2;g.strokeStyle="rgba(0,0,0,.5)"});
 g.beginPath();g.stroke(new Path2D(d.hood));
 g.fillStyle=gloss?mix(c,w,.16):mix(c,[120,120,120],.4);g.beginPath();var mx=d.d[d.d.length-1][1]-42;g.moveTo(mx,bel-2);g.quadraticCurveTo(mx-10,bel-26,mx+14,bel-26);g.quadraticCurveTo(mx+34,bel-24,mx+30,bel-6);g.closePath();g.fill();g.strokeStyle="rgba(0,0,0,.5)";g.stroke();
 /* светлини */
 var hy=S.type==="suv"?172:197;
 var lx=d.lx||[62,936];g.save();g.clip(P);g.save();g.translate(lx[1]-936-(d.lx?2:0),0);
 g.fillStyle=gloss?"#f2f7ff":"#b08f35";g.beginPath();g.moveTo(838,hy-8);g.quadraticCurveTo(892,hy-4,934,hy+18);g.lineTo(936,hy+27);g.quadraticCurveTo(884,hy+22,852,hy+9);g.closePath();g.fill();
 g.strokeStyle="rgba(0,0,0,.6)";g.stroke();
 g.restore();g.save();g.translate(lx[0]-62,0);
 g.fillStyle=gloss?"#ff2226":"#8d2422";g.beginPath();g.moveTo(40,hy-8);g.lineTo(112,hy-12);g.quadraticCurveTo(122,hy+4,106,hy+16);g.lineTo(40,hy+20);g.closePath();g.fill();g.stroke();
 g.restore();g.translate(lx[1]-936-(d.lx?2:0),0);
 g.fillStyle="#08080a";g.beginPath();g.moveTo(906,hy+36);g.lineTo(950,hy+34);g.lineTo(950,hy+54);g.lineTo(890,hy+52);g.closePath();g.fill();
 g.restore();
}
function glow(a){var hy=S.type==="suv"?172:197,l=CAR[S.type].lx||[62,924],g=x,q;g.save();g.setTransform(k,0,0,k,ox,oy);g.globalAlpha=a;g.globalCompositeOperation="lighter";q=g.createRadialGradient(l[1]-12,hy+12,2,l[1]-12,hy+12,96);q.addColorStop(0,"rgba(210,230,255,.8)");q.addColorStop(1,"rgba(210,230,255,0)");g.fillStyle=q;g.fillRect(l[1]-120,hy-100,220,220);q=g.createRadialGradient(l[0]+8,hy+4,2,l[0]+8,hy+4,70);q.addColorStop(0,"rgba(255,30,30,.6)");q.addColorStop(1,"rgba(255,30,30,0)");g.fillStyle=q;g.fillRect(l[0]-70,hy-80,160,170);g.restore()}
function rr(g,a,b,w,h,r){g.beginPath();g.moveTo(a+r,b);g.arcTo(a+w,b,a+w,b+h,r);g.arcTo(a+w,b+h,a,b+h,r);g.arcTo(a,b+h,a,b,r);g.arcTo(a,b,a+w,b,r);g.closePath()}

function build(){
 var r=box.getBoundingClientRect();if(!r.width)return false;dpr=Math.min(devicePixelRatio||1,2);W=r.width;H=r.height;cv.width=Math.round(W*dpr);cv.height=Math.round(H*dpr);
 k=cv.width/1000;ox=0;oy=cv.height-(470-14)*k;if(oy<0)oy=0;if(W/H<1.8)oy=(cv.height-400*k)*.62;
 var a=lay();clean=a[0];drawCar(a[1],true);
 a=lay();dull=a[0];drawCar(a[1],false);swirls(a[1]);
 a=lay();haze=a[0];yellow(a[1]);
 wmask=document.createElement("canvas");wmask.width=100;wmask.height=36;/* силует за процента */
 var wg=wmask.getContext("2d",{willReadFrequently:true});wg.drawImage(clean,0,oy+40*k,1000*k,300*k,0,0,100,36);tots=[count(wmask)||1,count(small(haze))||1];
 a=lay();bg=a[0];floor(a[1]);return true}
function small(l){var c=small.c||(small.c=document.createElement("canvas"));c.width=100;c.height=36;var g=small.g||(small.g=c.getContext("2d",{willReadFrequently:true}));g.clearRect(0,0,100,36);g.drawImage(l,0,oy+40*k,1000*k,300*k,0,0,100,36);return c}
/* пожълтял фар */
function yellow(g){var d=CAR[S.type],hy=S.type==="suv"?172:197,l=d.lx||[62,936];g.save();g.clip(carPath(d));g.translate(l[1]-936-(d.lx?2:0),0);g.beginPath();g.moveTo(838,hy-8);g.quadraticCurveTo(892,hy-4,934,hy+18);g.lineTo(936,hy+27);g.quadraticCurveTo(884,hy+22,852,hy+9);g.closePath();g.fillStyle="#b08f35";g.fill();g.lineWidth=5;g.strokeStyle="#8d7230";g.stroke();g.clip();g.lineWidth=.8;for(var i=0;i<40;i++){g.strokeStyle="rgba(255,240,190,"+(.12+rnd()*.25)+")";g.beginPath();var a=838+rnd()*96,b=hy-8+rnd()*34;g.moveTo(a,b);g.lineTo(a+14*rnd()-4,b+10*rnd()-5);g.stroke()}g.restore()}
function count(c){var d=c.getContext("2d").getImageData(0,0,100,36).data,n=0;for(var i=3;i<d.length;i+=4)if(d[i]>110)n++;return n}
function swirls(g){g.save();g.globalCompositeOperation="source-atop";g.lineWidth=.8;for(var i=0;i<230;i++){var X=60+rnd()*880,Y=70+rnd()*220,R=8+rnd()*34,s=rnd()*6;g.strokeStyle="rgba(255,255,255,"+(.08+rnd()*.2)+")";g.beginPath();g.arc(X,Y,R,s,s+.8+rnd()*1.6);g.stroke()}g.restore()}
/* ---------- червена пара ---------- */
var PF=[],TX=[],pem=0;
function tex(){var N=128;for(var v=0;v<3;v++){var gr=[4,8,16,32].map(function(n){var a=[];for(var i=0;i<(n+1)*(n+1);i++)a.push(Math.random());return [n,a]}),no=function(q,X,Y){var n=q[0],A=q[1],K=n+1;X*=n;Y*=n;var i=Math.min(n-1,X|0),j=Math.min(n-1,Y|0),u=X-i,w=Y-j;u=u*u*(3-2*u);w=w*w*(3-2*w);return (A[j*K+i]*(1-u)+A[j*K+i+1]*u)*(1-w)+(A[(j+1)*K+i]*(1-u)+A[(j+1)*K+i+1]*u)*w};
 var c=document.createElement("canvas");c.width=c.height=N;var g=c.getContext("2d"),im=g.createImageData(N,N);
 for(var y=0;y<N;y++)for(var X=0;X<N;X++){var u=X/N,w=y/N,U=Math.max(0,Math.min(.999,u+(no(gr[0],u,w)-.5)*.42)),V=Math.max(0,Math.min(.999,w+(no(gr[0],w,u)-.5)*.42)),q=0,a=.5;for(var z=0;z<4;z++){q+=a*(1-Math.abs(no(gr[z],U,V)*2-1));a*=.52}
  var D=Math.hypot(u-.5,w-.5)*2,m=Math.max(0,1-D*D),h=Math.min(1,Math.pow(Math.max(0,q-.4)*1.9,2)*m*m),o=(y*N+X)*4;im.data[o]=236;im.data[o+1]=14+h*42;im.data[o+2]=18+h*40;im.data[o+3]=h*240}
 g.putImageData(im,0,0);TX.push(c)}}
function puff(X,Y,n,p,R){if(!TX.length)tex();for(var i=0;i<n;i++){var a=-Math.PI/2+(Math.random()-.5)*2.4,v=p*k*(.3+Math.random());PF.push({x:X+(Math.random()-.5)*60*k,y:Y,u:Math.cos(a)*v,v:Math.sin(a)*v,r:R*k*(.7+Math.random()*.8),t:TX[Math.random()*3|0],l:1,d:1/(4200+Math.random()*3800),a:Math.random()*6.3,w:(Math.random()-.5)*.0009})}if(PF.length>46)PF.splice(0,PF.length-46)}
function steam(dt,now){pem+=dt;if(pem>(S.step>1?150:230)){pem=0;puff((60+Math.random()*880)*k,oy+(GY-10)*k,1,.7,105)}
 PF=PF.filter(function(p){return p.l>0});x.globalCompositeOperation="screen";PF.forEach(function(p){var f=dt/16;p.u+=Math.sin(p.y/k*.012+now*.0006+p.a)*.02*k*f;p.v-=.006*k*f;p.u*=1-.014*f;p.v*=1-.014*f;p.x+=p.u*f;p.y+=p.v*f;p.r+=p.r*.0024*f;p.a+=p.w*dt;p.l-=p.d*dt;x.globalAlpha=Math.max(0,Math.min(1,(1-p.l)*8,p.l*1.4))*.8;x.save();x.translate(p.x,p.y);x.rotate(p.a);x.drawImage(p.t,-p.r*1.2,-p.r,p.r*2.4,p.r*2);x.restore()});x.globalAlpha=1;x.globalCompositeOperation="source-over"}
function floor(g){g.save();g.setTransform(1,0,0,1,0,0);var gy=oy+(GY-4)*k,q=g.createLinearGradient(0,0,0,gy);q.addColorStop(0,"#0a0a0c");q.addColorStop(1,"#141418");g.fillStyle=q;g.fillRect(0,0,cv.width,gy);
 q=g.createLinearGradient(0,gy,0,cv.height);q.addColorStop(0,"#1c1c21");q.addColorStop(1,"#070708");g.fillStyle=q;g.fillRect(0,gy,cv.width,cv.height);g.restore();
 /* лампи горе */
 var ly=Math.max(-oy/k+58,-6);if(W/H<1.8)ly=-oy/k+150;
 g.save();g.globalCompositeOperation="lighter";[[250,520,"255,255,255"],[90,130,"255,40,44"],[800,130,"255,40,44"]].forEach(function(z){g.fillStyle="rgba("+z[2]+",.13)";g.filter="blur("+18*k+"px)";g.fillRect(z[0],ly-14,z[1],30);g.filter="blur("+1*k+"px)";g.fillStyle="rgba("+z[2]+",.9)";g.fillRect(z[0],ly,z[1],4);g.filter="none"});g.restore();
 /* сянка под колата */
 var d=CAR[S.type];g.save();g.fillStyle="#020203";g.fillRect(d.wr,GY-100,d.wf-d.wr,78);[d.wr,d.wf].forEach(function(c){g.beginPath();g.arc(c,GY-d.r,d.r+13,0,7);g.fill()});g.filter="blur("+9*k+"px)";g.beginPath();g.ellipse((d.wr+d.wf)/2,GY-2,420,11,0,0,7);g.fill();g.restore()}

/* ---------- игра ---------- */
var F=[],B=[],down=false,pt=null,last=null,pct=[0,0],shine=-1,raf=0,vis=false,t0=0,touched=false,auto=false,ap=0,chk=0,pad=0,TIPS=["Плъзгайте с "+FN+" и полирайте","Полирайте и фара отпред","Слагаме керамиката…",""];
function reset(){S.step=0;S.done=false;pct=[0,0];shine=-1;F=[];B=[];PF=[];auto=false;ap=0;pt=null;if(!build())return;ui();run()}
function refl(l){/* отражение по мокрия под */
 x.save();x.globalAlpha=.2;x.translate(0,2*(oy+(GY-2)*k));x.scale(1,-1);x.beginPath();x.rect(0,oy+190*k,cv.width,(GY-190)*k);x.clip();x.drawImage(l,0,0);x.restore()}
function layer(){return S.step===0?dull:S.step===1?haze:clean}
function erase(l,X,Y,r){var g=l.getContext("2d");g.save();g.setTransform(1,0,0,1,0,0);g.globalCompositeOperation="destination-out";var q=g.createRadialGradient(X,Y,r*.35,X,Y,r);q.addColorStop(0,"#000");q.addColorStop(1,"rgba(0,0,0,0)");g.fillStyle=q;g.fillRect(X-r,Y-r,r*2,r*2);g.restore()}
function stroke(X,Y){if(S.step>1)return;var r=(W<700?88:62)*k,a=last||[X,Y],n=Math.max(1,Math.ceil(Math.hypot(X-a[0],Y-a[1])/(r*.35)));for(var i=1;i<=n;i++)erase(layer(),a[0]+(X-a[0])*i/n,a[1]+(Y-a[1])*i/n,r);last=[X,Y];pt=[X,Y];pad+=.6;
 var m=3;if(Math.random()<.22)puff(X,Y,1,1.5,70);for(i=0;i<m&&F.length<260;i++){var A=Math.random()*6.28,v=(1+Math.random()*4.5)*k;F.push({x:X+(Math.random()-.5)*r*.7,y:Y+(Math.random()-.5)*r*.7,u:Math.cos(A)*v,v:Math.sin(A)*v-1.4*k,l:1,s:(1+Math.random()*2.6)*k,m:Math.random()<.5})}
 if(++chk%5===0)meas()}
function meas(){var c=small(layer());
 var p=1-count(c)/tots[S.step];pct[S.step]=Math.min(1,p/.86);bar();if(p>.86)next()}
function next(){last=null;layer().getContext("2d").clearRect(0,0,9999,9999);var l=layer(),g=l.getContext("2d");g.save();g.setTransform(1,0,0,1,0,0);g.clearRect(0,0,l.width,l.height);g.restore();pct[S.step]=1;S.step++;ap=0;ui();
 if(S.step===2){auto=false;pt=null;shine=0;beads();puff(300*k,oy+230*k,9,3.2,130);puff(700*k,oy+230*k,9,3.2,130)}}
function beads(){var c=wmask.getContext("2d").getImageData(0,0,100,36).data;B=[];for(var i=0;i<900&&B.length<150;i++){var a=Math.random()*100|0,b=Math.random()*20|0;if(c[(b*100+a)*4+3]>200)B.push({x:(a*10+Math.random()*10)*k,y:oy+(40+b*8.33+Math.random()*8)*k,r:(1.1+Math.random()*3)*k,o:Math.random(),v:0,g:Math.random()<.45})}}
function fin(){S.done=true;ui()}
function auton(dt){/* сама: минава отляво надясно на ивици, после върху фара */
 if(S.step===1){ap+=dt/1500;if(ap>=1){next();return}var L=(CAR[S.type].lx||[62,936])[1];stroke((L-50+Math.sin(ap*22)*48)*k,oy+((S.type==="suv"?182:207)+Math.cos(ap*13)*8)*k);return}
 ap+=dt/2600;if(ap>=1){next();return}var rows=4,u=ap*rows,j=Math.floor(u),f=u-j;if(j%2)f=1-f;last=last&&Math.abs(last[1]-(oy+(90+j*66)*k))<20*k?last:null;stroke((40+f*920)*k,oy+(90+j*66)*k)}
function tick(now){raf=0;if(!vis)return;var dt=Math.min(50,now-(t0||now));t0=now;
 if(auto&&S.step<2)auton(dt);
 x.setTransform(1,0,0,1,0,0);x.drawImage(bg,0,0);
 steam(dt,now);x.fillStyle="#040405";[CAR[S.type].wr,CAR[S.type].wf].forEach(function(c){var q=CAR[S.type].r;x.beginPath();x.arc(c*k,oy+(GY-q)*k,(q+14)*k,0,7);x.fill()});refl(clean);x.drawImage(clean,0,0);if(S.step<2){refl(haze);x.drawImage(haze,0,0)}if(S.step<1){refl(dull);x.drawImage(dull,0,0)}
 if(S.step===2){if(shine<1){shine+=dt/2300;if(shine>=1&&!S.done)fin()}
  sweep(shine>=1?((now/4200)%1.6):shine,shine>=1?.35:.9);
  B.forEach(function(b){if(shine*1000*k<b.x)return;if(b.g&&shine>=1){b.v+=.0016*dt*k;b.y+=b.v*dt*.05;b.o-=dt/2600}if(b.o<=-.4)return;var q=Math.max(0,Math.min(1,b.o+.4));x.globalAlpha=q;x.fillStyle="rgba(10,12,16,.35)";x.beginPath();x.arc(b.x+b.r*.2,b.y+b.r*.3,b.r,0,7);x.fill();x.fillStyle="rgba(215,232,255,.4)";x.beginPath();x.arc(b.x,b.y,b.r,0,7);x.fill();x.fillStyle="#fff";x.beginPath();x.arc(b.x-b.r*.35,b.y-b.r*.35,b.r*.32,0,7);x.fill();x.globalAlpha=1});glow(Math.max(0,Math.min(1,(shine-.75)*4)))}
 for(var i=F.length-1;i>=0;i--){var p=F[i];p.x+=p.u*dt/16;p.y+=p.v*dt/16;p.v+=.22*k*dt/16;p.l-=dt/620;if(p.l<=0){F.splice(i,1);continue}x.globalAlpha=p.l*.85;x.fillStyle=p.m?"#ff4a4d":"#fff";x.beginPath();x.arc(p.x,p.y,p.s,0,7);x.fill()}x.globalAlpha=1;
 if(pt&&S.step<2&&(down||auto))tool();
 if(!down&&!auto&&(S.step===1||!touched&&S.step===0))hand(now);
 run()}
function sweep(u,a){var X=(u*1.25-.12)*1000*k,g=sweep.g;if(!g||g.canvas.width!==cv.width||g.canvas.height!==cv.height){var c=document.createElement("canvas");c.width=cv.width;c.height=cv.height;g=sweep.g=c.getContext("2d")}
 g.globalCompositeOperation="source-over";g.clearRect(0,0,cv.width,cv.height);g.drawImage(clean,0,0);g.globalCompositeOperation="source-in";var q=g.createLinearGradient(X-90*k,0,X+90*k,40*k);q.addColorStop(0,"rgba(255,255,255,0)");q.addColorStop(.5,"rgba(255,255,255,"+a+")");q.addColorStop(1,"rgba(255,255,255,0)");g.fillStyle=q;g.fillRect(0,0,cv.width,cv.height);x.globalCompositeOperation="lighter";x.drawImage(g.canvas,0,0);x.globalCompositeOperation="source-over"}
function tool(){var r=(W<700?58:44)*k;if(S.step===1)r*=.62;{x.save();x.translate(pt[0],pt[1]);x.rotate(pad);x.fillStyle="#d3191d";x.beginPath();x.arc(0,0,r,0,7);x.fill();x.strokeStyle="rgba(0,0,0,.35)";x.lineWidth=3*k;for(var i=0;i<6;i++){x.rotate(Math.PI/3);x.beginPath();x.moveTo(r*.3,0);x.quadraticCurveTo(r*.6,r*.18,r*.92,0);x.stroke()}x.fillStyle="#1a1a1d";x.beginPath();x.arc(0,0,r*.3,0,7);x.fill();x.restore()}}
function hand(now){var u=(Math.sin(now/900)+1)/2,L=(CAR[S.type].lx||[62,936])[1],X=(S.step?L-90+u*70:330+u*340)*k,Y=oy+(S.step?(S.type==="suv"?182:207):196)*k,r=26*k*(W<700?1.7:1);x.strokeStyle="rgba(255,255,255,.95)";x.lineWidth=3*k;x.fillStyle="rgba(255,255,255,.28)";x.beginPath();x.arc(X,Y,r,0,7);x.fill();x.stroke()}
function run(){if(!raf&&vis)raf=requestAnimationFrame(tick)}
function bar(){var l=$("vkp").children;for(var i=0;i<2;i++)l[i].querySelector("i").style.width=Math.round(pct[i]*100)+"%"}
function nm(){return S.name||"колата ви"}
function ui(){var l=$("vkp").children;for(var i=0;i<3;i++){l[i].className=i<S.step||S.done?"ok":i===S.step?"on":"";if(i>=S.step&&!S.done)l[i].querySelector("i").style.width="0"}
 $("vkh").textContent=S.done?"":TIPS[S.step];$("vkh").style.opacity=S.done?0:1;
 var m=$("vkm"),b=$("vkb");m.textContent="";
 if(S.done){m.append("Така може да блести "+nm()+".");var s=document.createElement("small");s.textContent="Това е рисунка. Какво точно ѝ трябва, казваме след оглед.";m.appendChild(s);b.innerHTML='<a class="btn" href="#rezervacia" id="vkz">Запази час</a><button type="button" class="btn ghost" id="vkr">Отново</button>'}
 else{m.append(S.step===0?"Махаме драскотините и връщаме блясъка.":S.step===1?"Махаме жълтото от фаровете.":"Керамиката пази боята от 5 до 10 години.");b.innerHTML=S.step<2?'<button type="button" class="btn ghost" id="vka">Направи го вместо мен</button>':""}}
function pos(e){var r=box.getBoundingClientRect();return [(e.clientX-r.left)*dpr,(e.clientY-r.top)*dpr]}
box.addEventListener("pointerdown",function(e){if(S.step>1)return;down=true;touched=true;auto=false;last=null;var p=pos(e);stroke(p[0],p[1]);try{box.setPointerCapture(e.pointerId)}catch(_){}});
box.addEventListener("pointermove",function(e){if(!down)return;var p=pos(e);stroke(p[0],p[1])});
["pointerup","pointercancel","lostpointercapture"].forEach(function(n){box.addEventListener(n,function(){if(!down)return;down=false;last=null;if(S.step<2)meas()})});
sec.addEventListener("click",function(e){var b=e.target.closest("button,a");if(!b)return;
 if(b.dataset.t){S.type=b.dataset.t;[].forEach.call(sec.querySelectorAll("[data-t]"),function(y){y.setAttribute("aria-pressed",y===b)});reset()}
 else if(b.dataset.c){S.c=+b.dataset.c;[].forEach.call(sec.querySelectorAll("[data-c]"),function(y){y.setAttribute("aria-pressed",y===b)});reset()}
 else if(b.id==="vka"){touched=true;auto=true;last=null}
 else if(b.id==="vkr"){touched=true;reset();box.scrollIntoView({block:"center",behavior:RM?"auto":"smooth"})}});
/* ---------- името на колата навсякъде ---------- */
var cr=$("cr"),own=false;
if(cr)cr.addEventListener("input",function(e){if(e.isTrusted)own=true});
function guess(n){n=n.toLowerCase();if(/комби|avant|авант|touring|туринг|variant|вариант|caravan/.test(n))return"wagon";if(/джип|\bx[1-7]\b|х[1-7]\b|\bq[2-8]\b|tiguan|тигуан|touareg|туарег|qashqai|кашкай|rav ?4|cr-?v|tucson|туксон|sportage|спортидж|duster|дъстър|jeep|kuga|куга/.test(n))return"suv";if(/golf|голф|polo|поло|corsa|корса|astra|астра|clio|клио|fiesta|фиеста|focus|фокус|yaris|ярис|\bi[23]0\b|\ba3\b|\b[23]0[678]\b|punto|пунто|ibiza|fabia/.test(n))return"hatch";if(/coupe|купе|\btt\b|e92|celica|mustang/.test(n))return"coupe";return""}
function name(v){S.name=v.replace(/\s+/g," ").trim();
 if(S.name){var t=$("vkt");t.textContent="";t.append("Полирайте ");var m=document.createElement("em");m.textContent=S.name+".";t.appendChild(m)}
 else{$("vkt").innerHTML="Полирайте колата си <em>тук.</em>"}
 if(cr&&!own){cr.value=S.name;cr.dispatchEvent(new Event("input",{bubbles:true}))}
 var g=guess(S.name);if(g&&g!==S.type&&!S.pick){S.type=g;[].forEach.call(sec.querySelectorAll("[data-t]"),function(y){y.setAttribute("aria-pressed",y.dataset.t===g)});reset()}
 if(S.done)ui()}
sec.addEventListener("click",function(e){if(e.target.closest("[data-t]"))S.pick=true});
$("vkn").addEventListener("input",function(){name(this.value)});
/* ---------- пускане ---------- */
var lw=0;function size(){var r=box.getBoundingClientRect();if(r.width&&Math.abs(r.width-lw)>2){lw=r.width;reset()}}
if(window.ResizeObserver)new ResizeObserver(size).observe(box);else addEventListener("resize",size);
if(window.IntersectionObserver)new IntersectionObserver(function(e){vis=e[0].isIntersecting;t0=0;if(vis){size();run()}},{rootMargin:"80px"}).observe(box);else{vis=true}
ui();size();
/* ---------- червена пара в началото, зад текста ---------- */
(function(){var ad=home&&home.querySelector(".ad"),w=ad&&ad.querySelector(".w");if(!w||RM)return;
 var c=document.createElement("canvas"),g=c.getContext("2d"),P=[],on=false,id=0,t=0,em=0,Q=1,cw=0,ch=0;c.setAttribute("aria-hidden","true");c.style.cssText="position:absolute;inset:0;width:100%;height:100%;pointer-events:none;mix-blend-mode:screen";ad.insertBefore(c,w);
 function fit(){var r=ad.getBoundingClientRect();if(!r.width)return;var q=Math.min(1,760/Math.max(r.width,r.height)),a=Math.round(r.width*q),b=Math.round(r.height*q);if(a===cw&&b===ch)return;cw=c.width=a;ch=c.height=b;Q=Math.max(cw,ch)/760}
 /* фарът остава чист: намираме го върху снимката и махаме парата от него */
 var im=ad.querySelector(".i-on"),L=null,lt=-1e9;
 function lamp(n){if(!im||!im.naturalWidth)return;if(n-lt>120){lt=n;var A=ad.getBoundingClientRect(),r=im.getBoundingClientRect(),z=Math.max(r.width/im.naturalWidth,r.height/im.naturalHeight),iw=im.naturalWidth*z,ih=im.naturalHeight*z,o=getComputedStyle(im).objectPosition.split(" "),m=cw/A.width;L=[(r.left-A.left+(r.width-iw)*parseFloat(o[0])/100+iw*.56)*m,(r.top-A.top+(r.height-ih)*parseFloat(o[1])/100+ih*.655)*m,iw*.5*m,ih*.165*m]}
  if(!L)return;g.save();g.globalAlpha=1;g.globalCompositeOperation="destination-out";g.translate(L[0],L[1]);g.scale(L[2],L[3]);var q=g.createRadialGradient(0,0,.74,0,0,1);q.addColorStop(0,"#000");q.addColorStop(1,"rgba(0,0,0,0)");g.fillStyle=q;g.fillRect(-1,-1,2,2);g.restore()}
 function add(y,l){if(!TX.length)tex();var R=(cw>ch?cw*.13:ch*.15);P.push({x:Math.random()*cw,y:y,u:(Math.random()-.5)*.5*Q,v:-(.35+Math.random()*.55)*Q,r:R*(.8+Math.random()*.8),t:TX[Math.random()*3|0],l:l,d:1/(7500+Math.random()*5000),a:Math.random()*6.3,w:(Math.random()-.5)*.0005})}
 function f(n){id=0;if(!on)return;var d=Math.min(50,n-(t||n)),k=d/16;t=n;em+=d;if(em>200&&P.length<46){em=0;add(ch*(.95+Math.random()*.1),1)}
  g.globalCompositeOperation="source-over";g.clearRect(0,0,cw,ch);g.globalCompositeOperation="screen";P=P.filter(function(p){return p.l>0});
  P.forEach(function(p){p.u+=Math.sin(p.y*.012/Q+n*.0004+p.a)*.012*Q*k;p.u*=1-.006*k;p.x+=p.u*k;p.y+=p.v*k;p.r+=p.r*.0011*k;p.a+=p.w*d;p.l-=p.d*d;g.globalAlpha=Math.max(0,Math.min(1,(1-p.l)*7,p.l*1.8));g.save();g.translate(p.x,p.y);g.rotate(p.a);g.drawImage(p.t,-p.r*1.25,-p.r,p.r*2.5,p.r*2);g.restore()});lamp(n);go()}
 function go(){if(on&&!id)id=requestAnimationFrame(f)}
 fit();for(var i=0;i<26&&ch;i++)add(ch*(.45+Math.random()*.55),.5+Math.random()*.38);
 if(window.ResizeObserver)new ResizeObserver(fit).observe(ad);
 if(window.IntersectionObserver)new IntersectionObserver(function(e){on=e[0].isIntersecting;t=0;fit();go()}).observe(ad)})();
window.__vk={S:S,auto:function(){touched=true;auto=true}};
})();
