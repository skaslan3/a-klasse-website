/* ==== PRIJZEN EN GEGEVENS: hier aanpassen ==== */
const DIENSTEN={
Heren:[["Knippen",25],["Baard",15],["Haar en baard",35],["Kinderen tot 12 jaar",17.5],["Haar verven",30],["Haar en baard verven",50],["Gehele gezicht wax",10],["Gezichtsreiniging",65]],
Dames:[["Knippen",35],["Wassen en knippen",35],["Wassen, knippen en föhnen",45],["Styling of krullen",26],["Aanzet of uitgroei verven",40],["Hele haar verven",65],["Halve of deel highlights",60],["Volledige highlights",100],["Balayage deel",120],["Balayage volledig",160]],
Nagels:[["Manicure",20],["Manicure en gellak",35],["Gellak kleur",25],["Pedicure handen",20],["Pedicure voeten",35],["Pedicure en gellak",55],["Pedicure en manicure met permanente nagellak",45],["Nieuwe kunstnagels",5],["Nagelreparatie",3],["Gellak verwijderen",10],["Kunstnagels volledig verwijderen",15]],
Ontharing:[["Wenkbrauwen",15],["Volledig gezicht en wenkbrauwen",30],["Bovenlip",5],["Kin",5],["Oksels",10],["Halve arm",7.5],["Volledige armen",15],["Armen en handen",20],["Volledige buik",15],["Onderbuik",10],["Volledige rug",10],["Onderrug",10],["Onderbenen",15],["Bovenbenen",15],["Bikinilijn",22.5],["Volledige benen en bikinilijn",32]]};
const OPEN=9,DICHT=21,WHATSAPP="31657775000";

const $=i=>document.getElementById(i),eur=n=>"€\u00a0"+n.toFixed(2).replace(".",",");
const rustig=matchMedia("(prefers-reduced-motion: reduce)").matches;

/* ==== TEGELWAND ==== */
const GLAZUUR={
 noot:["#2b1711","#321b14","#25130e","#3a2018"],rood:["#7c1826","#8a1c2a","#701421","#96253a"],
 blauw:["#4f6975","#5f7a86","#587380","#6b8792"],wit:["#e9eeec","#f7f9f8","#dfe6e4","#ffffff"],
 goud:["#c8923a","#d9ab55","#b98230","#e6bf70"],zwart:["#120c0a","#1b1310","#160f0c","#241914"],
 huid:["#d99f7c","#e3ad8b","#cf9270","#e8b797"]};
