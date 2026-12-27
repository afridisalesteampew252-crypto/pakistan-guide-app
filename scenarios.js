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

];
