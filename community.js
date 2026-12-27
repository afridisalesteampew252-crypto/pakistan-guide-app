// Pakistan Guide Community — citizens connect: good works, thoughts, videos, ideas.
// Citizens share good works, thoughts, video links and improvement ideas.
// Online mode: separate free Supabase project (community-config.js) — login/signup,
// profiles, posts (moderation first), likes, reports, admin queue. RLS in supabase/.
// If config is empty: honest local-only mode on this phone, nothing leaves device.
(function(){
"use strict";
const $=id=>document.getElementById(id);
const esc=s=>String(s==null?"":s).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const T={
 en:{title:"🤝 Community — United Citizens",sub:"Share your good work, a good thought, a helpful video link, or an idea to improve Pakistan. Like others, learn from others. All citizens, one family.",
  local:"📱 Local mode: posts save only on this phone. Online community code is ready — it turns on when the free Supabase project is connected.",
  name:"Your name (optional)",city:"City / area",cat:"Category",text:"Write your good work / thought / idea…",video:"Video link (optional) — YouTube / Facebook / TikTok / Instagram",
  post:"📤 Post karen",posted:"Post ho gayi ✅ Sirf is phone par save hai.",all:"All",like:"Like",share:"Share",del:"Delete",report:"Report",
  rules:"🛡️ Community rules — sab ke liye",empty:"Is category me abhi koi post nahi. Pehli post aap karen!",
  sample:"Example",own:"Your post",copied:"Copied ✅ Share karen.",reported:"Report note ho gayi. Ye post aap ko nahi dikhegi.",
  badLink:"Video link sahi nahi. YouTube/Facebook/TikTok/Instagram ka link den, ya khali choren.",
  badText:"Post me CNIC, mobile number ya ghalat lafz hai. Wo hata kar phir post karen.",
  short:"Thora aur likhen (kam se kam 10 harf)."},
 ur:{title:"🤝 Community — United Citizens",sub:"Apna acha kaam, achi soch, madad wali video link, ya Pakistan behtar karne ka idea share karen. Dusron ko like karen, dusron se seekhen. Sab shehri, ek khandan.",
  local:"📱 Local mode: posts abhi sirf isi phone par save hoti hain. Online community code tayyar hai — free Supabase project connect hote hi sab sab ko dekhenge, moderation ke saath.",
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
const A={ // auth/admin labels: English + Roman Urdu (headings above stay 6 languages)
 en:{account:"👤 Your account",online:"🌍 Online community ON — citizens see each other. New posts appear after moderation approval.",
  email:"Email",pass:"Password (8+ characters)",login:"Login",signup:"Sign up",logout:"Logout",forgot:"Forgot password?",
  needLogin:"Online post/like ke liye pehle login karen.",pending:"Post bhej di ✅ Admin approval ke baad sab ko dikhegi.",
  confirm:"Account ban gaya ✅ Email confirm karen, phir login karen.",welcome:"Assalamualaikum",saveProfile:"Profile save karen",
  profileSaved:"Profile save ho gaya ✅",admin:"🛡️ Admin — Moderation",queue:"Pending posts",reports:"Open reports",
  approve:"✅ Approve",reject:"❌ Reject",resolve:"Resolve",ban:"🚫 Ban author",none:"Kuch pending nahi. Sab saaf ✅",
  reportedOnline:"Report admin ko bhej di ✅ Shukriya.",err:"Masla ho gaya. Dobara try karen.",loading:"Load ho raha hai…",
  banned:"Aap ka account community se roka gaya hai.",role:"Role"},
 ur:{account:"👤 Aap ka account",online:"🌍 Online community ON hai — sab shehri ek dusre ko dekhte hain. Nayi post admin approval ke baad dikhegi.",
  email:"Email",pass:"Password (8+ harf)",login:"Login",signup:"Sign up",logout:"Logout",forgot:"Password bhool gaye?",
  needLogin:"Online post/like ke liye pehle login karen.",pending:"Post bhej di ✅ Admin approval ke baad sab ko dikhegi.",
  confirm:"Account ban gaya ✅ Email confirm karen, phir login karen.",welcome:"Assalamualaikum",saveProfile:"Profile save karen",
  profileSaved:"Profile save ho gaya ✅",admin:"🛡️ Admin — Moderation",queue:"Pending posts",reports:"Open reports",
  approve:"✅ Approve",reject:"❌ Reject",resolve:"Resolve",ban:"🚫 Ban author",none:"Kuch pending nahi. Sab saaf ✅",
  reportedOnline:"Report admin ko bhej di ✅ Shukriya.",err:"Masla ho gaya. Dobara try karen.",loading:"Load ho raha hai…",
  banned:"Aap ka account community se roka gaya hai.",role:"Role"}};
function L(){try{return typeof lang!=="undefined"&&T[lang]?lang:"en"}catch(e){return "en"}}
function AT(){return A[L()]||A.en}
function load(k,d){try{const v=JSON.parse(localStorage.getItem(k));return v==null?d:v}catch(e){return d}}
function save(k,v){try{if(v==null)localStorage.removeItem(k);else localStorage.setItem(k,JSON.stringify(v))}catch(e){}}
const CFG=(typeof window!=="undefined"&&window.PG_COMMUNITY_CONFIG)||{};
const ONLINE=!!(CFG.supabaseUrl&&CFG.supabaseAnonKey&&/^https:\/\//.test(CFG.supabaseUrl));
let filter="all",session=load("pg-community-session",null),profile=null,
    remotePosts=null,myLikes={},adminQueue=[],adminReports=[],busy=false;
function uid(){return session&&session.user&&session.user.id}
function isAdmin(){return profile&&(profile.role==="admin"||profile.role==="moderator")}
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
function msg(t){const m=$("commMsg");if(m)m.textContent=t}
function authMsg(t){const m=$("commAuthMsg");if(m)m.textContent=t}
async function api(path,opts){
 opts=opts||{};
 const r=await fetch(CFG.supabaseUrl.replace(/\/$/,"")+path,{
  method:opts.method||"GET",
  headers:Object.assign({"apikey":CFG.supabaseAnonKey,
   "Authorization":"Bearer "+((session&&session.access_token)||CFG.supabaseAnonKey),
   "Content-Type":"application/json"},opts.headers||{}),
  body:opts.body?JSON.stringify(opts.body):undefined});
 const txt=await r.text();let data=null;try{data=txt?JSON.parse(txt):null}catch(e){}
 if(!r.ok)throw new Error((data&&(data.message||data.msg||data.error_description||data.hint))||("HTTP "+r.status));
 return data;
}
async function refreshSession(){
 if(!ONLINE||!session||!session.refresh_token)return;
 if(session.expires_at&&session.expires_at*1000>Date.now()+60000)return;
 try{const d=await api("/auth/v1/token?grant_type=refresh_token",
   {method:"POST",body:{refresh_token:session.refresh_token}});
  if(d&&d.access_token){session=d;save("pg-community-session",d)}}catch(e){session=null;save("pg-community-session",null)}
}
async function loadProfile(){
 profile=null;if(!uid())return;
 const rows=await api("/rest/v1/profiles?id=eq."+uid()+"&select=*");
 profile=rows&&rows[0]||null;
}
async function loadRemote(){
 if(!ONLINE)return;
 await refreshSession();
 const rows=await api("/rest/v1/posts_with_counts?select=*&status=eq.approved&order=created_at.desc&limit=100");
 const ids=[...new Set((rows||[]).map(p=>p.author_id).filter(Boolean))];
 let names={};
 if(ids.length){try{
  const profs=await api("/rest/v1/public_profiles?id=in.("+ids.join(",")+")&select=id,display_name,city");
  (profs||[]).forEach(p=>names[p.id]=p);}catch(e){}}
 remotePosts=(rows||[]).map(p=>({id:p.id,remote:1,author_id:p.author_id,cat:p.category,
  name:(names[p.author_id]&&names[p.author_id].display_name)||p.display_name||"Citizen",
  city:(names[p.author_id]&&names[p.author_id].city)||p.city||"",
  text:p.body,video:p.video_url||"",likes:p.like_count||0,own:uid()&&p.author_id===uid()?1:0}));
 myLikes={};
 if(uid()){try{
  const lk=await api("/rest/v1/likes?user_id=eq."+uid()+"&select=post_id");
  (lk||[]).forEach(x=>myLikes[x.post_id]=1);}catch(e){}}
 try{await loadProfile()}catch(e){}
 if(isAdmin())await loadAdmin();
}
async function loadAdmin(){
 adminQueue=await api("/rest/v1/posts?select=*&status=eq.pending&order=created_at.asc&limit=50")||[];
 adminReports=await api("/rest/v1/reports?select=*&status=eq.open&order=created_at.asc&limit=50")||[];
}
function localPosts(){return load("pg-community-posts",[]).concat(SEED)}
function allPosts(){return ONLINE?(remotePosts||[]):localPosts()}
function renderAuth(){
 const box=$("commAuth");if(!box)return;const a=AT(),t=T[L()];
 if(!ONLINE){box.innerHTML="";return}
 if(!uid()){
  box.innerHTML=`<div class="card commForm"><h4>${esc(a.account)}</h4>
   <label>${esc(t.name)}<input id="commAuthName" maxlength="40" autocomplete="name"></label>
   <label>${esc(t.city)}<input id="commAuthCity" maxlength="40"></label>
   <label>${esc(a.email)}<input id="commEmail" type="email" autocomplete="email" required></label>
   <label>${esc(a.pass)}<input id="commPass" type="password" autocomplete="current-password" minlength="8" required></label>
   <div class="commBtns">
    <button type="button" class="chip on" id="commLogin">${esc(a.login)}</button>
    <button type="button" class="chip" id="commSignup">${esc(a.signup)}</button>
    <button type="button" class="chip" id="commForgot">${esc(a.forgot)}</button></div>
   <p class="muted" id="commAuthMsg" aria-live="polite"></p></div>`;
  $("commLogin").onclick=()=>doAuth("login");
  $("commSignup").onclick=()=>doAuth("signup");
  $("commForgot").onclick=async()=>{
   const email=$("commEmail").value.trim();if(!email){authMsg(a.email+" likhen.");return}
   try{await api("/auth/v1/recover",{method:"POST",body:{email}});
    authMsg("Password reset email bhej di ✅ Inbox check karen.")}catch(e){authMsg(a.err)}};
  return;
 }
 const p=profile||{};
 box.innerHTML=`<div class="card commForm"><h4>${esc(a.account)}</h4>
  <p>${esc(a.welcome)}, <b>${esc(p.display_name||"Citizen")}</b>${p.city?" · "+esc(p.city):""}
   <span class="commTag">${esc(a.role)}: ${esc(p.role||"citizen")}</span></p>
  ${p.is_banned?`<p class="note">🚫 ${esc(a.banned)}</p>`:""}
  <label>${esc(t.name)}<input id="commProfName" maxlength="40" value="${esc(p.display_name||"")}"></label>
  <label>${esc(t.city)}<input id="commProfCity" maxlength="40" value="${esc(p.city||"")}"></label>
  <div class="commBtns">
   <button type="button" class="chip on" id="commSaveProfile">${esc(a.saveProfile)}</button>
   <button type="button" class="chip" id="commLogout">${esc(a.logout)}</button></div>
  <p class="muted" id="commAuthMsg" aria-live="polite"></p></div>`;
 $("commLogout").onclick=async()=>{
  try{await api("/auth/v1/logout",{method:"POST"})}catch(e){}
  session=null;profile=null;myLikes={};adminQueue=[];adminReports=[];
  save("pg-community-session",null);renderAuth();renderAdmin();render();};
 $("commSaveProfile").onclick=async()=>{
  try{await api("/rest/v1/profiles?id=eq."+uid(),{method:"PATCH",
    headers:{"Prefer":"return=representation"},
    body:{display_name:$("commProfName").value.trim()||"Citizen",
          city:$("commProfCity").value.trim(),language:L()}});
   await loadProfile();renderAuth();authMsg(a.profileSaved);
  }catch(e){authMsg(a.err)}};
}
async function doAuth(kind){
 const a=AT();if(busy)return;busy=true;
 const email=$("commEmail").value.trim(),password=$("commPass").value;
 try{
  if(!email||password.length<8){authMsg(a.pass);return}
  if(kind==="signup"){
   const d=await api("/auth/v1/signup",{method:"POST",body:{email,password,
    data:{display_name:$("commAuthName").value.trim()||"Citizen",
          city:$("commAuthCity").value.trim(),language:L()}}});
   if(d&&d.access_token){session=d;save("pg-community-session",d);await loadRemote()}
   else authMsg(a.confirm);
  }else{
   const d=await api("/auth/v1/token?grant_type=password",
    {method:"POST",body:{email,password}});
   session=d;save("pg-community-session",d);await loadRemote();
  }
  renderAuth();renderAdmin();render();
 }catch(e){authMsg(e.message||a.err)}finally{busy=false}
}
function renderAdmin(){
 const box=$("commAdmin");if(!box)return;const a=AT();
 if(!ONLINE||!isAdmin()){box.innerHTML="";return}
 const q=adminQueue.map(p=>`<article class="card commCard">
   <p class="commMeta"><span class="commCat">${esc(catLabel(p.category))}</span> ${esc(String(p.created_at||"").slice(0,16).replace("T"," "))}</p>
   <p>${esc(p.body)}</p>
   ${p.video_url?`<p><a href="${esc(p.video_url)}" target="_blank" rel="noopener noreferrer">🎬 Video</a></p>`:""}
   <div class="commBtns">
    <button type="button" class="chip on" data-approve="${esc(p.id)}">${esc(a.approve)}</button>
    <button type="button" class="chip" data-reject="${esc(p.id)}">${esc(a.reject)}</button>
    <button type="button" class="chip" data-ban="${esc(p.author_id)}">${esc(a.ban)}</button>
   </div></article>`).join("");
 const r=adminReports.map(x=>`<article class="card commCard">
   <p>🚩 Post: ${esc(x.post_id)}<br>${esc(x.reason||"")}</p>
   <div class="commBtns"><button type="button" class="chip" data-resolve="${esc(x.id)}">${esc(a.resolve)}</button></div>
  </article>`).join("");
 box.innerHTML=`<div class="card"><h4>${esc(a.admin)}</h4>
  <h5>${esc(a.queue)} (${adminQueue.length})</h5>${q||`<p class="muted">${esc(a.none)}</p>`}
  <h5>${esc(a.reports)} (${adminReports.length})</h5>${r||`<p class="muted">${esc(a.none)}</p>`}</div>`;
 const act=async(fn)=>{try{await fn();await loadRemote();renderAuth();renderAdmin();render()}catch(e){msg(AT().err)}};
 box.querySelectorAll("[data-approve]").forEach(b=>b.onclick=()=>act(()=>
  api("/rest/v1/posts?id=eq."+b.dataset.approve,{method:"PATCH",
   body:{status:"approved",reviewed_by:uid(),reviewed_at:new Date().toISOString()}})));
 box.querySelectorAll("[data-reject]").forEach(b=>b.onclick=()=>act(()=>
  api("/rest/v1/posts?id=eq."+b.dataset.reject,{method:"PATCH",
   body:{status:"rejected",reviewed_by:uid(),reviewed_at:new Date().toISOString()}})));
 box.querySelectorAll("[data-ban]").forEach(b=>b.onclick=()=>act(()=>
  api("/rest/v1/profiles?id=eq."+b.dataset.ban,{method:"PATCH",body:{is_banned:true}})));
 box.querySelectorAll("[data-resolve]").forEach(b=>b.onclick=()=>act(()=>
  api("/rest/v1/reports?id=eq."+b.dataset.resolve,{method:"PATCH",body:{status:"resolved"}})));
}
function render(){
 const t=T[L()],box=$("communityFeed");if(!box)return;
 const lk=ONLINE?myLikes:load("pg-community-likes",{});
 const rp=ONLINE?{}:load("pg-community-reports",{});
 const list=allPosts().filter(p=>!rp[p.id]&&(filter==="all"||p.cat===filter));
 box.innerHTML=list.length?list.map(p=>{
  const on=!!lk[p.id],count=ONLINE?(p.likes||0):(p.likes||0)+(on?1:0);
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
  :`<p class="muted">${esc(ONLINE&&remotePosts===null?AT().loading:t.empty)}</p>`;
 box.querySelectorAll("[data-like]").forEach(b=>b.onclick=async()=>{
  const id=b.dataset.like;
  if(ONLINE){
   if(!uid()){msg(AT().needLogin);return}
   try{
    if(myLikes[id])await api("/rest/v1/likes?post_id=eq."+id+"&user_id=eq."+uid(),{method:"DELETE"});
    else await api("/rest/v1/likes",{method:"POST",body:{post_id:id,user_id:uid()}});
    await loadRemote();render();
   }catch(e){msg(AT().err)}return;
  }
  const m=load("pg-community-likes",{});m[id]=!m[id];if(!m[id])delete m[id];
  save("pg-community-likes",m);render();});
 box.querySelectorAll("[data-del]").forEach(b=>b.onclick=async()=>{
  if(ONLINE){try{await api("/rest/v1/posts?id=eq."+b.dataset.del,{method:"DELETE"});
    await loadRemote();render()}catch(e){msg(AT().err)}return}
  save("pg-community-posts",load("pg-community-posts",[]).filter(p=>p.id!==b.dataset.del));render();});
 box.querySelectorAll("[data-report]").forEach(b=>b.onclick=async()=>{
  if(ONLINE){
   if(!uid()){msg(AT().needLogin);return}
   try{await api("/rest/v1/reports",{method:"POST",
     body:{post_id:b.dataset.report,reporter_id:uid(),reason:"Reported from Pakistan Guide app"}});
    msg(AT().reportedOnline);
   }catch(e){msg(AT().reportedOnline)}return;
  }
  const m=load("pg-community-reports",{});m[b.dataset.report]=1;
  save("pg-community-reports",m);msg(t.reported);render();});
 box.querySelectorAll("[data-share]").forEach(b=>b.onclick=async()=>{
  const p=allPosts().find(x=>String(x.id)===b.dataset.share);if(!p)return;
  const txt=p.text+(p.video?"\n"+p.video:"")+"\n— Pakistan Guide Community\nhttps://pakistan-guide-app.vercel.app/#community";
  try{if(navigator.share){await navigator.share({title:"Pakistan Guide Community",text:txt});return}}catch(e){}
  try{await navigator.clipboard.writeText(txt);msg(t.copied)}catch(e){}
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
  <p class="note" id="commLocal">${esc(ONLINE?AT().online:t.local)}</p>
  <div id="commAuth"></div>
  <div id="commAdmin"></div>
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
 drawFilters();renderAuth();renderAdmin();render();
 if(ONLINE)loadRemote().then(()=>{renderAuth();renderAdmin();render()})
  .catch(()=>{remotePosts=[];render();msg(AT().err)});
 $("commPost").onclick=async()=>{
  const tt=T[L()];
  const text=$("commText").value.trim(),video=$("commVideo").value.trim();
  if(text.length<10){msg(tt.short);return}
  if(textBad(text)){msg(tt.badText);return}
  if(!videoOk(video)){msg(tt.badLink);return}
  if(ONLINE){
   if(!uid()){msg(AT().needLogin);return}
   if(profile&&profile.is_banned){msg(AT().banned);return}
   try{
    await api("/rest/v1/posts",{method:"POST",headers:{"Prefer":"return=minimal"},
     body:{author_id:uid(),category:$("commCat").value,body:text,
           video_url:video||null,status:"pending"}});
    $("commText").value="";$("commVideo").value="";
    msg(AT().pending);
    if(isAdmin()){await loadAdmin();renderAdmin()}
   }catch(e){msg(e.message||AT().err)}
   return;
  }
  const mine=load("pg-community-posts",[]);
  mine.unshift({id:"u"+Date.now(),own:1,likes:0,
   name:$("commName").value.trim()||"Citizen",city:$("commCity").value.trim(),
   cat:$("commCat").value,text,video:video||""});
  save("pg-community-posts",mine.slice(0,100));
  $("commText").value="";$("commVideo").value="";
  filter="all";drawFilters();render();msg(tt.posted);
 };
 const lb=$("langSelect");
 if(lb)lb.addEventListener("change",()=>setTimeout(()=>{
  const tt=T[L()];
  const set=(id,v)=>{const e=$(id);if(e)e.textContent=v};
  set("commTitle",tt.title);set("commSub",tt.sub);
  set("commLocal",ONLINE?AT().online:tt.local);
  drawFilters();renderAuth();renderAdmin();render();
 },0));
}
if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",build);else build();
})();
