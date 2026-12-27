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
 }},
{id:"drugs-checkpost",icon:"💊",title:"Check post par nasha nikla",sub:"Me sale nahi karta, addicted hun, ilaaj chahiye",
 rights:["Article 10: giraftari ki wajah batana aur 24 ghantay me magistrate ke samne pesh karna lazmi hai","Wakeel ka haq hai, paisay na hon to sarkari wakeel muft mil sakta hai","Ghar walon ko khabar aur ek call ka haq mang sakte hain","Khali kagaz ya parhe baghair kisi bayan par sign na karen","Ilaaj ki darkhwast kar sakte hain, addicted hona mareez hona hai, wakeel court ko ye bata sakta hai"],
 policeRights:["Talashi me nasha mile to zabt kar ke FIR darj kar sakta hai","Nasha lab test ke liye bhej sakta hai, report case me aham hoti hai","Sale ka ilzaam ho to tafteesh zyada sakht hoti hai, is liye sach aur wakeel lazmi hai"],
 fines:["MDMA jaisi goliyan narcotics me aati hain, CNSA 1997 ke tehat case banta hai","Saza miqdar aur ilzaam (use / pas rakhna / sale) par hai, qaid aur jurmana dono ho sakte hain","Zamanat mushkil hoti hai, wakeel lazmi hai. Ye general maloomat hai, legal advice nahi"],
 start:"s1",nodes:{
 s1:{say:"Check post par talashi hui, jeeb se MDMA goliyan nikal ayi hain. Tum sale nahi karte, khud use karte ho, addicted ho.",do:["Bhagna, larhna ya goliyan phenkna/nigalna bilkul na karen, ye doosra jurm aur jaan ka khatra hai","Haath nazar aane wali jagah rakhen, ghabrayen nahi","Naam, CNIC bataen, baaki tafseel wakeel ke baad den"],sayThis:"Sir, me taawun kar raha hun. Me sale nahi karta, me addicted hun, mujhe ilaaj chahiye. Wakeel aur ghar call ka haq de dein.",choices:[
   {label:"Thanay le gaye, FIR ho rahi hai",next:"s2"},{label:"Sale ka ilzaam laga rahe hain",next:"s3"},{label:"Paisay de kar chorne ka keh rahe hain",next:"s4"},{label:"Maar peet / zabardasti ho rahi hai",next:"s5"}]},
 s2:{say:"Thanay le gaye hain, FIR darj ho rahi hai, goliyan zabt kar li hain.",do:["FIR number aur ilzaam ki dafa poochhen, copy mangen","Goliyan lab test jayengi, miqdar jo likhi hai wo note karen, ghalat miqdar par wakeel ko bataen","Parhe baghair sign na karen, khali kagaz par bilkul nahi","Ghar walon ko sach bataen, wo wakeel aur ilaaj dono me madad karenge"],sayThis:"Sir, FIR ki copy de dein. Me addicted hun, sale nahi karta. Wakeel se baat kar ke bayan dunga.",choices:[
   {label:"Magistrate ke samne pesh karna hai",next:"s6"},{label:"Wakeel aa gaya hai",next:"s7"}]},
 s3:{say:"Police keh rahi hai tum sale karte ho, dealer ho.",do:["Ghabra kar jhoot ya doosron ke naam na len","Saaf kahen: me use karta hun, sale nahi karta","Mobile, paisay ya cheez zabt ho to raseed/entry mangen","Wakeel ko saari sach baat bataen, ilaaj ka record ho to wo bhi"],sayThis:"Sir, me sale nahi karta, me khud addicted hun. Ilaaj karwana chahta hun, wakeel ko bula dein.",choices:[
   {label:"Wakeel aa gaya hai",next:"s7"},{label:"Sign karne ko keh rahe hain",next:"s8"}]},
 s4:{say:"Paisay do, chor dete hain, case nahi banega keh rahe hain.",do:["Paisay bilkul na den, ye rishwat hai aur case phir bhi ban sakta hai","Naam, badge number aur waqt note karen","Wakeel aur ghar call ka haq mangen"],sayThis:"Sir, rishwat nahi de sakta. Jo qanoon hai wo karen, wakeel aur ghar call ka haq de dein.",choices:[
   {label:"FIR darj kar di",next:"s2"},{label:"Zabardasti kar rahe hain",next:"s5"}]},
 s5:{say:"Maar peet ya zabardasti ho rahi hai.",do:["Haath na uthayen, chehray aur naam yaad rakhen","Magistrate ke samne chot dikhayen, medical ka kahen","Baad me SP, magistrate aur 1099 par shikayat karen"],sayThis:"Sir, me taawun kar raha hun, maarna qanoon ke khilaf hai. Medical mera haq hai.",choices:[
   {label:"Magistrate ke samne pesh kiya",next:"s6"}]},
 s6:{say:"24 ghantay ke andar magistrate / court ke samne pesh kar rahe hain.",do:["Judge ko short aur sach baat bataen: addicted hun, sale nahi karta, ilaaj chahiye","Wakeel na ho to sarkari wakeel mangen","Chot ho to dikhayen, medical ki darkhwast karen","Zamanat ya rehab/ilaaj ki darkhwast wakeel ke zariye karen, guarantee koi nahi"],sayThis:"Janab, me addicted hun, sale nahi karta. Mujhe ilaaj aur wakeel chahiye.",choices:[
   {label:"Zamanat / ilaaj ka hukam mila",next:"s9"},{label:"Hirasat / jail bhej diya",next:"s7"}]},
 s7:{say:"Wakeel aa gaya hai, case chal raha hai.",do:["Wakeel ko saari sach baat bataen, kuch na chupayen","Ilaaj shuru karen aur record rakhen, court me ye madad kar sakta hai","Court ki har tareekh par jayen, miss na karen","Nasha chorne ke liye sarkari hospital ke psychiatry / addiction ward ya ANF ke rehab centre se rabta karen"],sayThis:"Wakeel sahab, me ilaaj karwana chahta hun. Court ko ye baat bata dein.",choices:[
   {label:"Ilaaj kahan milega?",next:"s9"}]},
 s8:{say:"Bayan ya khali kagaz par sign karne ko keh rahe hain.",do:["Parhe baghair sign na karen","Khali kagaz par bilkul sign na karen","Jo likha hai ghalat ho to wakeel ko bataen"],sayThis:"Sir, pehle parhunga aur wakeel se poochhunga, phir sign karunga.",choices:[
   {label:"Wakeel aa gaya hai",next:"s7"}]},
 s9:{say:"Ilaaj ka rasta: nasha bemari hai, ilaaj se chhoot sakta hai.",do:["Sarkari baray hospital ke psychiatry / addiction ward jayen, ilaaj aam tor par sasta ya muft hota hai","ANF (Anti-Narcotics Force) ke rehab centres me bhi ilaaj hota hai, 1415 helpline par maloomat len","Ghar walon ko saath rakhen, akelay chorna mushkil hota hai","Dost aur jagah badlen jahan se nasha milta tha, mobile number block karen"],sayThis:"Doctor sahab, me nasha chorna chahta hun, ilaaj shuru kar dein.",choices:[
   {label:"Ilaaj shuru ho gaya",next:"end-ok"}]},
 "end-ok":{end:true,say:"Case wakeel ke saath chalega aur ilaaj saath saath. Dono ka record rakhen, court ki tareekh miss na karen. Nasha chorna mushkil hai lekin mumkin hai, madad lena kamzori nahi hai. Ye general maloomat hai, legal advice nahi, wakeel se lazmi mashwara karen.",do:["FIR copy, lab report aur ilaaj ka record sambhalen","Wakeel aur doctor dono se rabta rakhen","Dobara nasha pas na rakhen, ye doosra case banega"]}
 }}

,{id:"online-harassment",icon:"📱",title:"Online harassment — unknown banda",sub:"IG / FB / TikTok par tang kar raha hai",
 rights:["Block aur report karna aap ka haq hai, jawab dena lazmi nahi","Dhamki, photo leak ya paisay mangna PECA 2016 ke tehat jurm hai","FIA Cyber Crime 1991 aur complaint.fia.gov.pk par shikayat ka haq hai","Aurat ho to 1099 helpline, bacha/minor ho to 1121"],
 policeRights:["FIA saboot dekh kar account/number trace kar sakti hai","Jhooti shikayat par karwai ho sakti hai, sach aur saboot den"],
 fines:null,start:"s1",nodes:{
 s1:{say:"Unknown banda IG/FB/TikTok par ganday messages, dhamki ya tang kar raha hai.",do:["Jawab na den, gussa na karen","Screenshot len: profile, username, link, date/time save karen, delete na karen","App ke andar report + block karen","Profile private karen, location off karen"],sayThis:"Me jawab nahi dungi/dunga. Screenshot save hai, report kar di hai.",choices:[
   {label:"Dhamki / photo leak ki dhamki hai",next:"s2"},{label:"Paisay mang raha hai",next:"s3"},{label:"Block ke baad naye account se aa raha hai",next:"s4"}]},
 s2:{say:"Dhamki de raha hai ya photo leak karne ka keh raha hai.",do:["Foran FIA Cyber Crime 1991 par call karen","complaint.fia.gov.pk par online shikayat karen, screenshot lagayen","Ghar me kisi bare ko bataen, akelay na sahen","Aurat: 1099, minor: 1121, fori khatra: 15"],sayThis:"Mujhe online dhamki mil rahi hai, saboot save hai. Meri shikayat darj karen.",choices:[
   {label:"Shikayat darj ho gayi",next:"end-ok"},{label:"Photo leak ho gayi hai",next:"s5"}]},
 s3:{say:"Paisay mang raha hai, na diye to leak/badnaam karne ki dhamki hai. Ye blackmail hai.",do:["Paisay bilkul na den, har dafa aur mange ga","Aur photos/info bilkul na bhejen","Screenshot save kar ke FIA 1991 / complaint.fia.gov.pk shikayat karen"],sayThis:"Me paisay nahi dungi/dunga. Ye blackmail hai, FIA ko shikayat kar di hai.",choices:[
   {label:"Shikayat darj ho gayi",next:"end-ok"}]},
 s4:{say:"Block karne par naye account bana kar phir aa raha hai.",do:["Har naye account ka screenshot + link save karen","Har account report + block karen","Profile private, followers check karen, ajnabi remove karen","FIA shikayat me saaray account link den"],sayThis:"Ye banda naye account se tang kar raha hai, saaray link saboot me hain.",choices:[
   {label:"FIA shikayat kar di",next:"end-ok"}]},
 s5:{say:"Photo/post leak ho gayi hai.",do:["App me report karen, remove karwayen","Link aur screenshot FIA ko den, 1991 call karen","Password change, 2FA on, sab devices se logout","Doston ko kahen share na karen, report karen"],sayThis:"Meri photo bina ijazat lagi hai, remove karen. FIA shikayat bhi kar di hai.",choices:[
   {label:"Post remove / shikayat ho gayi",next:"end-ok"}]},
 "end-ok":{end:true,say:"Shikayat ho gayi. Screenshot, link aur complaint number sambhalen. Jawab na den, profile private rakhen. Ye aap ki ghalti nahi, jurm karne wala wo hai.",do:["Complaint number note karen","Naya account aye to screenshot + report + FIA ko bataen"]}
 }}