const sprites={};
function tegel(kleur,v,r){
 const k=kleur+v+"_"+r;if(sprites[k])return sprites[k];
 const c=document.createElement("canvas"),s=Math.ceil(r*2+2);c.width=c.height=s;const x=c.getContext("2d"),m=s/2;
 x.beginPath();x.arc(m,m,r-r*.045,0,7);x.fillStyle=GLAZUUR[kleur][v];x.fill();
 const d=kleur==="wit"?.16:.34;
 let g=x.createLinearGradient(0,m*.7,0,s);g.addColorStop(0,`rgba(0,0,0,${d})`);g.addColorStop(.4,"rgba(0,0,0,0)");g.addColorStop(1,`rgba(0,0,0,${d*.7})`);x.fillStyle=g;x.fill();
 x.save();x.clip();
 g=x.createRadialGradient(m-r*.32,m+r*.36,0,m-r*.32,m+r*.36,r*.55);g.addColorStop(0,`rgba(255,255,255,${kleur==="goud"?.6:.3})`);g.addColorStop(1,"rgba(255,255,255,0)");x.fillStyle=g;x.fillRect(0,0,s,s);
 x.restore();
 x.beginPath();x.arc(m,m,r-r*.1,.25,Math.PI-.25);x.strokeStyle="rgba(255,255,255,.2)";x.lineWidth=Math.max(1,r*.05);x.stroke();
 return sprites[k]=c;
}
/* tekeningen in een vlak van 100 x 100; elke kleur is een glazuur */
const CODE={noot:"#0b2545",rood:"#f01020",blauw:"#1040f0",wit:"#20f0e0",goud:"#d0c010",zwart:"#107030",huid:"#a020c0"};
const NAAM=Object.fromEntries(Object.entries(CODE).map(([k,v])=>[parseInt(v.slice(1),16),k]));
const lijn=(x,k,w,p)=>{x.strokeStyle=CODE[k];x.lineWidth=w;x.lineCap="round";x.lineJoin="round";x.stroke(new Path2D(p))};
const vlak=(x,k,p)=>{x.fillStyle=CODE[k];x.fill(new Path2D(p))};
const BEELD={
 schaar(x){vlak(x,"wit","M46 55L70 3Q77 8 74 17L55 60Z");vlak(x,"wit","M54 55L30 3Q23 8 26 17L45 60Z");
  lijn(x,"goud",7,"M47 56L37 69M53 56L63 69");lijn(x,"goud",7,"M29 69a12 13 0 1 0 .1 0M71 69a12 13 0 1 0 .1 0");vlak(x,"rood","M50 50a4 4 0 1 0 .1 0")},
 fohn(x){vlak(x,"rood","M30 14H62A20 20 0 0 1 62 54H30Z");vlak(x,"goud","M12 18L30 14V54L12 50Z");vlak(x,"wit","M62 24a10 10 0 1 0 .1 0");
  vlak(x,"goud","M50 54H70L64 88H50Z");vlak(x,"wit","M53 62h9v8h-9z");lijn(x,"wit",4,"M57 88Q57 97 72 96T90 88")},
 lak(x){vlak(x,"zwart","M40 4H60L63 44H37Z");vlak(x,"goud","M37 42H63V50H37Z");vlak(x,"rood","M32 50H68Q80 54 80 66V86Q80 96 70 96H30Q20 96 20 86V66Q20 54 32 50Z");vlak(x,"wit","M28 64H36V86H28Z")},
 wax(x){vlak(x,"wit","M20 46H80V84Q80 96 68 96H32Q20 96 20 84Z");vlak(x,"goud","M16 38H84V52H16Z");vlak(x,"rood","M20 64H80V80H20Z");
  lijn(x,"huid",9,"M56 36L76 6");vlak(x,"goud","M46 38Q50 22 62 24L66 38Z")},
 kam(x){vlak(x,"goud","M10 24H90V44H10Z");for(let i=0;i<8;i++)vlak(x,"goud",`M${10+i*10.7} 40h5.4v36h-5.4z`)}
};
class Wand{
 constructor(cv,grond,beeld,opt={}){Object.assign(this,{cv,x:cv.getContext("2d"),grond,beeld,opt,px:null});this.maat();new ResizeObserver(()=>this.maat()).observe(cv)}
 maat(){
  const b=this.cv.getBoundingClientRect();if(!b.width)return;
  const dpr=Math.min(devicePixelRatio||1,2);this.b=b.width;this.h=b.height;this.cv.width=b.width*dpr;this.cv.height=b.height*dpr;this.dpr=dpr;
  this.r=this.opt.hero?(b.width<700?10:14.5):Math.max(7.5,Math.min(b.width,b.height)/38);
  this.kol=Math.ceil(b.width/this.r/2)+2;this.rij=Math.ceil(b.height/this.r)+2;
  this.t=[];for(let j=this.rij-1;j>=-1;j--)for(let i=-1;i<this.kol;i++){const cx=i*2*this.r+(j&1?this.r:0),cy=j*this.r;this.t.push({cx,cy,v:(i*7+j*13+((i*j)&3)+99)&3,k:this.grond,n:null,s:0})}
  this.kleuren(this.beeld).forEach((k,i)=>this.t[i].k=k);this.teken();
 }
 kleuren(naam){
  const c=document.createElement("canvas"),w=c.width=Math.ceil(this.b),h=c.height=Math.ceil(this.h),x=c.getContext("2d",{willReadFrequently:true});
  let m,ox,oy;
  if(this.opt.hero){if(w<900){m=Math.min(300,w*.8);ox=(w-m)/2;oy=20}else{m=Math.min(h*.84,w*.5);ox=w-m-Math.max(10,(w-1340)/2);oy=(h-m)/2}}
  else{m=w>h*1.3?h*.94:Math.min(w*.8,(h-96)*.92);ox=w>h*1.3?w-m-w*.06:(w-m)/2;oy=w>h*1.3?h*.03:(h-88-m)/2}
  x.translate(ox,oy);x.scale(m/100,m/100);BEELD[naam](x);
  const d=x.getImageData(0,0,w,h).data;
  return this.t.map(t=>{const X=Math.round(t.cx),Y=Math.round(t.cy+this.r*.45);
   /* randpixels zijn een mengkleur: kijk dan naar de buren */
   for(const[a,b]of[[0,0],[0,2],[2,0],[-2,0],[0,-2],[0,4],[4,0],[-4,0]]){const px=X+a,py=Y+b;if(px<0||py<0||px>=w||py>=h)continue;const q=(py*w+px)*4;if(d[q+3]===0)return this.grond;const k=NAAM[d[q]<<16|d[q+1]<<8|d[q+2]];if(d[q+3]===255&&k)return k}
   return this.grond});
 }
 naar(naam){
  this.beeld=naam;const k=this.kleuren(naam),nu=performance.now();
  if(rustig){this.t.forEach((t,i)=>t.k=k[i]);return this.teken()}
  this.t.forEach((t,i)=>{if(k[i]!==t.k||(i%17===0)){t.n=k[i];t.s=nu+(t.cx+t.cy*.6)*.75+Math.random()*120}});this.loop();
 }
 golf(){if(rustig)return;const nu=performance.now();this.t.forEach(t=>{if(!t.n){t.n=t.k;t.s=nu+(t.cx+t.cy)*.8}});this.loop()}
 loop(){if(this.raf)return;const f=()=>{this.raf=0;if(this.teken())this.raf=requestAnimationFrame(f)};this.raf=requestAnimationFrame(f)}
 teken(){
  const{x,r,dpr}=this,nu=performance.now(),D=380;let bezig=false;
  x.setTransform(dpr,0,0,dpr,0,0);x.fillStyle="#0e0806";x.fillRect(0,0,this.b,this.h);
  const R=Math.round(r*dpr);
  for(const t of this.t){let sy=1,k=t.k;
   if(t.n){const p=(nu-t.s)/D;if(p>=1){t.k=k=t.n;t.n=null}else{bezig=true;if(p>0){sy=Math.max(.04,Math.abs(Math.cos(p*Math.PI)));if(p>.5)k=t.n}}}
   x.drawImage(tegel(k,t.v,R),t.cx-r,t.cy-r+r*2*(1-sy)*.5,r*2,r*2*sy)}
  if(this.opt.hero){
   const g=this.b<900?x.createLinearGradient(0,250,0,370):x.createLinearGradient(0,0,this.b*.62,0);
   if(this.b<900){g.addColorStop(0,"rgba(38,20,15,0)");g.addColorStop(1,"rgba(38,20,15,.93)")}else{g.addColorStop(0,"rgba(38,20,15,.9)");g.addColorStop(.6,"rgba(38,20,15,.72)");g.addColorStop(1,"rgba(38,20,15,0)")}
   x.fillStyle=g;x.fillRect(0,0,this.b,this.h)}
  if(this.px){const g=x.createRadialGradient(this.px[0],this.px[1],0,this.px[0],this.px[1],280);g.addColorStop(0,"rgba(255,214,140,.34)");g.addColorStop(1,"rgba(255,214,140,0)");x.globalCompositeOperation="lighter";x.fillStyle=g;x.fillRect(0,0,this.b,this.h);x.globalCompositeOperation="source-over"}
  return bezig;
 }
}
const wand=new Wand($("wall"),"noot","schaar",{hero:true}),reeks=["schaar","fohn","lak","kam"];let nr=0,loopt=!rustig,zicht=true;
const hero=document.querySelector(".hero");
hero.onpointermove=e=>{if(e.pointerType==="touch")return;const b=hero.getBoundingClientRect();wand.px=[e.clientX-b.left,e.clientY-b.top];wand.loop()};
hero.onpointerleave=()=>{wand.px=null;wand.loop()};
new IntersectionObserver(e=>zicht=e[0].isIntersecting).observe(hero);
setInterval(()=>{if(loopt&&zicht&&!document.hidden)wand.naar(reeks[nr=(nr+1)%reeks.length])},5000);
if(rustig)$("pause").hidden=true;
$("pause").onclick=()=>{loopt=!loopt;$("pause").textContent=loopt?"Stop beweging":"Start beweging"};

