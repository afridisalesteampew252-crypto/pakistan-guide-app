// 60-Second Cards — democracy, merit, Islamic values, humanity, modern problems.
// Gen Z ke liye: short, easy, ek card = ek minute. Offline, koi data nahi.
const Q60_T={
en:{title:"⚡ 60-Second Cards",sub:"No time? One card, one minute. Democracy, merit, Islam, humanity and today's problems — short and easy.",all:"All",know:"Know",do:"Do today",dont:"Don't",swipe:"Swipe → tap a topic to filter"},
ur:{title:"⚡ 60-Second Cards",sub:"Waqt kam hai? Ek card, ek minute. Democracy, merit, Islam, insaniyat aur aaj ke maslay — short aur asan.",all:"Sab",know:"Samjho",do:"Aaj karo",dont:"Na karo",swipe:"Swipe karen → topic dabayen"},
us:{title:"⚡ 60 سیکنڈ کارڈز",sub:"وقت کم ہے؟ ایک کارڈ، ایک منٹ۔ جمہوریت، میرٹ، اسلام، انسانیت اور آج کے مسائل — مختصر اور آسان۔",all:"سب",know:"سمجھیں",do:"آج کریں",dont:"نہ کریں",swipe:"سوائپ کریں ← موضوع دبائیں"},
ps:{title:"⚡ 60 ثانیې کارتونه",sub:"وخت کم دی؟ یو کارت، یوه دقیقه. ډیموکراسي، وړتیا، اسلام، انسانیت او نننۍ ستونزې — لنډ او اسانه.",all:"ټول",know:"پوه شئ",do:"نن وکړئ",dont:"مه کوئ",swipe:"سوایپ کړئ ← موضوع وټاکئ"},
sd:{title:"⚡ 60 سيڪنڊ ڪارڊ",sub:"وقت گهٽ آهي؟ هڪ ڪارڊ، هڪ منٽ. جمهوريت، ميرٽ، اسلام، انسانيت ۽ اڄ جا مسئلا — مختصر ۽ آسان.",all:"سڀ",know:"سمجهو",do:"اڄ ڪريو",dont:"نه ڪريو",swipe:"سوائپ ڪريو ← موضوع دٻايو"},
pa:{title:"⚡ 60 سیکنڈ کارڈ",sub:"ویلا گھٹ اے؟ اک کارڈ، اک منٹ۔ جمہوریت، میرٹ، اسلام، انسانیت تے اج دے مسئلے — نکا تے سوکھا۔",all:"سارے",know:"سمجھو",do:"اج کرو",dont:"نہ کرو",swipe:"سوائپ کرو ← موضوع دباؤ"}};
const Q60_TOPICS=[["democracy","🗳️ Democracy"],["merit","🏅 Merit"],["islam","🕌 Islam"],["humanity","💚 Humanity"],["modern","📱 Modern Life"]];
// [topic, title, know, do, dont, roman-urdu one line]
const Q60_CARDS=[
["democracy","🗳️ Your vote = your power","Democracy means people choose. One vote can change a street, a city, a country.","Check your vote registration. Vote on merit, not caste or pressure.","Don't sell your vote. Don't stay home on election day.","Vote bechna apna mustaqbil bechna hai."],
["democracy","🧾 Ask, don't just complain","Tax money is public amanat. Roads, schools, hospitals are built with it. Asking questions is your right.","Use complaint apps/portals. Keep receipt and reference number.","Don't pay rishwat to get your own legal work done.","Sawal poochna haq hai, rishwat dena jurm hai."],
["merit","🏅 Merit vs sifarish","Sifarish gives job to wrong person. Merit gives chance to able person. Country grows with merit.","Build skill, keep documents ready, apply openly. Help others learn.","Don't ask for sifarish. Don't block a deserving person.","Qabil banda agay, mulk agay."],
["merit","🎓 Skill is new degree","Today phone + skill = income. English, computer, AI tools, trade skill — all learnable free online.","Learn 30 minutes daily. One skill, 90 days, no gap.","Don't waste all day scrolling. Time is your capital.","Roz 30 minute seekho, 90 din me farq dekho."],
["islam","🕌 Amanat + Insaf","Islam teaches trust and justice — even against your own family. Quran 4:58, 5:8.","Return borrowed things. Be fair in shop, office, home.","Don't cheat in weight, price or promise.","Amanat aur insaf hi asal deen ki pehchan hai."],
["islam","🧼 Safai is half of faith","Cleanliness is half of faith (Sahih Muslim 223). Clean street is also ibadat in spirit.","Keep a small bag in car/bike. Throw litter in bin only.","Don't throw wrapper, bottle or paan on road.","Safai aadha iman hai — kachra dustbin me."],
["humanity","💚 Neighbour first","Prophet Muhammad ﷺ taught neighbour rights again and again. Humanity starts from your street.","Help elder cross road. Share food. Keep noise low at night.","Don't trouble neighbour with parking, trash or loud horn.","Acha padosi, achi society."],
["humanity","🕊️ Respect every human","Every citizen — Muslim, Hindu, Christian, Sikh, every province, every language — has equal dignity.","Speak respectfully. Stop mocking. Protect weaker person.","Don't spread hate on social media.","Insaniyat sab se pehle, nafrat kabhi nahi."],
["modern","📱 Fake news check","A forwarded message is not proof. Fake news creates fight, panic and loss in minutes.","Check source, date, official page. Then share — or don't.","Don't forward without checking. Don't share hate video.","Pehle check, phir share."],
["modern","🔐 Online scam + blackmail","Bank never asks OTP/PIN. Blackmailer wants fear — screenshot, block, report FIA 1991.","Turn on 2-step verification. Save proof. Tell trusted person.","Don't pay blackmailer. Don't send private photos.","OTP kisi ko nahi, darr blackmailer ko taqat deta hai."],
["modern","🌡️ Heat, water, climate","Pakistan faces heatwave, flood and water shortage. Small habits save lives.","Plant tree, save water, keep ORS at home, check elders in heat.","Don't waste water. Don't cut trees without reason.","Pani aur darakht bachao, zindagi bachao."],
["modern","🧠 Mind health is health","Stress, anxiety, sadness are real. Talking to trusted person or doctor is strength, not shame.","Sleep, walk, talk. In crisis call Rescue 1122 / hospital.","Don't mock a person in pain. Don't suffer alone silently.","Madad mangna kamzori nahi, himmat hai."]];
let q60Filter="all";
function renderQuick60(){
 const t=Q60_T[typeof lang!=="undefined"?lang:"en"]||Q60_T.en;
 let sec=document.getElementById("quick60Section");
 if(!sec){sec=document.createElement("section");sec.id="quick60Section";sec.setAttribute("aria-labelledby","quick60Title");
  const m=document.querySelector("main");if(!m)return;m.appendChild(sec);}
 const cards=Q60_CARDS.filter(c=>q60Filter==="all"||c[0]===q60Filter);
 sec.innerHTML=`<h3 id="quick60Title">${t.title}</h3><p class="muted">${t.sub}</p>
 <div class="chips" role="group" aria-label="60 second topics">
  <button type="button" class="chip${q60Filter==="all"?" active":""}" data-q60="all">${t.all}</button>
  ${Q60_TOPICS.map(([k,label])=>`<button type="button" class="chip${q60Filter===k?" active":""}" data-q60="${k}">${label}</button>`).join("")}
 </div>
 <div class="q60Row">${cards.map(c=>`<article class="card q60Card"><b>${c[1]}</b>
  <p><strong>${t.know}:</strong> ${c[2]}</p><p><strong>✅ ${t.do}:</strong> ${c[3]}</p>
  <p><strong>❌ ${t.dont}:</strong> ${c[4]}</p><p class="q60Ur">${c[5]}</p></article>`).join("")}</div>
 <p class="muted">${t.swipe} • ${cards.length} / ${Q60_CARDS.length}</p>`;
 sec.querySelectorAll("[data-q60]").forEach(b=>b.onclick=()=>{q60Filter=b.dataset.q60;renderQuick60();});
}
window.renderQuick60=renderQuick60;
document.addEventListener("DOMContentLoaded",renderQuick60);
if(document.readyState!=="loading")renderQuick60();
document.addEventListener("change",e=>{if(e.target&&e.target.id==="langSelect")setTimeout(renderQuick60,0)});
