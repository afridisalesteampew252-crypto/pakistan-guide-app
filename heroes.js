// Pakistan Guide — Heroes gallery. Real photos: Wikimedia Commons, license verified
// 27 Dec 2026, credit har card par. Jinki free photo nahi mili, unka naam-card hai —
// koi fake/AI tasveer nahi. Offline: photos images/heroes/ me app ke saath.
(function(){
"use strict";
const T={
 en:{title:"Our Heroes 🇵🇰",sub:"People who sacrificed for this land and raised Pakistan's name — before 1947 to today. We are proud of them.",pre:"Before 1947 — the struggle",post:"1947 to today — sacrifice & pride",photo:"Photo",nophoto:"No free photo available — name card only, no fake picture.",src:"Source & licence"},
 ur:{title:"Hamare Heroes 🇵🇰",sub:"Jinhon ne is mulk ke liye qurbani di aur Pakistan ka naam uncha kiya — 1947 se pehle se aaj tak. Hamein in par fakhar hai.",pre:"1947 se pehle — jiddo-jehad",post:"1947 se aaj tak — qurbani aur fakhar",photo:"Tasveer",nophoto:"Free tasveer nahi mili — sirf naam card, koi fake tasveer nahi.",src:"Source aur licence"},
 us:{title:"ہمارے ہیروز 🇵🇰",sub:"جنہوں نے اس ملک کے لیے قربانی دی اور پاکستان کا نام اونچا کیا — 1947 سے پہلے سے آج تک۔ ہمیں ان پر فخر ہے۔",pre:"1947 سے پہلے — جدوجہد",post:"1947 سے آج تک — قربانی اور فخر",photo:"تصویر",nophoto:"مفت تصویر نہیں ملی — صرف نام کارڈ، کوئی جعلی تصویر نہیں۔",src:"ماخذ اور لائسنس"},
 ps:{title:"زموږ اتلان 🇵🇰",sub:"هغه خلک چې د دې هېواد لپاره یې قرباني ورکړه او د پاکستان نوم یې لوړ کړ.",pre:"له 1947 مخکې",post:"له 1947 تر نن",photo:"انځور",nophoto:"وړیا انځور نشته — یوازې نوم.",src:"سرچینه او جواز"},
 sd:{title:"اسان جا هيرو 🇵🇰",sub:"جن هن ملڪ لاءِ قرباني ڏني ۽ پاڪستان جو نالو مٿي ڪيو.",pre:"1947 کان اڳ",post:"1947 کان اڄ تائين",photo:"تصوير",nophoto:"مفت تصوير ناهي — رڳو نالو.",src:"ذريعو ۽ لائسنس"},
 pa:{title:"ساڈے ہیرو 🇵🇰",sub:"جنہاں نے اس ملک لئی قربانی دتی تے پاکستان دا ناں اچا کیتا۔",pre:"1947 توں پہلاں",post:"1947 توں اج تک",photo:"تصویر",nophoto:"مفت تصویر نئیں ملی — صرف ناں کارڈ۔",src:"ذریعہ تے لائسنس"}
};
// [era, name, years, what, img, credit, licence, sourceUrl]
const H=[
["pre","Sir Syed Ahmad Khan","1817–1898","Education for Muslims — Aligarh movement. Qaum ko parhna sikhaya.","sirsyed","Unknown author","Public domain","https://commons.wikimedia.org/wiki/File:Syed_Ahmad_Khan_1907.jpg"],
["pre","Allama Muhammad Iqbal","1877–1938","Poet of the East — Pakistan ka khwab diya, khudi ka paigham.","iqbal","Wikimedia Commons","Public domain","https://commons.wikimedia.org/wiki/File:Muhammad_Iqbal_in_1931.jpg"],
["pre","Chaudhry Rahmat Ali","1897–1951","1933 me lafz 'Pakistan' diya.",null,null,null,null],
["pre","Quaid-e-Azam Muhammad Ali Jinnah","1876–1948","Founder of Pakistan — qanoon aur azadi ki jang jeeti.","jinnah","Unknown author","Public domain","https://commons.wikimedia.org/wiki/File:Jinnah1945c.jpg"],
["pre","Fatima Jinnah","1893–1967","Madar-e-Millat — Quaid ka saath, auraton ki rehnuma.","fatima","Hamzakhanworld","CC BY-SA 3.0","https://commons.wikimedia.org/wiki/File:Muhammad_Ali_Jinnah_with_sister_Fatima_Jinnah_(cropped).JPG"],
["pre","Liaquat Ali Khan","1895–1951","First Prime Minister — 1951 me shaheed hue.","liaquat","Unknown author","Public domain","https://commons.wikimedia.org/wiki/File:Liaquat_Ali_Khan_1945.jpg"],
["post","Major Raja Aziz Bhatti Shaheed","1928–1965","1965 war hero, Nishan-e-Haider — akhri dam tak lara.",null,null,null,null],
["post","Pilot Officer Rashid Minhas Shaheed","1951–1971","Youngest Nishan-e-Haider — jahaz dushman ke haath na lagne diya.","minhas","Muhammad Imran Saeed","CC BY 2.0","https://commons.wikimedia.org/wiki/File:Rashid_Minhas_(4876224271).jpg"],
["post","Dr Abdus Salam","1926–1996","Pakistan's first Nobel Prize — physics, 1979.","salam","Molendijk, Bart / Anefo","CC BY-SA 3.0 NL","https://commons.wikimedia.org/wiki/File:Abdus_Salam_1987.jpg"],
["post","Benazir Bhutto","1953–2007","Muslim world ki pehli khatoon Prime Minister — 2007 me shaheed.","benazir","Oliver Mark","CC BY-SA 4.0","https://commons.wikimedia.org/wiki/File:Oliver_Mark_-_Benazir_Bhutto,_Dubai_2006_(cropped).jpg"],
["post","Abdul Sattar Edhi","1928–2016","Duniya ki sab se bari ambulance service — insaniyat ki misaal.","edhi","Hussain","CC BY-SA 3.0","https://commons.wikimedia.org/wiki/File:Abdul_Sattar_Edhi.jpg"],
["post","Dr Ruth Pfau","1929–2017","Leprosy ke khilaf zindagi bhar jang — Pakistan ki Maa.","ruth","Bernd Hartung","CC BY-SA 4.0","https://commons.wikimedia.org/wiki/File:DrRuthPfauPakistan.jpg"],
["post","Arfa Karim","1995–2012","9 saal ki umar me Microsoft certified — Pakistan ka naam roshan kiya.",null,null,null,null],
["post","Aitzaz Hasan Shaheed","1999–2014","School ke bahar khudkush hamla-awar ko roka, doston ko bachaya.",null,null,null,null],
["post","Malala Yousafzai","1997–","Girls education — youngest Nobel Peace Prize, 2014.","malala","Jonathan Mazin","CC BY-SA 4.0","https://commons.wikimedia.org/wiki/File:Malala_at_the_2026_Nobel_Peace_Prize_Ceremony_(cropped).jpg"],
["post","Arshad Nadeem","1997–","Olympic javelin gold 2024 — 92.97m, Pakistan ka fakhar.","arshad","Erik van Leeuwen","GFDL","https://commons.wikimedia.org/wiki/File:Arshad_Nadeem_Budapest_2023_(cropped).jpg"]
];
function L(){try{return typeof lang!=="undefined"&&T[lang]?lang:"en"}catch(e){return "en"}}
function card(h,t){
 const [era,name,years,what,img,credit,lic,src]=h;
 const initials=name.replace(/^(Sir|Dr|Major Raja|Pilot Officer|Quaid-e-Azam|Chaudhry|Allama)\s+/,"").split(" ").slice(0,2).map(w=>w[0]).join("");
 const pic=img?`<img class="heroImg" src="images/heroes/${img}.jpg" alt="${name}" loading="lazy" width="320" height="400">`
  :`<div class="heroImg heroNoImg" aria-hidden="true"><span>${initials}</span></div>`;
 const cred=img?`<p class="heroCredit">${t.photo}: ${credit} · ${lic} · <a href="${src}" target="_blank" rel="noopener">${t.src}</a></p>`
  :`<p class="heroCredit">${t.nophoto}</p>`;
 return `<article class="card heroCard">${pic}<b>${name}</b><p class="heroYears">${years}</p><p>${what}</p>${cred}</article>`;
}
function renderHeroes(){
 let sec=document.getElementById("heroesSection");
 if(!sec){sec=document.createElement("section");sec.id="heroesSection";sec.setAttribute("aria-labelledby","heroesTitle");
  const main=document.getElementById("main");if(main)main.appendChild(sec);}
 const t=T[L()];
 sec.innerHTML=`<h3 id="heroesTitle">${t.title}</h3><p class="muted">${t.sub}</p>
 <h4 class="heroesH">${t.pre}</h4><div class="grid heroesGrid">${H.filter(h=>h[0]==="pre").map(h=>card(h,t)).join("")}</div>
 <h4 class="heroesH">${t.post}</h4><div class="grid heroesGrid">${H.filter(h=>h[0]==="post").map(h=>card(h,t)).join("")}</div>`;
}
window.renderHeroes=renderHeroes;
document.addEventListener("DOMContentLoaded",renderHeroes);
if(document.readyState!=="loading")renderHeroes();
document.addEventListener("change",e=>{if(e.target&&e.target.id==="langSelect")setTimeout(renderHeroes,0)});
})();
