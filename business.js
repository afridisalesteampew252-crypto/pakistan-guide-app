
// Mashhoor Pakistani Business / Brands — offline content, easy Roman Urdu
// Note: ye sirf maloomat hai, kisi brand ki advertisement nahi. Kharidari se pehle khud check karen.
const BIZ_T={
ur:{title:"Mashhoor Pakistani Business 🏭",sub:"Pakistan ki mehnat duniya bhar jati hai — kapra, chawal, aam, football, software aur bohat kuch. Ye hamari pehchan aur rozgaar hai.",sectors:"Bare shobay (sectors)",brands:"Mashhoor brands / companiyan",start:"Naye startups aur IT",tip:"Aam aadmi ke liye faida"},
us:{title:"مشہور پاکستانی کاروبار 🏭",sub:"پاکستان کی محنت دنیا بھر جاتی ہے — کپڑا، چاول، آم، فٹ بال، سافٹ ویئر اور بہت کچھ۔",sectors:"بڑے شعبے",brands:"مشہور برانڈز / کمپنیاں",start:"نئے اسٹارٹ اپس اور آئی ٹی",tip:"عام آدمی کے لیے فائدہ"},
en:{title:"Famous Pakistani Businesses 🏭",sub:"Pakistan's hard work reaches the world — textiles, rice, mangoes, footballs, software and much more.",sectors:"Big sectors",brands:"Famous brands / companies",start:"New startups and IT",tip:"Benefit for common people"},
ps:{title:"مشهور پاکستاني سوداګري 🏭",sub:"د پاکستان زیار نړۍ ته رسېږي — ټوکر، وريجې، آم، فوټبال، سافټویر او ډېر نور.",sectors:"لویې برخې",brands:"مشهور برانډونه / شرکتونه",start:"نوي سټارټ اپ او IT",tip:"عام سړي ته ګټه"},
sd:{title:"مشهور پاڪستاني ڪاروبار 🏭",sub:"پاڪستان جي محنت دنيا تائين پهچي ٿي — ڪپڙو، چانور، انب، فٽبال، سافٽ ويئر ۽ گهڻو ڪجهه.",sectors:"وڏا شعبا",brands:"مشهور برانڊ / ڪمپنيون",start:"نوان اسٽارٽ اپ ۽ IT",tip:"عام ماڻهوءَ لاءِ فائدو"},
pa:{title:"مشہور پاکستانی کاروبار 🏭",sub:"پاکستان دی محنت دنیا تیکر جاندی اے — کپڑا، چاول، امب، فٹبال، سافٹ ویئر تے ہور بہت کجھ۔",sectors:"وڈے شعبے",brands:"مشہور برانڈ / کمپنیاں",start:"نویں سٹارٹ اپ تے IT",tip:"عام بندے لئی فائدہ"}};
const BIZ_SECTORS=[
["🧵 Textiles (Kapra)","Faisalabad kapray ka shehar hai. Pakistan duniya ke bare kapra export karne walon me hai — bed sheet, towel, jeans, T-shirt America/Europe jati hain. Lakhon logon ko rozgaar milta hai."],
["⚽ Sports Goods — Sialkot","Sialkot duniya ke football banane ka markaz hai. World Cup ke football bhi yahan bane hain. Cricket bat, gloves, hockey stick bhi export hote hain."],
["🩺 Surgical Instruments — Sialkot","Operation ke auzaar (surgical tools) Sialkot se duniya ke hospitalon me jate hain. Chhoti workshops me haath ki maharat se bante hain."],
["👞 Leather (Chamra)","Sialkot, Karachi, Lahore se leather jacket, jootay, gloves, bag export hote hain."],
["🍚 Basmati Rice","Punjab ka basmati chawal duniya me mashhoor hai — khushbu aur lamba dana. Gulf, Europe, America jata hai. Kisaan ki mehnat, mulk ki kamai."],
["🥭 Mango (Aam)","Chaunsa, Sindhri, Anwar Ratol — Pakistani aam duniya ka behtareen mana jata hai. Multan, Rahim Yar Khan, Sindh se export hota hai."],
["🍊 Kinnu / Citrus","Sargodha ka kinnu mashhoor hai, sardiyon me export hota hai."],
["💻 IT / Software","Lahore, Karachi, Islamabad se software, apps, freelancing. Pakistani naujawan ghar baithe duniya ke liye kaam karke dollar kamate hain."],
["🧂 Namak — Khewra","Khewra ki namak ki kaan duniya ki bari kaanon me hai. Pink salt (gulabi namak) duniya bhar mashhoor hai."],
["🏺 Handicrafts","Multan ki neeli mitti ke bartan, Sindh ki ajrak/rilli, Peshawar ki chappal, Swat ki shawl, Hunza ke khushk meway — har ilaqay ki pehchan."]];
const BIZ_BRANDS=[
["👕 Khaadi / Gul Ahmed / Sapphire / Alkaram","Kapron ke bare Pakistani brands, bahar mulkon me bhi dukaanen hain."],
["👟 Bata / Servis / Ndure","Jooton ke mashhoor naam, har shehar me milte hain."],
["🥛 Engro / Fauji Foods (Nurpur)","Doodh, khaad, chemical — bari Pakistani companiyan, hazaron rozgaar."],
["🍪 Peek Freans (EBM) / Mitchell's / National Foods","Biscuit, jam, masalay — har ghar ki pehchan, export bhi hota hai."],
["🧴 Hamdard / Qarshi","Rooh Afza aur desi dawaaiyon ke purane mashhoor naam."],
["🏦 Meezan Bank / HBL / UBL","Pakistani bank, Meezan islami banking me duniya me mashhoor hai."],
["📱 Jazz / Zong / Ufone / Telenor","Mobile companiyan, JazzCash/EasyPaisa se aam aadmi paisay bhejta hai."],
["🚗 Pak Suzuki / Indus Motor (Toyota) / Honda Atlas","Pakistan me gariyan banane wali companiyan, hazaron logon ko rozgaar."],
["✈️ PIA","Pakistan ki qomi airline, 1955 se duniya bhar urti hai."],
["🏏 Sports brands — CA, MB Malik, HS","Sialkot ke cricket bat/gloves duniya ke khiladi istemal karte hain."]];
const BIZ_START=[
["🚀 Startups","Bazaar, Daraz, Foodpanda jaisi online companiyan — ghar baithe khana, samaan, dukaan ka samaan milta hai."],
["🧑‍💻 Freelancing","Fiverr/Upwork par Pakistani naujawan design, video, likhai, coding se kamate hain. Mobile aur internet se shuruaat ho sakti hai."],
["🏍️ Online rozgaar","Food delivery, ride (Careem/inDrive), online dukaan — naujawanon ke liye naya rozgaar."],
["⚠️ Fraud se bachen","Zyada munafa, double paisa, crypto lalach — ye fraud hai. Investment se pehle company SECP me registered hai ya nahi, check karen."]];
const BIZ_TIP=[
["🛒 Pakistani cheez khareeden","Apne mulk ki bani cheez khareedne se apne hi logon ko rozgaar milta hai."],
["💼 Rozgaar kahan milega","Factory, dukaan, online kaam — hunar seekhen (silai, computer, electrician, plumbing). Hunar wala kabhi bhooka nahi rehta."],
["🌍 Export ka matlab","Jab hamari cheez bahar bikti hai to mulk me dollar aata hai, rupiya mazboot hota hai, mehngai kam hoti hai."]];
function renderBusiness(){
 const t=BIZ_T[typeof lang!=="undefined"?lang:"en"]||BIZ_T.en;
 let sec=document.getElementById("bizSection");
 if(!sec){
  sec=document.createElement("section");
  sec.id="bizSection";sec.setAttribute("aria-labelledby","bizTitle");
  const mera=document.getElementById("mera");
  const anchor=mera?mera.closest("section"):null;
  if(anchor&&anchor.parentNode)anchor.parentNode.insertBefore(sec,anchor.nextSibling);
  else{const m=document.getElementById("main");if(!m)return;m.appendChild(sec);}
 }
 const cards=a=>`<div class="grid">${a.map(p=>`<div class="card"><b>${p[0]}</b><p>${p[1]}</p></div>`).join("")}</div>`;
 const rows=a=>`<div class="list">${a.map(p=>`<div class="row"><b>${p[0]}</b><p>${p[1]}</p></div>`).join("")}</div>`;
 sec.innerHTML=`<h3 id="bizTitle">${t.title}</h3><p class="muted">${t.sub}</p>
 <h4>${t.sectors}</h4>${cards(BIZ_SECTORS)}
 <h4>${t.brands}</h4>${rows(BIZ_BRANDS)}
 <h4>${t.start}</h4>${rows(BIZ_START)}
 <h4>${t.tip}</h4>${rows(BIZ_TIP)}
 <p class="muted">Note: Ye sirf aam maloomat hai, kisi brand ki advertisement nahi. Kharidari/investment se pehle khud check karen.</p>`;
}
window.renderBusiness=renderBusiness;
document.addEventListener("DOMContentLoaded",renderBusiness);
if(document.readyState!=="loading")renderBusiness();
// Language toggle par dobara render (app.js render ke baad)
document.addEventListener("change",e=>{if(e.target&&e.target.id==="langSelect")setTimeout(renderBusiness,0)});
