// Pakistan Guide — tab navigation. Sections ko alag pages/views me rakhta hai,
// taake ek lambi page par sab dhundna na pare. Sab offline, koi data bahir nahi.
(function(){
"use strict";
const $=id=>document.getElementById(id);
const VIEWS=["home","scenario","guide","shikayat","community","mera","more"];
const LABELS={
 ur:{home:"Home",scenario:"Scenario",guide:"Guide",shikayat:"Shikayat",community:"Community",mera:"Mera Pakistan",more:"Aur",back:"← Wapas",quick:"Kahan jana hai? Chunen",
  tiles:[["scenario","🚔","Abhi masla hai","Check post, giraftari, blackmail — step by step"],["guide","📖","Guide parhen","FIR, CNIC, passport, bijli — 35 guides"],["shikayat","✍️","Shikayat likhen","Darkhwast khud ban jayegi"],["community","🤝","Community","Acha kaam, soch, video, idea share karen"],["mera","🇵🇰","Mera Pakistan","Tourism, mashhoor log, overseas"],["more","⭐","Aur cheezen","Acha Shehri training, blog, haqooq"]]},
 us:{home:"ہوم",scenario:"صورتحال",guide:"رہنما",shikayat:"شکایت",community:"کمیونٹی",mera:"میرا پاکستان",more:"مزید",back:"واپس →",quick:"کہاں جانا ہے؟ چنیں",
  tiles:[["scenario","🚔","ابھی مسئلہ ہے","چیک پوسٹ، گرفتاری، بلیک میل — قدم بہ قدم"],["guide","📖","رہنما پڑھیں","ایف آئی آر، شناختی کارڈ، پاسپورٹ، بجلی"],["shikayat","✍️","شکایت لکھیں","درخواست خود بن جائے گی"],["community","🤝","کمیونٹی","اچھا کام، سوچ، ویڈیو، خیال شیئر کریں"],["mera","🇵🇰","میرا پاکستان","سیاحت، مشہور لوگ، اوورسیز"],["more","⭐","مزید چیزیں","اچھا شہری تربیت، بلاگ، حقوق"]]},
 en:{home:"Home",scenario:"Scenario",guide:"Guides",shikayat:"Complaint",community:"Community",mera:"My Pakistan",more:"More",back:"← Back",quick:"Where do you want to go?",
  tiles:[["scenario","🚔","Problem right now","Check post, arrest, blackmail — step by step"],["guide","📖","Read a guide","FIR, CNIC, passport, electricity — 35 guides"],["shikayat","✍️","Write complaint","Application written for you"],["community","🤝","Community","Share good work, thoughts, videos, ideas"],["mera","🇵🇰","My Pakistan","Tourism, famous people, overseas"],["more","⭐","More","Good Citizen training, blog, rights"]]},
 ps:{home:"کور",scenario:"حالت",guide:"لارښود",shikayat:"شکایت",community:"ټولنه",mera:"زما پاکستان",more:"نور",back:"شاته →",quick:"چېرته ځئ؟ وټاکئ",
  tiles:[["scenario","🚔","اوس ستونزه لرئ","چیک پوسټ، نیول، بلیک میل — ګام په ګام"],["guide","📖","لارښود ولولئ","FIR, CNIC, پاسپورټ، برېښنا"],["shikayat","✍️","شکایت ولیکئ","درخواست پخپله جوړېږي"],["community","🤝","ټولنه","ښه کار، فکر، ویډیو شریک کړئ"],["mera","🇵🇰","زما پاکستان","ګرځندوی، مشهور خلک، بهر مېشتي"],["more","⭐","نور شیان","ښه وګړی روزنه، بلاګ، حقونه"]]},
 sd:{home:"گهر",scenario:"صورتحال",guide:"رهنما",shikayat:"شڪايت",community:"ڪميونٽي",mera:"منهنجو پاڪستان",more:"وڌيڪ",back:"واپس →",quick:"ڪٿي وڃڻو آهي؟ چونڊيو",
  tiles:[["scenario","🚔","هاڻي مسئلو آهي","چيڪ پوسٽ، گرفتاري، بليڪ ميل — قدم قدم"],["guide","📖","رهنما پڙهو","FIR, CNIC, پاسپورٽ، بجلي"],["shikayat","✍️","شڪايت لکو","درخواست پاڻ ٺهي ويندي"],["community","🤝","ڪميونٽي","سٺو ڪم، سوچ، وڊيو شيئر ڪريو"],["mera","🇵🇰","منهنجو پاڪستان","سياحت، مشهور ماڻهو، اوورسيز"],["more","⭐","وڌيڪ شيون","سٺو شهري تربيت، بلاگ، حق"]]},
 pa:{home:"گھر",scenario:"صورتحال",guide:"رہنما",shikayat:"شکایت",community:"کمیونٹی",mera:"میرا پاکستان",more:"ہور",back:"واپس →",quick:"کتھے جانا اے؟ چنو",
  tiles:[["scenario","🚔","ہن مسئلہ اے","چیک پوسٹ، گرفتاری، بلیک میل — قدم قدم"],["guide","📖","رہنما پڑھو","FIR, CNIC, پاسپورٹ، بجلی"],["shikayat","✍️","شکایت لکھو","درخواست آپ بن جائے گی"],["community","🤝","کمیونٹی","چنگا کم، سوچ، ویڈیو شیئر کرو"],["mera","🇵🇰","میرا پاکستان","سیاحت، مشہور لوک، اوورسیز"],["more","⭐","ہور چیزاں","چنگا شہری تربیت، بلاگ، حق"]]}
};
const ICONS={home:"🏠",scenario:"🚔",guide:"📖",shikayat:"✍️",community:"🤝",mera:"🇵🇰",more:"⭐"};
const SUB={
 en:[["heroes","🦸 Heroes"],["islam","🕌 Islamic Teachings"],["tourism","🏔 Tourism & Overseas"],["famous","⭐ Famous"],["business","🏭 Business"],["ach","🏆 Achievements"],["visitors","🌍 Visitors"]],
 ur:[["heroes","🦸 Heroes"],["islam","🕌 Islamic Teachings"],["tourism","🏔 Tourism & Overseas"],["famous","⭐ Mashhoor"],["business","🏭 Business"],["ach","🏆 Kamyabiyan"],["visitors","🌍 Musafir"]],
 us:[["heroes","🦸 ہیروز"],["islam","🕌 اسلامی تعلیمات"],["tourism","🏔 سیاحت و اوورسیز"],["famous","⭐ مشہور"],["business","🏭 کاروبار"],["ach","🏆 کامیابیاں"],["visitors","🌍 مسافر"]],
 ps:[["heroes","🦸 اتلان"],["islam","🕌 اسلامي ښوونې"],["tourism","🏔 ګرځندوی"],["famous","⭐ مشهور"],["business","🏭 کاروبار"],["ach","🏆 بریاوې"],["visitors","🌍 مسافر"]],
 sd:[["heroes","🦸 هيرو"],["islam","🕌 اسلامي تعليمات"],["tourism","🏔 سياحت"],["famous","⭐ مشهور"],["business","🏭 ڪاروبار"],["ach","🏆 ڪاميابيون"],["visitors","🌍 مسافر"]],
 pa:[["heroes","🦸 ہیرو"],["islam","🕌 اسلامی تعلیمات"],["tourism","🏔 سیاحت"],["famous","⭐ مشہور"],["business","🏭 کاروبار"],["ach","🏆 کامیابیاں"],["visitors","🌍 مسافر"]]
};
let subCurrent="heroes";
function L(){try{return typeof lang!=="undefined"&&LABELS[lang]?lang:"en"}catch(e){return "en"}}
let current="home";

function sectionOf(id){const el=$(id);return el?el.closest("section"):null}
function build(){
 const main=$("main");if(!main||$("view-home"))return;
 // Search ko header ke neeche prominent sticky bar me le jayen
 const search=$("search");
 if(search){
  const bar=document.createElement("div");bar.className="searchBar";bar.id="searchBar";
  const wrap=document.createElement("div");wrap.className="searchWrap";
  const icon=document.createElement("span");icon.className="searchIcon";icon.setAttribute("aria-hidden","true");icon.textContent="🔍";
  wrap.appendChild(icon);wrap.appendChild(search);bar.appendChild(wrap);
  document.querySelector("header").after(bar);
  search.addEventListener("input",()=>{if(search.value.trim()&&current!=="guide")goView("guide",{keepFocus:true,replace:true})});
 }
 // Views banayen
 const views={};
 VIEWS.forEach(v=>{
  const d=document.createElement("div");d.className="view";d.id="view-"+v;d.hidden=v!=="home";
  d.setAttribute("role","tabpanel");d.setAttribute("aria-label",LABELS[L()][v]);
  main.appendChild(d);views[v]=d;
 });
 const move=(view,el)=>{if(el)views[view].appendChild(el)};
 // Home: hero, tasveer, mulk updates, emergency
 move("home",document.querySelector(".hero"));
 move("home",$("quick60Section"));
 move("home",$("bettingSection"));
 move("home",sectionOf("pictoTitle"));
 move("home",$("mulkSection"));
 move("home",sectionOf("emgTitle"));
 // Scenario
 move("scenario",sectionOf("scenTitle"));move("scenario",$("scenarioDetail"));
 // Guide (categories bhi yahin)
 const guideSec=sectionOf("guidesTitle");
 move("guide",guideSec);move("guide",$("detail"));
 const cats=$("cats");if(cats&&guideSec)guideSec.insertBefore(cats,$("guides"));
 // Community
 move("community",$("communitySection"));
 // Shikayat + sign
 move("shikayat",sectionOf("compTitle"));move("shikayat",sectionOf("signTitle"));
 // Mera Pakistan — sub-tabs, lambi scroll nahi: ek waqt me ek hissa
 const meraPanels={heroes:$("heroesSection"),islam:$("islamSection"),tourism:sectionOf("meraTitle"),famous:sectionOf("famousTitle"),
  business:$("bizSection"),ach:$("achSection"),visitors:$("leadSection")};
 const subBar=document.createElement("div");subBar.id="meraSubBar";subBar.className="subBar";
 subBar.setAttribute("role","tablist");subBar.setAttribute("aria-label","My Pakistan");
 views.mera.appendChild(subBar);
 Object.entries(meraPanels).forEach(([k,el])=>{
  if(!el)return;const p=document.createElement("div");p.className="subPanel";p.id="sub-"+k;
  p.hidden=k!==subCurrent;views.mera.appendChild(p);p.appendChild(el);
 });
 window.goSub=function(k){subCurrent=k;
  document.querySelectorAll(".subPanel").forEach(p=>p.hidden=p.id!=="sub-"+k);
  renderSub();window.scrollTo({top:0,behavior:"auto"});};
 // More: acha shehri training, blog, haqooq, idaray, disclaimer
 move("more",$("shehriSection"));move("more",$("signsSection"));
 move("more",sectionOf("blogTitle"));move("more",$("blogDetail"));
 move("more",sectionOf("rightsTitle"));move("more",sectionOf("instTitle"));
 move("more",document.querySelector(".note"));
 // Jo section reh gaya ho (naya content) wo More me, taake gum na ho
 [...main.querySelectorAll(":scope > section")].forEach(s=>views.more.appendChild(s));

 // Home quick tiles
 const quick=document.createElement("section");quick.id="quickNav";quick.setAttribute("aria-labelledby","quickTitle");
 views.home.insertBefore(quick,views.home.children[1]||null);

 // Bottom / top navigation
 const nav=document.createElement("nav");nav.id="tabNav";nav.setAttribute("aria-label","Pakistan Guide");
 nav.innerHTML=VIEWS.map(v=>`<button type="button" class="tabBtn" data-view="${v}" aria-selected="${v==="home"}"><span class="tabIcon" aria-hidden="true">${ICONS[v]}</span><span class="tabLabel"></span></button>`).join("");
 document.body.appendChild(nav);
 nav.querySelectorAll(".tabBtn").forEach(b=>b.onclick=()=>goView(b.dataset.view));

 // Back button header me
 const back=document.createElement("button");back.id="navBack";back.type="button";back.hidden=true;
 back.onclick=()=>{if(history.length>1)history.back();else goView("home")};
 document.querySelector("header").prepend(back);

 renderNav();
 // Detail khule to list chupayen, sirf detail dikhe
 [["detail","guide"],["scenarioDetail","scenario"],["blogDetail","more"]].forEach(([id])=>{
  const el=$(id);if(!el)return;
  new MutationObserver(()=>document.body.classList.toggle("detail-open-"+id,!el.hidden))
   .observe(el,{attributes:true,attributeFilter:["hidden"]});
 });
 // Guide/scenario kahin se bhi khule, sahi view par le jayen
 if(typeof window.show==="function"){const o=window.show;window.show=id=>{goView("guide",{replace:current==="guide"});o(id)}}
 if(typeof window.startScenario==="function"){const o=window.startScenario;window.startScenario=id=>{goView("scenario",{replace:current==="scenario"});o(id)}}
 // Zaban badle to nav labels bhi
 const lb=$("langSelect");if(lb)lb.addEventListener("change",()=>setTimeout(renderNav,0));
 // Hash se shuru karen (link share / refresh)
 const h=(location.hash||"").replace("#","");
 if(VIEWS.includes(h)&&h!=="home")goView(h,{replace:true});
 window.addEventListener("popstate",()=>{
  const v=(location.hash||"").replace("#","");
  goView(VIEWS.includes(v)?v:"home",{replace:true,noHash:true});
 });
}
function renderSub(){
 const bar=$("meraSubBar");if(!bar)return;
 bar.innerHTML=(SUB[L()]||SUB.en).map(([k,label])=>
  `<button type="button" role="tab" class="subBtn${k===subCurrent?" active":""}" data-sub="${k}" aria-selected="${k===subCurrent}">${label}</button>`).join("");
 bar.querySelectorAll("[data-sub]").forEach(b=>b.onclick=()=>window.goSub(b.dataset.sub));
}
function renderNav(){
 renderSub();
 const t=LABELS[L()];
 document.querySelectorAll(".tabBtn").forEach(b=>{
  b.querySelector(".tabLabel").textContent=t[b.dataset.view];
  b.setAttribute("aria-label",t[b.dataset.view]);
 });
 const back=$("navBack");if(back)back.textContent=t.back;
 const q=$("quickNav");
 if(q)q.innerHTML=`<h3 id="quickTitle">${t.quick}</h3><div class="grid quickGrid">`+
  t.tiles.map(([v,icon,title,sub])=>`<button type="button" class="card quickCard" data-go="${v}"><span aria-hidden="true">${icon}</span><b>${title}</b><p>${sub}</p></button>`).join("")+"</div>",
  q.querySelectorAll("[data-go]").forEach(b=>b.onclick=()=>goView(b.dataset.go));
}
function goView(v,opts){
 opts=opts||{};if(!VIEWS.includes(v))v="home";
 current=v;
 VIEWS.forEach(x=>{const el=$("view-"+x);if(el)el.hidden=x!==v});
 document.querySelectorAll(".tabBtn").forEach(b=>{
  const on=b.dataset.view===v;b.classList.toggle("active",on);b.setAttribute("aria-selected",on);
 });
 const back=$("navBack");if(back)back.hidden=v==="home";
 if(!opts.noHash){
  const url="#"+v;
  if(opts.replace)history.replaceState({view:v},"",url);
  else if(location.hash!==url)history.pushState({view:v},"",url);
 }
 if(!opts.keepFocus)window.scrollTo({top:0,behavior:"instant" in window?"instant":"auto"});
 const view=$("view-"+v);
 if(view&&!opts.keepFocus){const h=view.querySelector("h2,h3");if(h){h.setAttribute("tabindex","-1");h.focus({preventScroll:true})}}
}
window.goView=goView;
if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",build);else build();
})();
