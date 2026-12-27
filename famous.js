
// Mashhoor Pakistani, mashhoor cheezen aur soobay — offline content, easy Roman Urdu
const FAMOUS_T={
ur:{title:"Mashhoor Pakistan ⭐",sub:"Hamare hero, hamari pehchan aur hamare soobay — bachon ko bhi sunayen.",people:"Mashhoor log",things:"Mashhoor cheezen",prov:"Soobay aur ilaqay"},
us:{title:"مشہور پاکستان ⭐",sub:"ہمارے ہیرو، ہماری پہچان اور ہمارے صوبے — بچوں کو بھی سنائیں۔",people:"مشہور لوگ",things:"مشہور چیزیں",prov:"صوبے اور علاقے"},
en:{title:"Famous Pakistan ⭐",sub:"Our heroes, our identity and our provinces — tell the children too.",people:"Famous people",things:"Famous things",prov:"Provinces and regions"},
ps:{title:"مشهور پاکستان ⭐",sub:"زموږ اتلان، زموږ پېژندنه او زموږ ولایتونه — ماشومانو ته یې هم ووایئ.",people:"مشهور خلک",things:"مشهور شیان",prov:"ولایتونه او سیمې"},
sd:{title:"مشهور پاڪستان ⭐",sub:"اسان جا هيرو، اسان جي سڃاڻپ ۽ اسان جا صوبا — ٻارن کي به ٻڌايو.",people:"مشهور ماڻهو",things:"مشهور شيون",prov:"صوبا ۽ علائقا"},
pa:{title:"مشہور پاکستان ⭐",sub:"ساڈے ہیرو، ساڈی پہچان تے ساڈے صوبے — بچیاں نوں وی سناؤ۔",people:"مشہور لوک",things:"مشہور چیزاں",prov:"صوبے تے علاقے"}};
const FAMOUS_PEOPLE=[
["🇵🇰 Quaid-e-Azam Muhammad Ali Jinnah","Pakistan ke bani. Unhon ne kaha: Kaam, kaam aur sirf kaam. Imaan, Ittehad, Tanzeem hamara usool hai."],
["📜 Allama Muhammad Iqbal","Shair-e-Mashriq. Unhon ne Pakistan ka khwab dekha aur naujawanon ko khudi aur mehnat ka dars diya."],
["🌸 Fatima Jinnah","Madar-e-Millat. Quaid ki behen, auraton ki taleem aur haq ke liye awaz uthayi."],
["🚑 Abdul Sattar Edhi","Duniya ki sab se bari ambulance service banayi. Gharib, yateem aur be-sahara ki khidmat un ki pehchan hai."],
["📚 Malala Yousafzai","Swat ki beti. Larkiyon ki taleem ke liye Nobel Aman Inaam mila."],
["💻 Arfa Karim","Choti umar me Microsoft ki sab se kam umar certified professional bani. Bachon ke liye misaal."],
["🔬 Dr Abdus Salam","Pakistan ke pehle Nobel Inaam yafta scientist, physics me duniya bhar me naam."],
["🩺 Dr Ruth Pfau","Germany se aakar Pakistan me korh (leprosy) ke mareezon ki zindagi bhar khidmat ki."],
["🏏 Wasim Akram","Cricket ke badshah, duniya ke behtareen bowleron me shumar. 1992 World Cup ke hero."],
["🥇 Arshad Nadeem","Mian Channu ka beta, javelin me Olympic gold medal jeeta, Pakistan ka sar fakhar se uncha kiya."],
["🏸 Jahangir Khan","Squash ke badshah, saalon tak duniya me number one rahe, lagataar 555 match jeetay."],
["🎤 Nusrat Fateh Ali Khan","Qawwali ke badshah, un ki awaz aaj bhi duniya bhar me suni jati hai."]];
const FAMOUS_THINGS=[
["🏔️ K2","Duniya ki doosri sab se unchi choti, Gilgit-Baltistan me. Paharon ka badshah kahlata hai."],
["🌊 Darya-e-Sindh (Indus)","Pakistan ki jaan. Isi ke pani se kheton me fasal aur gharo me roshni aati hai."],
["🧂 Khewra Namak ki Kaan","Duniya ki mashhoor gulabi namak (pink salt) ki kaan, Punjab me."],
["🥭 Aam aur Basmati Chawal","Pakistan ke aam aur khushboodar basmati chawal duniya bhar me mashhoor hain."],
["⚽ Sialkot ki Football","Duniya bhar ke baray matchon ki footballein aksar Sialkot me banti hain."],
["🎨 Truck Art","Rang birangi truck painting Pakistan ki pehchan hai, duniya me mashhoor hai."],
["👕 Shalwar Qameez","Hamara qaumi libaas, har soobay me apne rang aur style ke saath."],
["☕ Chai","Mehmaan aye ya dost, chai ke baghair baat mukammal nahi hoti."],
["🏏 Cricket","Gali se stadium tak, cricket har Pakistani ke dil ki dhadkan hai."],
["🕌 Faisal Masjid, Islamabad","Duniya ki bari masajid me se ek, Margalla paharon ke daman me."]];
const PROVINCES=[
["🏔️ Khyber Pakhtunkhwa (KP)","Darul hukumat: Peshawar. Zabaan: Pashto, Hindko. Khana: chapli kebab, Peshawari karahi, qehwa. Jaghen: Swat, Naran, Chitral, Khyber Pass. Mehmaan nawazi mashhoor."],
["🌾 Punjab","Darul hukumat: Lahore. Zabaan: Punjabi, Saraiki. Khana: nihari, paye, lassi, sarson ka saag. Jaghen: Badshahi Masjid, Shahi Qila, Khewra, Murree. Sab se zyada abadi wala sooba."],
["🌊 Sindh","Darul hukumat: Karachi. Zabaan: Sindhi, Urdu. Khana: Sindhi biryani, palla machli. Jaghen: Mohenjo-daro, Makli, Clifton samandar, Thar. Ajrak aur topi pehchan hai."],
["🏜️ Balochistan","Darul hukumat: Quetta. Zabaan: Balochi, Pashto, Brahui. Khana: sajji, namkeen gosht. Jaghen: Gwadar, Makran sahil, Hanna Jheel, Ziarat. Sab se bara sooba raqbay me."],
["🏞️ Gilgit-Baltistan (GB)","Markaz: Gilgit. Zabaan: Shina, Balti, Burushaski. Khana: mamtu, chapshoro. Jaghen: Hunza, Skardu, K2, Deosai. Paharon aur jheelon ki jannat."],
["🌲 Azad Jammu Kashmir (AJK)","Darul hukumat: Muzaffarabad. Zabaan: Pahari, Gojri, Kashmiri. Khana: rajma chawal, Kashmiri chai. Jaghen: Neelum Wadi, Rawalakot, Pir Chinasi."],
["🏛️ Islamabad","Pakistan ka darul hukumat. Zabaan: Urdu, English, Punjabi, Pashto. Jaghen: Faisal Masjid, Margalla, Daman-e-Koh, Lake View Park. Saaf aur sabz shehar."]];
function renderFamous(){
 const t=FAMOUS_T[lang]||FAMOUS_T.en, el=document.getElementById("famous");
 if(!el)return;
 document.getElementById("famousTitle").textContent=t.title;
 document.getElementById("famousSub").textContent=t.sub;
 el.innerHTML=
 `<h4>${t.people}</h4><div class="grid">${FAMOUS_PEOPLE.map(p=>`<div class="card"><b>${p[0]}</b><p>${p[1]}</p></div>`).join("")}</div>
  <h4>${t.things}</h4><div class="grid">${FAMOUS_THINGS.map(p=>`<div class="card"><b>${p[0]}</b><p>${p[1]}</p></div>`).join("")}</div>
  <h4>${t.prov}</h4><div class="list">${PROVINCES.map(p=>`<div class="row"><b>${p[0]}</b><p>${p[1]}</p></div>`).join("")}</div>`;
}
window.renderFamous=renderFamous;
renderFamous();