/* ==== PANELEN ==== */
const PANEEL=[["Heren","rood","schaar"],["Dames","blauw","fohn"],["Nagels","wit","lak"],["Ontharing","noot","wax"]];

PANEEL.forEach(([naam,grond,beeld])=>{
 const b=document.createElement("button");b.type="button";b.className="panel";
 const v=Math.min(...DIENSTEN[naam].map(d=>d[1]));
 b.innerHTML=`<canvas aria-hidden="true"></canvas><span><b>${naam}</b>${DIENSTEN[naam].length} behandelingen, vanaf ${eur(v)}</span>`;
 $("panels").append(b);const w=new Wand(b.firstChild,grond,beeld);
 b.onpointerenter=()=>w.golf();b.onclick=()=>{tab=naam;lijst();$("prijzen").scrollIntoView()};
});

/* ==== FADE ==== */
const kies={hoogte:"Midden",top:"Middel",kleur:"Zwart"};
const OPTIES={hoogte:["Geen","Laag","Midden","Hoog"],top:["Kort","Middel","Lang"],kleur:["Zwart","Bruin","Blond"]};
const HAAR={Zwart:[[22,16,15],[48,37,33]],Bruin:[[58,32,18],[116,70,42]],Blond:[[140,98,48],[222,180,112]]};
for(const k in OPTIES){$("f-"+k).innerHTML=OPTIES[k].map(o=>`<label><input type="radio" name="${k}" value="${o}" ${kies[k]===o?"checked":""}><span>${k==="kleur"?`<i style="background:rgb(${HAAR[o][1]})"></i>`:""}${o}</span></label>`).join("");
 $("f-"+k).onchange=e=>{kies[k]=e.target.value;$("f-ok").textContent="";hoofd()}}
