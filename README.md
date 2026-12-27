# Pakistan Guide — Aam Aadmi Rehnuma

Offline-first PWA for common people: constitution rights, government institutions,
emergency numbers, **35 daily-problem guides** and **41 step-by-step scenarios**
(police check post, arrest, no licence, FIR refused, hospital, bijli, rishwat,
drugs/addiction, online harassment, data leak, blackmail, public harassment,
unlicensed pistol, murder weapon, **terror incident, fraud call, bank/wallet scam,
child missing, domestic violence, workplace harassment**).

Languages: **English by default**, clear 🌐 picker in header (saved on device):
English · Roman Urdu · اردو (Urdu script) · پښتو (Pashto) · سنڌي (Sindhi) ·
پنجابی (Punjabi, Shahmukhi). Urdu/Pashto/Sindhi/Punjabi are RTL. Headings, nav
tabs and section titles are translated in all six; guide/scenario body text
falls back to easy Roman Urdu/English with a note in the chosen language
(full body translation = next phase).

Live: https://pakistan-guide-app.vercel.app · Repo: github.com/afridisalesteampew252-crypto/pakistan-guide-app

**Disclaimer:** General information only, not legal advice. Independent guide,
**not affiliated with any government**. Confirm fees/rules at the official office.

## Run locally
```bash
cd ~/workspace/pakistan-guide-app
python3 -m http.server 8080   # http://localhost:8080
```
Service worker (offline/install) needs http(s), not file://. Open once online,
then it works fully offline. Browser menu → "Install app / Add to Home screen".

## Files
- `index.html` — shell + SEO meta/OG/Twitter/JSON-LD, skip link, ARIA landmarks
- `data.js` — 35 guides, 10 rights, 16 institutions, 10 emergency numbers
- `scenarios.js` — 41 scenarios, step-by-step choices (say/do/rights/next step)
- `app.js` — search, categories, 3-language toggle + Urdu-script title maps, rendering
- `help.js` — pictogram mode (16 big-icon tiles, tap-to-call/guide + 🔊),
  voice read-aloud (speechSynthesis ur-PK/English, guide/scenario/letter),
  5 complaint templates (FIR, FIA, police SSP, bijli, hospital — fill
  name/CNIC/date, copy/WhatsApp share/print, data stays on phone),
  sign help (PSL note, 10 common signs, officer show-card)
- `styles.css` — mobile-first, RTL, focus-visible, reduced-motion, contrast, print letter only
- `sw.js` — offline cache (v9), cache-first
- `manifest.webmanifest` + `icons/` — installable PWA (192/512 any, 512 maskable,
  apple-touch 180, favicon 32 — verified PNG sizes)
- `blog.js` + `images/*.svg` — 8 easy-Urdu articles (rights, check post,
  blackmail, fraud call, women/child safety, overseas, tourism, sarkari daftar)
  with local flat SVG covers (no hotlink, offline, ~0.5KB each), 🔊 read-aloud
- `privacy.html` — privacy policy (no data collected, no permissions, no ads/login)
- `PLAYSTORE-CHECKLIST.md` — Play Store / Play Protect checklist

## International plan (inshallah, step by step)
Vision: har mulk ke aam aadmi ke liye offline rehnuma — apni zaban, apna qanoon,
apne emergency numbers. Pakistan pehla mulk hai, model yahi rahega.

1. **Pakistan mazboot karo (abhi):** content lawyer/official sources se verify,
   province-wise fees/helplines, full Urdu-script body, Pashto/Sindhi/Punjabi UI,
   Play Store launch (checklist ready, $25 account approval pending).
2. **Diaspora / qareebi mulk:** UAE, Saudi, UK, Canada me rehne wale Pakistanion
   ke liye guides (visa, labour rights, consulate, remittance fraud) — audience
   pehle se mojood hai, zaban wahi hai.
3. **Doosre mulk (template):** har mulk = ek data pack (`data-<country>.js` +
   `scenarios-<country>.js`): constitution rights, institutions, emergency
   numbers, top 35 daily problems, top 20 scenarios, local language + English.
   App shell, offline, design sab same — sirf content badalta hai.
   Pehle candidates: Bangladesh, India, Nepal, Afghanistan (qareeb, maslay milte julte).
4. **Har mulk ke rules:** local lawyer/NGO se content verify, "independent guide,
   government se affiliated nahi" har jagah saaf likho, koi data collect nahi,
   muft hamesha, ads nahi.
5. **Growth:** community se scenarios mangwao (log apni surat-e-haal bhejen),
   school/masjid/community centre me QR poster, WhatsApp par link share —
   offline honay ki wajah se gaon/dehat me bhi chalegi jahan internet kamzor hai.

## Next steps
1. Content verify (fees, helplines province-wise) — lawyer / official sources.
2. Full Urdu-script body text; phir Pashto.
3. Play Store: TWA AAB (Bubblewrap/PWABuilder), 12 testers / 14 din closed test.
4. Custom domain jab budget approve ho (abhi free vercel.app).


## Mera Pakistan + Overseas Pakistani (sources, checked 27 Dec 2026)
Section in `mera.js`: tourism places, hospitality, hardworking people,
overseas salam, remittance, NICOP, passport renewal abroad, voting,
investment/Roshan Digital Account, watan wapas, embassy help, helplines.
Easy Roman Urdu body, Urdu-script/English headings, fully offline.

