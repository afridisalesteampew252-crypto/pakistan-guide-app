// Pakistan Achievements — timeline, easy Roman Urdu, offline
const ACH_T={
ur:{title:"Pakistan ki Kamyabiyan 🏆",sub:"1947 se aaj tak — mushkilon ke bawajood Pakistan ne duniya me apna naam banaya. Ye hamari pehchan aur fakhar hai.",tl:"Timeline — saal dar saal",today:"Aaj ka Pakistan",tip:"Hamara paigham"},
us:{title:"پاکستان کی کامیابیاں 🏆",sub:"1947 سے آج تک — مشکلوں کے باوجود پاکستان نے دنیا میں اپنا نام بنایا۔",tl:"ٹائم لائن — سال بہ سال",today:"آج کا پاکستان",tip:"ہمارا پیغام"},
en:{title:"Pakistan Achievements 🏆",sub:"From 1947 to today — despite hardships, Pakistan made its name in the world.",tl:"Timeline — year by year",today:"Pakistan today",tip:"Our message"},
ps:{title:"د پاکستان بریاوې 🏆",sub:"له 1947 څخه تر نن پورې — له سختو سره سره پاکستان په نړۍ کې نوم وګاټه.",tl:"مهال وېش — کال په کال",today:"نننی پاکستان",tip:"زموږ پیغام"},
sd:{title:"پاڪستان جون ڪاميابيون 🏆",sub:"1947 کان اڄ تائين — مشڪلاتن باوجود پاڪستان دنيا ۾ نالو ڪمايو.",tl:"ٽائيم لائين — سال سال",today:"اڄ جو پاڪستان",tip:"اسان جو پيغام"},
pa:{title:"پاکستان دیاں کامیابیاں 🏆",sub:"1947 توں اج تیکر — اوکھیاں دے باوجود پاکستان نے دنیا وچ ناں بنایا۔",tl:"ٹائم لائن — سال سال",today:"اج دا پاکستان",tip:"ساڈا پیغام"}};
const ACH_TL=[
["1947 🇵🇰","Azadi","14 August 1947 ko Pakistan azad hua. Quaid-e-Azam Muhammad Ali Jinnah ki qayadat me lakhon logon ki qurbani se ye mulk bana."],
["1948–1951","Nayi riyasat","Khali khazana, lakhon muhajir, koi daftar nahi — phir bhi Pakistan khara hua. State Bank bana, naya sikka chala."],
["1956 / 1973 📜","Constitution (Aain)","1956 me pehla aain, 1973 me maujooda aain bana jo sab soobon ke ittefaq se bana. Isi aain me aam aadmi ke bunyadi haq diye gaye hain."],
["1960s 🏑","Hockey ka sunahra daur","Pakistan hockey me duniya ka badshah raha — Olympic gold aur World Cup kai dafa jeete."],
["1970s 🏆","Squash ke badshah","Jahangir Khan aur Jansher Khan ne squash me duniya par saalon raaj kiya. Jahangir Khan 555 match lagatar jeete — world record."],
["1979 🔬","Dr Abdus Salam","Pakistani scientist Dr Abdus Salam ko Physics ka Nobel Prize mila."],
["1992 🏏","Cricket World Cup","Imran Khan ki team ne Melbourne me England ko hara kar World Cup jeeta. Poora mulk sadkon par tha."],
["1998 ⚛️","Nuclear taqat","28 May 1998 ko Pakistan ne Chaghi me nuclear test kiye aur duniya ki 7th nuclear taqat bana. Mulk ka difa mazboot hua."],
["2009 🏏","T20 World Cup","Pakistan ne England me T20 World Cup jeeta, final me Sri Lanka ko haraya."],
["2014 🕊️","Malala Nobel Prize","Malala Yousafzai ko aman ka Nobel Prize mila — sab se kam umar Nobel jeetne wali."],
["2017 🏏","Champions Trophy","Pakistan ne final me India ko 180 runs se hara kar Champions Trophy jeeti."],
["2024 🥇","Arshad Nadeem Olympic Gold","Paris Olympics me Arshad Nadeem ne javelin me 92.97 meter phenk kar gold medal aur Olympic record banaya. 40 saal baad Pakistan ko Olympic gold mila."]];
const ACH_TODAY=[
["🚑 Edhi Ambulance","Abdul Sattar Edhi ne duniya ki sab se bari volunteer ambulance service banayi. Aaj bhi har shehar me Edhi ki gaari sab se pehle pohanchti hai."],
["💻 IT aur Freelancing","Pakistani naujawan freelancing me duniya ke agay mulkon me hain. Ghar baithe coding, design, video se dollar kama kar mulk ko faida dete hain."],
["🌍 Overseas Pakistani","Lakhon Pakistani bahar mulkon me mehnat karke har saal arabon dollar ghar bhejte hain — ye paisa mulk ki maeeshat ki reedh ki haddi hai."],
["🏔️ K2 aur pahar","K2 duniya ka doosra uncha pahar Pakistan me hai. Pakistani koh paima (mountaineers) duniya bhar me mashhoor hain."],
["⚽ Sialkot Football","World Cup ke football Sialkot me bante hain. Pakistan ki bani cheezen duniya bhar jati hain."],
["🤝 Mehmaan Nawazi","Mushkil waqt me Pakistani ek doosre ke saath khare hote hain — zalzala ho ya sailab, aam aadmi sab se pehle madad ko nikalta hai."]];
const ACH_TIP=[["💚 Fakhar karen, mehnat karen","Kamyabi sirf tareekh nahi, aaj ki mehnat hai. Parhai, hunar aur imandari se har Pakistani mulk ko agay le ja sakta hai."]];
function renderAchievements(){
 const t=ACH_T[typeof lang!=="undefined"?lang:"en"]||ACH_T.en;
 let sec=document.getElementById("achSection");
 if(!sec){
  sec=document.createElement("section");
  sec.id="achSection";sec.setAttribute("aria-labelledby","achTitle");
  const biz=document.getElementById("bizSection");
  const famous=document.getElementById("famous");
  const anchor=biz||(famous?famous.closest("section"):null);
  if(anchor&&anchor.parentNode)anchor.parentNode.insertBefore(sec,anchor.nextSibling);
  else{const m=document.querySelector("main");if(!m)return;m.appendChild(sec);}
 }
 const tl=ACH_TL.map(p=>`<div class="row"><b>${p[0]} — ${p[1]}</b><p>${p[2]}</p></div>`).join("");
 const cards=a=>`<div class="grid">${a.map(p=>`<div class="card"><b>${p[0]}</b><p>${p[1]}</p></div>`).join("")}</div>`;
 sec.innerHTML=`<h3 id="achTitle">${t.title}</h3><p class="muted">${t.sub}</p>
 <h4>${t.tl}</h4><div class="list">${tl}</div>
 <h4>${t.today}</h4>${cards(ACH_TODAY)}
 <h4>${t.tip}</h4>${cards(ACH_TIP)}`;
}
window.renderAchievements=renderAchievements;
document.addEventListener("DOMContentLoaded",renderAchievements);
if(document.readyState!=="loading")renderAchievements();
document.addEventListener("change",e=>{if(e.target&&e.target.id==="langSelect")setTimeout(renderAchievements,0)});