function hoofd(){
 const x=$("head").getContext("2d");x.setTransform(2,0,0,2,0,0);x.clearRect(0,0,520,580);
 let q=11;const R=()=>(q=q*16807%2147483647)/2147483647;
 const P=s=>new Path2D(s);
 // nek
 let g=x.createLinearGradient(170,0,350,0);g.addColorStop(0,"#9a6448");g.addColorStop(.3,"#cf9672");g.addColorStop(.62,"#d8a27e");g.addColorStop(1,"#94603f");
 x.fillStyle=g;x.fill(P("M186 330C188 400 184 430 150 462L260 520L370 462C336 430 332 400 334 330Z"));
 x.strokeStyle="rgba(110,62,40,.35)";x.lineWidth=3;x.stroke(P("M240 408C238 430 236 445 230 458M280 408C282 430 284 445 290 458"));
 // oren
 for(const s of[1,-1]){x.save();x.translate(260,0);x.scale(s,1);g=x.createLinearGradient(118,0,152,0);g.addColorStop(0,"#a96d4e");g.addColorStop(1,"#d79b77");x.fillStyle=g;
  x.fill(P("M116 236C126 214 150 214 151 238C152 262 142 280 134 296C128 308 116 306 114 292Z"));x.strokeStyle="rgba(100,52,32,.55)";x.lineWidth=2.5;x.stroke(P("M122 240C130 228 142 230 141 244C140 262 134 274 127 288"));x.restore()}
 // schedel
 const schedel=P("M260 62C176 62 134 122 136 206C138 268 150 322 184 356C206 376 314 376 336 356C370 322 382 268 384 206C386 122 344 62 260 62Z");
 g=x.createRadialGradient(236,220,30,260,230,190);g.addColorStop(0,"#dda883");g.addColorStop(.65,"#c98f6b");g.addColorStop(1,"#8f5a3e");x.fillStyle=g;x.fill(schedel);
 // haar
 const start={Geen:392,Laag:352,Midden:312,Hoog:262}[kies.hoogte],bereik={Geen:14,Laag:62,Midden:92,Hoog:112}[kies.hoogte],lang={Kort:9,Middel:20,Lang:40}[kies.top],[a,b]=HAAR[kies.kleur];
 const half=y=>{const t=(y-62)/310;return t<.46?124*Math.sqrt(Math.max(0,1-((.46-t)/.46)**2)):124-52*((t-.46)/.54)**2.1};
 // schaduwlaag onder het haar
 x.save();x.clip(schedel);g=x.createLinearGradient(0,start,0,start-bereik);g.addColorStop(0,`rgba(${a},0)`);g.addColorStop(.35,`rgba(${a},.22)`);g.addColorStop(.7,`rgba(${a},.68)`);g.addColorStop(1,`rgba(${a},.96)`);x.fillStyle=g;x.fillRect(100,40,320,start-40);x.restore();
 x.lineCap="round";const n=15000;
 for(let i=0;i<n;i++){const u=i/n,y=374-u*312,w=half(y),px=(R()*2-1);const X=260+px*w,f=Math.min(1,Math.max(0,(start+16*px*px*(kies.hoogte==="Geen"?0:-1)-y)/bereik));
  if(f<=0||R()>f*1.5+.12)continue;
  const boven=Math.min(1,Math.max(0,(206-y)/110)),L=2+f*7+boven*boven*lang*(.7+R()*.5);
  // haar loopt weg van de kruin (268,128)
  let dx=X-268,dy=y-128;const l=Math.hypot(dx,dy)||1;dx/=l;dy/=l;const dr=.75*Math.exp(-l/70),ux=dx-dy*dr,uy=dy+dx*dr+.35;
  const up=boven*(y<120?1:.25),ex=X+ux*L,ey=y+uy*L*(1-up)-up*L*.55;
  const licht=Math.max(0,1-Math.hypot((X-222)/95,(y-128)/60)),m=Math.min(1,R()*.55+licht*.75);
  x.strokeStyle=`rgba(${a.map((v,j)=>Math.round(v+(b[j]-v)*m+licht*26*R()))},${.3+f*.62})`;x.lineWidth=.8+f*1.1;
  x.beginPath();x.moveTo(X,y);x.quadraticCurveTo(X+ux*L*.5,y+uy*L*.35-up*L*.4,ex,ey);x.stroke()}
 // kapmantel
 g=x.createLinearGradient(0,430,0,580);g.addColorStop(0,"#a32638");g.addColorStop(1,"#6d1320");x.fillStyle=g;x.fill(P("M166 436C120 462 40 470 6 580H514C480 470 400 462 354 436C322 466 198 466 166 436Z"));
 x.strokeStyle="rgba(50,5,12,.4)";x.lineWidth=4;for(const s of["M150 470C130 510 116 540 110 580","M206 476C196 516 192 546 192 580","M314 476C324 516 328 546 328 580","M370 470C390 510 404 540 410 580"])x.stroke(P(s));
 x.strokeStyle="#f1f4f3";x.lineWidth=13;x.stroke(P("M170 434C200 468 320 468 350 434"));
}
hoofd();
let wens="";
$("f-add").onclick=()=>{
 wens=`${kies.hoogte==="Geen"?"geen fade":"fade "+kies.hoogte.toLowerCase()}, bovenkant ${kies.top.toLowerCase()}`;
 if(![...gekozen.keys()].some(k=>k==="Heren0"||k==="Heren2"))gekozen.set("Heren0",{n:"Heren: knippen",p:DIENSTEN.Heren[0][1]});
 lijst();som();$("f-ok").textContent="Toegevoegd: knippen met "+wens+"."};

