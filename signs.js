// Common Signs — aam nishan / pictograms aur un ka matlab.
// Easy English + Roman Urdu. Headings all app languages. Offline.
const SIGNS_T={
en:{title:"Common Signs 🪧",sub:"Road, hospital, ATM aur public jagah ke nishan pehchanen. Tasveer dekhen, matlab parhen.",traffic:"Traffic signs",public:"Public places",safety:"Safety signs",shapes:"Rang aur shape ka matlab",note:"Har sign ka matlab easy English aur Roman Urdu dono me hai."},
ur:{title:"Aam Nishan (Common Signs) 🪧",sub:"Road, hospital, ATM aur public jagah ke nishan pehchanen. Tasveer dekhen, matlab parhen.",traffic:"Traffic ke nishan",public:"Public jagah ke nishan",safety:"Hifazat ke nishan",shapes:"Rang aur shape ka matlab",note:"Har sign ka matlab easy English aur Roman Urdu dono me hai."},
us:{title:"عام نشانات 🪧",sub:"سڑک، ہسپتال، اے ٹی ایم اور عوامی جگہ کے نشان پہچانیں۔ تصویر دیکھیں، مطلب پڑھیں۔",traffic:"ٹریفک نشانات",public:"عوامی جگہ کے نشانات",safety:"حفاظتی نشانات",shapes:"رنگ اور شکل کا مطلب",note:"ہر نشان کا مطلب آسان انگریزی اور رومن اردو دونوں میں ہے۔"},
ps:{title:"عامې نښې 🪧",sub:"د سړک، روغتون، ATM او عامه ځایونو نښې وپېژنئ. انځور وګورئ، مانا ولولئ.",traffic:"ترافیکي نښې",public:"د عامه ځایونو نښې",safety:"د خوندیتوب نښې",shapes:"د رنګ او شکل مانا",note:"د هرې نښې مانا په اسانه انګلیسي او رومن اردو دواړو کې ده."},
sd:{title:"عام نشان 🪧",sub:"روڊ، اسپتال، ATM ۽ عوامي جڳهه جا نشان سڃاڻو. تصوير ڏسو، مطلب پڙهو.",traffic:"ٽريفڪ نشان",public:"عوامي جڳهه جا نشان",safety:"حفاظتي نشان",shapes:"رنگ ۽ شڪل جو مطلب",note:"هر نشان جو مطلب آسان انگريزي ۽ رومن اردو ٻنهي ۾ آهي."},
pa:{title:"عام نشان 🪧",sub:"سڑک، ہسپتال، ATM تے عوامی تھاں دے نشان پچھانو۔ تصویر ویکھو، مطلب پڑھو۔",traffic:"ٹریفک نشان",public:"عوامی تھاں دے نشان",safety:"حفاظتی نشان",shapes:"رنگ تے شکل دا مطلب",note:"ہر نشان دا مطلب آسان انگریزی تے رومن اردو دوواں وچ اے۔"}};
const SIGNS_SHAPES=[
["🔴","Red circle","Laal gola","STOP / not allowed. Do not do it.","Ruko / mana hai. Ye kaam na karen."],
["🔺","Red triangle","Laal tikon","Warning. Danger ahead, go slow.","Khabardar. Aage khatra hai, ahista chalen."],
["🔵","Blue circle / square","Neela gola / chokor","Information. This thing is here, or do this.","Maloomat. Ye cheez yahan hai, ya ye karen."],
["🟢","Green","Hara rang","Safe / go / exit way.","Mehfooz / chalo / bahir nikalne ka rasta."],
["🟡","Yellow","Peela rang","Careful. Slow down and watch.","Ehtiyat. Ahista karen aur dekhen."]];
const COMMON_SIGNS={
traffic:[
["🛑","STOP","Ruko","Stop fully. Look both sides, then go.","Poori tarah ruken. Dono taraf dekhen, phir chalen."],
["⛔","No Entry","Dakhla mana","Do not enter this road.","Is road me dakhil na hon."],
["🚦","Traffic Light","Signal","Red stop, yellow ready, green go.","Laal ruko, peela tayyar, hara chalo."],
["🚸","Pedestrian Crossing","Paidai chalne walon ki jagah","People cross here. Slow down, let them pass.","Log yahan road paar karte hain. Ahista karen, guzarne den."],
["🎒","School Ahead","Aage school","Children ahead. Very slow, no horn.","Aage bachay hain. Bohat ahista, horn na bajayen."],
["➡️","One Way","Ek taraf rasta","Go only this way.","Sirf is taraf jayen."],
["↩️","U-Turn","U-turn","You can turn back here.","Yahan se wapas mur sakte hain."],
["🚫🅿️","No Parking","Parking mana","Do not park here. Challan ho sakta hai.","Yahan gari khari na karen. Challan ho sakta hai."],
["🔇","No Horn","Horn mana","Do not press horn. Hospital / school near.","Horn na bajayen. Hospital ya school qareeb hai."],
["🚏","Bus Stop","Bus adda","Bus stops here. Stand in line.","Bus yahan rukti hai. Line me kharay hon."],
["⛽","Petrol Pump","Petrol pump","Fuel is available here.","Yahan petrol / diesel milta hai."],
["🚧","Road Work","Road par kaam","Workers ahead. Go slow, follow signs.","Aage mazdoor kaam kar rahe hain. Ahista chalen."]],
public:[
["🏥","Hospital","Hospital","Hospital is here. Emergency help.","Yahan hospital hai. Emergency madad milegi."],
["💊","Pharmacy","Dawai ki dukaan","Medicine shop.","Dawai milne ki dukaan."],
["🏧","ATM","ATM","Cash machine. Cover PIN, stand in line, give space.","Paisay nikalne ki machine. PIN chupayen, line me kharay hon, fasla rakhen."],
["🚻","Toilet","Bait-ul-khala","Toilet is here.","Yahan toilet hai."],
["🚰","Drinking Water","Peene ka pani","Clean water to drink.","Peene ke liye saaf pani."],
["🕌","Mosque / Prayer","Masjid / namaz","Place for prayer.","Namaz parhne ki jagah."],
["ℹ️","Information","Maloomat","Ask here for help and information.","Yahan madad aur maloomat milti hai."],
["♿","Wheelchair / Disabled","Mazoor afraad ke liye","Reserved space. Do not block it.","Ye jagah mazoor afraad ke liye hai. Rasta band na karen."],
["👮","Police","Police","Police help is here. Emergency call 15.","Yahan police madad hai. Emergency par 15 call karen."]],
safety:[
["🚭","No Smoking","Sigret mana","Do not smoke here.","Yahan sigret na piyen."],
["🚯","No Littering","Kachra mana","Do not throw garbage. Use dustbin.","Kachra na phenken. Dustbin use karen."],
["⚠️","Danger / Warning","Khatra","Danger ahead. Be careful.","Aage khatra hai. Ehtiyat karen."],
["⚡","Electric Danger","Bijli ka khatra","High voltage. Do not touch.","Tez bijli hai. Haath na lagayen."],
["🧯","Fire Extinguisher","Aag bujhane wala","Use this to put out small fire. Big fire: call 1122.","Choti aag bujhane ke liye. Bari aag ho to 1122 call karen."],
["🚪","Exit","Bahir nikalne ka rasta","Way out. In emergency follow green exit signs.","Bahir ka rasta. Emergency me hare exit nishan follow karen."],
["🔥","Fire / Flammable","Aag lag sakti hai","Keep away from fire and smoking.","Aag aur sigret se door rakhen."],
["☠️","Poison","Zehar","Poison. Do not touch or drink.","Zehar hai. Na chuwen, na piyen."]]};
function signsLang(){try{return typeof lang!=="undefined"&&SIGNS_T[lang]?lang:"en"}catch(e){return "en"}}
function signCard(s){return `<div class="card signCommon"><span class="signIcon" aria-hidden="true">${s[0]}</span><b>${s[1]}</b><p class="signUr">${s[2]}</p><p>${s[3]}</p><p class="muted">${s[4]}</p></div>`}
function renderCommonSigns(){
 let sec=document.getElementById("signsSection");
 if(!sec){
  sec=document.createElement("section");
  sec.id="signsSection";sec.setAttribute("aria-labelledby","signsTitle");
  const shehri=document.getElementById("shehriSection");
  if(shehri&&shehri.parentNode)shehri.after(sec);
  else{const m=document.querySelector("main");if(!m)return;m.appendChild(sec)}
 }
 const t=SIGNS_T[signsLang()];
 sec.innerHTML=`<h3 id="signsTitle">${t.title}</h3><p class="muted">${t.sub}</p><p class="muted">${t.note}</p>
 <h4 class="signsH">${t.shapes}</h4><div class="grid signsGrid">${SIGNS_SHAPES.map(signCard).join("")}</div>
 <h4 class="signsH">${t.traffic}</h4><div class="grid signsGrid">${COMMON_SIGNS.traffic.map(signCard).join("")}</div>
 <h4 class="signsH">${t.public}</h4><div class="grid signsGrid">${COMMON_SIGNS.public.map(signCard).join("")}</div>
 <h4 class="signsH">${t.safety}</h4><div class="grid signsGrid">${COMMON_SIGNS.safety.map(signCard).join("")}</div>`;
}
window.renderCommonSigns=renderCommonSigns;
document.addEventListener("DOMContentLoaded",renderCommonSigns);
if(document.readyState!=="loading")renderCommonSigns();
document.addEventListener("change",e=>{if(e.target&&e.target.id==="langSelect")setTimeout(renderCommonSigns,0)});