Web research sources used:
- Tourism places/seasons: https://pakembassytashkent.org.pk/best-places-to-visit-in-pakistan/
- PTDC motels/places: https://en.wikipedia.org/wiki/PTDC
- Sohni Dharti remittance points (NICOP/passport renewal): https://askaribank.com/personal/sohni-dharti-remittance-program
- Overseas rights, NICOP, passport, voting (Elections Act s.94 pilot): https://guidepakistan.com/overseas-pakistanis/what-rights-do-overseas-pakistanis-have-in-pakistan
- NICOP/POC, remittance, institutions: https://dailylife.pk/life-in-pakistan/overseas-pakistanis-guide/
- NICOP apply online Pak-ID: https://www.urdupoint.com/business/guides/nicop-guide-overseas-pakistanis.html

Note: fees/rules change — confirm at NADRA / passport office / ECP / embassy.

## Audit fixes 27 Dec 2026 (blog/images/icons)
- Category chips selector scoped to `#cats .chip` (was hijacking copy/share/
  print/picto/speak buttons after re-render).
- All 5 icons regenerated from one flag design (192/512/apple/favicon same art;
  maskable full-bleed green with art in 80% safe zone).
- Manifest theme/background aligned with styles (#073d22 / #eef3ec), added `id`.
- Blog covers are local SVG, no external/hotlinked images anywhere in app.

## Navigation (27 Dec 2026)
- 6 tabs bottom (mobile) / floating pill (desktop): Home, Scenario, Guide, Shikayat, Mera Pakistan, Aur/More. Har section apni view/page par, ek lambi page nahi.
- Search header ke neeche sticky prominent; likhte hi Guide view khulta hai. Hash routing (#home #scenario #guide #shikayat #mera #more), back button + browser back.
- Detail khule to list chup jati hai. Nav labels chhe zabanon me (English default). Cache v15, nav.js offline list me.

## Acha Shehri / Good Citizen Training (27 Dec 2026)
Section in `shehri.js`, More/Aur tab me sab se pehle: 12 daily habits
(traffic, litter, public smoking, road crossing, queue, noise, water,
trees, elders, public property, toilets, accident help), traffic rules
list, ATM manners/safety, 7-day challenge (checkbox progress localStorage
`pg-shehri-days`, sirf phone par) aur 8-question quiz with score/feedback.
Body easy English, headings chhe zabanon me (en/ur/us/ps/sd/pa). Offline list me shamil.

## My Pakistan sub-tabs + Heroes (27 Dec 2026)
- My Pakistan tab ab sub-tabs me hai (Heroes / Tourism & Overseas / Famous / Business / Achievements / Visitors) — ek waqt me ek hissa, lambi scroll nahi.
- Heroes gallery: 16 heroes (1947 se pehle + baad), 12 real photos Wikimedia Commons se, licence verify karke, credit har card par, photos `images/heroes/` me offline. Jinki free photo nahi mili (Rahmat Ali, Aziz Bhatti, Arfa Karim, Aitzaz Hasan) unka naam-card hai — koi fake tasveer nahi.
- Cache v19.


## Islamic Teachings (27 Dec 2026)
My Pakistan sub-tab: safai, sach, amanat, padosi, walidain, madad, sabr, insaf, respect, mercy. Quran/Hadith references, easy meaning, no sectarian debate, not fatwa, link to Good Citizen Training. Offline cache v20.

## 60-Second Cards (27 Dec 2026)
Home quick section (`quick60.js`, hero + quick tiles ke baad): 12 short cards,
ek card ek minute — democracy (vote, tax/complaint), merit (sifarish, skill),
Islam (amanat/insaf, safai), humanity (padosi, respect), modern problems
(fake news, online scam/blackmail, climate, mind health). Har card: Know /
Do today / Don't + Roman Urdu one-liner. Topic filter chips, swipe row.
Headings chhe zabanon me, body easy English. Offline cache v21.

## Betting Apps Warning (27 Dec 2026)
Home section (`betting.js`, 60-second cards ke baad): law risk (Prevention
of Gambling Act 1977 + provincial ordinances 1978, PECA s.37 PTA blocking,
NCCIA promoter action 2025), Islam (Quran 5:90-91, 2:219), money loss,
addiction signs, ads ka jaal, bachay/family. Report steps: platform report,
NCCIA 1799 / complaint.nccia.gov.pk, PTA complaint.pta.gov.pk / 0800-55055,
bank/wallet dispute; copy-ready complaint text button. Block steps phone par.
Help: 1166, Umang 0311-7786264, hospital psychiatry — note Pakistan me alag
national gambling helpline nahi. Headings chhe zabanon me, body easy English
+ Roman Urdu one-liner. Offline cache v22. General information, not legal advice.


## Daily-life scenarios expansion (27 Dec 2026)
20 new scenarios (total 41): load shedding, water shortage, gas problem/leak,
rent/landlord, job fraud, school admission, CNIC/NADRA, passport delay,
driving licence, vehicle transfer, property fraud, loan shark/loan app,
dowry demand, child labour, elder abuse, road accident witness, house fire,
flood, heatstroke, snake bite. Easy Roman Urdu, rights + steps + say-this
line, helplines 1122/15/1099/1121/118/1199. Cache v23.
