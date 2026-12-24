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

lijst();som();
