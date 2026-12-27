// ============================================================
// MULK ME KYA CHAL RAHA HAI — MANUAL UPDATE FILE
// Nayi update dalne ke liye sirf neeche UPDATES list me ek line add karen:
// ["2026-12-27","🚨 Emergency / 🌦️ Mausam / 🏛️ Sarkari / 🎉 Achi khabar","Title","Easy words me tafseel","Source ka link"]
// Sirf official source se confirm khabar dalen. Fake news bilkul nahi.
// Aakhri update ki tareekh bhi badal dein: LAST_UPDATED
// ============================================================
const LAST_UPDATED="2026-12-27";
const UPDATES=[
 // Misal (comment hai, asal update nahi):
 // ["2026-12-27","🌦️ Mausam","Barish ki peshgoi","PMD ke mutabiq kal barish ho sakti hai.","https://www.pmd.gov.pk"],
];
const MULK_T={
ur:{title:"Mulk Me Kya Chal Raha Hai 🇵🇰",sub:"Emergency, mausam aur sarkari updates — sirf official source se confirm khabar. Fake news nahi.",empty:"Abhi koi nayi update nahi. Emergency ho to neeche official sources dekhen aur 15 / 1122 par call karen.",sources:"Official sources — khud check karen",emg:"Emergency me kya karen",updated:"Aakhri update"},
us:{title:"ملک میں کیا چل رہا ہے 🇵🇰",sub:"ایمرجنسی، موسم اور سرکاری اپڈیٹس — صرف آفیشل سورس سے تصدیق شدہ خبر۔",empty:"ابھی کوئی نئی اپڈیٹ نہیں۔ ایمرجنسی ہو تو نیچے آفیشل سورسز دیکھیں اور 15 / 1122 پر کال کریں۔",sources:"آفیشل سورسز — خود چیک کریں",emg:"ایمرجنسی میں کیا کریں",updated:"آخری اپڈیٹ"},
en:{title:"What's Happening in Pakistan 🇵🇰",sub:"Emergency, weather and official updates — only news confirmed from official sources. No fake news.",empty:"No new update right now. In an emergency, check the official sources below and call 15 / 1122.",sources:"Official sources — check yourself",emg:"What to do in an emergency",updated:"Last updated"},
ps:{title:"په هېواد کې څه روان دي 🇵🇰",sub:"بېړني، هوا او دولتي تازه معلومات — یوازې له رسمي سرچینې تایید شوي خبرونه. جعلي خبر نه.",empty:"اوس کوم تازه خبر نشته. بېړني حالت کې لاندې رسمي سرچینې وګورئ او 15 / 1122 ته زنګ ووهئ.",sources:"رسمي سرچینې — پخپله وګورئ",emg:"په بېړني حالت کې څه وکړئ",updated:"وروستی تازه کول"},
sd:{title:"ملڪ ۾ ڇا هلي رهيو آهي 🇵🇰",sub:"ايمرجنسي، موسم ۽ سرڪاري اپڊيٽ — رڳو آفيشل ذريعي تان تصديق ٿيل خبر. ڪوڙي خبر نه.",empty:"هاڻي ڪا نئين اپڊيٽ ناهي. ايمرجنسي ۾ هيٺ آفيشل ذريعا ڏسو ۽ 15 / 1122 تي ڪال ڪريو.",sources:"آفيشل ذريعا — پاڻ چيڪ ڪريو",emg:"ايمرجنسي ۾ ڇا ڪريو",updated:"آخري اپڊيٽ"},
pa:{title:"ملک وچ کی چل رہیا اے 🇵🇰",sub:"ایمرجنسی، موسم تے سرکاری اپڈیٹ — صرف آفیشل ذریعے توں تصدیق شدہ خبر۔ جھوٹی خبر نئیں۔",empty:"ہن کوئی نویں اپڈیٹ نئیں۔ ایمرجنسی وچ ہیٹھاں آفیشل ذریعے ویکھو تے 15 / 1122 تے کال کرو۔",sources:"آفیشل ذریعے — آپ چیک کرو",emg:"ایمرجنسی وچ کی کرو",updated:"آخری اپڈیٹ"}};
const MULK_SOURCES=[
["🌦️ Mausam (PMD)","Pakistan Meteorological Department — barish, garmi, zalzala ki maloomat.","https://www.pmd.gov.pk"],
["🆘 Aafat (NDMA)","National Disaster Management Authority — sailab, zalzala, emergency hidayat.","https://ndma.gov.pk"],
["🚑 Rescue 1122","Punjab Emergency Service — ambulance, aag, hadsa.","https://www.rescue.gov.pk"],
["🏛️ Hukumat-e-Pakistan","Official government portal — sarkari elan aur khidmat.","https://www.pakistan.gov.pk"],
["🗳️ Election Commission","Vote aur election ki official maloomat.","https://www.ecp.gov.pk"],
["🪪 NADRA","CNIC / NICOP ki official maloomat.","https://www.nadra.gov.pk"]];
const MULK_EMG=[
["🚨 Foran khatra","Police 15, Rescue 1122. Pehle mehfooz jagah jayen, phir call karen."],
["📢 Afwah par yaqeen na karen","WhatsApp forward khabar nahi hoti. Official source par check karen, phir agay bhejen."],
["🤝 Padosi ki madad","Emergency me pehli madad padosi karta hai. Buzurgon aur bachon ka khayal rakhen."]];
function renderMulk(){
 const t=MULK_T[typeof lang!=="undefined"?lang:"en"]||MULK_T.en;
 let sec=document.getElementById("mulkSection");
 if(!sec){
  sec=document.createElement("section");sec.id="mulkSection";sec.setAttribute("aria-labelledby","mulkTitle");
  const lead=document.getElementById("leadSection");
  const picto=document.getElementById("pictoTitle");
  if(lead&&lead.parentNode)lead.parentNode.insertBefore(sec,lead.nextSibling);
  else if(picto){const s=picto.closest("section");s.parentNode.insertBefore(sec,s);}
  else{const m=document.querySelector("main");if(!m)return;m.appendChild(sec);}
 }
 const ups=UPDATES.length?UPDATES.map(p=>`<div class="row"><b>${p[1]} — ${p[2]}</b><p class="muted">${p[0]}</p><p>${p[3]}</p>${p[4]?`<p><a href="${p[4]}" target="_blank" rel="noopener">Source ↗</a></p>`:""}</div>`).join("")
  :`<div class="row"><p>${t.empty}</p></div>`;
 const src=MULK_SOURCES.map(p=>`<div class="row"><b>${p[0]}</b><p>${p[1]}</p><p><a href="${p[2]}" target="_blank" rel="noopener">${p[2]} ↗</a></p></div>`).join("");
 const cards=a=>`<div class="grid">${a.map(p=>`<div class="card"><b>${p[0]}</b><p>${p[1]}</p></div>`).join("")}</div>`;
 sec.innerHTML=`<h3 id="mulkTitle">${t.title}</h3><p class="muted">${t.sub}</p>
 <p class="muted">${t.updated}: ${LAST_UPDATED}</p>
 <div class="list">${ups}</div>
 <h4>${t.emg}</h4>${cards(MULK_EMG)}
 <h4>${t.sources}</h4><div class="list">${src}</div>`;
}
window.renderMulk=renderMulk;
document.addEventListener("DOMContentLoaded",renderMulk);
if(document.readyState!=="loading")renderMulk();
document.addEventListener("change",e=>{if(e.target&&e.target.id==="langSelect")setTimeout(renderMulk,0)});
