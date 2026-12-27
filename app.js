let lang=localStorage.getItem("pg-lang")||"ur", cat="All";
const $=id=>document.getElementById(id);
const T={ur:{tag:"Aam aadmi rehnuma — offline bhi chalta hai",hero:"Masla kya hai?",heroT:"Neeche apna masla chunen. Haq, documents, kahan jana hai aur mana kare to agla step — sab easy words me.",guides:"Guides",rights:"Constitution — Bunyadi Haqooq",inst:"Sarkari Idaray",emg:"Emergency Numbers",all:"Sab",where:"Kahan jayen",right:"Aap ka haq",docs:"Documents",steps:"Step by step",refused:"Mana kare / rishwat mange to",back:"← Wapas",btn:"English"},
en:{tag:"Common-man guide — works offline too",hero:"What is your problem?",heroT:"Pick your problem below. Your right, documents, where to go, and next step if refused — in easy words.",guides:"Guides",rights:"Constitution — Fundamental Rights",inst:"Government Institutions",emg:"Emergency Numbers",all:"All",where:"Where to go",right:"Your right",docs:"Documents",steps:"Step by step",refused:"If refused / bribe asked",back:"← Back",btn:"Roman Urdu"}};
function esc(s){return s.replace(/[&<>"]/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]))}
function render(){
 const t=T[lang];document.documentElement.lang=lang==="ur"?"ur":"en";
 $("tagline").textContent=t.tag;$("heroTitle").textContent=t.hero;$("heroText").textContent=t.heroT;
 $("guidesTitle").textContent=t.guides+" ("+GUIDES.length+")";$("rightsTitle").textContent=t.rights;
 $("instTitle").textContent=t.inst;$("emgTitle").textContent=t.emg;$("langBtn").textContent=t.btn;
 const cats=["All",...new Set(GUIDES.map(g=>g.cat))];
 $("cats").innerHTML=cats.map(c=>`<button class="chip ${c===cat?"active":""}" data-cat="${esc(c)}">${c==="All"?t.all:esc(c)}</button>`).join("");
 document.querySelectorAll(".chip").forEach(b=>b.onclick=()=>{cat=b.dataset.cat;render()});
 const q=$("search").value.trim().toLowerCase();
 const list=GUIDES.filter(g=>(cat==="All"||g.cat===cat)&&(!q||(g.en+" "+g.ur+" "+g.cat).toLowerCase().includes(q)));
 $("noResult").hidden=list.length>0;
 $("guides").innerHTML=list.map(g=>`<button class="card" data-id="${g.id}"><span>${esc(g.cat)}</span><b>${esc(lang==="ur"?g.ur:g.en)}</b><p>${esc(g.where)}</p></button>`).join("");
 document.querySelectorAll("#guides .card").forEach(b=>b.onclick=()=>show(b.dataset.id));
 $("scenarios").innerHTML=SCENARIOS.map(s=>`<button class="card scen" data-id="${s.id}"><span>${s.icon} Scenario</span><b>${esc(s.title)}</b><p>${esc(s.sub)}</p></button>`).join("");
 document.querySelectorAll("#scenarios .card").forEach(b=>b.onclick=()=>startScenario(b.dataset.id));
 $("rights").innerHTML=RIGHTS.map(r=>`<div class="row"><b>${esc(r.art)} — ${esc(r.en)}</b><p>${esc(r.ur)}</p></div>`).join("");
 $("institutions").innerHTML=INSTITUTIONS.map(i=>`<div class="row"><b>${esc(i.name)}</b> — ${esc(i.contact)}<p>${esc(i.ur)}</p></div>`).join("");
 $("emergency").innerHTML=EMERGENCY.map(e=>`<a class="card" href="tel:${e.num}"><span>${esc(e.label)}</span><div class="num">${e.num}</div></a>`).join("");
}
function show(id){
 const g=GUIDES.find(x=>x.id===id),t=T[lang];if(!g)return;
 $("detail").hidden=false;
 $("detail").innerHTML=`<button class="back" id="backBtn">${t.back}</button>
 <h3>${esc(lang==="ur"?g.ur:g.en)}</h3><p class="muted">${esc(lang==="ur"?g.en:g.ur)}</p>
 <div class="where"><b>${t.where}:</b> ${esc(g.where)}</div>
 <h4>${t.right}</h4><p>${esc(g.right)}</p>
 <h4>${t.docs}</h4><ul>${g.docs.map(d=>`<li>${esc(d)}</li>`).join("")}</ul>
 <h4>${t.steps}</h4><ol>${g.steps.map(s=>`<li>${esc(s)}</li>`).join("")}</ol>
 <div class="refused"><b>${t.refused}:</b><p>${esc(g.refused)}</p></div>`;
 $("backBtn").onclick=()=>{$("detail").hidden=true;window.scrollTo({top:0,behavior:"smooth"})};
 $("detail").scrollIntoView({behavior:"smooth"});
}
let scen=null,scenNode=null,scenStep=0;
function startScenario(id){scen=SCENARIOS.find(s=>s.id===id);if(!scen)return;scenNode=scen.start;scenStep=1;renderScenario()}
function renderScenario(){
 const n=scen.nodes[scenNode];if(!n)return;
 const el=$("scenarioDetail");el.hidden=false;
 let h=`<button class="back" id="scenBack">← Wapas</button>
 <h3>${scen.icon} ${esc(scen.title)}</h3><p class="muted">Step ${scenStep}</p>
 <div class="where"><b>Surat-e-haal:</b> ${esc(n.say)}</div>
 <h4>Abhi kya karen</h4><ul>${(n.do||[]).map(d=>`<li>${esc(d)}</li>`).join("")}</ul>`;
 if(n.sayThis)h+=`<div class="sayThis"><b>Ye kahen:</b><p>“${esc(n.sayThis)}”</p></div>`;
 if(scen.fines)h+=`<div class="refused"><b>Challan / fees (takreeban):</b><ul>${scen.fines.map(f=>`<li>${esc(f)}</li>`).join("")}</ul></div>`;
 h+=`<h4>Aap ka haq</h4><ul>${scen.rights.map(r=>`<li>${esc(r)}</li>`).join("")}</ul>`;
 if(scen.policeRights)h+=`<h4>Police / officer ka haq</h4><ul>${scen.policeRights.map(r=>`<li>${esc(r)}</li>`).join("")}</ul>`;
 if(n.end)h+=`<button class="choice" id="scenRestart">↻ Dobara shuru karen</button>`;
 else h+=`<h4>Ab kya hua? Chunen</h4><div class="choices">${n.choices.map((c,i)=>`<button class="choice" data-i="${i}">${esc(c.label)} →</button>`).join("")}</div>`;
 el.innerHTML=h;
 $("scenBack").onclick=()=>{el.hidden=true;window.scrollTo({top:0,behavior:"smooth"})};
 const rs=$("scenRestart");if(rs)rs.onclick=()=>startScenario(scen.id);
 el.querySelectorAll(".choice[data-i]").forEach(b=>b.onclick=()=>{scenNode=n.choices[+b.dataset.i].next;scenStep++;renderScenario()});
 el.scrollIntoView({behavior:"smooth"});
}
$("search").addEventListener("input",render);
$("langBtn").onclick=()=>{lang=lang==="ur"?"en":"ur";localStorage.setItem("pg-lang",lang);$("detail").hidden=true;render()};
render();
if("serviceWorker" in navigator){navigator.serviceWorker.register("sw.js").catch(()=>{})}