/* ==== PRIJZEN EN AFSPRAAK ==== */
const gekozen=new Map();let tab="Heren";
function lijst(){
 $("tabs").innerHTML=Object.keys(DIENSTEN).map(k=>`<button type="button" role="tab" aria-selected="${k===tab}">${k}</button>`).join("");
 $("list").setAttribute("aria-label",tab);
 $("list").innerHTML=DIENSTEN[tab].map(([n,p],i)=>`<label class="row"><input type="checkbox" data-i="${i}" ${gekozen.has(tab+i)?"checked":""}><span>${n}</span><b>${eur(p)}</b></label>`).join("");
}
$("tabs").onclick=e=>{const b=e.target.closest("button");if(!b)return;tab=b.textContent;lijst();$("tabs").querySelector("[aria-selected=true]").focus()};
$("list").onchange=e=>{const i=+e.target.dataset.i,[n,p]=DIENSTEN[tab][i];e.target.checked?gekozen.set(tab+i,{n:`${tab}: ${n[0].toLowerCase()+n.slice(1)}`,p}):gekozen.delete(tab+i);som()};
const totaal=()=>[...gekozen.values()].reduce((a,x)=>a+x.p,0);
function som(){
 const v=[...gekozen.values()];
 $("sum").innerHTML=(v.length?`<ul>${v.map(x=>`<li><span>${x.n}</span><span>${eur(x.p)}</span></li>`).join("")}</ul><div class="total"><span>Totaal</span><span>${eur(totaal())}</span></div>`:`<p class="empty">Kies eerst een behandeling uit de lijst.</p>`)+(wens?`<div class="wens">Kapsel: ${wens}<br><button type="button" id="wens-weg">Haal kapsel weg</button></div>`:"");
 if(wens)$("wens-weg").onclick=()=>{wens="";$("f-ok").textContent="";som()};
 $("bar").classList.toggle("on",v.length>0);$("barsum").textContent=v.length+" gekozen, "+eur(totaal());$("err").hidden=true;
}
const nl=()=>{const o={};new Intl.DateTimeFormat("en-GB",{timeZone:"Europe/Amsterdam",year:"numeric",month:"2-digit",day:"2-digit",hour:"2-digit",minute:"2-digit",hourCycle:"h23"}).formatToParts(new Date()).forEach(x=>o[x.type]=+x.value);return o};
const t=nl(),vandaag=new Date(Date.UTC(t.year,t.month-1,t.day)),uur=t.hour+t.minute/60,isOpen=uur>=OPEN&&uur<DICHT;
$("status").textContent=isOpen?"Volgens de vaste openingstijden zijn we nu open, tot 21:00.":"Volgens de vaste openingstijden zijn we nu dicht. We zijn open van 9:00 tot 21:00.";
const start=uur<DICHT-1?0:1;
$("dag").innerHTML=Array.from({length:14},(_,k)=>{const d=new Date(+vandaag+(k+start)*864e5);return `<option value="${k+start}">${d.toLocaleDateString("nl-NL",{weekday:"short",day:"numeric",month:"short",timeZone:"UTC"})}</option>`}).join("");
function tijden(){const nu=$("dag").value==="0";let h="";for(let m=OPEN*60;m<=DICHT*60-30;m+=30)if(!nu||m>uur*60+15)h+=`<option>${Math.floor(m/60)}:${String(m%60).padStart(2,"0")}</option>`;$("tijd").innerHTML=h}
$("dag").onchange=tijden;tijden();
$("ticket").onsubmit=e=>{e.preventDefault();
 const naam=$("naam").value.trim(),f=!gekozen.size?"Kies eerst een behandeling uit de lijst.":!naam?"Vul je naam in.":"";
 $("err").textContent=f;$("err").hidden=!f;if(f){if(gekozen.size)$("naam").focus();return}
 const msg=`Hoi, ik wil graag een afspraak in Beverwijk.\n\n${[...gekozen.values()].map(x=>`- ${x.n} (${eur(x.p)})`).join("\n")}\nTotaal: ${eur(totaal())}${wens?`\nKapsel: ${wens}`:""}\n\nWanneer: ${$("dag").selectedOptions[0].text} om ${$("tijd").value}\nNaam: ${naam}`;
 window.open(`https://wa.me/${WHATSAPP}?text=${encodeURIComponent(msg)}`,"_blank","noopener")};

