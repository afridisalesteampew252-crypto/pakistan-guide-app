// Pakistan Guide — madad features: pictogram mode, voice read-aloud,
// complaint application templates, sign-language help. Sab offline, koi data bahir nahi jata.
(function(){
"use strict";
const $=id=>document.getElementById(id);
const escH=s=>String(s==null?"":s).replace(/[&<>"]/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]));
function L(){try{return typeof lang!=="undefined"&&HT[lang]?lang:"en"}catch(e){return "en"}}
const HT={
ur:{pictoT:"Parhna nahi aata? Tasveer dabayen",pictoX:"Bari tasveer dabayen. Call wala number seedha call karega, baaki guide khulegi. 🔊 dabayen to awaz me sunayega.",listen:"🔊 Sunen",stop:"⏹ Ruken",big:"Bari tasveer mode",normal:"Aam mode",
compT:"Shikayat / Darkhwast likhen",compX:"Neeche apni maloomat likhen, darkhwast khud ban jayegi. Copy karen, WhatsApp par bhejen, ya print nikaal kar daftar le jayen. Aap ka data kahin nahi jata, sirf isi phone me rehta hai.",
signT:"Sun nahi sakte? Ishara madad",signX:"Pakistan me isharon ki zaban ko Pakistan Sign Language (PSL) kehte hain. Police, court ya hospital me aap ishara samajhne wala (interpreter) mang sakte hain. Na mile to neeche wala card officer ko dikhayen, ya mobile par likh kar dikhayen.",
copy:"📋 Copy karen",copied:"Copy ho gaya ✅",share:"📤 Share / WhatsApp",print:"🖨 Print karen",make:"✍ Darkhwast banayen",card:"🪪 Officer ko dikhane wala card banayen",
voiceNote:"Awaz phone ki apni hai. Urdu awaz na ho to English awaz Roman Urdu parhegi — phir bhi samajh aa jata hai."},
us:{pictoT:"پڑھنا نہیں آتا؟ تصویر دبائیں",pictoX:"بڑی تصویر دبائیں۔ کال والا نمبر سیدھا کال کرے گا، باقی رہنما کھلے گا۔ 🔊 دبائیں تو آواز میں سنائے گا۔",listen:"🔊 سنیں",stop:"⏹ رکیں",big:"بڑی تصویر موڈ",normal:"عام موڈ",
compT:"شکایت / درخواست لکھیں",compX:"نیچے اپنی معلومات لکھیں، درخواست خود بن جائے گی۔ کاپی کریں، واٹس ایپ پر بھیجیں، یا پرنٹ نکال کر دفتر لے جائیں۔ آپ کا ڈیٹا کہیں نہیں جاتا، صرف اسی فون میں رہتا ہے۔",
signT:"سن نہیں سکتے؟ اشارہ مدد",signX:"پاکستان میں اشاروں کی زبان کو پاکستان سائن لینگویج (PSL) کہتے ہیں۔ پولیس، عدالت یا ہسپتال میں آپ اشارہ سمجھنے والا مانگ سکتے ہیں۔ نہ ملے تو نیچے والا کارڈ افسر کو دکھائیں، یا موبائل پر لکھ کر دکھائیں۔",
copy:"📋 کاپی کریں",copied:"کاپی ہو گیا ✅",share:"📤 شیئر / واٹس ایپ",print:"🖨 پرنٹ کریں",make:"✍ درخواست بنائیں",card:"🪪 افسر کو دکھانے والا کارڈ بنائیں",
voiceNote:"آواز فون کی اپنی ہے۔ اردو آواز نہ ہو تو انگریزی آواز رومن اردو پڑھے گی۔"},
en:{pictoT:"Can't read? Tap a picture",pictoX:"Tap a big picture. Call tiles dial directly, others open a guide. Tap 🔊 to hear it spoken.",listen:"🔊 Listen",stop:"⏹ Stop",big:"Big picture mode",normal:"Normal mode",
compT:"Write a complaint / application",compX:"Fill your details below and the application is written for you. Copy it, send on WhatsApp, or print it for the office. Your data goes nowhere — it stays on this phone.",
signT:"Can't hear? Sign help",signX:"Pakistan's sign language is Pakistan Sign Language (PSL). At police, court or hospital you can ask for a sign interpreter. If none is available, show the card below to the officer, or type on your phone and show it.",
copy:"📋 Copy",copied:"Copied ✅",share:"📤 Share / WhatsApp",print:"🖨 Print",make:"✍ Make application",card:"🪪 Make card to show officer",
voiceNote:"Voice is your phone's own. If no Urdu voice, the English voice reads Roman Urdu — still understandable."},
ps:{pictoT:"لوستل نه شئ؟ انځور کېکاږئ",pictoX:"لوی انځور کېکاږئ. د زنګ نښه مستقیم زنګ وهي، نور لارښود پرانیزي. 🔊 کېکاږئ نو غږ به یې ووايي.",listen:"🔊 واورئ",stop:"⏹ ودروئ",big:"لوی انځور موډ",normal:"عام موډ",compT:"شکایت / درخواست ولیکئ",compX:"لاندې خپل معلومات ولیکئ، درخواست پخپله جوړېږي. کاپي یې کړئ، په واټس اپ یې ولېږئ یا چاپ یې دفتر ته یوسئ. ستاسو ډېټا چېرته نه ځي، یوازې په همدې ټیلیفون کې پاتې کېږي.",signT:"اورېدل نه شئ؟ اشارو مرسته",signX:"د پاکستان اشارو ژبه PSL ده. پولیس، محکمه یا روغتون کې اشارو ژباړونکی غوښتلی شئ. که نه وي، لاندې کارت افسر ته وښایئ یا په ټیلیفون ولیکئ او وښایئ.",copy:"📋 کاپي کړئ",copied:"کاپي شو ✅",share:"📤 شریک / واټس اپ",print:"🖨 چاپ کړئ",make:"✍ درخواست جوړه کړئ",card:"🪪 افسر ته ښودلو کارت جوړ کړئ",voiceNote:"غږ د ټیلیفون خپل دی. اردو غږ نه وي نو انګلیسي غږ رومن اردو لولي."},
sd:{pictoT:"پڙهڻ نٿو اچي؟ تصوير دٻايو",pictoX:"وڏي تصوير دٻايو. ڪال وارو نمبر سڌو ڪال ڪندو، باقي رهنما کلندو. 🔊 دٻايو ته آواز ۾ ٻڌائيندو.",listen:"🔊 ٻڌو",stop:"⏹ روڪيو",big:"وڏي تصوير موڊ",normal:"عام موڊ",compT:"شڪايت / درخواست لکو",compX:"هيٺ پنهنجي معلومات لکو، درخواست پاڻ ٺهي ويندي. ڪاپي ڪريو، واٽس ايپ تي موڪليو يا پرنٽ ڪڍي آفيس کڻي وڃو. توهان جي ڊيٽا ڪٿي نٿي وڃي، رڳو هن فون ۾ رهي ٿي.",signT:"ٻڌڻ نٿو اچي؟ اشارو مدد",signX:"پاڪستان جي اشارن واري ٻولي PSL آهي. پوليس، ڪورٽ يا اسپتال ۾ اشارو سمجهڻ وارو گهري سگهو ٿا. نه ملي ته هيٺ وارو ڪارڊ آفيسر کي ڏيکاريو يا موبائل تي لکي ڏيکاريو.",copy:"📋 ڪاپي ڪريو",copied:"ڪاپي ٿي ويو ✅",share:"📤 شيئر / واٽس ايپ",print:"🖨 پرنٽ ڪريو",make:"✍ درخواست ٺاهيو",card:"🪪 آفيسر کي ڏيکارڻ وارو ڪارڊ ٺاهيو",voiceNote:"آواز فون جو پنهنجو آهي. اردو آواز نه هجي ته انگريزي آواز رومن اردو پڙهندو."},
pa:{pictoT:"پڑھنا نئیں آؤندا؟ تصویر دباؤ",pictoX:"وڈی تصویر دباؤ۔ کال والا نمبر سدھا کال کرے گا، باقی رہنما کھلے گا۔ 🔊 دباؤ تے آواز وچ سنائے گا۔",listen:"🔊 سنو",stop:"⏹ روکو",big:"وڈی تصویر موڈ",normal:"عام موڈ",compT:"شکایت / درخواست لکھو",compX:"ہیٹھاں اپنی معلومات لکھو، درخواست آپ بن جائے گی۔ کاپی کرو، واٹس ایپ تے بھیجو یا پرنٹ کڈھ کے دفتر لے جاؤ۔ تہاڈا ڈیٹا کتے نئیں جاندا، صرف ایسے فون وچ رہندا اے۔",signT:"سن نئیں سکدے؟ اشارہ مدد",signX:"پاکستان دی اشاریاں والی زبان PSL اے۔ پولیس، کورٹ یا ہسپتال وچ اشارہ سمجھن والا منگ سکدے او۔ نہ ملے تے ہیٹھاں والا کارڈ افسر نوں وکھاؤ یا موبائل تے لکھ کے وکھاؤ۔",copy:"📋 کاپی کرو",copied:"کاپی ہو گیا ✅",share:"📤 شیئر / واٹس ایپ",print:"🖨 پرنٹ کرو",make:"✍ درخواست بناؤ",card:"🪪 افسر نوں وکھان والا کارڈ بناؤ",voiceNote:"آواز فون دی اپنی اے۔ اردو آواز نہ ہووے تے انگریزی آواز رومن اردو پڑھے گی۔"}};

/* ---------- Voice read-aloud ---------- */
let speaking=false;
window.speakText=function(text){
 if(!("speechSynthesis" in window)){alert("Is phone me awaz (voice) nahi hai.");return}
 if(speaking){speechSynthesis.cancel();speaking=false;updSpeakBtns();return}
 const clean=String(text||"").replace(/\s+/g," ").trim().slice(0,4000);
 if(!clean)return;
 const u=new SpeechSynthesisUtterance(clean);
 const voices=speechSynthesis.getVoices();
 const ur=voices.find(v=>/^ur/i.test(v.lang));
 if(L()==="en"){u.lang="en-US"}
 else if(ur){u.voice=ur;u.lang=ur.lang}
 else{u.lang="en-US";u.rate=0.85}
 if(L()!=="en"&&ur)u.rate=0.9;
 u.onend=u.onerror=()=>{speaking=false;updSpeakBtns()};
 speaking=true;updSpeakBtns();
 speechSynthesis.cancel();speechSynthesis.speak(u);
};
function updSpeakBtns(){document.querySelectorAll(".speakBtn").forEach(b=>{b.textContent=speaking?HT[L()].stop:HT[L()].listen})}
if("speechSynthesis" in window)speechSynthesis.getVoices();

/* ---------- Pictogram mode ---------- */
// action: tel:NUMBER | guide:ID | scen:ID
const PICTOS=[
 {icon:"🚔",ur:"Police",us:"پولیس",en:"Police",say:"Police. Call 15.",act:"tel:15"},
 {icon:"🚑",ur:"Ambulance",us:"ایمبولینس",en:"Ambulance",say:"Ambulance. Call 1122.",act:"tel:1122"},
 {icon:"🔥",ur:"Aag",us:"آگ",en:"Fire",say:"Aag lag gayi. Call 16.",act:"tel:16"},
 {icon:"👩",ur:"Aurat madad",us:"عورت مدد",en:"Women help",say:"Aurat helpline. Call 1099.",act:"tel:1099"},
 {icon:"🧒",ur:"Bacha madad",us:"بچہ مدد",en:"Child help",say:"Bacha helpline. Call 1121.",act:"tel:1121"},
 {icon:"📱",ur:"Online fraud",us:"آن لائن فراڈ",en:"Online fraud",say:"Online fraud. FIA cyber crime. Call 1991.",act:"tel:1991"},
 {icon:"🏥",ur:"Hospital",us:"ہسپتال",en:"Hospital",say:"Hospital guide khul rahi hai.",act:"guide:hospital"},
 {icon:"💡",ur:"Bijli",us:"بجلی",en:"Electricity",say:"Bijli guide khul rahi hai.",act:"guide:bijli"},
 {icon:"🪪",ur:"CNIC card",us:"شناختی کارڈ",en:"ID card",say:"CNIC guide khul rahi hai.",act:"guide:cnic-new"},
 {icon:"🛂",ur:"Passport",us:"پاسپورٹ",en:"Passport",say:"Passport guide khul rahi hai.",act:"guide:passport"},
 {icon:"📄",ur:"FIR report",us:"ایف آئی آر",en:"FIR report",say:"FIR guide khul rahi hai.",act:"guide:fir"},
 {icon:"⚖️",ur:"Court",us:"عدالت",en:"Court",say:"Court guide khul rahi hai.",act:"guide:court"},
 {icon:"💧",ur:"Pani",us:"پانی",en:"Water",say:"Pani guide khul rahi hai.",act:"guide:water"},
 {icon:"🏫",ur:"School",us:"اسکول",en:"School",say:"School guide khul rahi hai.",act:"guide:school"},
 {icon:"💰",ur:"Paisay madad",us:"پیسے مدد",en:"Money help",say:"Benazir income support guide khul rahi hai.",act:"guide:bisp"},
 {icon:"🆘",ur:"Khatra",us:"خطرہ",en:"Danger",say:"Khatra hai. Police 15 ya rescue 1122 call karen.",act:"scen:terror-incident"}
];
let pictoBig=localStorage.getItem("pg-picto")==="1";
function renderPicto(){
 const t=HT[L()];if(!$("pictoTitle"))return;
 $("pictoTitle").textContent=t.pictoT;$("pictoText").textContent=t.pictoX;
 const tb=$("pictoToggle");tb.textContent=pictoBig?t.normal:t.big;tb.setAttribute("aria-pressed",pictoBig);
 document.body.classList.toggle("picto-big",pictoBig);
 $("pictos").innerHTML=PICTOS.map((p,i)=>`<div class="picto">
   <button class="pictoMain" data-i="${i}" aria-label="${escH(p[L()]||p.en)}"><span class="pictoIcon" aria-hidden="true">${p.icon}</span><b>${escH(p[L()]||p.en)}</b></button>
   <button class="pictoSay" data-i="${i}" aria-label="Sunen: ${escH(p[L()]||p.en)}">🔊</button></div>`).join("");
 document.querySelectorAll(".pictoMain").forEach(b=>b.onclick=()=>pictoGo(PICTOS[+b.dataset.i]));
 document.querySelectorAll(".pictoSay").forEach(b=>b.onclick=()=>speakText(PICTOS[+b.dataset.i].say));
}
function pictoGo(p){
 if(p.act.startsWith("tel:")){location.href=p.act;return}
 const id=p.act.split(":")[1];
 if(p.act.startsWith("guide:")&&typeof show==="function")show(id);
 if(p.act.startsWith("scen:")&&typeof startScenario==="function")startScenario(id);
}

/* ---------- Complaint application templates ---------- */
const FIELDS=[
 {k:"name",ur:"Aap ka naam",us:"آپ کا نام",en:"Your name",ph:"e.g. Muhammad Ali"},
 {k:"father",ur:"Walid ka naam",us:"والد کا نام",en:"Father's name",ph:"e.g. Abdul Rehman"},
 {k:"cnic",ur:"CNIC number",us:"شناختی کارڈ نمبر",en:"CNIC number",ph:"35202-1234567-1"},
 {k:"phone",ur:"Mobile number",us:"موبائل نمبر",en:"Mobile number",ph:"03xx-xxxxxxx"},
 {k:"address",ur:"Ghar ka pata",us:"گھر کا پتہ",en:"Home address",ph:"Mohalla, gali, shehar"},
 {k:"city",ur:"Shehar",us:"شہر",en:"City",ph:"e.g. Peshawar"},
 {k:"when",ur:"Waqia kab hua? (tareekh / waqt)",us:"واقعہ کب ہوا؟",en:"When did it happen?",ph:"e.g. 25 Dec 2026, raat 9 bajay"},
 {k:"where",ur:"Waqia kahan hua?",us:"واقعہ کہاں ہوا؟",en:"Where did it happen?",ph:"Jagah ka naam"},
 {k:"who",ur:"Kis ke khilaf hai? (naam agar pata ho)",us:"کس کے خلاف ہے؟",en:"Against whom? (if known)",ph:"Naam / na-maloom"},
 {k:"details",ur:"Kya hua? Easy words me likhen",us:"کیا ہوا؟ آسان الفاظ میں لکھیں",en:"What happened? Easy words",ph:"Jo hua, sach likhen",area:true}
];
const TEMPLATES=[
 {id:"fir",icon:"📄",ur:"FIR darkhwast — Police Station",us:"ایف آئی آر درخواست",en:"FIR application — Police Station",
  to:f=>`Ba-khidmat Janab SHO Sahib,\nPolice Station ________, ${f.city||"________"}`,
  subject:"Darkhwast baraye darj FIR",
  body:f=>`Guzarish hai ke mere saath ${f.when||"________"} ko ${f.where||"________"} par ye waqia hua:\n\n${f.details||"________"}\n\nMulzim / shakhs: ${f.who||"na-maloom"}.\n\nMeharbani farma kar meri FIR darj ki jaye aur qanoon ke mutabiq karwai ki jaye. Mujhe FIR ki copy bhi di jaye.`},
 {id:"fia",icon:"📱",ur:"FIA Cyber Crime shikayat",us:"ایف آئی اے سائبر کرائم شکایت",en:"FIA Cyber Crime complaint",
  to:f=>`Ba-khidmat Janab Director Sahib,\nFIA Cyber Crime Wing, ${f.city||"________"}\n(Online: complaint.fia.gov.pk — Helpline: 1991)`,
  subject:"Shikayat baraye online fraud / harassment / blackmail",
  body:f=>`Guzarish hai ke ${f.when||"________"} ko mere saath online ye hua:\n\n${f.details||"________"}\n\nAccount / number / link: ${f.who||"________"}.\n\nScreenshot aur saboot mere pas mehfooz hain. Meharbani farma kar qanoon (PECA) ke mutabiq karwai ki jaye aur mujhe tahaffuz diya jaye.`},
 {id:"police",icon:"🚔",ur:"Police shikayat — SSP / DPO",us:"پولیس شکایت",en:"Police complaint — SSP / DPO",
  to:f=>`Ba-khidmat Janab SSP / DPO Sahib,\n${f.city||"________"}\n(Police helpline: 15)`,
  subject:"Shikayat baraye police mulazim ke rawaiye / rishwat / FIR inkaar",
  body:f=>`Guzarish hai ke ${f.when||"________"} ko ${f.where||"________"} par mere saath ye hua:\n\n${f.details||"________"}\n\nMutaliqa mulazim / thana: ${f.who||"________"}.\n\nMeharbani farma kar inquiry karwai jaye, mera haq dilaya jaye aur mujhe natija bataya jaye.`},
 {id:"bijli",icon:"💡",ur:"Bijli shikayat — WAPDA / company",us:"بجلی شکایت",en:"Electricity complaint — WAPDA / company",
  to:f=>`Ba-khidmat Janab XEN / SDO Sahib,\nBijli company (WAPDA / LESCO / PESCO / K-Electric), ${f.city||"________"}\n(Reference number bill par likha hota hai)`,
  subject:"Shikayat baraye zyada bill / meter / bijli band",
  body:f=>`Guzarish hai ke mera masla ye hai:\n\n${f.details||"________"}\n\nWaqia / bill ki tareekh: ${f.when||"________"}. Jagah: ${f.where||f.address||"________"}.\n\nMeharbani farma kar bill / meter check karke durust kiya jaye aur shikayat ka number mujhe diya jaye.`},
 {id:"hospital",icon:"🏥",ur:"Hospital shikayat — MS / DC",us:"ہسپتال شکایت",en:"Hospital complaint — MS / DC",
  to:f=>`Ba-khidmat Janab Medical Superintendent (MS) Sahib,\nSarkari Hospital, ${f.city||"________"}\n(Copy: Deputy Commissioner ${f.city||"________"})`,
  subject:"Shikayat baraye ilaaj / dawai / rawaiya",
  body:f=>`Guzarish hai ke ${f.when||"________"} ko hospital me mere / mere mareez ke saath ye hua:\n\n${f.details||"________"}\n\nWard / doctor / staff: ${f.who||"________"}.\n\nMeharbani farma kar inquiry ki jaye, ilaaj ka haq diya jaye aur aindah aisa na ho.`}
];
let tplId="fir",letterText="";
function fieldVals(){const f={};FIELDS.forEach(x=>{const el=$("f_"+x.k);f[x.k]=el?el.value.trim():""});return f}
function renderComplaint(){
 const t=HT[L()];if(!$("compTitle"))return;
 $("compTitle").textContent=t.compT;$("compText").textContent=t.compX;
 const saved=fieldVals();
 $("tplBtns").innerHTML=TEMPLATES.map(x=>`<button class="chip ${x.id===tplId?"active":""}" data-tpl="${x.id}" aria-pressed="${x.id===tplId}">${x.icon} ${escH(x[L()]||x.en)}</button>`).join("");
 document.querySelectorAll("#tplBtns .chip").forEach(b=>b.onclick=()=>{tplId=b.dataset.tpl;renderComplaint()});
 $("tplFields").innerHTML=FIELDS.map(x=>`<label class="fld"><span>${escH(x[L()]||x.en)}</span>${
   x.area?`<textarea id="f_${x.k}" rows="4" placeholder="${escH(x.ph)}">${escH(saved[x.k]||"")}</textarea>`
         :`<input id="f_${x.k}" type="text" autocomplete="off" placeholder="${escH(x.ph)}" value="${escH(saved[x.k]||"")}">`}</label>`).join("");
 $("makeBtn").textContent=t.make;$("copyBtn").textContent=t.copy;
 $("shareBtn").textContent=t.share;$("printBtn").textContent=t.print;
}
function makeLetter(){
 const f=fieldVals(),tpl=TEMPLATES.find(x=>x.id===tplId);
 const today=new Date().toLocaleDateString("en-GB",{day:"numeric",month:"long",year:"numeric"});
 letterText=
`${tpl.to(f)}\n\nSubject: ${tpl.subject}\n\nJanab-e-Aali,\n\n${tpl.body(f)}\n\nAap ki meharbani hogi.\n\nDarkhwast guzar:\nNaam: ${f.name||"________"}\nWalid ka naam: ${f.father||"________"}\nCNIC: ${f.cnic||"________"}\nMobile: ${f.phone||"________"}\nPata: ${f.address||"________"}\nTareekh: ${today}\nDastakhat: ________`;
 const el=$("letterOut");el.hidden=false;el.textContent=letterText;
 $("letterBtns").hidden=false;
 el.scrollIntoView({behavior:"smooth"});
}
async function copyLetter(btn){
 if(!letterText)makeLetter();
 try{await navigator.clipboard.writeText(letterText)}
 catch(e){const ta=document.createElement("textarea");ta.value=letterText;document.body.appendChild(ta);ta.select();document.execCommand("copy");ta.remove()}
 if(btn){const old=btn.textContent;btn.textContent=HT[L()].copied;setTimeout(()=>btn.textContent=old,2000)}
}
async function shareLetter(){
 if(!letterText)makeLetter();
 if(navigator.share){try{await navigator.share({title:"Shikayat / Darkhwast",text:letterText});return}catch(e){if(e.name==="AbortError")return}}
 window.open("https://wa.me/?text="+encodeURIComponent(letterText),"_blank");
}
function printLetter(){
 if(!letterText)makeLetter();
 $("printArea").textContent=letterText;
 window.print();
}

/* ---------- Sign-language help ---------- */
const SIGNS=[
 {icon:"🆘",ur:"Madad chahiye",how:"Haath utha kar hilayen, logon ki taraf dekhen"},
 {icon:"🚔",ur:"Police bulao",how:"Mobile par 15 likh kar dikhayen"},
 {icon:"🏥",ur:"Hospital / dard hai",how:"Dard wali jagah par haath rakhen, chehra banayen"},
 {icon:"💧",ur:"Pani chahiye",how:"Peene ka ishara karen"},
 {icon:"✋",ur:"Ruko",how:"Hatheli saamne karen"},
 {icon:"⚠️",ur:"Khatra hai",how:"Haath se rukne ka ishara + khatre ki taraf ishara"},
 {icon:"✅",ur:"Haan / theek hai",how:"Sar haan me hilayen, angutha upar"},
 {icon:"❌",ur:"Nahi",how:"Sar na me hilayen, haath cross karen"},
 {icon:"🙏",ur:"Shukriya",how:"Dono haath joren"},
 {icon:"🏠",ur:"Ghar jana hai",how:"Ghar ki tasveer / pata likh kar dikhayen"}
];
function renderSign(){
 const t=HT[L()];if(!$("signTitle"))return;
 $("signTitle").textContent=t.signT;$("signText").textContent=t.signX;
 $("signs").innerHTML=SIGNS.map(s=>`<div class="signCard"><span aria-hidden="true">${s.icon}</span><b>${escH(s.ur)}</b><p>${escH(s.how)}</p></div>`).join("");
 $("cardBtn").textContent=t.card;
}
function makeCard(){
 const f=fieldVals();
 const el=$("officerCard");el.hidden=false;
 el.innerHTML=`<div class="bigCard">
  <div class="bigCardIcon" aria-hidden="true">🤟</div>
  <p class="bigCardMain">Main sun nahi sakta / sakti.</p>
  <p>Barah-e-karam <b>likh kar</b> batayen, ya ishara samajhne wala bulayen.</p>
  <p>I cannot hear. Please write it down, or call a sign interpreter.</p>
  ${f.name?`<p>Mera naam: <b>${escH(f.name)}</b></p>`:""}
  ${f.phone?`<p>Mera mobile (SMS / WhatsApp): <b>${escH(f.phone)}</b></p>`:""}
  <p>Emergency: Police 15 • Rescue 1122 • Aurat 1099</p>
 </div>`;
 el.scrollIntoView({behavior:"smooth"});
}

/* ---------- Wire up ---------- */
window.renderHelp=function(){renderPicto();renderComplaint();renderSign();updSpeakBtns();
 const vn=$("voiceNote");if(vn)vn.textContent=HT[L()].voiceNote;};
document.addEventListener("DOMContentLoaded",()=>{
 const tb=$("pictoToggle");if(tb)tb.onclick=()=>{pictoBig=!pictoBig;localStorage.setItem("pg-picto",pictoBig?"1":"0");renderPicto()};
 const mb=$("makeBtn");if(mb)mb.onclick=makeLetter;
 const cb=$("copyBtn");if(cb)cb.onclick=()=>copyLetter(cb);
 const sb=$("shareBtn");if(sb)sb.onclick=shareLetter;
 const pb=$("printBtn");if(pb)pb.onclick=printLetter;
 const kb=$("cardBtn");if(kb)kb.onclick=makeCard;
 renderHelp();
});
})();
