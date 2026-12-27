// Pakistan Guide - offline scenario / simulation mode.
// Easy Roman Urdu. General information only, legal advice nahi. Fees/fines badal sakte hain,
// challan par likha amount hi asal hai. Official office se confirm karen.
const SCENARIOS=[
{id:"checkpost",icon:"🚔",title:"Police check post par roka",sub:"Bike / gari roki gayi hai",
 rights:["Izzat se baat ka haq hai, badtameezi koi nahi kar sakta","Rokne ki wajah pooch sakte hain","Challan ho to raseed lena haq hai","Video banana aam tor par mana nahi, lekin jhagra na karen"],
 policeRights:["Shak par rok kar CNIC aur kagaz check kar sakta hai","Talashi ki wajah bata kar talashi le sakta hai","Qanoon tora ho to challan / thanay le ja sakta hai"],
 fines:null,start:"s1",nodes:{
 s1:{say:"Check post par sipahi ne haath de kar roka hai.",do:["Bike/gari side par roken, engine band karen","Haath handle/steering par rakhen, ghabrayen nahi","Salam karen, helmet/visor upar karen"],sayThis:"Assalam-o-Alaikum sir, kis wajah se roka hai?",choices:[
   {label:"Kagaz mange hain",next:"s2"},{label:"Talashi lene laga hai",next:"s3"},{label:"Paisay mang raha hai",next:"s4"}]},
 s2:{say:"Licence, registration aur CNIC manga hai.",do:["CNIC aur kagaz dikhayen","Original dene se pehle mobile se photo le len","Kagaz na hon to sach bolen, jhoot na bolen"],sayThis:"Sir, ye mere kagaz hain. Jo nahi hai wo ghar se mangwa deta hun.",choices:[
   {label:"Kagaz mukammal hain",next:"end-ok"},{label:"Licence / kagaz nahi hain",next:"s5"}]},
 s3:{say:"Gari/bike ki talashi lene laga hai.",do:["Mana na karen, lekin wajah poochhen","Apni cheezon par nazar rakhen","Koi cheez nikle to gawah ka naam note karen"],sayThis:"Sir, talashi ki wajah bata dein, me taawun kar raha hun.",choices:[
   {label:"Talashi ho gayi, kuch nahi nikla",next:"end-ok"},{label:"Zabardasti / badtameezi ho rahi hai",next:"s6"}]},
 s4:{say:"Challan ki jagah paisay mang raha hai, raseed nahi de raha.",do:["Paisay na den, ye rishwat hai","Naam aur badge number note karen","Kaho challan kar dein, raseed de dein"],sayThis:"Sir, challan kar dein, me bank/app se bhar dunga. Raseed lazmi chahiye.",choices:[
   {label:"Challan kar diya, raseed mili",next:"end-ok"},{label:"Phir bhi paisay mang raha hai",next:"s6"}]},
 s5:{say:"Licence ya registration nahi hai.",do:["Sach bolen, student/volunteer card aur invoice ho to dikhayen","Challan ki raseed len","Bike thanay le jayen to entry number aur raseed len, kagaz la kar wapas len"],sayThis:"Sir, licence nahi hai, challan kar dein. Bike chori ki nahi, ye invoice aur mera CNIC hai.",choices:[
   {label:"Challan mil gaya",next:"end-ok"},{label:"Bike thanay le gaye",next:"s7"}]},
 s6:{say:"Badtameezi, dhakka ya zabardasti ho rahi hai.",do:["Jhagra na karen, haath na uthayen","Naam, badge, thana aur waqt note karen","15 par call karen ya baad me SP office / 1787 par shikayat karen"],sayThis:"Sir, me taawun kar raha hun. Aap ka naam aur thana bata dein, me shikayat likhwaunga.",choices:[
   {label:"Chor diya",next:"end-ok"},{label:"Thanay le gaye",next:"s7"}]},
 s7:{say:"Thanay le gaye hain ya bike rok li hai.",do:["Ghar walon ko call ka haq mangen","Bike ki entry number aur raseed len","Kagaz la kar bike wapas len, paisay raseed ke baghair na den"],sayThis:"Sir, ghar call karne dein, kagaz mangwa raha hun. Entry number de dein.",choices:[
   {label:"Kagaz aa gaye, bike mil gayi",next:"end-ok"}]},
 "end-ok":{end:true,say:"Masla khatam. Challan ho to waqt par bharen, raseed sambhalen. Licence aur kagaz hamesha saath rakhen, helmet pehnen.",do:["Challan official app/bank se bharen","Raseed ki photo mobile me rakhen"]}
 }},
{id:"arrest",icon:"⛓️",title:"Police ne giraftar kar liya",sub:"Bina wajah bataye thanay le gaye",
 rights:["Article 10: giraftari ki wajah batana lazmi hai","Wakeel ka haq hai, paisay na hon to sarkari wakeel muft","24 ghantay me magistrate ke samne pesh karna lazmi hai","Ghar walon ko khabar aur ek call ka haq mang sakte hain","Khali kagaz par sign na karen"],
 policeRights:["Naam, pata, CNIC pooch sakta hai","Ilzaam par sawal jawab kar sakta hai","Tafteesh ke liye qanoon ke mutabiq hirasat mang sakta hai, magistrate se ijazat lazmi hai"],
 fines:null,start:"s1",nodes:{
 s1:{say:"Police pakar kar thanay le gayi hai, wajah nahi batayi.",do:["Ghabrayen nahi, badtameezi bilkul na karen","Naam, rank aur thana note karen","Wajah aur FIR number poochhen"],sayThis:"Sir, mujhe kis case me laya gaya hai? FIR number kya hai?",choices:[
   {label:"Ilzaam bata diya",next:"s2"},{label:"Wajah nahi bata rahe",next:"s3"},{label:"Maar peet ho rahi hai",next:"s4"}]},
 s2:{say:"Ilzaam bata diya hai, sawal jawab ho raha hai.",do:["Naam, walid ka naam, pata, CNIC bataen, ye lazmi hai","Short aur sach jawab den, andazay na lagayen","Jo nahi kiya, saaf kahen: me ne nahi kiya","Wakeel se baat ke baad tafseel den"],sayThis:"Sir, me taawun kar raha hun. Wakeel se baat kar ke tafseel dunga.",choices:[
   {label:"Sign karne ko keh rahe hain",next:"s5"},{label:"Ghar call nahi karne de rahe",next:"s3"},{label:"Chota jurm hai, ghalti ho gayi thi",next:"s6"}]},
 s3:{say:"Wajah nahi bata rahe ya call nahi karne de rahe.",do:["Baar baar izzat se haq mangen","Waqt note karen, 24 ghantay ki had yaad rakhen","Ghar walay wakeel kar ke magistrate ke paas ja sakte hain"],sayThis:"Sir, Article 10 ke mutabiq wajah aur wakeel mera haq hai. Ghar ek call karne dein.",choices:[
   {label:"Call mil gayi / wakeel aa gaya",next:"s6"},{label:"24 ghantay honay walay hain",next:"s7"}]},
 s4:{say:"Maar peet ya tashadud ho raha hai.",do:["Haath na uthayen, chehray aur naam yaad rakhen","Magistrate ke samne pesh hon to chot dikhayen, medical ka kahen","Baad me SP, magistrate aur 1099 par shikayat karen"],sayThis:"Sir, me taawun kar raha hun, maarna qanoon ke khilaf hai. Medical karwana mera haq hai.",choices:[
   {label:"Magistrate ke samne pesh kiya",next:"s7"}]},
 s5:{say:"Bayan ya khali kagaz par sign karne ko keh rahe hain.",do:["Parhe baghair sign na karen","Khali kagaz par bilkul sign na karen","Jo likha hai wo parh kar, ghalat ho to theek karwayen"],sayThis:"Sir, pehle parhunga, phir sign karunga. Khali kagaz par sign nahi kar sakta.",choices:[
   {label:"Parh kar sign kar diya",next:"s6"}]},
 s6:{say:"Wakeel aa gaya hai ya baat samajh aa gayi hai.",do:["Wakeel ko saari sach baat bataen","Chotay jurm me zamanat ya razinama ho sakta hai","Police ko paisay de kar case khatam na karwayen, ye doosra jurm hai"],sayThis:"Wakeel sahab, ye saari baat hai. Zamanat ka tareeqa bata dein.",choices:[
   {label:"Zamanat mil gayi",next:"end-ok"},{label:"Court pesh karna hai",next:"s7"}]},
 s7:{say:"Magistrate / court ke samne pesh kar rahe hain.",do:["Judge ko sach aur short baat bataen","Chot ho to dikhayen, medical ki darkhwast karen","Wakeel na ho to sarkari wakeel mangen"],sayThis:"Janab, mujhe wajah nahi batayi gayi / wakeel chahiye. Me taawun kar raha hun.",choices:[
   {label:"Zamanat / rehai mil gayi",next:"end-ok"}]},
 "end-ok":{end:true,say:"Rehai mil gayi. Saaray kagaz, FIR copy aur zamanat ke kagaz sambhalen. Court ki tareekh miss na karen.",do:["Wakeel se agli tareekh confirm karen","Shikayat karni ho to likhi darkhwast SP/magistrate ko den"]}
 }},
{id:"no-licence",icon:"🏍️",title:"Bike hai, licence nahi",sub:"Kagaz nahi, invoice aur CNIC hai",
 rights:["Challan ki raseed lena haq hai","Invoice + CNIC se bike chori ki nahi sabit hoti hai","Bike roki jaye to entry number aur raseed ka haq hai"],
 policeRights:["Sada police shak par rok kar CNIC check kar sakta hai","Traffic challan traffic police karti hai, sada police unhen bula sakti hai","Licence na ho to bike thanay rok sakti hai jab tak kagaz na ayen"],
 fines:["Bina licence motorcycle challan (takreeban): KP Rs 1,000","Punjab Rs 2,000","Sindh / Karachi Rs 20,000","Challan par likha amount hi asal hai, raseed lazmi len"],
 start:"s1",nodes:{
 s1:{say:"Bike par ja rahe hain, licence nahi, registration bhi nahi. Invoice, CNIC, student/volunteer card hai.",do:["Roken, salam karen, sach bolen","CNIC, student card aur invoice dikhayen"],sayThis:"Sir, licence nahi hai, sach bol raha hun. Bike meri hai, ye invoice aur CNIC hai.",choices:[
   {label:"Traffic wala hai, challan kar raha hai",next:"s2"},{label:"Sada police wala hai",next:"s3"},{label:"Paisay mang raha hai",next:"s4"}]},
 s2:{say:"Traffic police challan kar rahi hai.",do:["Challan len, amount aur wajah check karen","Raseed/PSID number sambhalen","Waqt par official app/bank se bharen"],sayThis:"Sir, challan de dein, me official tareeqay se bhar dunga.",choices:[
   {label:"Challan mil gaya",next:"end-ok"}]},
 s3:{say:"Sada police wala hai, traffic wala nahi.",do:["CNIC aur invoice dikhayen","Wo traffic police bula sakta hai ya thanay le ja sakta hai","Khud challan nahi kar sakta, paisay mange to rishwat hai"],sayThis:"Sir, aap check kar len, bike chori ki nahi. Challan traffic police se karwa dein, raseed de dein.",choices:[
   {label:"Check kar ke chor diya",next:"end-ok"},{label:"Bike thanay rok li",next:"s5"}]},
 s4:{say:"Raseed ke baghair paisay mang raha hai.",do:["Paisay na den","Naam aur badge number note karen","Challan aur raseed ka kahen"],sayThis:"Sir, raseed ke baghair paisay nahi de sakta. Challan kar dein.",choices:[
   {label:"Challan kar diya",next:"end-ok"},{label:"Zabardasti kar raha hai",next:"s5"}]},
 s5:{say:"Bike thanay rok li hai.",do:["Entry number aur raseed len","Ghar se kagaz/licence mangwayen","Kagaz dikha kar bike wapas len"],sayThis:"Sir, entry number de dein, kagaz la kar bike le jaunga.",choices:[
   {label:"Bike wapas mil gayi",next:"end-ok"}]},
 "end-ok":{end:true,say:"Khatam. Licence lazmi banwayen, kagaz mobile me photo rakhen, helmet pehnen. Bina licence chalana har dafa challan hai.",do:["Learner licence se shuru karen, phir permanent","Registration apne naam karwayen"]}
 }},
{id:"fir-refused",icon:"📄",title:"FIR likhne se inkaar",sub:"Thana report nahi likh raha",
 rights:["Har shehri ka haq hai ke jurm ki report darj ho","FIR ki copy muft milti hai","Inkaar par DSP/SP aur magistrate (22-A/22-B) ja sakte hain"],
 policeRights:["Waqia ki tafseel aur saboot pooch sakta hai","Jhooti report par qanooni karwai ho sakti hai, sach bolen"],
 fines:null,start:"s1",nodes:{
 s1:{say:"Thanay gaye, moharrar FIR likhne se taal raha hai.",do:["Waqia short aur saaf likh kar le jayen","CNIC copy saath rakhen","Roznamcha number mangen"],sayThis:"Sir, mera bayan likh kar roznamcha number de dein, FIR ki copy chahiye.",choices:[
   {label:"Kal aana keh rahe hain",next:"s2"},{label:"Paisay mang rahe hain",next:"s3"},{label:"Doosray thanay ka keh rahe hain",next:"s4"}]},
 s2:{say:"Kal aana / SHO nahi hai keh rahe hain.",do:["Likhi darkhwast de kar receiving par stamp/sign len","DSP/SP office ko wahi darkhwast bhejen","1099 Human Rights helpline par call karen"],sayThis:"Sir, meri likhi darkhwast par receiving de dein, me SP office bhi dunga.",choices:[
   {label:"FIR darj ho gayi",next:"end-ok"},{label:"Phir bhi inkaar hai",next:"s5"}]},
 s3:{say:"FIR ke paisay mang rahe hain.",do:["Paisay na den, FIR muft hai","Naam note karen","SP office aur 1787 / 1099 par shikayat karen"],sayThis:"Sir, FIR muft hoti hai. Me SP office shikayat karunga.",choices:[
   {label:"FIR darj ho gayi",next:"end-ok"},{label:"Phir bhi inkaar hai",next:"s5"}]},
 s4:{say:"Kehtay hain ye hamaray ilaqay ka case nahi.",do:["Jahan waqia hua wahi thana asal hai","Zero FIR ka kahen, report le kar mutaliqa thanay bhejna un ka kaam hai","Likhi darkhwast ki receiving len"],sayThis:"Sir, zero FIR darj kar ke mutaliqa thanay bhej dein, receiving de dein.",choices:[
   {label:"Report darj ho gayi",next:"end-ok"},{label:"Phir bhi inkaar hai",next:"s5"}]},
 s5:{say:"Har jagah se inkaar ho raha hai.",do:["Magistrate court me 22-A/22-B darkhwast den, wakeel madad karega","Saari receiving aur saboot saath rakhen","1099 par call kar ke complaint number len"],sayThis:"Wakeel sahab, FIR inkaar par 22-A darkhwast karni hai.",choices:[
   {label:"Court se FIR ka hukam mil gaya",next:"end-ok"}]},
 "end-ok":{end:true,say:"FIR darj ho gayi. Copy aur number sambhalen, tafteesh officer ka naam aur number le len.",do:["FIR copy ki photo mobile me rakhen","Tafteesh par taawun karen, gawah pesh karen"]}
 }},
{id:"hospital",icon:"🏥",title:"Hospital emergency",sub:"Mareez serious hai, paisay / card nahi",
 rights:["Sarkari hospital emergency me pehle ilaaj, paisay baad me","Sehat Card par muft ilaaj ka haq (eligible hon to)","Ilaaj se inkaar par MS / health helpline shikayat"],
 policeRights:null,fines:["Sarkari hospital emergency aam tor par muft","Sehat Card limit ke andar muft ilaaj"],
 start:"s1",nodes:{
 s1:{say:"Mareez serious hai, emergency le gaye hain.",do:["Seedha emergency counter, mareez ka naam aur takleef bataen","CNIC ho to dikhayen, na ho to ilaaj rukna nahi chahiye","Saath walay ka mobile number likhwayen"],sayThis:"Mareez serious hai, pehle ilaaj shuru karen, kagaz me kar raha hun.",choices:[
   {label:"Paisay pehle mang rahe hain",next:"s2"},{label:"Bed / doctor nahi hai keh rahe hain",next:"s3"},{label:"Sehat Card hai",next:"s4"}]},
 s2:{say:"Paisay pehle jama karne ka keh rahe hain.",do:["Sarkari hospital me emergency ilaaj pehle hota hai","MS office / duty officer se baat karen","Raseed ke baghair paisay na den"],sayThis:"Sir, emergency me pehle ilaaj qanoon hai. Duty officer ko bula dein.",choices:[
   {label:"Ilaaj shuru ho gaya",next:"end-ok"},{label:"Phir bhi inkaar hai",next:"s5"}]},
 s3:{say:"Bed nahi / doosray hospital jao keh rahe hain.",do:["Referral slip likh kar mangen","Ambulance 1122 / 115 par call karen","Mareez ko akela na choren, report ki copy len"],sayThis:"Sir, referral slip aur ambulance ka bandobast likh kar de dein.",choices:[
   {label:"Doosray hospital pohanch gaye",next:"end-ok"}]},
 s4:{say:"Sehat Card par ilaaj karwana hai.",do:["Panel hospital confirm karen","CNIC se eligibility check karwayen","Card counter par pehle bataen ke Sehat Card hai"],sayThis:"Hamara Sehat Card hai, panel par ilaaj shuru karen.",choices:[
   {label:"Ilaaj shuru ho gaya",next:"end-ok"},{label:"Card nahi chal raha",next:"s5"}]},
 s5:{say:"Ilaaj ruk raha hai, koi sun nahi raha.",do:["MS office likhi shikayat den, receiving len","Health helpline / 1099 par call karen","Waqt, naam aur baat note karen"],sayThis:"Sir, likhi shikayat par receiving de dein, me helpline par bhi call kar raha hun.",choices:[
   {label:"Ilaaj shuru ho gaya",next:"end-ok"}]},
 "end-ok":{end:true,say:"Ilaaj shuru ho gaya. Reports, raseedain aur discharge slip sambhalen.",do:["Dawai ka schedule likh kar len","Follow-up date note karen"]}
 }},
{id:"bijli",icon:"💡",title:"Bijli ka bill zyada / kata hua",sub:"Bill ghalat hai ya connection kata hai",
 rights:["Ghalat bill ki durustgi ka haq hai","Shikayat par complaint number lena haq hai","Bina notice aam tor par connection nahi katna chahiye"],
 policeRights:null,fines:null,start:"s1",nodes:{
 s1:{say:"Bill bohat zyada aya hai ya bijli kat gayi hai.",do:["Purana bill aur meter reading ki photo len","Bill par consumer number note karen"],sayThis:"Mera bill ghalat aya hai, reading check kar ke theek karen.",choices:[
   {label:"Bill zyada aya hai",next:"s2"},{label:"Bijli kat gayi hai",next:"s3"},{label:"Meter kharab hai",next:"s4"}]},
 s2:{say:"Bill zyada hai, reading ghalat lagti hai.",do:["Sub-division office me likhi darkhwast den, receiving len","Meter reading ki tareekh wali photo dikhayen","Complaint number len, online bhi darj karen"],sayThis:"Sir, reading ghalat hai, bill theek kar ke naya bill de dein. Complaint number de dein.",choices:[
   {label:"Bill theek ho gaya",next:"end-ok"},{label:"Koi sun nahi raha",next:"s5"}]},
 s3:{say:"Bijli kat gayi hai.",do:["Pehle check karen bill bhara tha ya nahi, raseed dikhayen","Office me reconnection darkhwast den","Raseed ke baghair lineman ko paisay na den"],sayThis:"Sir, bill bhara hua hai, ye raseed hai. Connection bahal karen.",choices:[
   {label:"Bijli aa gayi",next:"end-ok"},{label:"Paisay mang rahe hain",next:"s5"}]},
 s4:{say:"Meter kharab / tez chal raha hai.",do:["Meter check ki darkhwast den","Reading roz note karen, photo len","Naya meter lage to purani reading likhwa len"],sayThis:"Sir, meter check karen, reading ghalat aa rahi hai.",choices:[
   {label:"Meter theek / badal gaya",next:"end-ok"}]},
 s5:{say:"Office me koi sun nahi raha ya paisay mang rahe hain.",do:["XEN office likhi shikayat, receiving len","WAPDA/LESCO waghera ki helpline 118 par call karen","NEPRA ko online shikayat karen"],sayThis:"Sir, likhi shikayat par receiving de dein, me 118 aur NEPRA par bhi shikayat karunga.",choices:[
   {label:"Masla hal ho gaya",next:"end-ok"}]},
 "end-ok":{end:true,say:"Masla hal ho gaya. Bill, raseed aur complaint number sambhalen.",do:["Har mahinay meter reading ki photo len","Bill waqt par bharen"]}
 }},
{id:"rishwat",icon:"🚫",title:"Rishwat mangi ja rahi hai",sub:"Kaam ke paisay mange ja rahe hain",
 rights:["Rishwat dena bhi jurm hai, inkaar ka haq hai","Har sarkari fees ki raseed lena haq hai","Anti-Corruption / FIA / helpline par shikayat ka haq hai"],
 policeRights:null,fines:null,start:"s1",nodes:{
 s1:{say:"Sarkari kaam ke liye paisay mange ja rahe hain, raseed nahi milegi keh rahe hain.",do:["Paisay na den, gussa bhi na karen","Naam, ohda, daftar aur waqt note karen","Fees kitni hai, board/website se confirm karen"],sayThis:"Sir, official fees bata dein, me bank me jama kar ke raseed la dunga.",choices:[
   {label:"Kaam rok diya hai",next:"s2"},{label:"Dhamki de raha hai",next:"s3"},{label:"Chai pani ka keh raha hai",next:"s4"}]},
 s2:{say:"Paisay na diye to kaam rok diya hai.",do:["Likhi darkhwast de kar receiving len","Baray officer ko wahi darkhwast bhejen","Complaint number len"],sayThis:"Sir, meri darkhwast par receiving de dein, me baray officer ko bhi dunga.",choices:[
   {label:"Kaam ho gaya",next:"end-ok"},{label:"Phir bhi ruka hai",next:"s5"}]},
 s3:{say:"Dhamki de raha hai ke case bana dunga / nuqsan hoga.",do:["Dar kar paisay na den","Baat, waqt aur gawah note karen","Anti-Corruption helpline aur baray officer ko likhi shikayat karen"],sayThis:"Sir, me qanoon ke mutabiq kaam karwana chahta hun. Shikayat likh kar dunga.",choices:[
   {label:"Shikayat darj ho gayi",next:"end-ok"}]},
 s4:{say:"Chai pani / mithaas ke naam par paisay mang raha hai.",do:["Ye bhi rishwat hai, na den","Kaho fees ki raseed de dein","Kaam ho jaye to bhi paisay na den"],sayThis:"Sir, fees ki raseed de dein, chai pani nahi de sakta.",choices:[
   {label:"Kaam ho gaya",next:"end-ok"},{label:"Kaam rok diya",next:"s2"}]},
 s5:{say:"Kaam phir bhi nahi ho raha.",do:["Anti-Corruption Establishment ko likhi shikayat karen","Citizen Portal / helpline par complaint number len","Saari receiving sambhal kar rakhen"],sayThis:"Meri shikayat darj kar ke complaint number de dein.",choices:[
   {label:"Kaam / shikayat ho gayi",next:"end-ok"}]},
 "end-ok":{end:true,say:"Kaam ho gaya bina rishwat. Raseedain aur complaint number sambhalen.",do:["Har fees bank/app se bharen","Raseed ki photo rakhen"]}
 }}
];
