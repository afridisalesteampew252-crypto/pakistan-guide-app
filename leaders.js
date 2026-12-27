// Tourist / Influencer Leaderboard — real face of Pakistan, easy Roman Urdu, offline
// Note: ye ranking views/followers par nahi, Pakistan aakar asal zindagi dikhane par hai. Koi number invent nahi kiya.
const LEAD_T={
ur:{title:"Pakistan Dikhane Walay 🌍",sub:"Duniya bhar ke musafir jo Pakistan aye aur asal Pakistan dikhaya — mehmaan nawazi, pahar, khana aur log, jo international media aksar nahi dikhata.",board:"Leaderboard — kis ne kya dikhaya",real:"Asal chehra",tip:"Aap bhi dikhayen"},
us:{title:"پاکستان دکھانے والے 🌍",sub:"دنیا بھر کے مسافر جو پاکستان آئے اور اصل پاکستان دکھایا — مہمان نوازی، پہاڑ، کھانا اور لوگ۔",board:"لیڈر بورڈ — کس نے کیا دکھایا",real:"اصل چہرہ",tip:"آپ بھی دکھائیں"},
en:{title:"Showing the Real Pakistan 🌍",sub:"Travellers from around the world who came to Pakistan and showed its real face — hospitality, mountains, food and people that international media often misses.",board:"Leaderboard — who showed what",real:"The real face",tip:"You show it too"},
ps:{title:"رښتینی پاکستان ښودونکي 🌍",sub:"د نړۍ ګرځندویان چې پاکستان ته راغلل او رښتینی مخ یې وښود — مېلمه پالنه، غرونه، خواړه او خلک.",board:"لیډر بورډ — چا څه وښودل",real:"رښتینی مخ",tip:"تاسو یې هم وښایئ"},
sd:{title:"اصل پاڪستان ڏيکارڻ وارا 🌍",sub:"دنيا جا مسافر جيڪي پاڪستان آيا ۽ اصل چهرو ڏيکاريو — مهمان نوازي، جبل، کاڌو ۽ ماڻهو.",board:"ليڊر بورڊ — ڪنهن ڇا ڏيکاريو",real:"اصل چهرو",tip:"توهان به ڏيکاريو"},
pa:{title:"اصل پاکستان وکھان والے 🌍",sub:"دنیا دے مسافر جیہڑے پاکستان آئے تے اصل چہرہ وکھایا — مہمان نوازی، پہاڑ، کھانا تے لوک۔",board:"لیڈر بورڈ — کس نے کی وکھایا",real:"اصل چہرہ",tip:"تسی وی وکھاؤ"}};
const LEADERS=[
["🥇 Eva Zu Beck","Poland se musafir. Pakistan ke paharon aur logon par mashhoor videos banayen, baar baar Pakistan ayen. Mehmaan nawazi duniya ko dikhayi.","https://www.youtube.com/@EvaZuBeck"],
["🥈 Drew Binsky","America se musafir, har mulk ghoomne walay. Pakistan aakar khana, bazaar aur logon ki mohabbat dikhayi.","https://www.youtube.com/@DrewBinsky"],
["🥉 Rosie Gabrielle","Canada se motorcycle musafir. Akele bike par Pakistan ghoomi, Hunza se Karachi tak asal zindagi dikhayi.","https://www.youtube.com/@RosieGabrielle"],
["🏍️ Luke Damant","Australia se naujawan musafir. Pakistan me lamba safar kiya, aam logon ke saath raha, roz ki zindagi dikhayi.","https://www.youtube.com/@LukeDamant"],
["🍜 Trevor James (Food Ranger)","Canada se food musafir. Lahore aur Karachi ke khano par videos — nihari, biryani, bazaar ka khana duniya tak gaya.","https://www.youtube.com/@TheFoodRanger"],
["🍛 Mark Wiens","America/Thailand se food musafir. Pakistan ke khano aur mehmaan nawazi ki tareef duniya bhar me ki.","https://www.youtube.com/@MarkWiens"],
["🚶 Jay Palfrey","England se musafir. Pakistan ke shehar aur gaon paidal ghoom kar aam aadmi ki zindagi dikhayi.","https://www.youtube.com/@JayPalfrey"]];
const LEAD_REAL=[
["🤝 Mehmaan Nawazi","Har musafir ek hi baat kehta hai: Pakistani ajnabi ko ghar bula kar khana khilata hai, chai pilata hai, paisay nahi leta. Ye asal Pakistan hai."],
["🏔️ Pahar aur Wadiyan","Hunza, Skardu, Swat, Naran — duniya ke unche pahar, saaf jheelen, khamosh wadiyan. Tasveer se zyada khoobsurat asal me."],
["🍽️ Khana","Biryani, nihari, karahi, chapli kebab, chai — har shehar ka apna zaiqa. Food musafir Pakistan ko khane ki jannat kehte hain."],
["😊 Log","Bazaar wala, driver, dukandaar — muskurahat aur madad. Media khabar dikhata hai, musafir insan dikhata hai."]];
const LEAD_TIP=[["📱 Apna Pakistan dikhayen","Apne shehar, gaon, khane aur logon ki achi video/tasveer share karen. Ek achi kahani hazaar buri khabron ka jawab hai. Kisi ki private tasveer bina ijazat na lagayen."]];
function renderLeaders(){
 const t=LEAD_T[typeof lang!=="undefined"?lang:"en"]||LEAD_T.en;
 let sec=document.getElementById("leadSection");
 if(!sec){
  sec=document.createElement("section");sec.id="leadSection";sec.setAttribute("aria-labelledby","leadTitle");
  const ach=document.getElementById("achSection");
  if(ach&&ach.parentNode)ach.parentNode.insertBefore(sec,ach.nextSibling);
  else{const m=document.querySelector("main");if(!m)return;m.appendChild(sec);}
 }
 const rows=LEADERS.map((p,i)=>`<div class="row"><b>${i+1}. ${p[0]}</b><p>${p[1]}</p><p><a href="${p[2]}" target="_blank" rel="noopener">Videos dekhen ↗</a></p></div>`).join("");
 const cards=a=>`<div class="grid">${a.map(p=>`<div class="card"><b>${p[0]}</b><p>${p[1]}</p></div>`).join("")}</div>`;
 sec.innerHTML=`<h3 id="leadTitle">${t.title}</h3><p class="muted">${t.sub}</p>
 <h4>${t.board}</h4><div class="list">${rows}</div>
 <h4>${t.real}</h4>${cards(LEAD_REAL)}
 <h4>${t.tip}</h4>${cards(LEAD_TIP)}`;
}
window.renderLeaders=renderLeaders;
document.addEventListener("DOMContentLoaded",renderLeaders);
if(document.readyState!=="loading")renderLeaders();
document.addEventListener("change",e=>{if(e.target&&e.target.id==="langSelect")setTimeout(renderLeaders,0)});
