
// Mera Pakistan + Overseas Pakistani — offline content
const MERA={
ur:{title:"Mera Pakistan 🇵🇰",sub:"Pakistan sirf maslay nahi — khoobsurat jaghen, mehmaan nawaz log aur mehnatkash awam.",over:"Overseas Pakistani — Aap ko Salam 🌍",overSub:"Doosre mulk me mehnat karke watan ko abad karne walon ko dil se salam. Aap ki remittance se ghar chalte hain, bachay parhte hain, mulk mazboot hota hai.",places:"Ghoomne ki jaghen",people:"Hamare log",guide:"Overseas guide"},
us:{title:"میرا پاکستان 🇵🇰",sub:"پاکستان صرف مسئلے نہیں — خوبصورت جگہیں، مہمان نواز لوگ اور محنت کش عوام۔",over:"اوورسیز پاکستانی — آپ کو سلام 🌍",overSub:"دوسرے ملک میں محنت کر کے وطن کو آباد کرنے والوں کو دل سے سلام۔",places:"گھومنے کی جگہیں",people:"ہمارے لوگ",guide:"اوورسیز رہنمائی"},
en:{title:"My Pakistan 🇵🇰",sub:"Pakistan is not only problems — beautiful places, hospitable people and hardworking citizens.",over:"Overseas Pakistanis — Salam to You 🌍",overSub:"Heartfelt salam to those working abroad and building the homeland with their remittances.",places:"Places to visit",people:"Our people",guide:"Overseas guide"},
ps:{title:"زما پاکستان 🇵🇰",sub:"پاکستان یوازې ستونزې نه دي — ښکلې سیمې، مېلمه پال خلک او زیارکښ ولس.",over:"بهر مېشتي پاکستانيان — سلام درته 🌍",overSub:"په بل هېواد کې زیار باسي او وطن آبادوي، له زړه سلام ورته.",places:"د ګرځېدو ځایونه",people:"زموږ خلک",guide:"بهر مېشتو لارښود"},
sd:{title:"منهنجو پاڪستان 🇵🇰",sub:"پاڪستان رڳو مسئلا نه آهي — سهڻا هنڌ، مهمان نواز ماڻهو ۽ محنتي عوام.",over:"اوورسيز پاڪستاني — توهان کي سلام 🌍",overSub:"ٻئي ملڪ ۾ محنت ڪري وطن آباد ڪندڙن کي دل سان سلام.",places:"گهمڻ جا هنڌ",people:"اسان جا ماڻهو",guide:"اوورسيز رهنمائي"},
pa:{title:"میرا پاکستان 🇵🇰",sub:"پاکستان صرف مسئلے نئیں — سوہنیاں تھاواں، مہمان نواز لوک تے محنتی عوام۔",over:"اوورسیز پاکستانی — تہانوں سلام 🌍",overSub:"دوجے ملک وچ محنت کر کے وطن آباد کرن والیاں نوں دل توں سلام۔",places:"گھمن والیاں تھاواں",people:"ساڈے لوک",guide:"اوورسیز رہنمائی"}};
const PLACES=[
["🏔️ Hunza","Gilgit-Baltistan. Baltit Fort, Attabad Lake, Passu Cones. Behtareen May–Sep."],
["🏞️ Skardu","Jheelen, Deosai, thanda sehra. Flight ya road. May–Sep."],
["🌲 Swat / Kalam","Sabz wadi, darya, Malam Jabba. Family trip asan."],
["⛰️ Naran Kaghan","Saif-ul-Mulook jheel, Babusar Top. May–Sep."],
["🕌 Lahore","Badshahi Masjid, Shahi Qila, purana shehar, khana."],
["🌊 Karachi","Samandar, Clifton, khana, roshniyon ka shehar."],
["🏛️ Islamabad","Margalla, Faisal Masjid, saaf aur sabz darul hukumat."],
["🏜️ Thar / Cholistan","Sehra, qile, rang birangi tehzeeb."],
["🌴 Gwadar / Makran","Neela samandar, bandargah, Balochistan ka husn."],
["🏺 Mohenjo-daro / Taxila","Hazaaron saal purani tehzeeb, tareekh seekhen."]];
const PEOPLE=[
["🤝 Mehmaan nawazi","Mehmaan ko Allah ki rehmat samajhna hamari pehchan hai. Chai, khana aur izzat har ghar me milti hai."],
["💪 Mehnatkash Pakistani","Kisaan, mazdoor, driver, dukandaar, ustad, nurse, sipahi — yehi log mulk chalate hain."],
["❤️ Mushkil me madad","Selaab, zalzala ya hadsa ho to sab se pehle aam Pakistani hi madad ko pohanchta hai."],
["🌍 Overseas Pakistani","Gulf, UK, Europe, America, Japan — har jagah Pakistani mehnat, imaandari aur watan se mohabbat ki misaal hain."]];
const OVER=[
["💸 Paisay bhejna (Remittance)","Hamesha bank / exchange company / official app se bhejen, hawala/hundi illegal aur khatarnak hai. Raseed sambhalen. Sohni Dharti program me official remittance par points mil sakte hain jo NICOP/passport renewal jaisi services me use hote hain."],
["🪪 NICOP","Bahar rehne wale Pakistani ke liye NADRA ka card. Pak-ID online apply/renew karen, agent ko paisay na dein. NICOP se Pakistan visa-free entry, bank account aur property ka kaam asan hota hai. Expiry se pehle renew karen."],
["🛂 Passport renewal bahar","Pakistani embassy/consulate ya online renewal se. NICOP/CNIC, purana passport aur photos chahiye hote hain. Flight book karne se pehle expiry check karen."],
["🗳️ Vote","Vote ka haq hai. Bahar se vote ka tareeqa election law aur Election Commission (ECP) ke elaan par hai — har election se pehle ECP ki official maloomat check karen, afwaah par na jayen."],
["🏦 Investment / Roshan Digital Account","Bahar se Pakistan bank account (Roshan Digital Account) khul sakta hai. Investment se pehle official bank, fees aur risk samjhen. Zyada munafa ka lalach dene walon se bachen — fraud aam hai."],
["🏠 Watan wapas aana","Wapas aane se pehle: passport/NICOP valid, bachon ke documents, school records, bank aur property kagaz tayyar rakhen. Airport par kisi ajnabi ka samaan na uthayen."],
["🆘 Embassy / Consulate madad","Passport gum, giraftari, hadsa ya maut ki surat me qareebi Pakistani embassy/consulate ko foran call karen. Un ka number phone me pehle se save rakhen. Emergency me local police/ambulance pehle."],
["📞 Helplines","Pakistan me: Police 15, Rescue 1122, Aurat 1099, Bacha 1121, FIA Cyber 1991. Bahar: apne mulk ka emergency number + Pakistani consulate."]];
function renderMera(){
 const t=MERA[lang]||MERA.en, el=document.getElementById("mera");
 if(!el)return;
 document.getElementById("meraTitle").textContent=t.title;
 document.getElementById("meraSub").textContent=t.sub;
 el.innerHTML=
 `<h4>${t.places}</h4><div class="grid">${PLACES.map(p=>`<div class="card"><b>${p[0]}</b><p>${p[1]}</p></div>`).join("")}</div>
  <h4>${t.people}</h4><div class="list">${PEOPLE.map(p=>`<div class="row"><b>${p[0]}</b><p>${p[1]}</p></div>`).join("")}</div>
  <div class="where"><b>${t.over}</b><p>${t.overSub}</p></div>
  <h4>${t.guide}</h4><div class="list">${OVER.map(p=>`<div class="row"><b>${p[0]}</b><p>${p[1]}</p></div>`).join("")}</div>
  <p class="muted">Note: Fees aur rules badal sakte hain — NADRA, passport office, ECP aur embassy ki official maloomat se confirm karen.</p>`;
}
window.renderMera=renderMera;
renderMera();
