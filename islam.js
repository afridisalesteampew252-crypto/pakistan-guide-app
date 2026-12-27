// Islamic Teachings — shared values, respectful, no sectarian debate.
// References verified 27 Dec 2026. Meaning in easy words, not fatwa.
const ISLAM_T={
en:{title:"Islamic Teachings 🕌",sub:"Pakistan is a Muslim-majority country. These shared teachings make a good citizen and a kind neighbour. Respect for every citizen, every faith.",note:"Easy meaning only — not a fatwa. For religious questions, ask a trusted scholar. No sectarian debate here.",link:"Open Good Citizen Training 🌱",ref:"Reference"},
ur:{title:"Islami Taleemat 🕌",sub:"Pakistan Muslim aksariyat wala mulk hai. Ye mushtaraka taleemat acha shehri aur acha padosi banati hain. Har shehri, har mazhab ka ehtram.",note:"Sirf asan matlab — fatwa nahi. Deeni sawal ke liye bharosay walay aalim se poochhen. Yahan firqa-wari behes nahi.",link:"Acha Shehri Training kholen 🌱",ref:"Hawala"},
us:{title:"اسلامی تعلیمات 🕌",sub:"پاکستان مسلم اکثریتی ملک ہے۔ یہ مشترکہ تعلیمات اچھا شہری اور اچھا پڑوسی بناتی ہیں۔ ہر شہری، ہر مذہب کا احترام۔",note:"صرف آسان مطلب — فتویٰ نہیں۔ دینی سوال کے لیے قابلِ اعتماد عالم سے پوچھیں۔ یہاں فرقہ وارانہ بحث نہیں۔",link:"اچھا شہری تربیت کھولیں 🌱",ref:"حوالہ"},
ps:{title:"اسلامي ښوونې 🕌",sub:"پاکستان مسلمان اکثریت لرونکی هېواد دی. دا ګډې ښوونې ښه وګړی او ښه ګاونډی جوړوي. د هر وګړي او هر مذهب درناوی.",note:"یوازې اسانه مطلب — فتوا نه ده. د دیني پوښتنې لپاره له باوري عالم څخه وپوښتئ.",link:"ښه وګړی روزنه پرانیزئ 🌱",ref:"حواله"},
sd:{title:"اسلامي تعليمات 🕌",sub:"پاڪستان مسلمان اڪثريت وارو ملڪ آهي. هي گڏيل تعليمات سٺو شهري ۽ سٺو پاڙيسري بڻائين ٿيون. هر شهري، هر مذهب جو احترام.",note:"صرف آسان مطلب — فتويٰ ناهي. ديني سوال لاءِ ڀروسي واري عالم کان پڇو.",link:"سٺو شهري تربيت کوليو 🌱",ref:"حوالو"},
pa:{title:"اسلامی تعلیمات 🕌",sub:"پاکستان مسلمان اکثریت والا ملک اے۔ ایہ سانجھیاں تعلیمات چنگا شہری تے چنگا گوانڈھی بناندیاں نیں۔ ہر شہری، ہر مذہب دا احترام۔",note:"صرف سوکھا مطلب — فتویٰ نہیں۔ دینی سوال لئی بھروسے والے عالم کولوں پچھو۔",link:"چنگا شہری تربیت کھولو 🌱",ref:"حوالہ"}};
const ISLAM_CARDS=[
["🧼 Safai — Cleanliness","Keep body, home, street and mosque clean. Do not throw litter. Clean place, healthy people.","Prophet Muhammad ﷺ taught: cleanliness is half of faith.","Sahih Muslim 223"],
["🗣️ Sach — Truth","Speak truth at home, shop, office and court. Do not spread news without checking. False news harms people.","Quran guides believers to be with the truthful.","Quran 9:119"],
["🤲 Amanat — Trust","Return borrowed things. Keep promise. Office money, public property and duty are also amanat.","Quran commands giving trusts to those entitled.","Quran 4:58"],
["🏠 Padosi — Neighbour","Do not trouble neighbour with noise, trash or parking. Share food, help in illness, respect privacy.","Jibril kept advising about neighbour rights.","Sahih al-Bukhari 6014; Sahih Muslim 2624"],
["👵 Walidain — Parents","Speak softly to parents, specially in old age. Serve them, listen, pray for them.","Quran places kindness to parents after worship of Allah.","Quran 17:23–24"],
["🤝 Madad — Helping others","Help poor, orphan, traveller and accident victim. Cooperate in good work, never in harm or cheating.","Quran: cooperate in righteousness, not in sin/aggression.","Quran 5:2"],
["🌙 Sabr — Patience","In queue, traffic, illness and hardship, stay calm. No abuse, no fight. Patience protects family and society.","Quran: seek help through patience and prayer; Allah is with patient.","Quran 2:153"],
["⚖️ Insaf — Justice","Be fair even against yourself, family or friend. Do not hate anyone so much that justice stops. Rich and poor equal.","Quran commands justice and warns hatred must not cause injustice.","Quran 5:8; 4:135"],
["🕊️ Ehtram — Respect all","Every human has dignity. Do not mock language, tribe, province or faith. Know one another with respect.","Quran: peoples/tribes made to know one another; honour is by righteousness.","Quran 49:13"],
["💚 Reham — Mercy","Be kind to children, elders, animals and workers. A kind word is also charity in spirit.","Quran commands justice, excellence and giving to relatives; forbids wrong.","Quran 16:90"]];
function renderIslam(){
 const t=ISLAM_T[typeof lang!=="undefined"?lang:"en"]||ISLAM_T.en;
 let sec=document.getElementById("islamSection");
 if(!sec){sec=document.createElement("section");sec.id="islamSection";sec.setAttribute("aria-labelledby","islamTitle");
  const m=document.querySelector("main");if(!m)return;m.appendChild(sec);}
 sec.innerHTML=`<h3 id="islamTitle">${t.title}</h3><p class="muted">${t.sub}</p><p class="muted">${t.note}</p>
 <div class="grid">${ISLAM_CARDS.map(c=>`<div class="card"><b>${c[0]}</b><p>${c[1]}</p><p class="muted">${c[2]}</p><p><b>${t.ref}:</b> ${c[3]}</p></div>`).join("")}</div>
 <p><button type="button" class="choice" id="islamShehriBtn">${t.link}</button></p>`;
 const b=document.getElementById("islamShehriBtn");
 if(b)b.onclick=()=>{if(window.goView)window.goView("more");const s=document.getElementById("shehriSection");if(s)setTimeout(()=>s.scrollIntoView({behavior:"smooth"}),50)};
}
window.renderIslam=renderIslam;
document.addEventListener("DOMContentLoaded",renderIslam);
if(document.readyState!=="loading")renderIslam();
document.addEventListener("change",e=>{if(e.target&&e.target.id==="langSelect")setTimeout(renderIslam,0)});
