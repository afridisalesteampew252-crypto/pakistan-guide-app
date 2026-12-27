// Radio stations + emergency listening — Pakistan Guide.
// Frequencies checked 27 Dec 2026 from Radio Pakistan (radio.gov.pk).
// IMPORTANT: Pakistan has NO single dedicated emergency radio frequency
// found in official sources. In a disaster, NDMA warnings come on TV,
// Radio Pakistan, local FM, the NDMA app, SMS and mosque loudspeakers.
// Do not invent an "emergency frequency" — tune FM 93 / FM 101 / local FM.
const RADIO_T={
en:{title:"Radio & Emergency Listening 📻",sub:"When mobile and internet stop, radio still works. Save your city station now, before an emergency.",emg:"Emergency: which frequency?",stations:"Radio Pakistan stations",am:"AM / Medium Wave (long distance)",fm:"Well-known FM in big cities",tips:"Disaster listening guide",sources:"Official sources — check yourself"},
ur:{title:"Radio aur Emergency Sunna 📻",sub:"Mobile aur internet band ho jaye to radio phir bhi chalta hai. Emergency se pehle apne sheher ka station save kar len.",emg:"Emergency: konsi frequency?",stations:"Radio Pakistan stations",am:"AM / Medium Wave (door tak awaz)",fm:"Bare shehron ke mashhoor FM",tips:"Aafat me radio sunne ki guide",sources:"Official sources — khud check karen"},
us:{title:"ریڈیو اور ایمرجنسی سننا 📻",sub:"موبائل اور انٹرنیٹ بند ہو جائے تو ریڈیو پھر بھی چلتا ہے۔ ایمرجنسی سے پہلے اپنے شہر کا اسٹیشن محفوظ کر لیں۔",emg:"ایمرجنسی: کون سی فریکوئنسی؟",stations:"ریڈیو پاکستان اسٹیشنز",am:"اے ایم / میڈیم ویو (دور تک آواز)",fm:"بڑے شہروں کے مشہور ایف ایم",tips:"آفت میں ریڈیو سننے کی رہنما",sources:"آفیشل سورسز — خود چیک کریں"},
ps:{title:"راډیو او بېړنی اورېدل 📻",sub:"موبایل او انټرنیټ بند شي نو راډیو بیا هم چلېږي. له بېړني حالت مخکې د خپل ښار سټیشن خوندي کړئ.",emg:"بېړنی حالت: کومه فریکوینسي؟",stations:"راډیو پاکستان سټیشنونه",am:"AM / منځنۍ څپه (لرې واټن)",fm:"په لویو ښارونو کې مشهور FM",tips:"په ناورین کې د راډیو اورېدلو لارښود",sources:"رسمي سرچینې — پخپله وګورئ"},
sd:{title:"ريڊيو ۽ ايمرجنسي ٻڌڻ 📻",sub:"موبائيل ۽ انٽرنيٽ بند ٿي وڃي ته ريڊيو پوءِ به هلي ٿو. ايمرجنسي کان اڳ پنهنجي شهر جو اسٽيشن محفوظ ڪريو.",emg:"ايمرجنسي: ڪهڙي فريڪوئنسي؟",stations:"ريڊيو پاڪستان اسٽيشن",am:"AM / ميڊيم ويو (پري تائين آواز)",fm:"وڏن شهرن جا مشهور FM",tips:"آفت ۾ ريڊيو ٻڌڻ جي رهنما",sources:"آفيشل ذريعا — پاڻ چيڪ ڪريو"},
pa:{title:"ریڈیو تے ایمرجنسی سننا 📻",sub:"موبائل تے انٹرنیٹ بند ہو جائے تے ریڈیو فیر وی چلدا اے۔ ایمرجنسی توں پہلاں اپنے شہر دا اسٹیشن محفوظ کر لو۔",emg:"ایمرجنسی: کہڑی فریکوئنسی؟",stations:"ریڈیو پاکستان اسٹیشن",am:"AM / میڈیم ویو (دور تک آواز)",fm:"وڈے شہراں دے مشہور FM",tips:"آفت وچ ریڈیو سنن دی رہنما",sources:"آفیشل ذریعے — آپ چیک کرو"}};
const RADIO_EMG=[
["⚠️ No single emergency frequency","Pakistan me ek alag national emergency frequency official sources me nahi mili. Koi number invent na karen. Disaster warning TV, Radio Pakistan, local FM, NDMA app, SMS aur masjid loudspeaker se aati hai."],
["1️⃣ Pehle FM 93 lagayen","Radio Pakistan FM 93 news aur community station hai. Rawalpindi me 93.5, zyada tar shehron me 93.0."],
["2️⃣ Phir FM 101","Radio Pakistan FM 101 bhi khabren aur elan chalata hai — zyada tar shehron me 101.0."],
["3️⃣ Phir apna local FM","Apne sheher ka local FM station bhi sunen. Local elan (rasta band, relief camp) aksar wahin aata hai."],
["4️⃣ FM kamzor ho to AM","AM / Medium Wave door tak jata hai. Battery radio par AM try karen, khaas kar pahari aur door ilaqon me."]];
const RADIO_STATIONS=[
["📻 FM 93 — Radio Pakistan (news)","Rawalpindi (93.5), Lahore, Faisalabad, Multan, Mianwali, Karachi, Hyderabad, Abbottabad, Gilgit, Skardu, Muzaffarabad, Chitral, Gwadar."],
["🎵 FM 101 — Radio Pakistan","Islamabad, Lahore, Karachi, Peshawar, Quetta, Faisalabad, Sialkot, Hyderabad, Multan, Larkana, Mithi, Bhit Shah, Khairpur, Kohat, Bannu, Sargodha, Mirpur, Bahawalpur, Abbottabad."],
["🕌 Saut-ul-Quran FM 93.4","Quran tilawat aur tarjuma — Islamabad, Lahore, Karachi, Quetta, Peshawar, Narowal."]];
const RADIO_AM=[
["Islamabad","585 kHz"],["Lahore","1332 kHz"],["Karachi","639 kHz"],["Peshawar","1170 kHz"],
["Quetta","1134 kHz"],["Multan","1035 kHz"],["Bahawalpur","1341 kHz"],["Hyderabad","1008 kHz"],
["D.I. Khan","711 kHz"],["Gilgit","1512 kHz"],["Skardu","1557 kHz"],["Mirpur","936 kHz"]];
const RADIO_FM=[
["FM 100","Islamabad, Lahore, Karachi aur doosre sheher"],
["City FM 89 / FM 91","Bare shehron me, English + music"],
["Mast FM 103","Karachi, Lahore, Multan, Faisalabad"],
["Hum FM 106.2","Islamabad, Lahore, Karachi, Peshawar, Sukkur"],
["Mera FM 107.4","Karachi, Lahore, Islamabad, Peshawar, Sialkot, Bahawalpur"],
["Note","Har sheher me station alag ho sakta hai. Radio par scan kar ke apna local station pehchanen aur preset save kar len."]];
const RADIO_TIPS=[
["🔋 Battery radio ghar rakhen","Chota battery ya hand-crank radio + extra battery. Bijli jaye to yehi kaam aayega. Car radio bhi use ho sakta hai."],
["🎧 Phone FM + earphone","Bohat se phones me FM radio hota hai. Wired earphone antenna ka kaam karta hai — baghair earphone signal kamzor hoga."],
["📌 Preset save karen","Aaj hi FM 93, FM 101 aur local FM preset me save kar len. Emergency me dhundna mushkil hota hai."],
["🕐 Har ghante khabren sunen","Disaster me Radio Pakistan har ghante bulletin deta hai. Elan likh len: jagah, waqt, kya karna hai."],
["📢 Afwah agay na bhejen","Radio par suni baat bhi official elan se confirm karen. WhatsApp forward khabar nahi hoti."],
["📱 NDMA app bhi rakhen","PAK NDMA-Disaster Alert app install karen. Radio + app + SMS, teeno rakhen — ek band ho to doosra chale."]];
const RADIO_SOURCES=[
["📻 Radio Pakistan — live streaming","https://www.radio.gov.pk/live-streaming"],
["📻 Radio Pakistan — FM stations","https://www.radio.gov.pk/fm-station"],
["🆘 NDMA — disaster alerts","https://ndma.gov.pk"],
["🌦️ PMD — mausam","https://www.pmd.gov.pk"]];
function renderRadio(){
 const t=RADIO_T[typeof lang!=="undefined"?lang:"en"]||RADIO_T.en;
 let sec=document.getElementById("radioSection");
 if(!sec){
  sec=document.createElement("section");sec.id="radioSection";sec.setAttribute("aria-labelledby","radioTitle");
  const home=document.getElementById("view-home");
  const mulk=document.getElementById("mulkSection");
  if(mulk&&mulk.parentNode)mulk.parentNode.insertBefore(sec,mulk.nextSibling);
  else if(home)home.appendChild(sec);
  else{const m=document.querySelector("main");if(!m)return;m.appendChild(sec);}
 }
 const cards=a=>`<div class="grid">${a.map(p=>`<div class="card"><b>${p[0]}</b><p>${p[1]}</p></div>`).join("")}</div>`;
 const rows=a=>`<div class="list">${a.map(p=>`<div class="row"><b>${p[0]}</b><p>${p[1]}</p></div>`).join("")}</div>`;
 sec.innerHTML=`<h3 id="radioTitle">${t.title}</h3><p class="muted">${t.sub}</p>
 <h4>${t.emg}</h4>${cards(RADIO_EMG)}
 <h4>${t.stations}</h4>${rows(RADIO_STATIONS)}
 <h4>${t.am}</h4><div class="grid">${RADIO_AM.map(p=>`<div class="card"><b>${p[0]}</b><p>${p[1]}</p></div>`).join("")}</div>
 <h4>${t.fm}</h4>${rows(RADIO_FM)}
 <h4>${t.tips}</h4>${cards(RADIO_TIPS)}
 <h4>${t.sources}</h4><div class="list">${RADIO_SOURCES.map(p=>`<div class="row"><b>${p[0]}</b><p><a href="${p[1]}" target="_blank" rel="noopener">${p[1]} ↗</a></p></div>`).join("")}</div>`;
}
window.renderRadio=renderRadio;
document.addEventListener("DOMContentLoaded",()=>setTimeout(renderRadio,0));
if(document.readyState!=="loading")setTimeout(renderRadio,0);
document.addEventListener("change",e=>{if(e.target&&e.target.id==="langSelect")setTimeout(renderRadio,0)});
