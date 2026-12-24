/* ==== PRIJZEN EN GEGEVENS: hier aanpassen ==== */
const DIENSTEN={
Heren:[["Knippen",25],["Baard",15],["Haar en baard",35],["Kinderen tot 12 jaar",17.5],["Haar verven",30],["Haar en baard verven",50],["Gehele gezicht wax",10],["Gezichtsreiniging",65]],
Dames:[["Knippen",35],["Wassen en knippen",35],["Wassen, knippen en föhnen",45],["Styling of krullen",26],["Aanzet of uitgroei verven",40],["Hele haar verven",65],["Halve of deel highlights",60],["Volledige highlights",100],["Balayage deel",120],["Balayage volledig",160]],
Nagels:[["Manicure",20],["Manicure en gellak",35],["Gellak kleur",25],["Pedicure handen",20],["Pedicure voeten",35],["Pedicure en gellak",55],["Pedicure en manicure met permanente nagellak",45],["Nieuwe kunstnagels",5],["Nagelreparatie",3],["Gellak verwijderen",10],["Kunstnagels volledig verwijderen",15]],
Ontharing:[["Wenkbrauwen",15],["Volledig gezicht en wenkbrauwen",30],["Bovenlip",5],["Kin",5],["Oksels",10],["Halve arm",7.5],["Volledige armen",15],["Armen en handen",20],["Volledige buik",15],["Onderbuik",10],["Volledige rug",10],["Onderrug",10],["Onderbenen",15],["Bovenbenen",15],["Bikinilijn",22.5],["Volledige benen en bikinilijn",32]]};
const OPEN=9,DICHT=21,WHATSAPP="31657775000";

const $=i=>document.getElementById(i),eur=n=>"€\u00a0"+n.toFixed(2).replace(".",",");

/* ==== FOTO'S: vervang de ids hieronder door eigen foto's zodra die er zijn ==== */
const foto=(id,w,h,extra="")=>`https://images.unsplash.com/photo-${id}?auto=format&fit=crop&q=75&w=${w}&h=${h}${extra}`;
const zoom=(x,y,z)=>`&crop=focalpoint&fp-x=${x}&fp-y=${y}&fp-z=${z}`;

const PANEEL=[
 ["Heren","1599011176306-4a96f1516d4d",900,1200,"",""],
 ["Dames","1629397685944-7073f5589754",1300,620,"",""],
 ["Nagels","1618606679166-7f313aa5b26f",700,620,zoom(.52,.42,1.25),""],
 ["Ontharing","1519415387722-a1c3bbef716c",700,620,"",""]];
PANEEL.forEach(([naam,id,w,h,extra])=>{
 const b=document.createElement("button");b.type="button";b.className="panel";
 const v=Math.min(...DIENSTEN[naam].map(d=>d[1]));
 b.innerHTML=`<img src="${foto(id,w,h,extra)}" alt="" loading="lazy"><span><b>${naam}</b>${DIENSTEN[naam].length} behandelingen, vanaf ${eur(v)}</span>`;
 $("panels").append(b);b.onclick=()=>{tab=naam;lijst();$("prijzen").scrollIntoView()};
});

/* ==== KAPSELS: naam, foto, uitsnede, soort, nummer in de prijslijst (0 = eerste) ==== */
const KAPSELS=[
 ["Zijscheiding met fade en baard","1635273051937-a0ddef9573b6",zoom(.77,.61,2.1),"Heren",2],
 ["Kuif met hoge fade","1598524374912-6b0b0bab43dd",zoom(.66,.66,1.9),"Heren",0],
 ["Kort met skin fade","1589985494639-69e60c82cab2",zoom(.58,.44,1.6),"Heren",0],
 ["Naar achteren met lage fade","1672642150228-3fcd5826ec26",zoom(.42,.4,1.15),"Heren",0],
 ["Strakke bob","1779350676620-fde279b1d023",zoom(.42,.62,1.05),"Dames",0],
 ["Lang en steil","1711274094763-ff442e4719ef",zoom(.42,.35,1.1),"Dames",0],
 ["Lange krullen","1701978224283-65a54a3d01fc",zoom(.48,.68,1.7),"Dames",3],
 ["Slag met de krultang","1560869713-7d0a29430803",zoom(.62,.54,1.35),"Dames",3]];
let look=0,wens="",eigen=null;
$("looks").innerHTML=["Heren","Dames"].map(g=>`<fieldset><legend>${g}</legend><div class="thumbs">${KAPSELS.map((k,i)=>k[3]===g?`<label><input type="radio" name="kapsel" value="${i}" ${i===0?"checked":""}><img src="${foto(k[1],300,360,k[2])}" alt="" loading="lazy"><span>${k[0]}</span></label>`:"").join("")}</div></fieldset>`).join("");
function toon(){const[n,id,z,g,d]=KAPSELS[look],[dn,p]=DIENSTEN[g][d];
 $("look-img").src=foto(id,1000,1200,z);$("look-img").alt="Voorbeeld: "+n.toLowerCase();
 $("look-naam").textContent=n;$("look-prijs").textContent=`${dn}, ${eur(p)}`}
$("looks").onchange=e=>{look=+e.target.value;$("look-ok").textContent="";toon()};
toon();
$("look-add").onclick=()=>{const[n,,,g,d]=KAPSELS[look],k=g+d,[dn,p]=DIENSTEN[g][d];
 if(eigen&&eigen!==k)gekozen.delete(eigen);
 if(!gekozen.has(k)){gekozen.set(k,{n:`${g}: ${dn[0].toLowerCase()+dn.slice(1)}`,p});eigen=k}
 wens=n;tab=g;lijst();som();$("look-ok").textContent=`Toegevoegd: ${n.toLowerCase()}, ${eur(p)}.`};

/* ==== PRIJZEN EN AFSPRAAK ==== */
const gekozen=new Map();let tab="Heren";
function lijst(){
 $("tabs").innerHTML=Object.keys(DIENSTEN).map(k=>`<button type="button" role="tab" aria-selected="${k===tab}">${k}</button>`).join("");
 $("list").setAttribute("aria-label",tab);
 $("list").innerHTML=DIENSTEN[tab].map(([n,p],i)=>`<label class="row"><input type="checkbox" data-i="${i}" ${gekozen.has(tab+i)?"checked":""}><span>${n}</span><b>${eur(p)}</b><i class="kies" aria-hidden="true"></i></label>`).join("");
}
$("tabs").onclick=e=>{const b=e.target.closest("button");if(!b)return;tab=b.textContent;lijst();$("tabs").querySelector("[aria-selected=true]").focus()};
$("list").onchange=e=>{const i=+e.target.dataset.i,[n,p]=DIENSTEN[tab][i];e.target.checked?gekozen.set(tab+i,{n:`${tab}: ${n[0].toLowerCase()+n.slice(1)}`,p}):gekozen.delete(tab+i);som()};
const totaal=()=>[...gekozen.values()].reduce((a,x)=>a+x.p,0);
function som(){
 const v=[...gekozen.values()];
 $("sum").innerHTML=(v.length?`<ul>${v.map(x=>`<li><span>${x.n}</span><span>${eur(x.p)}</span></li>`).join("")}</ul><div class="total"><span>Totaal</span><span>${eur(totaal())}</span></div>`:`<p class="empty">Kies eerst een behandeling uit de lijst.</p>`)+(wens?`<div class="wens">Kapsel: ${wens}<br><button type="button" id="wens-weg">Haal kapsel weg</button></div>`:"");
 if(wens)$("wens-weg").onclick=()=>{wens="";$("look-ok").textContent="";som()};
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
