// Acha Shehri — Good Citizen Training. Easy English body, headings in all
// app languages. Offline, quiz/challenge progress only on this phone.
const SHEHRI_T={
en:{title:"Good Citizen Training 🌱",sub:"Small daily habits make a strong country. Learn, practise for 7 days, and teach one person.",habits:"Daily good habits",traffic:"Traffic rules — save lives",atm:"ATM manners & safety",challenge:"7-day challenge",challengeSub:"Tick each day when done. Progress stays on this phone only.",quiz:"Quick quiz",quizSub:"Tap one answer. Learn from every answer.",score:"Score",reset:"Start again",done:"Well done! You finished the 7-day challenge. Now teach one friend or family member. 🇵🇰",note:"Detail is in easy English so everyone can practise and share."},
ur:{title:"Acha Shehri Training 🌱",sub:"Choti roz ki aadatein mulk ko mazboot banati hain. Seekhen, 7 din amal karen, ek shakhs ko sikhayen.",habits:"Roz ki achi aadatein",traffic:"Traffic rules — jaan bachayen",atm:"ATM ke adaab aur hifazat",challenge:"7 din ka challenge",challengeSub:"Din mukammal ho to tick karen. Progress sirf is phone par rehta hai.",quiz:"Chota quiz",quizSub:"Ek jawab chunen. Har jawab se seekhen.",score:"Score",reset:"Dobara shuru karen",done:"Shabash! 7 din ka challenge mukammal. Ab ek dost ya ghar walay ko sikhayen. 🇵🇰",note:"Tafseel easy English me hai taake sab amal aur share kar saken."},
us:{title:"اچھا شہری تربیت 🌱",sub:"چھوٹی روزانہ عادتیں ملک کو مضبوط بناتی ہیں۔ سیکھیں، 7 دن عمل کریں، ایک شخص کو سکھائیں۔",habits:"روزانہ اچھی عادتیں",traffic:"ٹریفک قوانین — جان بچائیں",atm:"اے ٹی ایم آداب اور حفاظت",challenge:"7 دن کا چیلنج",challengeSub:"دن مکمل ہو تو نشان لگائیں۔ پیش رفت صرف اس فون پر رہتی ہے۔",quiz:"مختصر کوئز",quizSub:"ایک جواب چنیں۔ ہر جواب سے سیکھیں۔",score:"اسکور",reset:"دوبارہ شروع کریں",done:"شاباش! 7 دن کا چیلنج مکمل۔ اب ایک دوست یا گھر والے کو سکھائیں۔ 🇵🇰",note:"تفصیل آسان انگریزی میں ہے تاکہ سب عمل اور شیئر کر سکیں۔"},
ps:{title:"ښه وګړی روزنه 🌱",sub:"وړې ورځنۍ عادتونه هېواد پیاوړی کوي. زده کړئ، 7 ورځې عمل وکړئ، یو کس ته وښیئ.",habits:"ورځني ښه عادتونه",traffic:"ترافیکي قوانین — ژوند وژغورئ",atm:"ATM ادب او خوندیتوب",challenge:"7 ورځنۍ ننګونه",challengeSub:"ورځ بشپړه شي نو نښه کړئ. پرمختګ یوازې په دې ټیلیفون کې پاتې کېږي.",quiz:"لنډه پوښتنه",quizSub:"یو ځواب وټاکئ. له هر ځواب زده کړئ.",score:"نمرې",reset:"بیا پیل کړئ",done:"افرین! 7 ورځنۍ ننګونه بشپړه شوه. اوس یو ملګري ته وښیئ. 🇵🇰",note:"تفصیل په اسانه انګلیسي کې دی."},
sd:{title:"سٺو شهري تربيت 🌱",sub:"ننڍيون روزاني عادتون ملڪ کي مضبوط ڪن ٿيون. سکو، 7 ڏينهن عمل ڪريو، هڪ ماڻهو کي سيکاريو.",habits:"روزاني سٺيون عادتون",traffic:"ٽريفڪ قانون — جان بچايو",atm:"ATM ادب ۽ حفاظت",challenge:"7 ڏينهن چئلينج",challengeSub:"ڏينهن پورو ٿئي ته نشان لڳايو. اڳڀرائي صرف هن فون تي رهي ٿي.",quiz:"ننڍي ڪوئز",quizSub:"هڪ جواب چونڊيو. هر جواب مان سکو.",score:"اسڪور",reset:"ٻيهر شروع ڪريو",done:"شاباس! 7 ڏينهن چئلينج پورو. هاڻي هڪ دوست کي سيکاريو. 🇵🇰",note:"تفصيل آسان انگريزي ۾ آهي."},
pa:{title:"چنگا شہری تربیت 🌱",sub:"نکیاں روز دیاں عادتاں ملک نوں مضبوط کردیاں نیں۔ سکھو، 7 دن عمل کرو، اک بندے نوں سکھاؤ۔",habits:"روز دیاں چنگیاں عادتاں",traffic:"ٹریفک قانون — جان بچاؤ",atm:"اے ٹی ایم ادب تے حفاظت",challenge:"7 دن دا چیلنج",challengeSub:"دن پورا ہووے تے نشان لاؤ۔ پیش رفت صرف اس فون تے رہندی اے۔",quiz:"نکا کوئز",quizSub:"اک جواب چنو۔ ہر جواب توں سکھو۔",score:"اسکور",reset:"مڑ شروع کرو",done:"شاباش! 7 دن دا چیلنج پورا۔ ہن اک دوست نوں سکھاؤ۔ 🇵🇰",note:"تفصیل سوکھی انگریزی وچ اے۔"}};
const SHEHRI_HABITS=[
["🚦 Traffic rules","Follow signals and speed limits. Helmet on bike, seat belt in car.","Wrong-way driving, mobile phone while driving, racing."],
["🗑️ Do not throw litter","Keep wrapper in pocket or bag. Use dustbin. Keep your street clean.","Throwing trash, bottles or food from car/bike window."],
["🚭 No smoking in public","Do not smoke in bus, hospital, school, office or crowded place. Smoke harms children and elders.","Smoking near others, throwing lit cigarette on road."],
["🚶 Cross road safely","Look right, left, right again. Use zebra crossing or bridge. Hold child's hand.","Running across road, crossing while using mobile."],
["🧍 Stand in queue","Wait for your turn at bank, hospital, shop and bus. Give place to elders, women and disabled people.","Pushing, jumping line, using sifarish to skip others."],
["🔇 Keep noise low","Keep horn, music and generator noise low, specially at night near homes and hospitals.","Useless horn, loud music late night, shouting in public."],
["💧 Save water","Close tap while brushing. Fix leaking tap. Use only needed water for washing.","Wasting water, leaving tap open, washing car with pipe for long time."],
["🌳 Plant and protect trees","Plant one tree and give water. Trees give shade, clean air and rain.","Cutting trees, breaking branches, throwing trash under trees."],
["👵 Respect elders","Give seat in bus. Help elders cross road. Speak softly and listen.","Ignoring elders, pushing them in crowd, rude words."],
["🏛️ Protect public things","Bus stop, park bench, school wall and street light are ours. Keep them clean and safe.","Breaking, writing on walls, stealing public property."],
["🚻 Keep toilets clean","Flush after use. Wash hands with soap. Leave toilet clean for next person.","Leaving dirty toilet, wasting water, no hand washing."],
["🤝 Help in accident","Call 1122. Give way to ambulance. Help injured person, do not make video first.","Crowding, blocking ambulance, sharing accident video."]];
const SHEHRI_TRAFFIC=[
"🔴 Red light = STOP. 🟡 Yellow = get ready / slow down. 🟢 Green = go, but look first.",
"Wear helmet on motorcycle — rider and passenger both. Fasten seat belt in car, front and back seat.",
"No mobile phone in hand while driving. Stop at safe place if call is urgent.",
"Slow down near school, hospital, bazaar and mosque. Children can come suddenly.",
"Give way to ambulance, fire brigade and rescue vehicle. One minute can save a life.",
"Do not drive wrong way, even for short distance. It can kill someone.",
"Park only at proper place. Do not block gate, footpath, hospital or someone's shop.",
"Keep licence, CNIC and vehicle papers ready. Respect traffic police; if challan is wrong, complain in writing later."];
const SHEHRI_ATM=[
"Stand in queue and keep distance. Do not look at another person's PIN or amount.",
"Cover keypad with hand while entering PIN. Never tell PIN or OTP to anyone — bank never asks it.",
"Check card slot and keypad. If anything looks loose or extra, do not use that ATM.",
"Take card, cash and receipt. Count cash inside, not on road. Put money safely before leaving.",
"Help elders by guiding steps, but never ask or touch their PIN. Let them enter it themselves.",
"If card is stuck or money does not come, note time and ATM location. Call your bank helpline at once."];
const SHEHRI_DAYS=[
["Day 1 — Clean pocket","Keep all wrappers in pocket/bag today. Throw only in dustbin."],
["Day 2 — Safe road","Use zebra crossing/bridge. Wear helmet or seat belt every ride."],
["Day 3 — Queue respect","Stand in line everywhere. Give seat/place to one elder."],
["Day 4 — No smoke, low noise","No smoking in public. No useless horn today."],
["Day 5 — Save water","Close tap while brushing. Fix or report one leaking tap."],
["Day 6 — Green day","Water a plant/tree or plant a new one. Clean around it."],
["Day 7 — Teach one person","Teach one habit to family/friend. Take quiz below together."]];
const SHEHRI_QUIZ=[
["Red traffic light means?",["Go fast","Stop","Horn loudly"],1,"Red = stop. Always stop behind line."],
["Wrapper in hand, no dustbin near. What to do?",["Throw on road","Keep in pocket till dustbin","Throw in drain"],1,"Keep it with you. Clean street starts from you."],
["At ATM, a man asks your PIN to help. What to do?",["Tell him","Never tell PIN/OTP","Tell only OTP"],1,"Never tell PIN or OTP to anyone."],
["Ambulance is behind you with siren. What to do?",["Race it","Block road","Give way safely"],2,"Give way. One minute can save life."],
["Where is smoking not good?",["Bus/hospital/school","Only home","Everywhere fine"],0,"Public smoking harms others, specially children."],
["Elder standing in bus, you are sitting. Good habit?",["Ignore","Give your seat","Make video"],1,"Give seat and respect elders."],
["Crossing road safely means?",["Run fast","Look both sides, use zebra crossing","Use mobile and walk"],1,"Look right-left-right. Use zebra crossing."],
["Tap is leaking at home. Good citizen will?",["Ignore","Fix/report it","Open more"],1,"Fix leak and save water."]];
let shehriQuizState={};
function shehriDaysDone(){
 try{return JSON.parse(localStorage.getItem("pg-shehri-days")||"[]")}catch(e){return[]}
}
function renderShehri(){
 const t=SHEHRI_T[typeof lang!=="undefined"?lang:"en"]||SHEHRI_T.en;
 let sec=document.getElementById("shehriSection");
 if(!sec){
  sec=document.createElement("section");
  sec.id="shehriSection";sec.setAttribute("aria-labelledby","shehriTitle");
  const m=document.querySelector("main");if(!m)return;m.appendChild(sec);
 }
 const done=shehriDaysDone();
 const habits=SHEHRI_HABITS.map(h=>`<div class="card"><b>${h[0]}</b><p>✅ ${h[1]}</p><p>❌ ${h[2]}</p></div>`).join("");
 const list=a=>`<div class="list">${a.map(x=>`<div class="row"><p>${x}</p></div>`).join("")}</div>`;
 const days=SHEHRI_DAYS.map((d,i)=>`<label class="row shehriDay"><input type="checkbox" data-shehri-day="${i}" ${done.includes(i)?"checked":""}><span><b>${d[0]}</b><p>${d[1]}</p></span></label>`).join("");
 const answered=Object.keys(shehriQuizState).length;
 const correct=Object.entries(shehriQuizState).filter(([qi,oi])=>oi===SHEHRI_QUIZ[qi][2]).length;
 const quiz=SHEHRI_QUIZ.map((q,qi)=>{
  const picked=shehriQuizState[qi];
  const opts=q[1].map((o,oi)=>{
   let cls="chip shehriOpt";
   if(picked!==undefined&&oi===q[2])cls+=" shehriRight";
   else if(picked===oi)cls+=" shehriWrong";
   return `<button type="button" class="${cls}" data-shehri-q="${qi}" data-shehri-o="${oi}">${o}</button>`;
  }).join("");
  const fb=picked===undefined?"":`<p class="muted" aria-live="polite">${picked===q[2]?"✅ Correct.":"❌ Not correct."} ${q[3]}</p>`;
  return `<div class="row"><b>${qi+1}. ${q[0]}</b><div class="chips">${opts}</div>${fb}</div>`;
 }).join("");
 sec.innerHTML=`<h3 id="shehriTitle">${t.title}</h3><p class="muted">${t.sub}</p><p class="muted">${t.note}</p>
 <h4>${t.habits}</h4><div class="grid">${habits}</div>
 <h4>${t.traffic}</h4>${list(SHEHRI_TRAFFIC)}
 <h4>${t.atm}</h4>${list(SHEHRI_ATM)}
 <h4>${t.challenge}</h4><p class="muted">${t.challengeSub} (${done.length}/7)</p>
 <div class="list">${days}</div>
 ${done.length===7?`<p class="where" aria-live="polite">${t.done}</p>`:""}
 <h4>${t.quiz}</h4><p class="muted">${t.quizSub} ${t.score}: ${correct}/${answered} (${SHEHRI_QUIZ.length})</p>
 <div class="list">${quiz}</div>
 <p><button type="button" class="chip" id="shehriReset">${t.reset}</button></p>`;
 sec.querySelectorAll("[data-shehri-day]").forEach(cb=>cb.onchange=()=>{
  let d=shehriDaysDone();const i=+cb.dataset.shehriDay;
  d=cb.checked?[...new Set([...d,i])]:d.filter(x=>x!==i);
  try{localStorage.setItem("pg-shehri-days",JSON.stringify(d))}catch(e){}
  renderShehri();
 });
 sec.querySelectorAll("[data-shehri-q]").forEach(b=>b.onclick=()=>{
  const qi=+b.dataset.shehriQ;
  shehriQuizState[qi]=+b.dataset.shehriO;
  renderShehri();
 });
 const r=document.getElementById("shehriReset");
 if(r)r.onclick=()=>{shehriQuizState={};try{localStorage.removeItem("pg-shehri-days")}catch(e){}renderShehri()};
}
window.renderShehri=renderShehri;
document.addEventListener("DOMContentLoaded",renderShehri);
if(document.readyState!=="loading")renderShehri();
document.addEventListener("change",e=>{if(e.target&&e.target.id==="langSelect")setTimeout(renderShehri,0)});