,{id:"data-leak",icon:"🔓",title:"Private data leak ho gaya",sub:"Photo, number, CNIC ya bank data bahar gaya",
 rights:["Bina ijazat private data/photo share karna PECA ke tehat jurm hai","App se post remove karwana aur FIA 1991 shikayat ka haq hai","Bank/CNIC data ho to bank aur NADRA ko foran bata sakte hain"],
 policeRights:["FIA saboot aur link dekh kar karwai kar sakti hai"],
 fines:null,start:"s1",nodes:{
 s1:{say:"Aap ka private data, photo, number ya document leak/share ho gaya hai.",do:["Screenshot + link save karen, saboot hai","App me report karen","Password foran change, 2FA on, sab devices se logout"],sayThis:"Mera private data bina ijazat share hua hai, remove karen.",choices:[
   {label:"Photo / video leak hai",next:"s2"},{label:"CNIC / bank data leak hai",next:"s3"},{label:"Dhamki de kar paisay mang raha hai",next:"s4"}]},
 s2:{say:"Private photo/video leak hai.",do:["App report + FIA 1991, complaint.fia.gov.pk","Link doston ko share na karne ka kahen, report karwayen","Aurat: 1099, minor: 1121"],sayThis:"Photo bina ijazat lagi hai, FIA shikayat kar di hai, remove karen.",choices:[
   {label:"Remove / shikayat ho gayi",next:"end-ok"}]},
 s3:{say:"CNIC, bank ya account data leak hai.",do:["Bank ko foran call kar ke account watch/block lagwayen","NADRA ko bataen, SIM apne naam check karen (668 par CNIC bhejen)","Har account password change + 2FA on","FIA 1991 shikayat karen"],sayThis:"Mera data leak hua hai, mera account foran mehfooz karen.",choices:[
   {label:"Bank/NADRA/FIA ko bata diya",next:"end-ok"}]},
 s4:{say:"Data leak ki dhamki de kar paisay mang raha hai.",do:["Paisay na den, aur data na bhejen","Screenshot save, FIA 1991 shikayat","Fori khatra ho to 15"],sayThis:"Ye blackmail hai, paisay nahi milenge, FIA ko bata diya hai.",choices:[
   {label:"Shikayat ho gayi",next:"end-ok"}]},
 "end-ok":{end:true,say:"Qadam uth gaye. Complaint number, screenshot aur link sambhalen. Password mazboot rakhen, OTP kisi ko na den.",do:["Har account 2FA check karen","Nayi post aye to report + FIA ko link den"]}
 }}
,{id:"blackmail-photos",icon:"🛡️",title:"Blackmail — private photos / video",sub:"Larki ko dhamki: jo bolo wo karo warna leak",
 rights:["Ye blackmail hai, aap ki ghalti nahi, qanoon aap ke saath hai","FIA Cyber Crime 1991, complaint.fia.gov.pk par khud shikayat kar sakti hain, ghar walon ki ijazat lazmi nahi","Aurat helpline 1099, minor ho to 1121, fori khatra ho to 15","Photo leak ho to app report + FIA se remove karwa sakti hain"],
 policeRights:["FIA number/account trace kar ke blackmailer pakar sakti hai"],
 fines:null,start:"s1",nodes:{
 s1:{say:"Koi private photos/video leak karne ki dhamki de kar jo bole wo karne ko keh raha hai.",do:["Jo wo bole wo na karen, har dafa aur mange ga","Paisay ya aur photos bilkul na bhejen","Screenshot, number, username, link save karen, phir block karen","Kisi bare, dost, teacher ya wakeel ko bataen, akeli na sahen"],sayThis:"Me tumhari baat nahi manungi. Saboot save hai, FIA ko shikayat kar rahi hun.",choices:[
   {label:"Ghar walon ko nahi bata sakti",next:"s2"},{label:"Photo leak kar di hai",next:"s3"},{label:"Milne / paisay mang raha hai",next:"s4"}]},
 s2:{say:"Rishtedaron ko nahi bata sakti, dar hai.",do:["FIA 1991 par khud call karen, online complaint.fia.gov.pk bhi hai","1099 aurat helpline par aurat officer se baat karen","Kisi dost/teacher/wakeel ko bataen, akeli na rahen"],sayThis:"Mujhe blackmail kiya ja raha hai, meri shikayat khufiya rakhen, saboot mere pas hai.",choices:[
   {label:"Shikayat kar di",next:"end-ok"}]},
 s3:{say:"Photo/video leak kar di hai.",do:["App me report karen, link FIA ko den, 1991 call karen","Doston ko kahen share na karen, report karen","1099 par madad len, ye aap ki ghalti nahi"],sayThis:"Meri photo bina ijazat lagi hai, remove karen. FIA shikayat ho gayi hai.",choices:[
   {label:"Report / shikayat ho gayi",next:"end-ok"}]},
 s4:{say:"Milne aao ya paisay do keh raha hai.",do:["Milne bilkul na jayen, paisay na den","Screenshot save, FIA 1991 + 1099 call karen","Ghar ke qareeb aye ya fori khatra ho to 15"],sayThis:"Me nahi aungi, paisay nahi dungi. Police aur FIA ko bata diya hai.",choices:[
   {label:"Shikayat kar di",next:"end-ok"}]},
 "end-ok":{end:true,say:"Shikayat ho gayi, aap ne sahi qadam uthaya. Screenshot aur complaint number sambhalen, jawab na den. Blackmailer ko saza hoti hai, aap ko nahi.",do:["Naya number/account aye to screenshot + FIA ko bataen","Profile private, password change, 2FA on"]}
 }}
,{id:"blackmailer-relative",icon:"🏠",title:"Blackmailer rishtedar nikla",sub:"Ghar ka banda dhamki de raha hai",
 rights:["Rishtedar hona jurm ko nahi chupata, qanoon aap ke saath hai","FIA 1991 / 1099 par khud shikayat kar sakti/sakte hain","Fori khatra ho to police 15, minor ho to 1121"],
 policeRights:["FIA/police saboot par rishtedar ke khilaf bhi karwai kar sakti hai"],
 fines:null,start:"s1",nodes:{
 s1:{say:"Blackmail/harassment karne wala apna rishtedar nikla hai.",do:["Us ke saamne akeli/akela na jayen","Screenshot, message, number save karen","Ghar ke kisi bare jis par bharosa ho use bataen: maa, khala, phuphi, bara bhai"],sayThis:"Ye band karo, saboot save hai. Me bare ko aur FIA ko bata rahi/raha hun.",choices:[
   {label:"Ghar me koi bharosay wala nahi",next:"s2"},{label:"Dhamki de raha hai",next:"s3"},{label:"Bara maan gaya, madad kar raha hai",next:"s4"}]},
 s2:{say:"Ghar me koi sunne wala nahi hai.",do:["Seedha FIA 1991 / complaint.fia.gov.pk shikayat karen","1099 aurat helpline, minor 1121","Teacher, dost ya wakeel ko bataen"],sayThis:"Blackmailer mera rishtedar hai, ghar me madad nahi mil rahi, meri shikayat darj karen.",choices:[
   {label:"Shikayat kar di",next:"end-ok"}]},
 s3:{say:"Dhamki de raha hai, nuqsan ka dar hai.",do:["Mehfooz jagah jayen, akelay na rahen","Fori khatra ho to 15 call karen","Saboot kisi dost ko bhi bhej kar rakhen"],sayThis:"Mujhe khatra hai, police madad chahiye. Saboot mere pas hai.",choices:[
   {label:"Police/FIA ko bata diya",next:"end-ok"}]},
 s4:{say:"Ghar ka bara saath de raha hai.",do:["Bare ke saath FIA/police shikayat karen","Saboot ki copy bare ko bhi den","Blackmailer se rabta band karen"],sayThis:"Hum shikayat kar rahe hain, saboot saath hai.",choices:[
   {label:"Shikayat ho gayi",next:"end-ok"}]},
 "end-ok":{end:true,say:"Shikayat ho gayi. Chup rehna blackmailer ko taqat deta hai, aap ne sahi kiya. Saboot aur complaint number sambhalen.",do:["Rabta band rakhen","Nayi dhamki aye to screenshot + 15/FIA"]}
 }}
,{id:"public-harassment",icon:"🚶",title:"Public me harassment — aurat / bacha",sub:"Gandi nazar, peechha, chhoona, comments",
 rights:["Awaz uthana, logon ko batana aur video banana aap ka haq hai agar mehfooz ho","Police 15, aurat helpline 1099, bacha helpline 1121","Online ho to screenshot + FIA 1991"],
 policeRights:["Police shikayat par banday ko rok/pakar sakti hai, pehchan aur jagah bataen"],
 fines:null,start:"s1",nodes:{
 s1:{say:"Bazaar, bus, school ya gali me koi gandi nazar, comments, peechha ya chhoone ki koshish kar raha hai. Aurat ya minor hai.",do:["Mehfooz ho to zor se awaz uthayen, logon ko bataen","Mehfooz jagah / dukaan / logon ke paas jayen, akelay sunsan na jayen","Ho sakay to video/photo len, chehra aur kapray yaad rakhen"],sayThis:"Ruko! Ye harassment hai, log dekhen. Me police ko call kar rahi/raha hun.",choices:[
   {label:"Peechha kar raha hai",next:"s2"},{label:"Chhoo liya / zabardasti ki",next:"s3"},{label:"Minor bacha hai",next:"s4"}]},
 s2:{say:"Peechha kar raha hai.",do:["Mehfooz jagah ruken, ghar ka rasta foran na dikhayen","15 par call karen, jagah bataen","Kisi bare/dost ko call kar ke bulayen"],sayThis:"Mera peechha ho raha hai, me is jagah hun, police madad chahiye.",choices:[
   {label:"Mehfooz pohanch gayi/gaya",next:"end-ok"}]},
 s3:{say:"Chhoo liya ya zabardasti ki hai.",do:["Awaz uthayen, log jama karen","15 police, 1099 aurat helpline call karen","Thana report likhwayen, waqt/jagah/gawah note karen"],sayThis:"Is banday ne harassment ki hai, meri report likhen.",choices:[
   {label:"Report ho gayi",next:"end-ok"}]},
 s4:{say:"Minor bacha/bachi hai, koi tang kar raha hai.",do:["Foran bare, walidain ya teacher ko batao","Bacha helpline 1121, khatra ho to 15","Us banday ke saath akelay kabhi na jao, mithaas/tohfa na lo"],sayThis:"Mujhe ye banda tang kar raha hai, mujhe bare ko batana hai.",choices:[
   {label:"Bare ko bata diya",next:"end-ok"}]},
 "end-ok":{end:true,say:"Mehfooz ho gaye, yehi sab se aham hai. Report/complaint number sambhalen. Chup rehna unhe himmat deta hai, awaz uthana sahi qadam hai.",do:["Rasta/waqt badal kar mehfooz rahen","Dobara ho to video + 15/1099/1121"]}
 }}