/* ==== STRAAT: de etalage is verlicht als de zaak open is ==== */
(()=>{
 const L=isOpen,ruit=L?"url(#licht)":"#1d2733",glas=L?"#ffd98f":"#27323f";
 const huis=(x,b,h,k,top)=>{let s=`<rect x="${x}" y="${460-h}" width="${b}" height="${h}" fill="${k}"/>`;
  s+=top==="trap"?`<path d="M${x} ${460-h}h${b}v-20h-${b*.17}v-22h-${b*.17}v-22h-${b*.32}v22h-${b*.17}v22h-${b*.17}z" fill="${k}"/>`:top==="punt"?`<path d="M${x-6} ${460-h}L${x+b/2} ${460-h-74}L${x+b+6} ${460-h}z" fill="#10151e"/>`:`<rect x="${x-5}" y="${452-h}" width="${b+10}" height="12" fill="#e7dfd2"/>`;
  const n=Math.floor(b/62);for(let j=0;j<Math.floor((h-150)/86);j++)for(let i=0;i<n;i++){const wx=x+(b-n*62)/2+i*62+13,wy=460-h+26+j*86,aan=(x*3+i*5+j*7)%4===0;s+=`<rect x="${wx-4}" y="${wy-4}" width="44" height="62" fill="#e7dfd2"/><rect x="${wx}" y="${wy}" width="36" height="54" fill="${aan?"#e9b660":"#1b2430"}"/><path d="M${wx+18} ${wy}v54M${wx} ${wy+18}h36" stroke="#e7dfd2" stroke-width="3"/>`}
  return s};
 const pui=(x,b,k)=>`<rect x="${x+10}" y="352" width="${b-20}" height="108" fill="#1a222d"/><path d="M${x+4} 352h${b-8}l10 26h-${b+12}z" fill="${k}"/><path d="M${x+b*.6} 380v80" stroke="#39434f" stroke-width="5"/>`;
 const stoel=x=>`<g transform="translate(${x} 0)" fill="${L?"#3a1a14":"#131a23"}"><rect x="-17" y="378" width="34" height="42" rx="7"/><rect x="-9" y="366" width="18" height="12" rx="4"/><rect x="-23" y="414" width="46" height="11" rx="5"/><rect x="-3" y="424" width="6" height="22"/><rect x="-15" y="444" width="30" height="6" rx="3"/></g><circle cx="${x}" cy="350" r="17" fill="${L?"#fff3d6":"#303c49"}" stroke="#c8923a" stroke-width="3"/>`;
 $("street").innerHTML=`<svg viewBox="0 0 1440 560" preserveAspectRatio="xMidYMax slice" role="img" aria-label="Tekening van de Breestraat met de kapsalon in het midden">
 <defs><linearGradient id="licht" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ffe9b5"/><stop offset="1" stop-color="#e8a94a"/></linearGradient>
 <radialGradient id="gloed"><stop offset="0" stop-color="#ffcf7a" stop-opacity=".5"/><stop offset="1" stop-color="#ffcf7a" stop-opacity="0"/></radialGradient>
 <pattern id="steen" width="24" height="12" patternUnits="userSpaceOnUse"><path d="M0 0h24M0 6h24M6 0v6M18 6v6" stroke="#000" stroke-opacity=".2" stroke-width="1"/></pattern>
 <pattern id="paal" width="20" height="26" patternUnits="userSpaceOnUse" patternTransform="skewY(-28)"><rect width="20" height="26" fill="#f1f4f3"/><rect width="20" height="9" fill="#b3233a"/><rect y="13" width="20" height="8" fill="#3d5f8f"/></pattern></defs>
 <circle cx="1190" cy="62" r="30" fill="#f4e7c4"/>
 ${huis(-30,210,300,"#54332b")}${pui(-30,210,"#5f7a86")}${huis(180,170,350,"#6d6a5f","trap")}${pui(180,170,"#7c5a24")}${huis(350,150,280,"#7b4030","punt")}${pui(350,150,"#40594c")}
 ${huis(940,160,330,"#5b5f68")}${pui(940,160,"#8a5a2b")}${huis(1100,190,290,"#6b3a2d","trap")}${pui(1100,190,"#4c6274")}${huis(1290,190,340,"#4b3a35")}${pui(1290,190,"#7d2a35")}
 ${huis(500,440,390,"#8b4835","plat")}<rect x="500" y="70" width="440" height="390" fill="url(#steen)"/>
 <rect x="500" y="262" width="440" height="58" fill="#0f0b0a"/><text x="720" y="304" text-anchor="middle" font-family="Limelight,serif" font-size="38" fill="${L?"#ffd98f":"#d9ab55"}">Kapsalon A-Klasse</text>
 <rect x="508" y="320" width="424" height="140" fill="#17110f"/>
 <rect x="520" y="328" width="238" height="124" fill="${ruit}"/>${stoel(572)}${stoel(640)}${stoel(708)}<path d="M600 328v124M680 328v124" stroke="#17110f" stroke-width="0"/>
 <rect x="852" y="328" width="68" height="124" fill="${ruit}"/>
 <rect x="770" y="328" width="70" height="132" fill="${glas}" stroke="#17110f" stroke-width="8"/><rect x="826" y="388" width="5" height="26" fill="#17110f"/>
 <rect x="782" y="350" width="42" height="24" rx="3" fill="${L?"#2f6b45":"#8a1c2a"}"/><text x="803" y="367" text-anchor="middle" font-family="Archivo,Arial" font-weight="700" font-size="13" fill="#fff">${L?"Open":"Dicht"}</text>
 ${L?'<ellipse cx="720" cy="430" rx="420" ry="190" fill="url(#gloed)"/>':""}
 <rect x="478" y="322" width="16" height="7" rx="3" fill="#d9ab55"/><rect x="476" y="329" width="20" height="78" fill="url(#paal)"/><rect x="476" y="407" width="20" height="8" rx="3" fill="#d9ab55"/>
 <rect x="0" y="460" width="1440" height="100" fill="#2b303a"/><path d="M0 460h1440" stroke="#4b525f" stroke-width="6"/><path d="M0 506h1440" stroke="#1c2029" stroke-width="4"/>
 <path d="M772 460h66l36 100h-138z" fill="#8a1c2a"/><path d="M780 460l-30 100M830 460l30 100" stroke="#d9ab55" stroke-width="3"/></svg>`;
})();
lijst();som();
