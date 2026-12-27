// Betting Apps Warning — law risk, addiction, money loss, ads, report/block, help.
// Sources checked 27 Dec 2026: Prevention of Gambling Act 1977 + provincial
// ordinances 1978, PECA 2016 s.37 (PTA blocking), NCCIA (PECA Amendment 2025,
// helpline 1799, complaint.nccia.gov.pk), PTA CMS complaint.pta.gov.pk /
// 0800-55055, Quran 5:90-91 & 2:219, mental-health lines 1166 / Umang.
// General information, not legal advice. No app is named as a recommendation.
const BET_T={
en:{title:"🚫 Betting Apps Warning",sub:"Betting apps and their ads are everywhere. Short truth: in Pakistan betting is illegal, the app is designed so you lose, and addiction can take salary, savings and peace. Read 1 minute, save your family.",report:"📣 Report a betting ad / app",block:"🛡️ Block it on your phone",help:"💚 Help — if you or family is stuck",copy:"📋 Copy complaint text",copied:"Copied ✅ Paste it in the complaint form.",note:"General information, not legal advice. Numbers/portals can change — confirm on official sites (nccia.gov.pk, pta.gov.pk)."},
ur:{title:"🚫 Betting Apps Warning",sub:"Betting apps aur unke ads har jagah hain. Short sach: Pakistan me betting ghair-qanooni hai, app is tarah bani hai ke aap haaren, aur lat tankhwah, bachat aur sukoon le sakti hai. 1 minute parhen, ghar bachayen.",report:"📣 Betting ad / app ki report karen",block:"🛡️ Apne phone par block karen",help:"💚 Madad — aap ya ghar wala phansa hai",copy:"📋 Shikayat ka text copy karen",copied:"Copy ho gaya ✅ Complaint form me paste karen.",note:"Aam maloomat hai, qanooni mashwara nahi. Number/portal badal sakte hain — official sites (nccia.gov.pk, pta.gov.pk) se confirm karen."},
us:{title:"🚫 بیٹنگ ایپس وارننگ",sub:"بیٹنگ ایپس اور ان کے اشتہار ہر جگہ ہیں۔ مختصر سچ: پاکستان میں بیٹنگ غیر قانونی ہے، ایپ اس طرح بنی ہے کہ آپ ہاریں، اور لت تنخواہ، بچت اور سکون لے سکتی ہے۔",report:"📣 بیٹنگ اشتہار / ایپ کی رپورٹ کریں",block:"🛡️ اپنے فون پر بلاک کریں",help:"💚 مدد — آپ یا گھر والا پھنسا ہے",copy:"📋 شکایت کا متن کاپی کریں",copied:"کاپی ہو گیا ✅ شکایت فارم میں لگائیں۔",note:"عام معلومات ہے، قانونی مشورہ نہیں۔ نمبر/پورٹل بدل سکتے ہیں — سرکاری سائٹس سے تصدیق کریں۔"},
ps:{title:"🚫 د بیټینګ اپونو خبرداری",sub:"په پاکستان کې بیټینګ غیر قانوني دی. اپ داسې جوړ دی چې تاسو بایلئ، او روږدیتوب معاش، سپما او سکون اخیستلی شي.",report:"📣 د بیټینګ اعلان / اپ راپور ورکړئ",block:"🛡️ په خپل موبایل کې یې بند کړئ",help:"💚 مرسته — تاسو یا کورنۍ مو بنده ده",copy:"📋 د شکایت متن کاپي کړئ",copied:"کاپي شو ✅",note:"عمومي معلومات دي، قانوني مشوره نه ده."},
sd:{title:"🚫 بيٽنگ ايپس وارننگ",sub:"پاڪستان ۾ بيٽنگ غير قانوني آهي. ايپ اهڙي ٺهيل آهي جو توهان هارايو، ۽ لت پگهار، بچت ۽ سڪون وٺي سگهي ٿي.",report:"📣 بيٽنگ اشتهار / ايپ جي رپورٽ ڪريو",block:"🛡️ پنهنجي فون تي بلاڪ ڪريو",help:"💚 مدد — توهان يا گهر وارو ڦاٿل آهي",copy:"📋 شڪايت جو متن ڪاپي ڪريو",copied:"ڪاپي ٿي ويو ✅",note:"عام معلومات آهي، قانوني مشورو ناهي."},
pa:{title:"🚫 بیٹنگ ایپس وارننگ",sub:"پاکستان وچ بیٹنگ غیر قانونی اے۔ ایپ ایویں بنی اے کہ تسی ہارو، تے لت تنخواہ، بچت تے سکون لے سکدی اے۔",report:"📣 بیٹنگ اشتہار / ایپ دی رپورٹ کرو",block:"🛡️ اپنے فون تے بلاک کرو",help:"💚 مدد — تسی یا گھر والا پھسیا اے",copy:"📋 شکایت دا متن کاپی کرو",copied:"کاپی ہو گیا ✅",note:"عام معلومات اے، قانونی مشورہ نہیں۔"}};
const BET_CARDS=[
["⚖️ Law risk — illegal in Pakistan","No betting app has a Pakistani licence. Gambling is banned under the Prevention of Gambling Act 1977 (Islamabad) and provincial Prevention of Gambling Ordinances 1978. PTA blocks betting sites/apps under PECA 2016. Since 2025 NCCIA has arrested/summoned influencers who promote betting apps — promoting, referral link share karna bhi risk hai.","Ad me celebrity hai to legal nahi ho jata."],
["🕌 Islam — maisir mana hai","Quran 5:90–91 gambling (maisir) se bachne ka hukm deta hai; 2:219 kehta hai is ka gunah faide se bara hai. Cricket, cards, aviator, slots — paisa laga kar chance par jeetna hi jua hai, naam jo bhi ho.","Naam badalne se jua halal nahi hota."],
["💸 Money loss — app jeet-ti hai","Bonus, free bet, pehli jeet — ye jaal hai. Withdraw par shartein, account band, paisa ruk jata hai. App ka office Pakistan me nahi, paisa wapas lene koi court/office nahi. Deposit gaya to gaya samjhen.","Jeet dikhayi jati hai, haar chhupayi jati hai."],
["🧠 Addiction — lat aise lagti hai","Haar wapas jeetne ki koshish, chhupa kar khelna, udhaar lena, neend/gussa kharab, kaam aur parhai suffer — ye lat ki nishaniyan hain. Ye kamzori nahi, bimari jaisi lat hai, madad mil sakti hai.","Ek aur dafa — yahi lat ki awaz hai."],
["📢 Ads ka jaal pehchanen","Influencer ki jeet wali video, WhatsApp/Telegram tip group, 'guaranteed profit', fake screenshot — sab paid promotion ya scam ho sakta hai. Referral code dene wala aap ki haar par commission leta hai.","Jo aap ko khilaye, wo aap ki haar se kamata hai."],
["👨‍👩‍👧 Bachay aur family","Ads bachon tak pohonchte hain. Phone me app lock, Play Store parental control, bachay ke wallet/UPI par nazar rakhen. Ghar me saaf baat karen: ye game nahi, jua hai.","Bachay ko pehle din sach batao."]];
const BET_REPORT=[
"1. Screenshot len: ad/app ka naam, link (URL), date/time, kis page/channel par aya.",
"2. Platform par report karen: Facebook/Instagram/YouTube/TikTok par ad ke ⋯ menu → Report → Gambling / Scam. WhatsApp par number block + report.",
"3. NCCIA (cyber crime agency): helpline 1799, complaint portal complaint.nccia.gov.pk — agent, promoter, paisa lene walay number/account ki report yahan karen. Screenshot + transaction ID lagayen, reference number save karen.",
"4. PTA (website/app block): complaint.pta.gov.pk (CMS) ya toll-free 0800-55055 — betting website/app ka link de kar block ki complaint karen.",
"5. Paisa gaya hai to foran apne bank / JazzCash / Easypaisa ko call karen, transaction dispute/reference len. OTP/PIN kisi ko na den — bank kabhi nahi mangta.",
"Note: purana FIA cyber number 1991 ab bhi kuch jagah likha milta hai, lekin cyber crime ka kaam 2025 se NCCIA ke paas hai — pehle 1799 try karen."];
const BET_BLOCK=[
"App delete karen, account band karne ki request bhejen, saved card/wallet remove karen.",
"Phone Settings → Apps → notifications band; browser me betting site block; ads personalization off karen.",
"Bank/wallet app me online transaction limit kam karen ya card online payments band karen kuch din.",
"Tip groups aur promoter channels leave + block karen. Dost ko bolen referral link na bheje.",
"Ghar walay ko bata den aur paisa un ke paas rakhen — akelay ladna mushkil hota hai, saath asan."];
const BET_HELP=[
"Pakistan me alag national gambling helpline nahi hai — ye madad wali lines hain:",
"📞 1166 — Sehat Tahaffuz / mental-health helpline (psychologist se baat).",
"📞 Umang 0311-7786264 — free crisis line, 24/7 (number na lage to 1166 try karen).",
"🏥 Qareebi hospital ki psychiatry / addiction clinic — lat ka ilaaj hota hai, sharm ki baat nahi.",
"🤲 Tauba aur wapsi ka darwaza khula hai. Qarz hai to list banayen, ghar walon se sach bolen, ek ek kar ke wapas karen — aur jua se wapas jeetne ki koshish bilkul na karen, haar aur barhegi.",
"🚨 Khud ko nuqsan ka khayal aye to foran 1122 / qareebi hospital, ya kisi bharosay walay ko call karen."];
const BET_COMPLAINT="Assalam-o-Alaikum, main ek betting/gambling app ke ad ki report kar raha/rahi hun. App/ad ka naam: ____ . Link: ____ . Kahan dekha (Facebook/YouTube/WhatsApp/website): ____ . Date/time: ____ . Ye Pakistan me ghair-qanooni betting ki promotion hai, bachay aur naujawan bhi dekh rahe hain. Meherbani kar ke isay block/remove karen aur promoter/agent ke khilaf karwai karen. Screenshot attached hai. Shukriya.";
function renderBetting(){
 const t=BET_T[typeof lang!=="undefined"?lang:"en"]||BET_T.en;
 let sec=document.getElementById("bettingSection");
 if(!sec){sec=document.createElement("section");sec.id="bettingSection";sec.setAttribute("aria-labelledby","bettingTitle");
  const m=document.querySelector("main");if(!m)return;m.appendChild(sec);}
 sec.innerHTML=`<h3 id="bettingTitle">${t.title}</h3><p class="muted">${t.sub}</p>
 <div class="grid">${BET_CARDS.map(c=>`<div class="card"><b>${c[0]}</b><p>${c[1]}</p><p class="muted"><b>${c[2]}</b></p></div>`).join("")}</div>
 <div class="card"><b>${t.report}</b>${BET_REPORT.map(s=>`<p>${s}</p>`).join("")}
 <p><button type="button" class="choice" id="betCopyBtn">${t.copy}</button></p><p class="muted" id="betCopyMsg" aria-live="polite"></p></div>
 <div class="card"><b>${t.block}</b>${BET_BLOCK.map(s=>`<p>• ${s}</p>`).join("")}</div>
 <div class="card"><b>${t.help}</b>${BET_HELP.map(s=>`<p>${s}</p>`).join("")}</div>
 <p class="muted">${t.note}</p>`;
 const b=document.getElementById("betCopyBtn");
 if(b)b.onclick=()=>{const done=()=>{const m=document.getElementById("betCopyMsg");if(m)m.textContent=t.copied};
  if(navigator.clipboard&&navigator.clipboard.writeText)navigator.clipboard.writeText(BET_COMPLAINT).then(done).catch(done);else done();};
}
window.renderBetting=renderBetting;
document.addEventListener("DOMContentLoaded",renderBetting);
if(document.readyState!=="loading")renderBetting();
document.addEventListener("change",e=>{if(e.target&&e.target.id==="langSelect")setTimeout(renderBetting,0)});