,{id:"unlicensed-pistol",icon:"🔫",title:"Bina licence pistol baramad",sub:"30 bore / 9mm, safety ke liye rakhi thi",
 rights:["Article 10: wajah batana aur 24 ghantay me magistrate ke samne pesh karna lazmi hai","Wakeel ka haq hai, sarkari wakeel muft mil sakta hai","Ghar call ka haq mang sakte hain, parhe baghair sign na karen"],
 policeRights:["Bina licence pistol zabt kar ke FIR darj kar sakta hai","Pistol ballistic/lab test bhej sakta hai","Safety ki wajah ho tab bhi licence lazmi hai, police chor nahi sakti"],
 fines:["30 bore / 9mm aam non-prohibited pistol hai, bina licence 7 saal tak qaid, jurmana ya dono ho sakte hain","Punjab me saza aur sakht, kam se kam 3 saal aur bara jurmana bhi ho sakta hai","Asal saza province, judge aur case par hai. General maloomat hai, legal advice nahi"],
 start:"s1",nodes:{
 s1:{say:"Check post / talashi me bina licence pistol nikal ayi hai. Safety ke liye rakhi thi, licence abhi nahi bana.",do:["Haath upar rakhen, pistol ko haath na lagayen, bhagen na","Naam, CNIC bataen, tafseel wakeel ke baad den","Jhoot na bolen, short sach bolen"],sayThis:"Sir, pistol meri hai, licence nahi bana. Me taawun kar raha hun, wakeel aur ghar call ka haq de dein.",choices:[
   {label:"Thanay le gaye, FIR ho rahi hai",next:"s2"},{label:"Pistol kisi aur ki hai",next:"s3"},{label:"Paisay de kar chorne ka keh rahe hain",next:"s4"}]},
 s2:{say:"Thanay le gaye, FIR darj ho rahi hai, pistol zabt hai.",do:["FIR number, dafa aur copy mangen","Pistol ki tafseel jo likhi hai note karen","Parhe baghair sign na karen","Ghar walon ko wakeel ka kahen"],sayThis:"Sir, FIR ki copy de dein. Wakeel se baat kar ke bayan dunga.",choices:[
   {label:"Magistrate ke samne pesh karna hai",next:"s5"},{label:"Wakeel aa gaya hai",next:"s6"}]},
 s3:{say:"Pistol kisi aur ki hai, aap ke pas thi.",do:["Sach bataen kis ki hai, kab aur kyun mili","Samjhen: aap par bina licence rakhne ka case phir bhi ban sakta hai","Malik par bhi case aur licence cancel ho sakta hai","Wakeel ko saari sach baat bataen"],sayThis:"Sir, pistol falan ki hai, mere pas is wajah se thi. Wakeel ko bula dein.",choices:[
   {label:"Wakeel aa gaya hai",next:"s6"}]},
 s4:{say:"Paisay do, chor dete hain keh rahe hain.",do:["Paisay na den, rishwat doosra jurm hai","Naam, badge, waqt note karen","Wakeel aur ghar call mangen"],sayThis:"Sir, rishwat nahi de sakta. Qanoon ke mutabiq karen, wakeel ka haq de dein.",choices:[
   {label:"FIR darj kar di",next:"s2"}]},
 s5:{say:"Magistrate / court ke samne pesh kar rahe hain.",do:["Judge ko short sach bataen, safety ki wajah bhi","Wakeel na ho to sarkari wakeel mangen","Zamanat ki darkhwast wakeel se karwayen"],sayThis:"Janab, licence nahi tha, ghalti hai. Wakeel chahiye, zamanat ki darkhwast hai.",choices:[
   {label:"Zamanat / wakeel mil gaya",next:"s6"}]},
 s6:{say:"Wakeel aa gaya hai, case chal raha hai.",do:["Wakeel ko saari sach baat bataen","Court tareekh miss na karen","Licence ke liye apply karen, bina licence pistol saath na rakhen"],sayThis:"Wakeel sahab, ye saari baat hai. Zamanat aur case ka rasta bata dein.",choices:[
   {label:"Samajh aa gaya",next:"end-ok"}]},
 "end-ok":{end:true,say:"Case wakeel ke saath chalega. Licence lazmi banwayen, kisi aur ki pistol kabhi pas na rakhen. Kagaz aur tareekhen sambhalen.",do:["FIR copy aur zamanat kagaz rakhen","Licence apply karen"]}
 }}
,{id:"murder-weapon",icon:"⚠️",title:"Pistol murder weapon nikli",sub:"Ballistic test me qatal se match",
 rights:["Wakeel ka haq foran hai, bina wakeel tafseel na den","Article 10: wajah aur 24 ghantay me magistrate lazmi hai","Sach aur saboot hi bachayega, jhoot phansa dega"],
 policeRights:["Ballistic match par qatal ke ilzaam me tafteesh kar sakta hai","Pistol kahan se ayi, kis ki hai, kab se pas hai, ye pooch sakta hai"],
 fines:["Qatal ka ilzaam sab se sangin hai, umar qaid / saza-e-maut tak ja sakta hai agar sabit ho","Bina licence rakhne ka alag case bhi banta hai. General maloomat hai, legal advice nahi"],
 start:"s1",nodes:{
 s1:{say:"Jo pistol aap ke pas se nikli, ballistic test me murder se match kar gayi hai. Aap ne qatal nahi kiya.",do:["Ghabrayen nahi, jhoot bilkul na bolen","Wakeel foran mangen, bina wakeel tafseel na den","Yaad karen: pistol kis ne di, kab di, kahan mili, messages/gawah kon hain"],sayThis:"Sir, me ne qatal nahi kiya. Pistol mujhe falan se mili thi. Wakeel ke samne saari baat bataunga.",choices:[
   {label:"Tafteesh me sawal ho rahe hain",next:"s2"},{label:"Wakeel aa gaya hai",next:"s3"},{label:"Sign / bayan par zor hai",next:"s4"}]},
 s2:{say:"Police pooch rahi hai pistol kahan se ayi, kis ki hai.",do:["Sach aur short jawab, andazay na lagayen","Saboot bataen: messages, call, gawah, jagah, tareekh","Doosron ko bachane ke liye jhoot na bolen"],sayThis:"Pistol mujhe is banday se, is tareekh ko mili thi. Ye messages/gawah hain.",choices:[
   {label:"Wakeel aa gaya hai",next:"s3"}]},
 s3:{say:"Wakeel aa gaya hai.",do:["Wakeel ko saari sach baat aur saboot den","Ghar walon ko saboot jama karne ka kahen","Court tareekh miss na karen"],sayThis:"Wakeel sahab, me bekasoor hun, ye saara saboot hai.",choices:[
   {label:"Case wakeel ke saath hai",next:"end-ok"}]},
 s4:{say:"Bayan sign karne par zor diya ja raha hai.",do:["Parhe baghair sign na karen, khali kagaz bilkul nahi","Wakeel ka haq baar baar mangen","Magistrate ke samne sach bataen"],sayThis:"Sir, wakeel ke baghair bayan sign nahi karunga.",choices:[
   {label:"Wakeel aa gaya hai",next:"s3"}]},
 "end-ok":{end:true,say:"Case wakeel ke saath hai. Sach aur saboot hi rasta hai. Isi liye kisi aur ki pistol kabhi pas na rakhen.",do:["Saara saboot wakeel ko den","Court tareekhen sambhalen"]}
 }}

