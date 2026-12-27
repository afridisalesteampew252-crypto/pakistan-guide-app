// Pakistan Guide app logic. Languages: ur = Roman Urdu, us = Urdu script (RTL), en = English.
let lang=localStorage.getItem("pg-lang")||"ur", cat="All";
if(!["ur","us","en"].includes(lang))lang="ur";
const $=id=>document.getElementById(id);
const T={
ur:{tag:"Aam aadmi rehnuma — offline bhi chalta hai",hero:"Masla kya hai?",heroT:"Neeche apna masla chunen. Haq, documents, kahan jana hai aur mana kare to agla step — sab easy words me.",guides:"Guides",rights:"Constitution — Bunyadi Haqooq",inst:"Sarkari Idaray",emg:"Emergency Numbers",all:"Sab",where:"Kahan jayen",right:"Aap ka haq",docs:"Documents",steps:"Step by step",refused:"Mana kare / rishwat mange to",back:"← Wapas",btn:"اردو",scenT:"Abhi masla hai? Scenario chunen",scenX:"Surat-e-haal chunen, app step by step batayegi kya kehna hai, kya karna hai, aap ka haq aur agla step. Offline bhi chalta hai.",search:"Search: FIR, CNIC, bijli, passport…",noRes:"Koi guide nahi mili. Doosra lafz likh kar dekhen.",sit:"Surat-e-haal",now:"Abhi kya karen",sayThis:"Ye kahen",fines:"Challan / fees (takreeban)",policeR:"Police / officer ka haq",choose:"Ab kya hua? Chunen",restart:"↻ Dobara shuru karen",step:"Step",disc:"Disclaimer: Ye app sirf aam maloomat aur rehnumai ke liye hai, qanooni mashwara (legal advice) nahi. Fees aur rules badal sakte hain — hamesha official office / website se confirm karen. Mushkil case me wakeel se mashwara karen.",privacy:"Privacy Policy",foot:"Pakistan Guide • Offline-first • Koi data collect nahi hota",skip:"Seedha content par jayen"},
us:{tag:"عام آدمی رہنما — آف لائن بھی چلتا ہے",hero:"مسئلہ کیا ہے؟",heroT:"نیچے اپنا مسئلہ چنیں۔ حق، دستاویزات، کہاں جانا ہے اور انکار ہو تو اگلا قدم — سب آسان الفاظ میں۔",guides:"رہنما کتابچے",rights:"آئین — بنیادی حقوق",inst:"سرکاری ادارے",emg:"ایمرجنسی نمبر",all:"سب",where:"کہاں جائیں",right:"آپ کا حق",docs:"دستاویزات",steps:"قدم بہ قدم",refused:"انکار کرے / رشوت مانگے تو",back:"واپس →",btn:"English",scenT:"ابھی مسئلہ ہے؟ صورتحال چنیں",scenX:"صورتحال چنیں، ایپ قدم بہ قدم بتائے گی کیا کہنا ہے، کیا کرنا ہے، آپ کا حق اور اگلا قدم۔ آف لائن بھی چلتا ہے۔",search:"تلاش: ایف آئی آر، شناختی کارڈ، بجلی، پاسپورٹ…",noRes:"کوئی رہنما نہیں ملا۔ دوسرا لفظ لکھ کر دیکھیں۔",sit:"صورتحال",now:"ابھی کیا کریں",sayThis:"یہ کہیں",fines:"چالان / فیس (تقریباً)",policeR:"پولیس / افسر کا حق",choose:"اب کیا ہوا؟ چنیں",restart:"↻ دوبارہ شروع کریں",step:"قدم",disc:"نوٹ: یہ ایپ صرف عام معلومات اور رہنمائی کے لیے ہے، قانونی مشورہ نہیں۔ فیس اور قوانین بدل سکتے ہیں — ہمیشہ سرکاری دفتر / ویب سائٹ سے تصدیق کریں۔ مشکل کیس میں وکیل سے مشورہ کریں۔",privacy:"پرائیویسی پالیسی",foot:"پاکستان گائیڈ • آف لائن • کوئی ڈیٹا اکٹھا نہیں ہوتا",skip:"براہ راست مواد پر جائیں",bodyNote:"تفصیل آسان رومن اردو میں ہے تاکہ ہر کوئی پڑھ سکے۔"},
en:{tag:"Common-man guide — works offline too",hero:"What is your problem?",heroT:"Pick your problem below. Your right, documents, where to go, and next step if refused — in easy words.",guides:"Guides",rights:"Constitution — Fundamental Rights",inst:"Government Institutions",emg:"Emergency Numbers",all:"All",where:"Where to go",right:"Your right",docs:"Documents",steps:"Step by step",refused:"If refused / bribe asked",back:"← Back",btn:"Roman Urdu",scenT:"Problem right now? Pick a scenario",scenX:"Pick your situation; the app tells you step by step what to say, what to do, your rights and the next step. Works offline.",search:"Search: FIR, CNIC, electricity, passport…",noRes:"No guide found. Try another word.",sit:"Situation",now:"Do this now",sayThis:"Say this",fines:"Challan / fees (approx.)",policeR:"Police / officer's right",choose:"What happened? Choose",restart:"↻ Start again",step:"Step",disc:"Disclaimer: This app is general information and guidance only, not legal advice. Fees and rules can change — always confirm at the official office / website. For a difficult case, consult a lawyer.",privacy:"Privacy Policy",foot:"Pakistan Guide • Offline-first • No data is collected",skip:"Skip to content"}};
// Urdu-script titles (body text stays easy Roman Urdu so everyone can read it)
const GUIDE_US={fir:"پولیس اسٹیشن میں ایف آئی آر درج کرانا",arrest:"پولیس روکے یا گرفتار کرے تو حقوق","cnic-new":"نیا شناختی کارڈ بنوانا (18 سال)","cnic-lost":"شناختی کارڈ گم ہو جائے تو",birth:"پیدائش کا سرٹیفکیٹ",death:"وفات کا سرٹیفکیٹ",passport:"پاسپورٹ بنوانا / تجدید",licence:"ڈرائیونگ لائسنس",challan:"ٹریفک چالان","vehicle-transfer":"گاڑی / موٹر سائیکل نام کرانا",bijli:"بجلی کا بل / میٹر کا مسئلہ",gas:"گیس کا بل / کنکشن",water:"پانی کا مسئلہ",hospital:"سرکاری ہسپتال میں علاج",sehat:"صحت کارڈ",court:"عدالت / مقدمہ","legal-aid":"مفت وکیل",fard:"زمین کا فرد / رجسٹری",qabza:"زمین پر قبضہ",rent:"کرایہ داری کے مسائل",labour:"تنخواہ / مزدور کے حقوق",pension:"پنشن / ای او بی آئی",bisp:"بینظیر انکم سپورٹ",school:"اسکول داخلہ / مفت تعلیم",hec:"ڈگری کی تصدیق (ایچ ای سی)","bank-fraud":"بینک فراڈ","sim-pta":"سم / موبائل بندش (پی ٹی اے)",cyber:"سائبر کرائم / آن لائن فراڈ",women:"عورت کا تحفظ",child:"بچے کا تحفظ",consumer:"صارف عدالت",ntn:"این ٹی این / ٹیکس",vote:"ووٹ کا اندراج",domicile:"ڈومیسائل",nikah:"نکاح / طلاق کے کاغذات"};
const SCEN_US={checkpost:"پولیس چیک پوسٹ پر روکا",arrest:"پولیس نے گرفتار کر لیا","no-licence":"موٹر سائیکل ہے، لائسنس نہیں","fir-refused":"ایف آئی آر لکھنے سے انکار",hospital:"ہسپتال ایمرجنسی",bijli:"بجلی کا بل زیادہ / کٹا ہوا",rishwat:"رشوت مانگی جا رہی ہے","drugs-checkpost":"چیک پوسٹ پر نشہ نکلا — علاج چاہیے","online-harassment":"آن لائن ہراسانی — نامعلوم شخص","data-leak":"ذاتی ڈیٹا لیک ہو گیا","blackmail-photos":"بلیک میل — ذاتی تصاویر / ویڈیو","blackmailer-relative":"بلیک میلر رشتہ دار نکلا","public-harassment":"عوامی ہراسانی — عورت / بچہ","unlicensed-pistol":"بغیر لائسنس پستول","murder-weapon":"پستول قتل کا ہتھیار نکلی","terror-incident":"دھماکا / دہشت گردی کا واقعہ","fraud-call":"فراڈ کال — بینک / انعام / او ٹی پی","bank-scam":"بینک / جاز کیش / ایزی پیسہ اسکیم","child-missing":"بچہ گم ہو گیا ہے","domestic-violence":"گھر میں مار پیٹ / تشدد","workplace-harassment":"دفتر / کام پر ہراسانی"};
function esc(s){return String(s).replace(/[&<>"]/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]))}
function guideTitle(g){return lang==="en"?g.en:lang==="us"?(GUIDE_US[g.id]||g.ur):g.ur}
function scenTitle(s){return lang==="us"?(SCEN_US[s.id]||s.title):s.title}
function render(){
 const t=T[lang];
 document.documentElement.lang=lang==="en"?"en":"ur";
 document.documentElement.dir=lang==="us"?"rtl":"ltr";
 $("tagline").textContent=t.tag;$("heroTitle").textContent=t.hero;$("heroText").textContent=t.heroT;
 $("guidesTitle").textContent=t.guides+" ("+GUIDES.length+")";$("rightsTitle").textContent=t.rights;
 $("instTitle").textContent=t.inst;$("emgTitle").textContent=t.emg;$("langBtn").textContent=t.btn;
 $("langBtn").setAttribute("aria-label","Language / زبان: "+t.btn);
 $("scenTitle").textContent=t.scenT;$("scenText").textContent=t.scenX;
 $("search").placeholder=t.search;$("search").setAttribute("aria-label",t.search);
 $("noResult").textContent=t.noRes;$("discText").textContent=t.disc;
 $("privacyLink").textContent=t.privacy;$("footText").textContent=t.foot;$("skipLink").textContent=t.skip;
 const cats=["All",...new Set(GUIDES.map(g=>g.cat))];
 $("cats").innerHTML=cats.map(c=>`<button class="chip ${c===cat?"active":""}" data-cat="${esc(c)}" aria-pressed="${c===cat}">${c==="All"?t.all:esc(c)}</button>`).join("");
 document.querySelectorAll("#cats .chip").forEach(b=>b.onclick=()=>{cat=b.dataset.cat;render()});
 const q=$("search").value.trim().toLowerCase();
 const list=GUIDES.filter(g=>(cat==="All"||g.cat===cat)&&(!q||(g.en+" "+g.ur+" "+g.cat+" "+(GUIDE_US[g.id]||"")).toLowerCase().includes(q)));
 $("noResult").hidden=list.length>0;
 $("guides").innerHTML=list.map(g=>`<button class="card" data-id="${g.id}"><span>${esc(g.cat)}</span><b>${esc(guideTitle(g))}</b><p>${esc(g.where)}</p></button>`).join("");
 document.querySelectorAll("#guides .card").forEach(b=>b.onclick=()=>show(b.dataset.id));
 $("scenarios").innerHTML=SCENARIOS.map(s=>`<button class="card scen" data-id="${s.id}"><span aria-hidden="true">${s.icon}</span><b>${esc(scenTitle(s))}</b><p>${esc(s.sub)}</p></button>`).join("");
 document.querySelectorAll("#scenarios .card").forEach(b=>b.onclick=()=>startScenario(b.dataset.id));
 $("rights").innerHTML=RIGHTS.map(r=>`<div class="row"><b>${esc(r.art)} — ${esc(r.en)}</b><p>${esc(r.ur)}</p></div>`).join("");
 $("institutions").innerHTML=INSTITUTIONS.map(i=>`<div class="row"><b>${esc(i.name)}</b> — ${esc(i.contact)}<p>${esc(i.ur)}</p></div>`).join("");
 $("emergency").innerHTML=EMERGENCY.map(e=>`<a class="card" href="tel:${e.num}" aria-label="${esc(e.label)} ${e.num}"><span>${esc(e.label)}</span><div class="num">${e.num}</div></a>`).join("");
 if(window.renderHelp)renderHelp();if(window.renderMera)renderMera();if(window.renderBlog)renderBlog();if(window.renderFamous)renderFamous();
}
function show(id){
 const g=GUIDES.find(x=>x.id===id),t=T[lang];if(!g)return;
 $("detail").hidden=false;
 $("detail").innerHTML=`<button class="back" id="backBtn">${t.back}</button> <button class="chip speakBtn" type="button" onclick="speakText(document.getElementById('detail').innerText)">🔊 Sunen</button>
 <h3 tabindex="-1" id="detailH">${esc(guideTitle(g))}</h3><p class="muted">${esc(lang==="en"?g.ur:g.en)}</p>
 ${t.bodyNote?`<p class="muted">${esc(t.bodyNote)}</p>`:""}
 <div class="where"><b>${t.where}:</b> ${esc(g.where)}</div>
 <h4>${t.right}</h4><p>${esc(g.right)}</p>
 <h4>${t.docs}</h4><ul>${g.docs.map(d=>`<li>${esc(d)}</li>`).join("")}</ul>
 <h4>${t.steps}</h4><ol>${g.steps.map(s=>`<li>${esc(s)}</li>`).join("")}</ol>
 <div class="refused"><b>${t.refused}:</b><p>${esc(g.refused)}</p></div>`;
 $("backBtn").onclick=()=>{$("detail").hidden=true;window.scrollTo({top:0,behavior:"smooth"})};
 $("detail").scrollIntoView({behavior:"smooth"});$("detailH").focus({preventScroll:true});
}
let scen=null,scenNode=null,scenStep=0;
function startScenario(id){scen=SCENARIOS.find(s=>s.id===id);if(!scen)return;scenNode=scen.start;scenStep=1;renderScenario()}
function renderScenario(){
 const n=scen.nodes[scenNode],t=T[lang];if(!n)return;
 const el=$("scenarioDetail");el.hidden=false;
 let h=`<button class="back" id="scenBack">${t.back}</button> <button class="chip speakBtn" type="button" onclick="speakText(document.getElementById('scenarioDetail').innerText)">🔊 Sunen</button>
 <h3 tabindex="-1" id="scenH"><span aria-hidden="true">${scen.icon}</span> ${esc(scenTitle(scen))}</h3><p class="muted">${t.step} ${scenStep}</p>
 ${t.bodyNote?`<p class="muted">${esc(t.bodyNote)}</p>`:""}
 <div class="where"><b>${t.sit}:</b> ${esc(n.say)}</div>
 <h4>${t.now}</h4><ul>${(n.do||[]).map(d=>`<li>${esc(d)}</li>`).join("")}</ul>`;
 if(n.sayThis)h+=`<div class="sayThis"><b>${t.sayThis}:</b><p>“${esc(n.sayThis)}”</p></div>`;
 if(scen.fines)h+=`<div class="refused"><b>${t.fines}:</b><ul>${scen.fines.map(f=>`<li>${esc(f)}</li>`).join("")}</ul></div>`;
 h+=`<h4>${t.right}</h4><ul>${scen.rights.map(r=>`<li>${esc(r)}</li>`).join("")}</ul>`;
 if(scen.policeRights)h+=`<h4>${t.policeR}</h4><ul>${scen.policeRights.map(r=>`<li>${esc(r)}</li>`).join("")}</ul>`;
 if(n.end)h+=`<button class="choice" id="scenRestart">${t.restart}</button>`;
 else h+=`<h4>${t.choose}</h4><div class="choices">${n.choices.map((c,i)=>`<button class="choice" data-i="${i}">${esc(c.label)} ${lang==="us"?"←":"→"}</button>`).join("")}</div>`;
 el.innerHTML=h;
 $("scenBack").onclick=()=>{el.hidden=true;window.scrollTo({top:0,behavior:"smooth"})};
 const rs=$("scenRestart");if(rs)rs.onclick=()=>startScenario(scen.id);
 el.querySelectorAll(".choice[data-i]").forEach(b=>b.onclick=()=>{scenNode=n.choices[+b.dataset.i].next;scenStep++;renderScenario()});
 el.scrollIntoView({behavior:"smooth"});$("scenH").focus({preventScroll:true});
}
$("search").addEventListener("input",render);
$("langBtn").onclick=()=>{lang=lang==="ur"?"us":lang==="us"?"en":"ur";localStorage.setItem("pg-lang",lang);$("detail").hidden=true;$("scenarioDetail").hidden=true;const bd=$("blogDetail");if(bd)bd.hidden=true;render()};
render();
if("serviceWorker" in navigator){navigator.serviceWorker.register("sw.js").catch(()=>{})}
