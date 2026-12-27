// Pakistan Guide Community — MVP (offline, local only).
// Citizens share good works, thoughts, video links and improvement ideas.
// Posts abhi sirf isi phone par save hoti hain (localStorage). Koi backend nahi,
// koi data bahir nahi jata. Next phase: alag free Supabase project (COMMUNITY.md).
(function(){
"use strict";
const $=id=>document.getElementById(id);
const esc=s=>String(s==null?"":s).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const T={
 en:{title:"🤝 Community — United Citizens",sub:"Share your good work, a good thought, a helpful video link, or an idea to improve Pakistan. Like others, learn from others. All citizens, one family.",
  local:"📱 MVP: posts save only on this phone right now. Online community (everyone sees everyone) is the next phase — free and safe, with moderation.",
  name:"Your name (optional)",city:"City / area",cat:"Category",text:"Write your good work / thought / idea…",video:"Video link (optional) — YouTube / Facebook / TikTok / Instagram",
  post:"📤 Post karen",posted:"Post ho gayi ✅ Sirf is phone par save hai.",all:"All",like:"Like",share:"Share",del:"Delete",report:"Report",
  rules:"🛡️ Community rules — sab ke liye",empty:"Is category me abhi koi post nahi. Pehli post aap karen!",
  sample:"Example",own:"Your post",copied:"Copied ✅ Share karen.",reported:"Report note ho gayi. Ye post aap ko nahi dikhegi.",
  badLink:"Video link sahi nahi. YouTube/Facebook/TikTok/Instagram ka link den, ya khali choren.",
  badText:"Post me CNIC, mobile number ya ghalat lafz hai. Wo hata kar phir post karen.",
  short:"Thora aur likhen (kam se kam 10 harf)."},
 ur:{title:"🤝 Community — United Citizens",sub:"Apna acha kaam, achi soch, madad wali video link, ya Pakistan behtar karne ka idea share karen. Dusron ko like karen, dusron se seekhen. Sab shehri, ek khandan.",
  local:"📱 MVP: posts abhi sirf isi phone par save hoti hain. Online community (sab sab ko dekhen) agla phase hai — muft aur mehfooz, moderation ke saath.",
  name:"Aap ka naam (optional)",city:"Sheher / ilaqa",cat:"Category",text:"Apna acha kaam / soch / idea likhen…",video:"Video link (optional) — YouTube / Facebook / TikTok / Instagram",
  post:"📤 Post karen",posted:"Post ho gayi ✅ Sirf is phone par save hai.",all:"Sab",like:"Like",share:"Share",del:"Delete",report:"Report",
  rules:"🛡️ Community rules — sab ke liye",empty:"Is category me abhi koi post nahi. Pehli post aap karen!",
  sample:"Example",own:"Aap ki post",copied:"Copy ho gaya ✅ Share karen.",reported:"Report note ho gayi. Ye post aap ko nahi dikhegi.",
  badLink:"Video link sahi nahi. YouTube/Facebook/TikTok/Instagram ka link den, ya khali choren.",
  badText:"Post me CNIC, mobile number ya ghalat lafz hai. Wo hata kar phir post karen.",
  short:"Thora aur likhen (kam se kam 10 harf)."},
 us:{title:"🤝 کمیونٹی — متحد شہری",sub:"اپنا اچھا کام، اچھی سوچ، مدد والی ویڈیو لنک، یا پاکستان بہتر کرنے کا خیال شیئر کریں۔ سب شہری، ایک خاندان۔",
  local:"📱 ابھی پوسٹس صرف اسی فون پر محفوظ ہوتی ہیں۔ آن لائن کمیونٹی اگلا مرحلہ ہے۔",
  name:"آپ کا نام (اختیاری)",city:"شہر / علاقہ",cat:"قسم",text:"اپنا اچھا کام / سوچ / خیال لکھیں…",video:"ویڈیو لنک (اختیاری)",
  post:"📤 پوسٹ کریں",posted:"پوسٹ ہو گئی ✅",all:"سب",like:"پسند",share:"شیئر",del:"حذف",report:"رپورٹ",
  rules:"🛡️ کمیونٹی اصول",empty:"اس قسم میں ابھی کوئی پوسٹ نہیں۔",
  sample:"مثال",own:"آپ کی پوسٹ",copied:"کاپی ہو گیا ✅",reported:"رپورٹ نوٹ ہو گئی۔",
  badLink:"ویڈیو لنک درست نہیں۔",badText:"پوسٹ میں شناختی کارڈ، موبائل نمبر یا غلط لفظ ہے۔",short:"تھوڑا اور لکھیں۔"},
 ps:{title:"🤝 ټولنه — یو موټی وګړي",sub:"خپل ښه کار، ښه فکر، د مرستې ویډیو لینک، یا د پاکستان د ښه کولو نظر شریک کړئ۔",
  local:"📱 اوس پوسټونه یوازې په دې ټیلیفون کې ساتل کېږي۔",
  name:"ستاسو نوم (اختیاري)",city:"ښار / سیمه",cat:"ډول",text:"خپل ښه کار / فکر / نظر ولیکئ…",video:"ویډیو لینک (اختیاري)",
  post:"📤 پوسټ کړئ",posted:"پوسټ شو ✅",all:"ټول",like:"خوښ",share:"شریک",del:"ړنګول",report:"راپور",
  rules:"🛡️ د ټولنې اصول",empty:"په دې ډول کې پوسټ نشته۔",
  sample:"بېلګه",own:"ستاسو پوسټ",copied:"کاپي شو ✅",reported:"راپور ثبت شو۔",
  badLink:"ویډیو لینک سم نه دی۔",badText:"په پوسټ کې CNIC یا موبایل شمېره شته۔",short:"لږ نور ولیکئ۔"},
 sd:{title:"🤝 ڪميونٽي — متحد شهري",sub:"پنهنجو سٺو ڪم، سٺي سوچ، مدد واري وڊيو لنڪ، يا پاڪستان بهتر ڪرڻ جو خيال شيئر ڪريو۔",
  local:"📱 هاڻي پوسٽون صرف هن فون تي محفوظ ٿين ٿيون۔",
  name:"توهان جو نالو (اختياري)",city:"شهر / علائقو",cat:"قسم",text:"پنهنجو سٺو ڪم / سوچ / خيال لکو…",video:"وڊيو لنڪ (اختياري)",
  post:"📤 پوسٽ ڪريو",posted:"پوسٽ ٿي وئي ✅",all:"سڀ",like:"پسند",share:"شيئر",del:"ختم",report:"رپورٽ",
  rules:"🛡️ ڪميونٽي اصول",empty:"هن قسم ۾ ڪا پوسٽ ناهي۔",
  sample:"مثال",own:"توهان جي پوسٽ",copied:"ڪاپي ٿي ويو ✅",reported:"رپورٽ نوٽ ٿي وئي۔",
  badLink:"وڊيو لنڪ صحيح ناهي۔",badText:"پوسٽ ۾ CNIC يا موبائل نمبر آهي۔",short:"ٿورو وڌيڪ لکو۔"},
 pa:{title:"🤝 کمیونٹی — رل مل کے شہری",sub:"اپنا چنگا کم، چنگی سوچ، مدد والی ویڈیو لنک، یا پاکستان بہتر کرن دا خیال شیئر کرو۔",
  local:"📱 ہن پوسٹاں صرف اسے فون تے محفوظ ہوندیاں نیں۔",
  name:"تہاڈا ناں (اختیاری)",city:"شہر / علاقہ",cat:"قسم",text:"اپنا چنگا کم / سوچ / خیال لکھو…",video:"ویڈیو لنک (اختیاری)",
  post:"📤 پوسٹ کرو",posted:"پوسٹ ہو گئی ✅",all:"سارے",like:"پسند",share:"شیئر",del:"حذف",report:"رپورٹ",
  rules:"🛡️ کمیونٹی اصول",empty:"اس قسم وچ کوئی پوسٹ نئیں۔",
  sample:"مثال",own:"تہاڈی پوسٹ",copied:"کاپی ہو گیا ✅",reported:"رپورٹ نوٹ ہو گئی۔",
  badLink:"ویڈیو لنک ٹھیک نئیں۔",badText:"پوسٹ وچ CNIC یا موبائل نمبر اے۔",short:"تھوڑا ہور لکھو۔"}
};
const CATS=[
 ["good","💚 Good Work"],["help","🤲 Help / Madad"],["thought","💭 Thought / Soch"],
 ["video","🎬 Video"],["idea","💡 Improvement Idea"],["clean","🧹 Cleanliness"],
 ["safety","🛡️ Safety"],["education","📚 Education"]];
const RULES=[
 "✅ Sirf acha kaam, achi soch, madad aur behtari ka idea. Sab zabanen welcome — English, Urdu, Pashto, Sindhi, Punjabi, sab apne hain.",
 "🚫 Gali, nafrat, firqa-wari, siyasat par larai — nahi. Ikhtilaf izzat se.",
 "🚫 Kisi ka CNIC, mobile number, ghar ka pata — kabhi nahi. Aurat/bachay ki tasveer bina ijazat nahi.",
 "🚫 Betting, fraud, qarz app, jhooti khabar, paisay mangna — nahi. Aisi post report karen.",
 "🎬 Video link sirf apna ya ijazat wala. Asli betting app ki video/link kabhi nahi (free promotion ho jati hai).",
 "👮 Next phase (online) me har post pehle moderation se guzregi, phir sab ko dikhegi. Report button har post par hoga."];
const SEED=[
 {id:"seed1",cat:"good",name:"Example — Ahmed",city:"Peshawar",likes:128,sample:1,
  text:"Aaj hamari gali ke 10 larkon ne mil kar naali aur road saaf ki. Sirf 1 ghanta laga. Aap bhi apni gali se shuru karen — safai aadha iman hai. 🧹"},
 {id:"seed2",cat:"help",name:"Example — Fatima",city:"Lahore",likes:96,sample:1,
  text:"Barish me ek buzurg ko road cross karwaya aur rickshaw tak chora. Choti madad, bari dua. Buzurgon ka ehtram hamari pehchan hai. 🤲"},
 {id:"seed3",cat:"thought",name:"Example — Bilal",city:"Karachi",likes:84,sample:1,
  text:"Great country great citizens se banta hai. Signal par rukna, queue me khara hona, kachra dustbin me — ye choti aadatein hi Pakistan ko bara banayengi. 🇵🇰"},
 {id:"seed4",cat:"idea",name:"Example — Ayesha",city:"Islamabad",likes:73,sample:1,
  text:"Improvement idea: har mohallay me ek 'Acha Shehri Board' ho jahan log achay kaam likhen. Bachay dekh kar seekhenge. School assembly me haftay me ek dafa ye parha jaye. 💡"},
 {id:"seed5",cat:"safety",name:"Example — Usman",city:"Multan",likes:61,sample:1,
  text:"Aaj ek fraud call aayi, OTP manga. Maine OTP nahi diya, call band ki, ghar walon ko bhi bataya. Yaad rakhen: bank kabhi OTP nahi mangta. 🛡️"},
 {id:"seed6",cat:"education",name:"Example — Zainab",city:"Quetta",likes:58,sample:1,
  text:"Main roz shaam mohallay ke 5 bachon ko muft parhati hun. Ilm bantne se barhta hai. Aap bhi ek bachay ko parha den. 📚"}];
function L(){try{return typeof lang!=="undefined"&&T[lang]?lang:"en"}catch(e){return "en"}}
function load(k,d){try{const v=JSON.parse(localStorage.getItem(k));return v==null?d:v}catch(e){return d}}
function save(k,v){try{localStorage.setItem(k,JSON.stringify(v))}catch(e){}}
let filter="all";
function posts(){return load("pg-community-posts",[]).concat(SEED)}
function liked(){return load("pg-community-likes",{})}
function reported(){return load("pg-community-reports",{})}
function catLabel(c){const f=CATS.find(x=>x[0]===c);return f?f[1]:c}
function videoOk(u){
 if(!u)return true;
 try{const h=new URL(u).hostname.replace(/^www\.|^m\./,"");
  return ["youtube.com","youtu.be","facebook.com","fb.watch","tiktok.com","instagram.com","vimeo.com"].includes(h);
 }catch(e){return false}}
function textBad(s){
 return /\b\d{5}-\d{7}-\d\b/.test(s)||/\b03\d{2}[- ]?\d{7}\b/.test(s)||
  /\b(betting|casino|jua)\b.*(link|app|join|win)/i.test(s);
}
function render(){
 const t=T[L()],box=$("communityFeed");if(!box)return;
 const lk=liked(),rp=reported();
 const list=posts().filter(p=>!rp[p.id]&&(filter==="all"||p.cat===filter));
 box.innerHTML=list.length?list.map(p=>{
  const on=!!lk[p.id],count=(p.likes||0)+(on?1:0);
  return `<article class="card commCard">
   <p class="commMeta"><b>${esc(p.name||"Citizen")}</b>${p.city?" · "+esc(p.city):""}
    <span class="commCat">${esc(catLabel(p.cat))}</span>${p.sample?` <span class="commTag">${esc(t.sample)}</span>`:""}${p.own?` <span class="commTag">${esc(t.own)}</span>`:""}</p>
   <p>${esc(p.text)}</p>
   ${p.video?`<p><a href="${esc(p.video)}" target="_blank" rel="noopener noreferrer">🎬 Video dekhen</a></p>`:""}
   <div class="commBtns">
    <button type="button" class="chip commLike${on?" on":""}" data-like="${esc(p.id)}" aria-pressed="${on}">${on?"❤️":"🤍"} ${esc(t.like)} · ${count}</button>
    <button type="button" class="chip" data-share="${esc(p.id)}">📤 ${esc(t.share)}</button>
    ${p.own?`<button type="button" class="chip" data-del="${esc(p.id)}">🗑 ${esc(t.del)}</button>`
          :`<button type="button" class="chip" data-report="${esc(p.id)}">🚩 ${esc(t.report)}</button>`}
   </div></article>`}).join("")
  :`<p class="muted">${esc(t.empty)}</p>`;
 box.querySelectorAll("[data-like]").forEach(b=>b.onclick=()=>{
  const m=liked();m[b.dataset.like]=!m[b.dataset.like];if(!m[b.dataset.like])delete m[b.dataset.like];
  save("pg-community-likes",m);render();});
 box.querySelectorAll("[data-del]").forEach(b=>b.onclick=()=>{
  save("pg-community-posts",load("pg-community-posts",[]).filter(p=>p.id!==b.dataset.del));render();});
 box.querySelectorAll("[data-report]").forEach(b=>b.onclick=()=>{
  const m=reported();m[b.dataset.report]=1;save("pg-community-reports",m);
  const msg=$("commMsg");if(msg)msg.textContent=t.reported;render();});
 box.querySelectorAll("[data-share]").forEach(b=>b.onclick=async()=>{
  const p=posts().find(x=>x.id===b.dataset.share);if(!p)return;
  const txt=p.text+(p.video?"\n"+p.video:"")+"\n— Pakistan Guide Community\nhttps://pakistan-guide-app.vercel.app/#community";
  try{if(navigator.share){await navigator.share({title:"Pakistan Guide Community",text:txt});return}}catch(e){}
  try{await navigator.clipboard.writeText(txt);const msg=$("commMsg");if(msg)msg.textContent=t.copied}catch(e){}
 });
}
function build(){
 if($("communitySection"))return;
 const t=T[L()];
 const s=document.createElement("section");s.id="communitySection";
 s.setAttribute("aria-labelledby","commTitle");
 s.innerHTML=`
  <h3 id="commTitle">${esc(t.title)}</h3>
  <p class="muted" id="commSub">${esc(t.sub)}</p>
  <p class="note" id="commLocal">${esc(t.local)}</p>
  <div class="card commForm">
   <label>${esc(t.name)}<input id="commName" maxlength="40" autocomplete="name"></label>
   <label>${esc(t.city)}<input id="commCity" maxlength="40"></label>
   <label>${esc(t.cat)}<select id="commCat">${CATS.map(([v,l])=>`<option value="${v}">${esc(l)}</option>`).join("")}</select></label>
   <label>${esc(t.text)}<textarea id="commText" rows="4" maxlength="600"></textarea></label>
   <label>${esc(t.video)}<input id="commVideo" type="url" inputmode="url" placeholder="https://youtube.com/…"></label>
   <button id="commPost" class="choice" type="button">${esc(t.post)}</button>
   <p class="muted" id="commMsg" aria-live="polite"></p>
  </div>
  <div class="chips" id="commFilters" role="group" aria-label="Categories"></div>
  <div id="communityFeed" class="grid commGrid"></div>
  <div class="card"><h4>${esc(t.rules)}</h4>
   ${RULES.map(r=>`<p>${esc(r)}</p>`).join("")}</div>`;
 const main=$("main");if(main)main.appendChild(s);
 const drawFilters=()=>{
  const tt=T[L()];
  $("commFilters").innerHTML=[["all","🌍 "+tt.all]].concat(CATS).map(([v,l])=>
   `<button type="button" class="chip${filter===v?" on":""}" data-f="${v}" aria-pressed="${filter===v}">${esc(l)}</button>`).join("");
  $("commFilters").querySelectorAll("[data-f]").forEach(b=>b.onclick=()=>{filter=b.dataset.f;drawFilters();render()});
 };
 drawFilters();
 $("commPost").onclick=()=>{
  const tt=T[L()],msg=$("commMsg");
  const text=$("commText").value.trim(),video=$("commVideo").value.trim();
  if(text.length<10){msg.textContent=tt.short;return}
  if(textBad(text)){msg.textContent=tt.badText;return}
  if(!videoOk(video)){msg.textContent=tt.badLink;return}
  const mine=load("pg-community-posts",[]);
  mine.unshift({id:"u"+Date.now(),own:1,likes:0,
   name:$("commName").value.trim()||"Citizen",city:$("commCity").value.trim(),
   cat:$("commCat").value,text,video:video||""});
  save("pg-community-posts",mine.slice(0,100));
  $("commText").value="";$("commVideo").value="";
  filter="all";drawFilters();render();msg.textContent=tt.posted;
 };
 render();
 const lb=$("langSelect");
 if(lb)lb.addEventListener("change",()=>setTimeout(()=>{
  const tt=T[L()];
  const set=(id,v)=>{const e=$(id);if(e)e.textContent=v};
  set("commTitle",tt.title);set("commSub",tt.sub);set("commLocal",tt.local);
  drawFilters();render();
 },0));
}
if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",build);else build();
})();