,
{id:"terror-incident",icon:"🆘",title:"Dhamaka / dehshat gardi ka waqia",sub:"Aas paas dhamaka ya firing ho gayi hai",
 rights:["Jaan bachana sab se pehla haq aur farz hai","Zakhmion ko hospital pohchana, 1122/115 bulana","Gawah ke tor par sach bayan dena","Mutasir khandan ko sarkari imdad / muawza mil sakta hai, DC office se maloom karen"],
 policeRights:["Ilaqa band kar ke talashi aur tafteesh kar sakti hai","Shak par rok kar CNIC check kar sakti hai","Saboot wali jagah se logon ko door rakh sakti hai"],
 fines:null,start:"s1",nodes:{
 s1:{say:"Qareeb dhamaka ya firing ki awaz ayi hai.",do:["Foran zameen par let jayen ya mazboot deewar ke peeche chupen","Bhaag kar bheed me na jayen, doosra dhamaka ho sakta hai","Sheeshon aur khirkiyon se door rahen","Mobile par video ke liye jaan khatre me na dalen"],sayThis:"Sab neeche leto, deewar ke peeche chupo!",choices:[
   {label:"Me mehfooz hun, zakhmi paray hain",next:"s2"},{label:"Mashkook cheez / bag para hai",next:"s3"},{label:"Me khud zakhmi hun",next:"s4"}]},
 s2:{say:"Aap mehfooz hain, aas paas zakhmi hain.",do:["1122 Rescue aur 15 police ko call karen, jagah saaf bataen","Zakhmi ko khoon rokne ke liye saaf kapra dabayen","Zakhmi ko hilaen nahi agar gardan/kamar ka shak ho","Bheed ko door rakhen, rasta ambulance ke liye khula rakhen"],sayThis:"1122? Yahan dhamaka hua hai, zakhmi hain. Jagah ye hai, jaldi ayen.",choices:[
   {label:"Rescue / police aa gayi",next:"end-ok"},{label:"Koi nahi aa raha",next:"s5"}]},
 s3:{say:"Mashkook bag ya cheez pari hai, koi malik nahi.",do:["Haath bilkul na lagayen, kholen nahi","Logon ko door karen, kam se kam 100 meter","15 par call kar ke jagah bataen","Photo door se le sakte hain, qareeb na jayen"],sayThis:"Sab peeche hato, is bag ko koi haath na lagaye. Police ko call kar raha hun.",choices:[
   {label:"Police aa gayi, ilaqa band kar diya",next:"end-ok"}]},
 s4:{say:"Aap zakhmi hain.",do:["Khoon wali jagah par kapra zor se dabayen","1122 ya qareebi banday ko awaz den","Apna naam, khoon ka group aur ghar ka number bataen","Hosh rakhen, gehri saans len"],sayThis:"Mujhe chot lagi hai, 1122 ko call karo. Mera ghar ka number ye hai.",choices:[
   {label:"Hospital pohch gaya",next:"end-ok"}]},
 s5:{say:"Madad der se aa rahi hai.",do:["Dobara 1122, 115 Edhi aur 15 par call karen","Zakhmi ko qareebi gari me hospital le jayen agar halat kharab hai","Raste me khoon dabaye rakhen","Hospital me waqia aur waqt bataen, MLC lazmi karwayen"],sayThis:"Zakhmi ki halat kharab hai, hum hospital le ja rahe hain. MLC bana dein.",choices:[
   {label:"Hospital pohch gaye",next:"end-ok"}]},
 "end-ok":{end:true,say:"Allah sab ko mehfooz rakhe. Zakhmion ka MLC aur FIR copy sambhalen, muawze aur case ke liye kaam ayegi. Sadma ho to sarkari hospital ke nafsiati doctor se milen, ye kamzori nahi.",do:["FIR aur MLC copy sambhalen","DC office se muawza/imdad maloom karen","Gawah hain to sach bayan den"]}
 }},
{id:"fraud-call",icon:"📞",title:"Fraud call — bank / inaam / OTP manga",sub:"Call par code ya paisay mange ja rahe hain",
 rights:["Bank kabhi OTP, PIN ya password nahi mangta","Call band karna aap ka haq hai","Fraud ho jaye to bank aur FIA ko report ka haq hai"],
 policeRights:["FIA Cyber Crime number aur account ki tafteesh kar sakti hai"],
 fines:null,start:"s1",nodes:{
 s1:{say:"Call ayi hai: 'Bank se bol rahe hain, account band ho jayega, OTP bataen' ya 'Inaam nikla hai, fees bhejen'.",do:["OTP, PIN, CNIC ki photo, card number bilkul na den","Ghabrayen nahi, yehi fraud ka tareeqa hai","Call band kar ke bank ke asal number par khud call karen"],sayThis:"Me OTP kisi ko nahi deta. Me khud bank ko call kar lunga.",choices:[
   {label:"Call band kar di",next:"s2"},{label:"OTP / paisay de diye hain",next:"s3"}]},
 s2:{say:"Call band kar di hai.",do:["Number block karen, screenshot save karen","Bank app me balance check karen","Ghar walon ko bataen taake wo bhi bach jayen","FIA 1991 par number report kar sakte hain"],sayThis:"Ye fraud number hai, sab block kar lo.",choices:[
   {label:"Balance theek hai",next:"end-ok"}]},
 s3:{say:"OTP de diya ya paisay bhej diye hain.",do:["Foran bank helpline par call kar ke account/card band karwayen","Waqt, amount aur number note karen","FIA Cyber Crime 1991 aur complaint.fia.gov.pk par shikayat karen","Bank ja kar likhi darkhwast den, raseed len"],sayThis:"Mere account se fraud hua hai, foran account band karen aur complaint number dein.",choices:[
   {label:"Bank ne account band kar diya",next:"end-ok"}]},
 "end-ok":{end:true,say:"Yaad rakhen: bank, FIA, police, koi bhi OTP nahi mangta. Jo mange, wo chor hai.",do:["Complaint number sambhalen","Password aur PIN badal len"]}
 }},
{id:"bank-scam",icon:"🏦",title:"Bank / JazzCash / EasyPaisa scam",sub:"Paisay kat gaye ya account hack ho gaya",
 rights:["Bank se likhi shikayat aur complaint number ka haq hai","Jawab na mile to Banking Mohtasib (muft) ja sakte hain","Fraud transaction ki tafteesh ka haq hai"],
 policeRights:["FIA account aur number ki tafteesh kar sakti hai"],
 fines:null,start:"s1",nodes:{
 s1:{say:"Paisay katne ka message aya hai jo aap ne nahi bheje, ya account khul nahi raha.",do:["Foran bank/wallet helpline par call karen, account freeze karwayen","App ka password badlen, doosri device se login karen","Screenshot aur transaction ID save karen"],sayThis:"Meri marzi ke baghair paisay kate hain, account freeze karen, complaint number dein.",choices:[
   {label:"Account freeze ho gaya",next:"s2"},{label:"Bank jawab nahi de raha",next:"s3"}]},
 s2:{say:"Account freeze ho gaya hai.",do:["Bank branch ja kar likhi darkhwast den, stamped copy len","FIA 1991 par bhi shikayat karen","Naya PIN/password rakhen, kisi ko na bataen"],sayThis:"Ye meri likhi shikayat hai, is par stamp laga kar copy dein.",choices:[
   {label:"Shikayat darj ho gayi",next:"end-ok"},{label:"Bank paisay wapas nahi kar raha",next:"s3"}]},
 s3:{say:"Bank taal raha hai ya paisay wapas nahi kar raha.",do:["Banking Mohtasib ko muft online shikayat karen (bankingmohtasib.gov.pk)","Saari copies, complaint number saath lagayen","FIA Cyber Crime shikayat bhi saath rakhen"],sayThis:"Bank jawab nahi de raha, me Banking Mohtasib ja raha hun.",choices:[
   {label:"Mohtasib ko shikayat kar di",next:"end-ok"}]},
 "end-ok":{end:true,say:"Complaint number aur copies sambhalen. Paisay wapas milna tafteesh par hai, lekin shikayat jaldi karna sab se zaroori hai.",do:["Har jawab likha hua len","PIN/OTP kabhi share na karen"]}
 }},
{id:"child-missing",icon:"🧒",title:"Bacha gum ho gaya hai",sub:"Bacha ghar / bazaar se nahi mil raha",
 rights:["Police me foran report ka haq hai, intezar lazmi nahi","1121 Child Helpline muft madad deti hai","Bachay ki photo aur maloomat phailana haq hai"],
 policeRights:["Ilaqe me talash aur CCTV check kar sakti hai","Shak par kisi ko rok kar pooch sakti hai"],
 fines:null,start:"s1",nodes:{
 s1:{say:"Bacha nazar nahi aa raha, waqt guzar raha hai.",do:["Foran aas paas dekhen: kamre, chhat, gali, dukaan","1121 Child Helpline aur 15 police ko call karen","Bachay ki taaza photo, kapron ka rang, umar, qad note karen"],sayThis:"Mera bacha gum hai, umar ye hai, kapray ye pehne hain. Foran madad karen.",choices:[
   {label:"Police report ho gayi",next:"s2"},{label:"Kisi ne call kar ke paisay mange hain",next:"s3"}]},
 s2:{say:"Report darj ho gayi hai, talash jaari hai.",do:["Photo mohallay, masjid, school, dukano par lagayen/social media par dalen","Rishtedaron aur doston ke ghar check karen","CCTV wali dukano se recording mangen, police ko bataen","Har call ka number aur waqt note karen"],sayThis:"Ye mere bachay ki photo hai, dekhen to is number par call karen.",choices:[
   {label:"Bacha mil gaya",next:"end-ok"},{label:"Waqt guzar raha hai, khabar nahi",next:"s4"}]},
 s3:{say:"Call ayi hai, paisay mange ja rahe hain.",do:["Foran police ko number bataen, khud paisay na bhejen","Call record karen, baat lambi rakhen taake location mile","Bachay ki awaz sunane ka kahen","Akele milne bilkul na jayen"],sayThis:"Paisay de dunga, pehle bachay ki awaz sunao. Jagah batao.",choices:[
   {label:"Police ko bata diya",next:"s2"}]},
 s4:{say:"Kai ghante guzar gaye, bacha nahi mila.",do:["SP office ja kar case ki progress poochhen","1121 aur Edhi / Chhipa centres me maloom karen","Hospitalon me bhi pata karen","Media/social media par photo dobara phailayen"],sayThis:"Sir, case ki progress bataen, CCTV check hua ya nahi?",choices:[
   {label:"Talash jaari hai",next:"end-ok"}]},
 "end-ok":{end:true,say:"Bacha mile to pehle medical check karwayen, phir police ko bataen. Gumshudgi me pehle ghante sab se qeemti hain — foran report karen, intezar na karen.",do:["Bachay ko apna number yaad karwayen","Photo hamesha mobile me rakhen"]}
 }},
{id:"domestic-violence",icon:"🏠",title:"Ghar me maar peet / tashadud",sub:"Shohar / ghar wala marta hai, dhamkata hai",
 rights:["Maar peet jurm hai, rishta jurm ko nahi chupata","1099 aurat helpline muft aur khufiya hai","Medical (MLC), FIR aur tahaffuz ka haq hai","Court se protection order mil sakta hai"],
 policeRights:["Report par karwai aur giraftari kar sakti hai","Zakhmi ko hospital bhej sakti hai"],
 fines:null,start:"s1",nodes:{
 s1:{say:"Ghar me maar peet ho rahi hai ya dhamki mil rahi hai.",do:["Mehfooz kamre/ghar se bahar niklen, parosi ke ghar jayen","15 police ya 1099 par call karen","Bachon ko saath mehfooz jagah le jayen","Chot ki photo len, ye saboot hai"],sayThis:"Mujhe maar para hai, mujhe tahaffuz chahiye. 1099 par call kar rahi hun.",choices:[
   {label:"Mehfooz jagah pohch gayi",next:"s2"},{label:"Ghar se nikalna mushkil hai",next:"s3"}]},
 s2:{say:"Aap mehfooz jagah par hain.",do:["Sarkari hospital ja kar MLC karwayen, copy len","Police me FIR darj karwayen","1099 se wakeel aur shelter home ki maloomat len","CNIC, bachon ke kagaz, zaroori cheezen saath rakhen"],sayThis:"Mera MLC bana dein aur copy dein. Me FIR karwana chahti hun.",choices:[
   {label:"MLC aur FIR ho gayi",next:"end-ok"},{label:"Ghar walay dabao dal rahe hain",next:"s4"}]},
 s3:{say:"Ghar se nikalna mushkil hai, nazar rakhi ja rahi hai.",do:["Kisi bharose wali saheli/parosan ko ishara/code bataen","Mobile me 1099 aur 15 save karen, mauqa milte hi call karen","Zaroori kagaz aur kuch paisay chupa kar rakhen","Chot ki photo kisi bharose walay ko bhej den"],sayThis:"(Code lafz bolen jo pehle se tay ho)",choices:[
   {label:"Mauqa mil gaya, nikal gayi",next:"s2"}]},
 s4:{say:"Ghar walay keh rahe hain chup karo, sulah karo.",do:["Sulah aap ki marzi hai, zabardasti nahi","Protection order ke liye wakeel/1099 se madad len","Dobara maar ho to foran 15 call karen","Apni shikayat wapas lene par majboor na hon"],sayThis:"Me apni marzi se faisla karungi. Maar dobara hui to police ko call karungi.",choices:[
   {label:"Protection ki darkhwast de di",next:"end-ok"}]},
 "end-ok":{end:true,say:"Aap akeli nahi hain. 1099 muft hai, wakeel aur shelter ki madad mil sakti hai. Maar sehna farz nahi hai.",do:["MLC/FIR copies sambhalen","1099 number save rakhen"]}
 }},
{id:"workplace-harassment",icon:"💼",title:"Daftar / kaam par harassment",sub:"Boss ya saathi tang karta hai",
 rights:["Har daftar me harassment committee lazmi hai (2010 ka qanoon)","Likhi shikayat ka haq hai, nokri se nikalna ghair qanooni hai","Federal Ombudsman (FOSPAH) ko muft shikayat ho sakti hai"],
 policeRights:["Sangin jurm ho to police karwai kar sakti hai"],
 fines:null,start:"s1",nodes:{
 s1:{say:"Kaam par gandi baaten, message, chhoona ya dhamki ho rahi hai.",do:["Saaf kahen: ye band karen, mujhe pasand nahi","Messages, email, tareekh, gawah save karen","Akele band kamre me us banday se na milen"],sayThis:"Ye baat band karen. Dobara hua to me likhi shikayat karungi/karunga.",choices:[
   {label:"Band nahi hua",next:"s2"},{label:"Boss khud kar raha hai",next:"s3"}]},
 s2:{say:"Harassment jaari hai.",do:["Daftar ki harassment committee ko likhi shikayat den, copy par stamp len","Saboot saath lagayen","Committee 30 din me faisla karti hai, progress poochhti rahen"],sayThis:"Ye meri likhi shikayat hai, is ki receiving dein.",choices:[
   {label:"Committee ne karwai ki",next:"end-ok"},{label:"Committee sun nahi rahi",next:"s3"}]},
 s3:{say:"Boss kar raha hai ya committee sun nahi rahi.",do:["Federal Ombudsman FOSPAH ko online/muft shikayat karen","1099 helpline se rehnumai len","Nokri se nikalen to ye bhi shikayat me likhen, qanoon mana karta hai"],sayThis:"Me FOSPAH ko shikayat kar rahi hun, saboot mere pas hai.",choices:[
   {label:"Shikayat kar di",next:"end-ok"}]},
 "end-ok":{end:true,say:"Shikayat karna aap ka haq hai, sharm ki baat nahi. Saboot sambhalen, har cheez likhi hui rakhen.",do:["Receiving copies sambhalen","Bharose walay saathi ko bataen"]}
 }},
{id:"load-shedding",icon:"🔌",title:"Load shedding bohat zyada",sub:"Bijli ghanton band, schedule se zyada",
 rights:["Schedule se zyada bandish par shikayat ka haq hai","Complaint number lena haq hai","Transformer kharab ho to muft marammat company ki zimmedari hai"],
 policeRights:null,fines:null,start:"s1",nodes:{
 s1:{say:"Bijli schedule se zyada band hai, ghar me mareez/bacha pareshan hai.",do:["Pehle check karen sirf aap ke ghar ki hai ya poori gali ki","Meter/breaker check karen","Waqt note karen kab gayi, kab ayi"],sayThis:"Hamari gali ki bijli itne ghante se band hai, wajah aur waqt bataen.",choices:[
   {label:"Poori gali ki band hai",next:"s2"},{label:"Sirf mere ghar ki band hai",next:"s3"},{label:"Transformer se awaz / aag ayi hai",next:"s4"}]},
 s2:{say:"Poori gali/mohallay ki bijli band hai.",do:["118 helpline par call karen, complaint number len","App/website par bhi complaint darj karen","Mareez ho to bataen, pehle bahali ki darkhwast karen"],sayThis:"Complaint number de dein, bijli kab aye gi ye bhi bata dein.",choices:[
   {label:"Bijli aa gayi",next:"end-ok"},{label:"Ghante guzar gaye, nahi ayi",next:"s5"}]},
 s3:{say:"Sirf aap ke ghar ki bijli band hai.",do:["Ghar ka breaker aur meter check karen","Bill bhara hai to raseed rakhen","Lineman ko raseed ke baghair paisay na den, 118 complaint karen"],sayThis:"Sirf mere ghar ki bijli band hai, bill bhara hua hai. Complaint number de dein.",choices:[
   {label:"Bijli aa gayi",next:"end-ok"}]},
 s4:{say:"Transformer se dhuwan, awaz ya aag aa rahi hai.",do:["Foran door ho jayen, taar ko haath na lagayen","1122 aur 118 par call karen","Logon ko door rakhen, paani na dalen"],sayThis:"Transformer me aag hai, foran team bhejen. Hum door kharay hain.",choices:[
   {label:"Team aa gayi",next:"end-ok"}]},
 s5:{say:"Complaint ke baad bhi bijli nahi ayi.",do:["XEN office likhi shikayat, receiving len","NEPRA ko online shikayat karen, complaint number lagayen","Mohallay ke log mil kar ek darkhwast den, asar zyada hota hai"],sayThis:"Itne ghante ho gaye, complaint number ye hai. Aaj hi hal karen.",choices:[
   {label:"Bijli bahal ho gayi",next:"end-ok"}]},
 "end-ok":{end:true,say:"Bijli aa gayi. Complaint number sambhalen. UPS/generator me petrol ehtiyat se, band kamre me generator kabhi na chalayen, dhuwan jaan le sakta hai.",do:["Complaint number note rakhen","Mareez ke liye torch aur paani pehle se rakhen"]}
 }},
{id:"water-shortage",icon:"💧",title:"Paani nahi aa raha",sub:"Nal khushk, tanker mehenga",
 rights:["Saaf paani bunyadi zaroorat hai, WASA/municipal ko shikayat ka haq hai","Complaint number lena haq hai","Ganda paani aye to test ki darkhwast kar sakte hain"],
 policeRights:null,fines:null,start:"s1",nodes:{
 s1:{say:"Ghar me paani nahi aa raha ya bohat kam/ganda aa raha hai.",do:["Check karen poori gali ka masla hai ya sirf aap ka","Motor/valve aur tanki check karen","Waqt aur din note karen"],sayThis:"Hamari gali me paani nahi aa raha, complaint number de dein.",choices:[
   {label:"Poori gali ka paani band hai",next:"s2"},{label:"Paani ganda / badboo wala hai",next:"s3"},{label:"Tanker wala zyada paisay mang raha hai",next:"s4"}]},
 s2:{say:"Poori gali ka paani band hai.",do:["WASA/municipal helpline par complaint karen, number len","Likhi darkhwast mohallay ke logon ke sign ke saath den","Masjid/school ke nal se waqti paani len, zaya na karen"],sayThis:"Complaint number ye hai, paani kab aye ga bata dein.",choices:[
   {label:"Paani aa gaya",next:"end-ok"},{label:"Din guzar gaye",next:"s5"}]},
 s3:{say:"Paani ganda, rang wala ya badboo wala aa raha hai.",do:["Ye paani peene ke liye na use karen, ubal kar bhi chemical nahi jata","Botal me sample bhar kar WASA office den, test ki darkhwast karen","Bachay/mareez ko saaf paani dein"],sayThis:"Paani ganda aa raha hai, ye sample hai. Test kar ke bataen aur line theek karen.",choices:[
   {label:"Line theek ho gayi",next:"end-ok"}]},
 s4:{say:"Tanker wala majboori dekh kar zyada paisay mang raha hai.",do:["Rate pehle tay karen, raseed mangen","Municipal/WASA ke saste tanker ki maloomat len","Mohallay walay mil kar tanker mangwayen, kharcha bant jayega"],sayThis:"Rate tay kar ke raseed de dein, zyada paisay nahi de sakta.",choices:[
   {label:"Paani mil gaya",next:"end-ok"}]},
 s5:{say:"Shikayat ke baad bhi paani nahi aya.",do:["DC office / Citizen Portal par shikayat karen, number lagayen","Councilor/MNA office me likhi darkhwast den","Har shikayat ki tareekh aur number sambhalen"],sayThis:"Itne din se paani band hai, complaint number ye hai. Foran hal karen.",choices:[
   {label:"Paani bahal ho gaya",next:"end-ok"}]},
 "end-ok":{end:true,say:"Paani aa gaya. Tanki saaf rakhen, paani zaya na karen — paani zindagi hai.",do:["Tanki ka dhakkan band rakhen","Nal leak ho to theek karwayen"]}
 }},
{id:"gas-problem",icon:"🔥",title:"Gas band / bill zyada / leak",sub:"Sui gas ka masla hai",
 rights:["Gas leak par foran muft emergency team ka haq hai (1199)","Ghalat bill ki durustgi ka haq hai","Complaint number lena haq hai"],
 policeRights:null,fines:null,start:"s1",nodes:{
 s1:{say:"Gas band hai, bill zyada aya hai, ya gas ki boo aa rahi hai.",do:["Boo aye to pehle khirkiyan kholen, aag/switch na jalayen","Meter reading ki photo len"],sayThis:"Gas ka masla hai, complaint number de dein.",choices:[
   {label:"Gas ki boo / leak hai",next:"s2"},{label:"Gas band / pressure kam hai",next:"s3"},{label:"Bill zyada aya hai",next:"s4"}]},
 s2:{say:"Gas ki boo aa rahi hai, leak ka shak hai. Ye jaan ka khatra hai.",do:["Foran main valve band karen agar mehfooz ho","Aag, machis, bijli switch bilkul na chalayen","Sab ko bahar nikalen, 1199 par call karen"],sayThis:"Gas leak hai, hum bahar hain. Foran team bhejen.",choices:[
   {label:"Team aa gayi, leak theek ho gaya",next:"end-ok"}]},
 s3:{say:"Gas band hai ya pressure itna kam hai ke khana nahi banta.",do:["1199 / company helpline par complaint karen, number len","Check karen poori gali ka masla hai ya sirf aap ka","Cylinder use karen to bahar/hawadar jagah rakhen, leak check sabun ke paani se karen"],sayThis:"Gas pressure kam hai, complaint number de dein.",choices:[
   {label:"Gas aa gayi",next:"end-ok"}]},
 s4:{say:"Bill zyada aya hai, reading ghalat lagti hai.",do:["Meter reading ki tareekh wali photo len","Office me likhi darkhwast, receiving len","Purane bill saath rakhen, complaint number len"],sayThis:"Reading ghalat hai, bill theek kar ke naya bill de dein.",choices:[
   {label:"Bill theek ho gaya",next:"end-ok"},{label:"Koi sun nahi raha",next:"s5"}]},
 s5:{say:"Office me koi sun nahi raha.",do:["Baray officer ko likhi shikayat bhejen","OGRA ko online shikayat karen, complaint number lagayen"],sayThis:"Meri shikayat par receiving de dein, me OGRA ko bhi likhunga.",choices:[
   {label:"Masla hal ho gaya",next:"end-ok"}]},
 "end-ok":{end:true,say:"Masla hal ho gaya. Raat ko sone se pehle choolha band check karen, gas leak me aag kabhi na jalayen.",do:["1199 number save rakhen","Bill aur raseed sambhalen"]}
 }},
{id:"rent-landlord",icon:"🏠",title:"Makan malik tang karta hai",sub:"Kiraya, advance, zabardasti nikalna",
 rights:["Zabardasti ghar se nahi nikala ja sakta, court ka hukam lazmi hai","Bijli/paani band karna ghair qanooni dabao hai","Advance ki raseed aur likha agreement haq hai"],
 policeRights:["Jhagra ho to aman ke liye aa sakti hai, kiraya ka faisla court karti hai"],
 fines:null,start:"s1",nodes:{
 s1:{say:"Makan malik kiraya barha raha hai, nikalne ki dhamki de raha hai ya advance wapas nahi kar raha.",do:["Agreement ho to parhen, na ho to ab likha karwayen","Har kiraya raseed/bank se den, cash bina raseed na den","Baat izzat se karen, gawah rakhen"],sayThis:"Sir, baat agreement ke mutabiq karen. Jo tay ho likh kar de dein.",choices:[
   {label:"Zabardasti nikal raha hai / taala laga diya",next:"s2"},{label:"Advance wapas nahi kar raha",next:"s3"},{label:"Kiraya achanak bohat barha diya",next:"s4"}]},
 s2:{say:"Zabardasti nikal raha hai, taala laga diya ya bijli/paani band kar diya.",do:["15 par call karen, ye zabardasti hai","Samaan ki list aur photo banayen","Rent Controller court me darkhwast den, wakeel madad karega"],sayThis:"Me kirayedar hun, zabardasti nikala ja raha hai. Court ke baghair nahi nikala ja sakta.",choices:[
   {label:"Police / court se madad mili",next:"end-ok"}]},
 s3:{say:"Ghar chor diya, advance wapas nahi mil raha.",do:["Agreement aur raseed dikha kar likha mutalba karen","Ghar ki halat ki photo rakhen, nuqsan ka hisaab likha len","Na mile to Rent Controller / civil court darkhwast karen"],sayThis:"Advance itna hai, nuqsan ka hisaab likh kar baaki wapas kar dein.",choices:[
   {label:"Advance mil gaya / court gaya",next:"end-ok"}]},
 s4:{say:"Kiraya achanak bohat zyada barha diya hai.",do:["Agreement me barhane ki shart check karen","Izzat se baat karen, waqt mangen","Na mane to Rent Controller court me kiraya tay karwane ki darkhwast ho sakti hai"],sayThis:"Sir, itna izafa mushkil hai. Agreement ke mutabiq karen ya waqt de dein.",choices:[
   {label:"Baat tay ho gayi",next:"end-ok"}]},
 "end-ok":{end:true,say:"Masla hal ho gaya. Hamesha likha agreement aur raseed rakhen — yehi aap ki hifazat hai.",do:["Agreement ki copy mobile me rakhen","Kiraya bank se den"]}
 }},
{id:"job-fraud",icon:"💼",title:"Nokri ke naam par fraud",sub:"Fees mangi ja rahi hai, bahar bhejne ka wada",
 rights:["Asal nokri par fees nahi mangi jati, pehle check ka haq hai","Bahar ki nokri sirf licensed agent se, Protector stamp lazmi hai","Fraud par FIA/police shikayat ka haq hai"],
 policeRights:["FIA fraud agent ke khilaf karwai kar sakti hai, saboot den"],
 fines:null,start:"s1",nodes:{
 s1:{say:"Nokri ka wada hai lekin pehle fees, training paisay ya passport manga ja raha hai.",do:["Paisay aur asal passport/CNIC bilkul na den","Company ka naam, pata, website khud check karen","Offer letter likha mangen, zabani wada na manen"],sayThis:"Pehle offer letter aur company ki tafseel de dein, fees nahi de sakta.",choices:[
   {label:"Bahar mulk bhejne ka wada hai",next:"s2"},{label:"Paisay de diye hain",next:"s3"},{label:"Online nokri, ghar baithe paisay ka lalach",next:"s4"}]},
 s2:{say:"Bahar mulk nokri ka wada hai, agent paisay mang raha hai.",do:["Agent ka licence BEOE (Bureau of Emigration) se check karen","Visa aur contract par Protector of Emigrants ki stamp lazmi hai","Paisay bank se den, raseed len, cash na den"],sayThis:"Apna licence number de dein, me BEOE se check karunga. Protector stamp ke baghair nahi jaunga.",choices:[
   {label:"Agent licensed nikla, sab likha mil gaya",next:"end-ok"},{label:"Licence nahi hai",next:"s3"}]},
 s3:{say:"Paisay de diye, nokri nahi mili, banda taal raha hai.",do:["Raseed, messages, number save karen","FIA / police me likhi shikayat karen","Doosron ko bhi bataen taake wo bach jayen"],sayThis:"Mere paisay fraud se liye gaye hain, ye saboot hai. Shikayat darj karen.",choices:[
   {label:"Shikayat darj ho gayi",next:"end-ok"}]},
 s4:{say:"Online nokri: pehle paisay lagao, phir kamai — ye aksar fraud hota hai.",do:["Pehle paisay mangne wali nokri se bachen","Task/like/review ke paisay wala kaam betting jaisa jaal hai","Account number kisi ko na den, OTP bilkul na den"],sayThis:"Me pehle paisay nahi dunga. Asal nokri fees nahi mangti.",choices:[
   {label:"Mana kar diya, block kar diya",next:"end-ok"}]},
 "end-ok":{end:true,say:"Aap bach gaye. Yaad rakhen: asal nokri aap ko paisay deti hai, aap se pehle nahi leti.",do:["Har offer likha len","Shak ho to pehle check karen"]}
 }},
{id:"school-admission",icon:"🎒",title:"School admission ka masla",sub:"Dakhla nahi mil raha / fees zyada",
 rights:["Article 25-A: 5 se 16 saal muft aur lazmi taleem sarkari school me haq hai","Sarkari school me admission fees nahi hoti","Inkaar par Education office shikayat ka haq hai"],
 policeRights:null,fines:null,start:"s1",nodes:{
 s1:{say:"Bachay ka dakhla nahi ho raha ya fees/donation manga ja raha hai.",do:["B-Form / birth certificate aur walid ka CNIC le jayen","Sarkari school me pehle koshish karen, muft hai","Head teacher se izzat se baat karen"],sayThis:"Mere bachay ka dakhla kar dein, ye B-Form aur CNIC hai.",choices:[
   {label:"Seat nahi hai keh rahe hain",next:"s2"},{label:"Donation / fees mang rahe hain",next:"s3"},{label:"Private school fees bohat zyada hai",next:"s4"}]},
 s2:{say:"Sarkari school keh raha hai seat nahi hai.",do:["Qareebi doosray sarkari school me jayen","District Education office me likhi darkhwast den","Bachay ko ghar na bithayen, taleem us ka haq hai"],sayThis:"Seat na ho to qareebi school me dakhla karwa dein, darkhwast par receiving de dein.",choices:[
   {label:"Dakhla ho gaya",next:"end-ok"}]},
 s3:{say:"Dakhle ke liye donation ya fees mangi ja rahi hai.",do:["Sarkari school me ye mana hai, paisay na den","Naam aur baat note karen","Education office / Citizen Portal shikayat karen"],sayThis:"Sarkari school me dakhla muft hai. Me Education office shikayat karunga.",choices:[
   {label:"Dakhla muft ho gaya",next:"end-ok"}]},
 s4:{say:"Private school ki fees bohat zyada hai, har saal barhti hai.",do:["Fees ka likha schedule mangen","Achanak izafe par school se likha jawab mangen","Private Schools Regulatory Authority ko shikayat ho sakti hai"],sayThis:"Fees izafe ki wajah likh kar de dein, schedule bhi de dein.",choices:[
   {label:"Baat tay ho gayi / shikayat kar di",next:"end-ok"}]},
 "end-ok":{end:true,say:"Dakhla ho gaya, Alhamdulillah. Bachay ko roz school bhejen, khaas tor par betiyon ko — taleem sab ka haq hai.",do:["B-Form aur school card sambhalen","Teacher se rabta rakhen"]}
 }},
{id:"cnic-nadra",icon:"🪪",title:"CNIC ka masla — NADRA",sub:"CNIC nahi ban raha / ghalti hai / gum gaya",
 rights:["CNIC har baligh shehri ka haq hai","Ghalti durust karwana haq hai","Raseed aur tracking number lena haq hai"],
 policeRights:null,fines:["Fees category par hai, NADRA office/website se confirm karen","Agent ko paisay na den, seedha NADRA jayen"],
 start:"s1",nodes:{
 s1:{say:"CNIC nahi ban raha, naam/tareekh ghalat hai, ya CNIC gum gaya hai.",do:["B-Form, walidain ke CNIC, nikah ho to marriage certificate le jayen","Subah jaldi NADRA centre jayen, token len","Agent ke chakkar me na paren"],sayThis:"Mera CNIC banana / theek karna hai, ye kagaz hain. Token de dein.",choices:[
   {label:"Kagaz kam hain keh rahe hain",next:"s2"},{label:"CNIC gum gaya hai",next:"s3"},{label:"Naam / tareekh ghalat hai",next:"s4"}]},
 s2:{say:"NADRA keh raha hai kagaz kam hain.",do:["Jo kagaz manga hai likh kar le len","Union Council se birth/marriage certificate banwayen","Phir dobara jayen, purani raseed saath rakhen"],sayThis:"Jo kagaz chahiye likh kar de dein, me le kar aunga.",choices:[
   {label:"Kagaz mukammal, CNIC ban raha hai",next:"end-ok"}]},
 s3:{say:"CNIC gum gaya hai.",do:["Foran police me gumshudgi report karen, copy len","NADRA ja kar duplicate ki darkhwast den","Bank/SIM walon ko bhi bataen taake ghalat istemal na ho"],sayThis:"Mera CNIC gum gaya hai, ye police report hai. Duplicate bana dein.",choices:[
   {label:"Duplicate ki darkhwast ho gayi",next:"end-ok"}]},
 s4:{say:"CNIC par naam, walid ka naam ya tareekh-e-paidaish ghalat hai.",do:["Sahi saboot le jayen: B-Form, school certificate, birth certificate","NADRA me correction ki darkhwast den, raseed len","Har jagah ek jaisa naam rakhen, warna bank/nokri me masla hoga"],sayThis:"CNIC me ye ghalti hai, ye saboot hai. Theek kar dein.",choices:[
   {label:"Correction ho gayi",next:"end-ok"}]},
 "end-ok":{end:true,say:"Kaam ho gaya. CNIC ki photo mobile me rakhen, asal CNIC kisi ko na den, sirf copy den.",do:["Tracking number sambhalen","CNIC copy par maqsad likh kar den"]}
 }},
{id:"passport-delay",icon:"🛂",title:"Passport late / nahi ban raha",sub:"Passport office ke chakkar",
 rights:["Passport har shehri ka haq hai, fees official hai","Tracking number se halat maloom karna haq hai","Agent ko paisay dena lazmi nahi"],
 policeRights:null,fines:["Fees pages aur muddat par hai, passport office se confirm karen"],
 start:"s1",nodes:{
 s1:{say:"Passport banne me der ho rahi hai ya office taal raha hai.",do:["CNIC asal aur copy le jayen","Fees bank me jama karen, challan sambhalen","Tracking number lazmi len"],sayThis:"Mera passport banana hai, tracking number de dein.",choices:[
   {label:"Mahinay guzar gaye, nahi aya",next:"s2"},{label:"Agent paisay mang raha hai",next:"s3"},{label:"Naam / tafseel ghalat chhap gayi",next:"s4"}]},
 s2:{say:"Mahinay guzar gaye, passport nahi aya.",do:["Tracking number se online/office halat check karen","Passport office ke incharge ko likhi darkhwast den","DGIP helpline par shikayat karen, number note karen"],sayThis:"Itne mahine ho gaye, tracking number ye hai. Wajah likh kar de dein.",choices:[
   {label:"Passport mil gaya / tareekh mil gayi",next:"end-ok"}]},
 s3:{say:"Agent keh raha hai paisay do, jaldi banwa dunga.",do:["Agent ko paisay na den, seedha office jayen","Urgent fees official bank challan se hoti hai","Koi rishwat mange to naam note kar ke shikayat karen"],sayThis:"Me official fees bank me dunga, agent ko paisay nahi dunga.",choices:[
   {label:"Official tareeqay se ban gaya",next:"end-ok"}]},
 s4:{say:"Passport par naam ya tafseel ghalat hai.",do:["Foran office ja kar correction ki darkhwast den","CNIC ke mutabiq sahi tafseel dikhayen","Ghalat passport se safar na karen, wapas bheja ja sakta hai"],sayThis:"Passport me ye ghalti hai, CNIC ke mutabiq theek kar dein.",choices:[
   {label:"Correction ho gayi",next:"end-ok"}]},
 "end-ok":{end:true,say:"Passport mil gaya. Photo mobile me rakhen, asal passport mehfooz jagah rakhen, kisi agent ko na den.",do:["Expiry date note karen","Copy ghar par bhi rakhen"]}
 }},
{id:"driving-licence",icon:"🚗",title:"Driving licence banwana hai",sub:"Learner se permanent tak",
 rights:["Licence har eligible shehri ka haq hai, fees official hai","Test me fail hon to dobara mauqa milta hai","Agent ke baghair khud ban sakta hai"],
 policeRights:["Traffic police test le sakti hai, licence check kar sakti hai"],
 fines:["Fees province par hai, licence office se confirm karen"],
 start:"s1",nodes:{
 s1:{say:"Licence banwana hai, tareeqa nahi pata.",do:["CNIC le kar licence office / traffic police centre jayen","Pehle learner licence banta hai, phir kuch hafton baad test","Fees bank/official tareeqay se den, raseed len"],sayThis:"Mera learner licence bana dein, ye CNIC hai.",choices:[
   {label:"Test me fail ho gaya",next:"s2"},{label:"Agent paisay mang raha hai",next:"s3"},{label:"Licence gum gaya / expire ho gaya",next:"s4"}]},
 s2:{say:"Driving test me fail ho gaye hain.",do:["Ghabrayen nahi, dobara test ki tareekh len","Khali jagah par practice karen, signal aur parking seekhen","Test wale din helmet/seat belt aur kagaz saath rakhen"],sayThis:"Dobara test ki tareekh de dein, me practice kar ke aunga.",choices:[
   {label:"Test pass ho gaya",next:"end-ok"}]},
 s3:{say:"Agent keh raha hai paisay do, bina test licence milega.",do:["Ye fraud hai, jaali licence par case ban sakta hai","Seedha office jayen, khud test den","Koi rishwat mange to naam note karen"],sayThis:"Me khud test dunga, jaali licence nahi chahiye.",choices:[
   {label:"Asal licence ban gaya",next:"end-ok"}]},
 s4:{say:"Licence gum gaya hai ya expire ho gaya hai.",do:["Gum ho to police report karen","Licence office se duplicate/renewal karwayen","Expire licence par chalana challan hai, pehle renew karen"],sayThis:"Mera licence gum/expire ho gaya hai, duplicate/renewal kar dein.",choices:[
   {label:"Licence mil gaya",next:"end-ok"}]},
 "end-ok":{end:true,say:"Licence mil gaya, mubarak. Helmet/seat belt hamesha, mobile chalate hue na use karen — jaan sab se qeemti hai.",do:["Licence ki photo mobile me rakhen","Expiry date note karen"]}
 }},
{id:"vehicle-transfer",icon:"🔑",title:"Gari / bike transfer ka masla",sub:"Naam transfer nahi ho raha, open letter",
 rights:["Transfer apne naam karwana haq aur hifazat hai","Biometric aur raseed ka haq hai","Purana malik transfer rok nahi sakta agar paisay pure diye hon"],
 policeRights:["Chori ki gari shak par rok sakti hai, kagaz check kar sakti hai"],
 fines:["Transfer fees engine size/province par hai, Excise office se confirm karen"],
 start:"s1",nodes:{
 s1:{say:"Gari/bike khareedi hai, transfer nahi ho raha ya open transfer letter par hai.",do:["Registration book/card, sale deed, dono ke CNIC rakhen","Excise office ja kar transfer ki darkhwast den","Open letter par zyada arsa na rakhen, khatra hai"],sayThis:"Gari mere naam transfer kar dein, ye kagaz hain.",choices:[
   {label:"Purana malik nahi aa raha",next:"s2"},{label:"Gari par challan / tax baki hai",next:"s3"},{label:"Gari chori ki nikli / record kharab hai",next:"s4"}]},
 s2:{say:"Purana malik biometric/transfer ke liye nahi aa raha.",do:["Sale deed aur paisay ki raseed rakhen","Excise office likhi darkhwast den","Wakeel se notice bhijwayen, court se transfer ho sakta hai"],sayThis:"Paisay pure diye hain, ye sale deed hai. Transfer karwaya jaye.",choices:[
   {label:"Transfer ho gaya / court gaya",next:"end-ok"}]},
 s3:{say:"Gari par purane challan ya token tax baki hai.",do:["Excise se likha hisaab len, kitna baki hai","Sale ke waqt tay tha kon dega, wo yaad karen","Ada kar ke raseed len, phir transfer karen"],sayThis:"Baki raqam likh kar de dein, ada kar ke raseed de dein.",choices:[
   {label:"Ada ho gaya, transfer ho gaya",next:"end-ok"}]},
 s4:{say:"Record me gari chori ki hai ya engine/chassis number match nahi.",do:["Gari foran police ke hawale karen, chupana jurm hai","Bechne wale ke khilaf FIR karen, paisay ka saboot rakhen","Wakeel se mashwara karen"],sayThis:"Ye gari mujhe dhoke se bechi gayi hai, ye saboot hai. FIR darj karen.",choices:[
   {label:"FIR ho gayi",next:"end-ok"}]},
 "end-ok":{end:true,say:"Transfer ho gaya. Hamesha khareedte hi transfer karwayen aur pehle record check karen — open letter khatra hai.",do:["Nayi registration ki copy rakhen","Token tax waqt par bharen"]}
 }},
{id:"property-fraud",icon:"🏡",title:"Property / plot fraud",sub:"Plot becha gaya, qabza kisi aur ka",
 rights:["Registry aur fard check karna haq hai","Fraud par FIR aur court stay ka haq hai","Qabza zabardasti lena jurm hai"],
 policeRights:["Fraud ki FIR par tafteesh kar sakti hai, qabza ka faisla court karti hai"],
 fines:null,start:"s1",nodes:{
 s1:{say:"Plot/makan khareeda, pata chala kisi aur ko bhi becha gaya hai ya qabza nahi mil raha.",do:["Saaray kagaz sambhalen: registry, fard, raseedain, agreement","Patwari/registrar office se record ki copy len","Wakeel ko kagaz dikhayen, waqt zaya na karen"],sayThis:"Meri property ka record dikha dein, fard ki copy chahiye.",choices:[
   {label:"Ek plot do logon ko becha gaya",next:"s2"},{label:"Qabza kisi aur ne kar liya hai",next:"s3"},{label:"Khareedne se pehle check karna hai",next:"s4"}]},
 s2:{say:"Ek hi plot do logon ko bech diya gaya hai.",do:["Police me fraud ki FIR karen","Court se stay order len taake aage na bike","Registry ki tareekh aham hai, pehle wali mazboot hoti hai"],sayThis:"Mere saath fraud hua hai, ye kagaz hain. FIR darj karen.",choices:[
   {label:"FIR aur stay ho gaya",next:"end-ok"}]},
 s3:{say:"Property par kisi aur ne qabza kar liya hai.",do:["Khud larai na karen, 15 par call karen","Court me qabza wapas lene ki darkhwast wakeel se karwayen","Photo/video aur gawah rakhen"],sayThis:"Meri property par zabardasti qabza hai, ye kagaz hain. Madad karen.",choices:[
   {label:"Court / police se karwai shuru",next:"end-ok"}]},
 s4:{say:"Property khareedne se pehle check karna hai taake fraud na ho.",do:["Fard-e-malkiat aur registry record khud check karen","Bechne wale ka CNIC aur malkiat match karen","Paisay bank se den, agreement par gawah rakhen","Society ho to NOC aur dues lazmi check karen"],sayThis:"Pehle fard aur registry dikhayen, phir baat hogi.",choices:[
   {label:"Record saaf nikla",next:"end-ok"}]},
 "end-ok":{end:true,say:"Kagaz sambhal kar rakhen, copy ghar se bahar bhi rakhen. Property me jaldi aur lalach hi fraud ki jar hai.",do:["Kagaz ki photo mobile me rakhen","Har saal record check karen"]}
 }},
{id:"loan-shark",icon:"💸",title:"Soodi qarz / loan wala tang karta hai",sub:"Byaaj barhta ja raha hai, dhamki milti hai",
 rights:["Dhamki aur zabardasti jurm hai, 15 par call ka haq hai","Khali cheque/kagaz par sign karwana ghalat hai","Court ke baghair koi samaan nahi le sakta"],
 policeRights:["Dhamki/zabardasti par karwai kar sakti hai, qarz ka hisaab court dekhti hai"],
 fines:null,start:"s1",nodes:{
 s1:{say:"Qarz liya tha, byaaj barhta ja raha hai, loan wala dhamki de raha hai.",do:["Kitna liya, kitna diya — likha hisaab banayen","Raseedain, messages save karen","Aur qarz le kar purana na utaren, jaal gehra hoga"],sayThis:"Hisaab likh kar de dein, kitna liya tha kitna de diya.",choices:[
   {label:"Dhamki / ghar aa kar tang karta hai",next:"s2"},{label:"Khali cheque / sign liye thay",next:"s3"},{label:"Online loan app tang kar rahi hai",next:"s4"}]},
 s2:{say:"Loan wala ghar aa kar dhamki de raha hai.",do:["15 par call karen, video bana len agar mehfooz ho","Mohallay ke bare ko beech me dalen, likha tay karen","Samaan zabardasti le to FIR karen"],sayThis:"Dhamki band karen, baat hisaab se hogi. Police ko call kar raha hun.",choices:[
   {label:"Dhamki band, hisaab tay ho gaya",next:"end-ok"}]},
 s3:{say:"Us ne khali cheque ya khali kagaz par sign liye thay.",do:["Bank ko likha bataen ke cheque zabardasti liya gaya, stop payment karwayen","Police me report karen","Wakeel se mashwara karen, court me sach bataen"],sayThis:"Mera cheque zabardasti liya gaya hai, payment rok dein. Ye likhi darkhwast hai.",choices:[
   {label:"Bank aur police ko bata diya",next:"end-ok"}]},
 s4:{say:"Online loan app paisay de kar ab dhamki aur photo leak ki dhamki de rahi hai.",do:["App delete karen, contacts ki ijazat band karen","Screenshot save kar ke FIA/NCCIA aur PTA ko shikayat karen","Doston ko bata dein ye fraud app hai, sharm na karen"],sayThis:"Ye loan app blackmail kar rahi hai, saboot save hai. Shikayat darj karen.",choices:[
   {label:"Shikayat kar di",next:"end-ok"}]},
 "end-ok":{end:true,say:"Qarz se nikalna mushkil hai lekin mumkin hai. Soodi qarz aur loan app se hamesha bachen, kharcha aamdani ke andar rakhen.",do:["Hisaab likha rakhen","Bharose walay se madad len, sood wala nahi"]}
 }},
{id:"dowry-demand",icon:"💍",title:"Jahez ki demand / dabao",sub:"Shadi par jahez manga ja raha hai",
 rights:["Jahez ki demand qanoon ke khilaf hai","Aurat helpline 1099 par muft rehnumai ka haq hai","Nikah nama par haq mehr aur shartain likhwana haq hai"],
 policeRights:["Dhamki/maar par karwai kar sakti hai"],
 fines:null,start:"s1",nodes:{
 s1:{say:"Shadi par jahez ki demand ho rahi hai, larki walay pareshan hain.",do:["Saaf aur izzat se kahen: jahez nahi de sakte, rishta izzat ka hai","Nikah nama me haq mehr aur shartain saaf likhwayen","Bare buzurg ko beech me dalen"],sayThis:"Hum beti de rahe hain, yehi sab se bara tohfa hai. Jahez ki demand na karen.",choices:[
   {label:"Demand barh gayi, dhamki hai",next:"s2"},{label:"Shadi ke baad tang kar rahe hain",next:"s3"}]},
 s2:{say:"Demand barh gayi hai, rishta torne ki dhamki hai.",do:["Dar kar qarz le kar jahez na den, ye jaal hai","1099 par rehnumai len","Jo rishta paisay par khara ho, wo aage bhi tang karega — soch kar faisla karen"],sayThis:"Qarz le kar jahez nahi de sakte. Faisla izzat se karen.",choices:[
   {label:"Baat izzat se tay ho gayi",next:"end-ok"}]},
 s3:{say:"Shadi ke baad jahez ke liye tang kiya ja raha hai, maar bhi hoti hai.",do:["1099 aurat helpline par call karen","Chot ho to hospital MLC karwayen, photo rakhen","Wakeel se protection aur khula/nafaqa ki maloomat len"],sayThis:"Mujhe jahez ke liye tang kiya ja raha hai, madad chahiye.",choices:[
   {label:"Madad mil gayi",next:"end-ok"}]},
 "end-ok":{end:true,say:"Beti bojh nahi, rehmat hai. Jahez ki demand zulm hai, qanoon aur Islam dono is ke khilaf hain.",do:["1099 number save rakhen","Nikah nama ki copy rakhen"]}
 }},
{id:"child-labour",icon:"🧒",title:"Bacha mazdoori par hai",sub:"Chota bacha kaam kar raha hai, school nahi jata",
 rights:["Bachay ka haq taleem hai, mazdoori nahi","1121 Child Helpline par report ka haq hai","Khatarnak kaam par bacha lagana jurm hai"],
 policeRights:["Labour department aur police bacha chhura sakti hai"],
 fines:null,start:"s1",nodes:{
 s1:{say:"Chota bacha workshop, dukaan, bhatta ya ghar me kaam kar raha hai, school nahi jata.",do:["Bachay se pyar se poochhen, umar aur halat note karen","1121 Child Helpline par report karen","Jagah aur malik ka naam note karen, larai na karen"],sayThis:"Yahan chota bacha kaam kar raha hai, jagah ye hai. Madad karen.",choices:[
   {label:"Apna bacha majboori me kaam par hai",next:"s2"},{label:"Malik maar raha hai / band rakha hai",next:"s3"}]},
 s2:{say:"Apna bacha ghurbat ki wajah se kaam par bhejna par raha hai.",do:["Sarkari school muft hai, dakhla karwayen","BISP / Benazir Kafalat aur zakat ki maloomat len","Bacha aadha din parhe, ye bhi kaam se behtar hai — taleem hi ghurbat toregi"],sayThis:"Bachay ko school bhejna hai, madad ki maloomat de dein.",choices:[
   {label:"Dakhla ho gaya",next:"end-ok"}]},
 s3:{say:"Malik bachay ko maar raha hai ya band rakha hai.",do:["Foran 15 aur 1121 par call karen","Jagah saaf bataen, video ho to save karen","Bachay ko khud chhurane ki koshish me larai na karen, police bulayen"],sayThis:"Bachay ko mara ja raha hai, foran madad bhejen.",choices:[
   {label:"Bacha chhoot gaya",next:"end-ok"}]},
 "end-ok":{end:true,say:"Har bacha school ka haqdar hai. Aas paas bacha mazdoori par dekhen to 1121 par report karen.",do:["1121 number save rakhen","Bachay ko school bhejen"]}
 }},
{id:"elder-abuse",icon:"👴",title:"Buzurg ke saath zulm",sub:"Maa baap ko tang kiya ja raha hai",
 rights:["Buzurg walidain ki khidmat aur hifazat qanoon aur deen dono ka hukam hai","1099 / 15 par report ka haq hai","Property zabardasti likhwana fraud hai"],
 policeRights:["Maar/dhamki par karwai kar sakti hai"],
 fines:null,start:"s1",nodes:{
 s1:{say:"Buzurg maa/baap ko tang kiya ja raha hai, khana/dawai nahi milti ya property ke liye dabao hai.",do:["Buzurg se akelay me pyar se poochhen","Dawai aur khana pehle poora karen","Bharose walay rishtedar ko bataen"],sayThis:"Ammi/Abbu, aap theek hain? Jo takleef hai mujhe bataen.",choices:[
   {label:"Maar / dhamki hoti hai",next:"s2"},{label:"Property zabardasti likhwa rahe hain",next:"s3"},{label:"Ghar se nikal diya hai",next:"s4"}]},
 s2:{say:"Buzurg ko mara ya dhamkaya jata hai.",do:["15 par call karen, chot ho to hospital MLC karwayen","Photo aur gawah rakhen","Buzurg ko mehfooz jagah rakhen"],sayThis:"Buzurg par zulm ho raha hai, police madad chahiye.",choices:[
   {label:"Madad mil gayi",next:"end-ok"}]},
 s3:{say:"Property zabardasti naam karwane ka dabao hai.",do:["Buzurg ko wakeel se akelay mashwara karwayen","Registrar ke samne buzurg apni marzi saaf kahen","Dabao se likhi registry court se khatam ho sakti hai"],sayThis:"Property meri marzi ke baghair nahi hogi, wakeel se baat karungi/karunga.",choices:[
   {label:"Wakeel se mashwara ho gaya",next:"end-ok"}]},
 s4:{say:"Buzurg ko ghar se nikal diya hai.",do:["Foran mehfooz jagah, khana aur dawai ka bandobast karen","1099 / Edhi se shelter ki maloomat len","Court se nafaqa aur rehaish ki darkhwast ho sakti hai"],sayThis:"Buzurg ko ghar se nikala gaya hai, rehaish aur madad chahiye.",choices:[
   {label:"Rehaish mil gayi",next:"end-ok"}]},
 "end-ok":{end:true,say:"Maa baap ki khidmat jannat ka rasta hai. Buzurg par zulm dekhen to chup na rahen, 15/1099 par bataen.",do:["Buzurg ki dawai waqt par den","Roz haal poochhen"]}
 }},
{id:"road-accident-witness",icon:"🚑",title:"Road accident — aap gawah hain",sub:"Samne accident ho gaya hai",
 rights:["Zakhmi ki madad karna qanoon aap ki hifazat karta hai, daren nahi","1122 bulana aur sach bayan dena haq hai","Madad karne par police tang nahi kar sakti"],
 policeRights:["Waqia ki tafteesh aur bayan le sakti hai, sach bataen"],
 fines:null,start:"s1",nodes:{
 s1:{say:"Aap ke samne road accident ho gaya hai, zakhmi para hai.",do:["Gari side par roken, hazard light on karen","1122 Rescue aur 15 police ko call karen, jagah bataen","Zakhmi ko khoon rokne ke liye kapra dabayen, gardan na hilaen"],sayThis:"1122? Yahan accident hua hai, zakhmi hai. Jagah ye hai, jaldi ayen.",choices:[
   {label:"Zakhmi ki halat kharab hai",next:"s2"},{label:"Gari wala bhaag gaya",next:"s3"},{label:"Bheed maar peet kar rahi hai",next:"s4"}]},
 s2:{say:"Zakhmi ki halat kharab hai, khoon beh raha hai.",do:["Kapra zor se dabaye rakhen","Ambulance der kare to qareebi gari me hospital le jayen","Hospital me waqt aur jagah bataen, MLC karwayen"],sayThis:"Zakhmi ko hospital le ja rahe hain, MLC bana dein.",choices:[
   {label:"Hospital pohch gaya",next:"end-ok"}]},
 s3:{say:"Accident kar ke gari wala bhaag gaya hai.",do:["Number plate, rang, model yaad karen ya photo len","15 par foran bataen, simt bhi bataen","Zakhmi ko pehle dekhen, peechha kar ke apni jaan khatre me na dalen"],sayThis:"Gari wala bhaag gaya, number ye hai, is simt gaya hai.",choices:[
   {label:"Police ko bata diya",next:"end-ok"}]},
 s4:{say:"Bheed driver ko maar rahi hai.",do:["Logon ko roken: qanoon saza dega, maarna jurm hai","15 par call karen","Zakhmi ko bheed se alag mehfooz rakhen"],sayThis:"Ruko, maarna jurm hai. Police aa rahi hai, zakhmi ko dekho.",choices:[
   {label:"Police aa gayi",next:"end-ok"}]},
 "end-ok":{end:true,say:"Aap ne jaan bachane me madad ki, Allah ajar de. Sach bayan den, yehi insaf hai.",do:["1122 number save rakhen","Helmet/seat belt hamesha pehnen"]}
 }},
{id:"house-fire",icon:"🧯",title:"Ghar / dukaan me aag",sub:"Aag lag gayi hai",
 rights:["1122 Rescue aur fire brigade muft madad hai","Jaan pehle, samaan baad me","Aag ke baad report aur muawza ki maloomat ka haq hai"],
 policeRights:["Ilaqa band kar ke logon ko door rakh sakti hai"],
 fines:null,start:"s1",nodes:{
 s1:{say:"Ghar ya dukaan me aag lag gayi hai, dhuwan bhar raha hai.",do:["Sab ko foran bahar nikalen, bachay/buzurg pehle","Darwaza band kar ke niklen, aag slow hogi","1122 par call karen, jagah saaf bataen","Lift na len, seedhi use karen, dhuwan me jhuk kar chalen"],sayThis:"Aag lagi hai, sab bahar niklo! 1122 ko call karo.",choices:[
   {label:"Koi andar phansa hai",next:"s2"},{label:"Aag choti hai, bujha sakte hain",next:"s3"},{label:"Bijli/gas se aag lagi hai",next:"s4"}]},
 s2:{say:"Koi andar phansa hai.",do:["Khud aag me na ghusen, 1122 ko bataen kis kamre me hai","Khirkhi se awaz den, geela kapra munh par rakhen","Rescue walon ko ghar ka naqsha bataen"],sayThis:"Ek banda is kamre me phansa hai, foran nikalen.",choices:[
   {label:"Rescue ne nikal liya",next:"end-ok"}]},
 s3:{say:"Aag abhi choti hai.",do:["Fire extinguisher ho to aag ki jar par maren","Paani sirf lakri/kapray ki aag par, bijli par kabhi nahi","Na bujhe to foran bahar niklen, jaan pehle"],sayThis:"Aag choti hai, extinguisher lao. Na bujhe to sab bahar!",choices:[
   {label:"Aag bujh gayi",next:"end-ok"}]},
 s4:{say:"Aag bijli ke short circuit ya gas se lagi hai.",do:["Main switch / gas valve band karen agar mehfooz ho","Bijli ki aag par paani kabhi na dalen","1122 aur 118/1199 ko call karen"],sayThis:"Bijli/gas se aag hai, main band kar diya hai. Team bhejen.",choices:[
   {label:"Team aa gayi",next:"end-ok"}]},
 "end-ok":{end:true,say:"Allah ka shukar jaan bach gayi. Aag ke baad report karwayen, jali taaren theek karwaye baghair bijli na chalayen.",do:["Ghar me extinguisher rakhen","Sone se pehle choolha check karen"]}
 }},
{id:"flood",icon:"🌊",title:"Selaab / barsati paani",sub:"Paani ghar me aa raha hai",
 rights:["1122 aur NDMA se madad aur maloomat ka haq hai","Mutasir khandan ko sarkari imdad mil sakti hai, DC office se maloom karen","Mehfooz jagah jana pehla haq hai"],
 policeRights:["Ilaqa khali karwane aur rescue me madad kar sakti hai"],
 fines:null,start:"s1",nodes:{
 s1:{say:"Selaab ka paani aa raha hai ya barsat se ghar me paani bhar gaya hai.",do:["Bijli ka main switch band karen","Kagaz, dawai, mobile, khana upar wali jagah rakhen","Bachay/buzurg ko unchi mehfooz jagah le jayen"],sayThis:"Paani aa raha hai, sab unchi jagah chalo. Kagaz aur dawai le lo.",choices:[
   {label:"Paani tez aa raha hai, phans gaye hain",next:"s2"},{label:"Ghar chorna par raha hai",next:"s3"},{label:"Paani utar gaya hai",next:"s4"}]},
 s2:{say:"Paani tez hai, aap phans gaye hain.",do:["Chhat ya unchi jagah par jayen, paani me na utren","1122 par call karen, jagah aur bandon ki tadaad bataen","Rang wala kapra hila kar ishara karen"],sayThis:"Hum phans gaye hain, itne banday hain, jagah ye hai. Rescue bhejen.",choices:[
   {label:"Rescue aa gayi",next:"end-ok"}]},
 s3:{say:"Ghar chor kar camp/mehfooz jagah jana par raha hai.",do:["CNIC, kagaz, dawai, khana, paani saath len","Ghar taala laga kar jayen, parosiyon ko bataen","Camp me naam likhwayen, imdad ke liye zaroori hai"],sayThis:"Hum camp ja rahe hain, hamara naam likh lein.",choices:[
   {label:"Camp pohch gaye",next:"end-ok"}]},
 s4:{say:"Paani utar gaya hai, ghar wapas jana hai.",do:["Geeli taaron aur switch ko haath na lagayen, pehle check karwayen","Paani ubal kar piyen, ganda paani bemari lata hai","Nuqsan ki photo len, imdad/muawze ke liye kaam ayegi"],sayThis:"Nuqsan ki photo le li hai, DC office me darkhwast dunga.",choices:[
   {label:"Ghar saaf ho gaya",next:"end-ok"}]},
 "end-ok":{end:true,say:"Allah sab ko mehfooz rakhe. Barsat se pehle naalay saaf rakhen, kagaz plastic me band kar ke unchi jagah rakhen.",do:["1122 number save rakhen","Kagaz ki copy mobile me rakhen"]}
 }},
{id:"heatstroke",icon:"☀️",title:"Heat stroke — loo lag gayi",sub:"Garmi se banda behosh / ultiyan",
 rights:["1122 aur sarkari hospital me muft emergency ilaaj ka haq hai","Kaam par paani aur saaya mazdoor ka haq hai"],
 policeRights:null,fines:null,start:"s1",nodes:{
 s1:{say:"Garmi me banda chakkar, ulti, tez bukhar ya behoshi me hai. Ye heat stroke ho sakta hai, jaan ka khatra hai.",do:["Foran saaye/thandi jagah le jayen","Kapray dheelay karen, geelay kapray se jism thanda karen, hawa den","1122 par call karen"],sayThis:"Banda garmi se behosh hai, 1122 bhejen. Hum thanda kar rahe hain.",choices:[
   {label:"Hosh me hai, paani pi sakta hai",next:"s2"},{label:"Behosh hai / ulti kar raha hai",next:"s3"}]},
 s2:{say:"Hosh me hai, paani pi sakta hai.",do:["Thora thora paani pilayen, ORS/namak cheeni wala paani behtar hai","Saaye me letayen, kaam band karwayen","Halat na sudhre to hospital le jayen"],sayThis:"Thora thora paani piyo, saaye me leto.",choices:[
   {label:"Halat behtar ho gayi",next:"end-ok"}]},
 s3:{say:"Behosh hai ya ulti kar raha hai.",do:["Munh me paani bilkul na dalen, saans ruk sakti hai","Karwat par litayen, geelay kapray se thanda karte rahen","Foran hospital le jayen / 1122 bulayen"],sayThis:"Behosh hai, paani nahi de rahe. Foran hospital le chalo.",choices:[
   {label:"Hospital pohch gaya",next:"end-ok"}]},
 "end-ok":{end:true,say:"Garmi me paani zyada piyen, dopahar ka kaam kam karen, sar dhaken. Mazdoor ko paani aur saaya dena insani farz hai.",do:["Paani ki botal saath rakhen","Bachay ko gari me akela kabhi na choren"]}
 }},
{id:"snake-bite",icon:"🐍",title:"Saanp ne kaat liya",sub:"Khet / ghar me saanp ka kaatna",
 rights:["Sarkari hospital me anti-venom muft ilaaj ka haq hai","1122 ambulance ka haq hai"],
 policeRights:null,fines:null,start:"s1",nodes:{
 s1:{say:"Saanp ne kaat liya hai, dard aur soojan ho rahi hai.",do:["Ghabrayen nahi, kaati jagah ko hilayen nahi, dil se neeche rakhen","Angoothi/ghadi utar den, soojan barhegi","Foran 1122 bulayen / hospital le jayen","Saanp ka rang/shakal yaad karen, pakarne na jayen"],sayThis:"Saanp ne kaata hai, foran hospital le chalo. Jagah hilao mat.",choices:[
   {label:"Log keh rahe hain kaat kar khoon nikalo",next:"s2"},{label:"Hospital door hai",next:"s3"}]},
 s2:{say:"Log keh rahe hain kaat kar khoon chooso, rassi bandho, dam karwao.",do:["Ye sab ghalat hai, nuqsan barhta hai — bilkul na karen","Kaati jagah kaaten nahi, choosen nahi, sakht rassi na bandhen","Sirf hospital aur anti-venom hi ilaaj hai"],sayThis:"Kaata nahi jayega, seedha hospital jayenge. Yehi sahi ilaaj hai.",choices:[
   {label:"Hospital ja rahe hain",next:"end-ok"}]},
 s3:{say:"Hospital door hai, waqt lagay ga.",do:["1122 par call kar ke raste me milne ka kahen","Mareez ko leta kar rakhen, chalaye nahi","Waqt note karen kab kaata, doctor ko bataen"],sayThis:"Saanp ne is waqt kaata hai, hum hospital aa rahe hain. Anti-venom tayyar rakhen.",choices:[
   {label:"Hospital pohch gaya",next:"end-ok"}]},
 "end-ok":{end:true,say:"Waqt par hospital pohchna hi jaan bachata hai. Khet me boot pehnen, raat ko torch rakhen, ghaas me haath na dalen.",do:["1122 number save rakhen","Ghar ke aas paas ghaas saaf rakhen"]}
 }}

];
