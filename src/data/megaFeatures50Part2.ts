import type { MegaFeatureItem } from './megaFeatures50';

export const MEGA_FEATURES_PART_2: MegaFeatureItem[] = [
  {
    id: 26,
    title: '26. Question Tags (Hai Na? / Theek Na?)',
    romanTitle: 'Baat Ke Aakhir Mein Tasdeeq Lena',
    category: 'Smart Grammar',
    shortDesc: 'Guftagu mein dostana andaz se "hai na?" poochne ka asaan tareeqa.',
    tipRoman: 'Agar jumla haan mein ho to aakhir mein Nahi ("..., isn\'t it?"), aur agar nahi mein ho to Haan ("..., is it?").',
    entries: [
      {
        english: 'It is a lovely day, isn\'t it?',
        romanUrdu: 'Aaj bohat pyara din hai, hai na?',
      },
      {
        english: 'You speak Urdu, don\'t you?',
        romanUrdu: 'Aap Urdu bolte hain, hai na?',
      },
      {
        english: 'She wasn\'t late today, was she?',
        romanUrdu: 'Woh aaj der se nahi aayi thi, aayi thi kya?',
      },
      {
        english: 'We can finish this together, can\'t we?',
        romanUrdu: 'Hum mil kar yeh poora kar sakte hain, hai na?',
      },
    ],
    quiz: [
      {
        questionRoman: '"He lives in Lahore, ___?" mein sahih tag kaunsa hai?',
        options: ["doesn't he?", "isn't he?", "didn't he?"],
        correctIndex: 0,
        explainRoman: '"Lives" Present Simple hai, is liye "doesn\'t he?" aayega.',
      },
    ],
  },
  {
    id: 27,
    title: '27. Has / Have / Had Confusion Killer',
    romanTitle: 'Milkiyat Aur Kaam Mukammal Hone Ka Farq',
    category: 'Smart Grammar',
    shortDesc: '"I have a car" vs "I have eaten" — dono ke beech ki uljhan hamesha ke liye khatam.',
    tipRoman: 'I/You/We/They ke saath HAVE, He/She/It/Naam ke saath HAS, aur guzre waqt ke liye HAD.',
    entries: [
      {
        english: 'She has two brothers. (Possession / Rishta ya cheez)',
        romanUrdu: 'Us ke do bhai hain.',
      },
      {
        english: 'I have finished my homework. (Present Perfect)',
        romanUrdu: 'Maine apna kaam mukammal kar liya hai.',
      },
      {
        english: 'We had a great time yesterday. (Past possession)',
        romanUrdu: 'Kal hamara waqt bohat acha guzra.',
      },
      {
        english: 'The train had already left before we arrived.',
        romanUrdu: 'Hamare pohanchne se pehle train nikal chuki thi.',
      },
    ],
    quiz: [
      {
        questionRoman: 'Sahih jumla chunein:',
        options: [
          'My brother has a new bicycle.',
          'My brother have a new bicycle.',
          'My brother having a new bicycle.',
        ],
        correctIndex: 0,
        explainRoman: 'Wahid (singular) naam ya he/she ke saath hamesha HAS lagta hai.',
      },
    ],
  },
  {
    id: 28,
    title: '28. Phrasal Verbs Power Lab',
    romanTitle: 'Rozmarra English Ke Sab Se Zaroori Phrasal Verbs',
    category: 'Vocabulary Boost',
    shortDesc: 'Give up, look after, figure out, put off — chhote lafz jo native speakers har waqt bolte hain.',
    tipRoman: 'Phrasal verb mein verb ke saath up/out/off lagne se naya matlab ban jata hai.',
    entries: [
      {
        english: 'Never give up on your goals.',
        romanUrdu: 'Apne maqsad se kabhi haar na maano (give up = haar manna).',
      },
      {
        english: 'Please look after my bag for five minutes.',
        romanUrdu: 'Paanch minute mere bag ka khayal rakhna (look after = dekhbhal).',
      },
      {
        english: 'We will figure out a smart solution together.',
        romanUrdu: 'Hum mil kar koi samajhdari bhara hal nikaal lenge (figure out = hal nikalna).',
      },
      {
        english: 'Do not put off today\'s practice until tomorrow.',
        romanUrdu: 'Aaj ki mashq kal par mat taalo (put off = taalna).',
      },
    ],
    quiz: [
      {
        questionRoman: '"Call off" ka asal matlab kya hota hai?',
        options: ['Kisi program ko cancel kar dena', 'Kisi ko zor se pukarna', 'Phone band kar dena'],
        correctIndex: 0,
        explainRoman: '"They called off the match" = Unhon ne match cancel kar diya.',
      },
    ],
  },
  {
    id: 29,
    title: '29. Daily Idioms & Muhavare',
    romanTitle: 'Bol-Chaal Ko Khubsurat Banane Wale Muhavare',
    category: 'Vocabulary Boost',
    shortDesc: 'Piece of cake, under the weather, hit the sack jaise mazedaar idioms.',
    tipRoman: 'Idioms ka matlab seedhe lafzon se alag hota hai — inhein poora jumla samajh kar yaad karein.',
    entries: [
      {
        english: 'This test is a piece of cake! (Very easy)',
        romanUrdu: 'Yeh imtihan to bayein haath ka khel hai (bohat aasaan).',
      },
      {
        english: 'I am feeling a bit under the weather today. (Slightly sick)',
        romanUrdu: 'Aaj meri tabiyat thori sust / kharab lag rahi hai.',
      },
      {
        english: 'Once in a blue moon, we eat out at midnight. (Very rarely)',
        romanUrdu: 'Kabhi kabhar hi (eid ke chaand ki tarah) hum aadhi raat ko bahar khate hain.',
      },
      {
        english: 'Break a leg in your presentation! (Good luck!)',
        romanUrdu: 'Aap ki presentation bohat shandar ho — Good luck!',
      },
    ],
    quiz: [
      {
        questionRoman: 'Agar koi bole "It cost an arm and a leg", to uska kya matlab hai?',
        options: ['Cheez bohat zyada mehngi thi', 'Chot lag gayi thi', 'Cheez muft mili'],
        correctIndex: 0,
        explainRoman: '"An arm and a leg" ka matlab had se zyada mehnga hona hota hai.',
      },
    ],
  },
  {
    id: 30,
    title: '30. Collocations (Make vs Do / Take)',
    romanTitle: 'Kaunsa Lafz Kis Ke Saath Jachta Hai',
    category: 'Vocabulary Boost',
    shortDesc: '"Do a mistake" ghalat hai, "Make a mistake" sahi hai — pakki jodiyaan yaad karein.',
    tipRoman: 'MAKE kuch naya banane ya faisle ke liye aata hai; DO kaam ya duty karne ke liye aata hai.',
    entries: [
      {
        english: 'MAKE a mistake · MAKE a decision · MAKE a cup of tea.',
        romanUrdu: 'Ghalti karna, faisla karna, chai banana — sab ke saath MAKE aata hai.',
        contrast: 'Wrong: Do a mistake',
      },
      {
        english: 'DO homework · DO a favor · DO your best.',
        romanUrdu: 'Homework karna, ehsan karna, poori koshish karna — DO aata hai.',
      },
      {
        english: 'TAKE a break · TAKE medicine · TAKE a photo.',
        romanUrdu: 'Aaram karna, dawai khana, tasveer khinchna — TAKE aata hai.',
      },
      {
        english: 'PAY attention · SAVE time · CATCH a cold.',
        romanUrdu: 'Dhyan dena, waqt bachana, zukam lagna.',
      },
    ],
    quiz: [
      {
        questionRoman: '"Dawai khana" ya "Tasveer khinchna" ke liye kaunsa verb lagta hai?',
        options: ['Take (Take medicine / Take a photo)', 'Eat / Pull', 'Do / Make'],
        correctIndex: 0,
        explainRoman: 'English mein dawai "eat" nahi balke "take medicine" kehte hain!',
      },
    ],
  },
  {
    id: 31,
    title: '31. Opposites & Antonyms Pair Flipper',
    romanTitle: 'Mutazad Alfaaz Ki Jodiyaan Ek Saath Yaad Karein',
    category: 'Vocabulary Boost',
    shortDesc: 'Ek lafz ke saath us ka ulta lafz yaad karne se vocabulary double tezi se barhti hai.',
    tipRoman: 'Har roz 5 jodiyaan ek jumle mein bol kar yaad karein.',
    entries: [
      {
        english: 'Generous (sakhi) <-> Selfish (khud-gharaz).',
        romanUrdu: 'Dil khol kar madad karne wala vs sirf apna sochne wala.',
      },
      {
        english: 'Ancient (qadeem) <-> Modern (jadeed).',
        romanUrdu: 'Bohat purana zamana vs aaj ka naya daur.',
      },
      {
        english: 'Temporary (aarzi) <-> Permanent (mustaqil).',
        romanUrdu: 'Thode waqt ke liye vs hamesha ke liye.',
      },
      {
        english: 'Expand (phailana) <-> Shrink (sukadna) · Brave <-> Coward.',
        romanUrdu: 'Barhna vs chhota hona; bahadur vs buzdil.',
      },
    ],
    quiz: [
      {
        questionRoman: '"Temporary" (aarzi) ka sahih ulta (opposite) lafz kaunsa hai?',
        options: ['Permanent', 'Fragile', 'Crowded'],
        correctIndex: 0,
        explainRoman: 'Temporary = kuch waqt ka, Permanent = pakka / hamesha ka.',
      },
    ],
  },
  {
    id: 32,
    title: '32. Strong Words Upgrade ("Very" Killer)',
    romanTitle: '"Very Big / Very Good" Chhodein, Smart Lafz Bolein',
    category: 'Vocabulary Boost',
    shortDesc: 'Har baat mein "very" lagane ke bajaye ek powerful lafz chunein aur click karke sunein!',
    tipRoman: 'Kamzor lafzon ke aage "very" hatane se aap ki English foran advance aur impressive lagti hai.',
    specialTool: 'strong-upgrade',
    entries: [
      {
        english: 'Very tired -> Exhausted (behadd thaka hua).',
        romanUrdu: 'Main aaj bilkul thak kar choor hoon: "I feel exhausted."',
        contrast: 'Very tired',
      },
      {
        english: 'Very happy -> Thrilled / Delighted (nihayat khush).',
        romanUrdu: 'Main yeh khabar sun kar behadd khush hoon: "I am thrilled!"',
        contrast: 'Very happy',
      },
      {
        english: 'Very big -> Enormous / Huge (bohat bada).',
        romanUrdu: 'Yeh ghar bohat bada hai: "This house is huge."',
        contrast: 'Very big',
      },
      {
        english: 'Very cold -> Freezing · Very angry -> Furious · Very hungry -> Starving.',
        romanUrdu: 'Thand = Freezing, Gussa = Furious, Bhook = Starving.',
        contrast: 'Very cold / angry / hungry',
      },
    ],
    quiz: [
      {
        questionRoman: '"Very hungry" (sakht bhooka) ke liye ek behtareen advance lafz kaunsa hai?',
        options: ['Starving', 'Freezing', 'Exhausted'],
        correctIndex: 0,
        explainRoman: '"I am starving!" ka matlab mujhe bohat shadeed bhook lagi hai.',
      },
    ],
  },
  {
    id: 33,
    title: '33. Prefix & Suffix Word Multiplier',
    romanTitle: '1 Lafz Seekhein, 4 Naye Lafz Muft Banayein',
    category: 'Vocabulary Boost',
    shortDesc: 'Root word ke aage un-/re-/dis- ya peeche -ful/-less/-ness laga kar vocabulary 4x karein!',
    tipRoman: '-LESS lagane se "bina" (careless = laparwah) aur -FUL lagane se "bhara hua" (careful = mohtat) banta hai.',
    specialTool: 'word-multiplier',
    entries: [
      {
        english: 'Care -> Careful (mohtat) · Careless (laparwah) · Carefully (dhyan se).',
        romanUrdu: 'Ek "care" lafz se charon alfaaz aasani se ban gaye.',
      },
      {
        english: 'Happy -> Unhappy (udaas) · Happiness (khushi) · Happily (khushi se).',
        romanUrdu: '"Un-" lagane se ulta aur "-ness" lagane se kaifiyat banti hai.',
      },
      {
        english: 'Build -> Rebuild (dubara banana) · Builder (banane wala).',
        romanUrdu: '"Re-" ka matlab dubara aur "-er" ka matlab karne wala hota hai.',
      },
    ],
    quiz: [
      {
        questionRoman: '"Hopeless" mein "-less" lagne se kya matlab banta hai?',
        options: ['Bina umeed ke / Na-umeed', 'Umeed se bhara hua', 'Dubara umeed karna'],
        correctIndex: 0,
        explainRoman: 'Hope = umeed, Hopeful = pur-umeed, Hopeless = na-umeed.',
      },
    ],
  },
  {
    id: 34,
    title: '34. Homophones Trap Busters',
    romanTitle: 'Ek Jaisi Aawaz Magar Alag Spelling Aur Matlab',
    category: 'Vocabulary Boost',
    shortDesc: 'There/Their, Right/Write, Peace/Piece — likhte waqt hone wali sab se aam galtiyan.',
    tipRoman: '"There" mein HERE chhupa hai (jagah ke liye), "Their" mein I hai (un logon ka).',
    entries: [
      {
        english: 'There (wahan) · Their (un ka) · They\'re (woh hain).',
        romanUrdu: 'Put it there. Their car is fast. They\'re coming soon.',
      },
      {
        english: 'Peace (aman/sukoon) vs Piece (tukda).',
        romanUrdu: 'Give me a piece of cake. We want peace of mind.',
      },
      {
        english: 'Weak (kamzor) vs Week (hafta).',
        romanUrdu: 'Seven days make a week. I felt weak after flu.',
      },
      {
        english: 'Accept (qubool karna) vs Except (is ke ilawa).',
        romanUrdu: 'Please accept my gift. Everyone came except Ali.',
      },
    ],
    quiz: [
      {
        questionRoman: 'Sahih jumla chunein: "Mujhe cake ka ek tukda chahiye."',
        options: [
          'I want a piece of cake.',
          'I want a peace of cake.',
          'I want a peas of cake.',
        ],
        correctIndex: 0,
        explainRoman: '"Piece" (P-I-E-C-E) ka matlab tukda aur "Peace" (P-E-A-C-E) ka matlab aman hai.',
      },
    ],
  },
  {
    id: 35,
    title: '35. Silent Letters Deep Vault',
    romanTitle: 'Khamosh Huroof Jinhein Likhte Hain Par Bolte Nahi',
    category: 'Vocabulary Boost',
    shortDesc: 'B, K, W, L, T, H, G aur P ke mashhoor silent words taake spelling aur talaffuz dono sahih hon.',
    tipRoman: 'KN- shuru mein ho to K chup rehta hai (Knife, Know); -MB aakhir mein ho to B chup rehta hai (Thumb, Climb).',
    entries: [
      {
        english: 'Silent K: Knee, Knife, Knock, Knowledge.',
        romanUrdu: 'Sab ko N se bolein: Nee, Naif, Nok, Nolij.',
      },
      {
        english: 'Silent B: Thumb, Climb, Comb, Debt, Doubt.',
        romanUrdu: 'Thum, Klaim, Kom, Det, Daut — B nahi bola jata.',
      },
      {
        english: 'Silent L & T: Walk, Calm, Half, Listen, Castle.',
        romanUrdu: 'Wok, Kaam, Haaf, Lisen, Kaasul.',
      },
      {
        english: 'Silent W & P: Wrist, Answer, Psychology, Receipt.',
        romanUrdu: 'Rist, Aan-sur, Sai-ko-lo-jee, Ri-seet.',
      },
    ],
    quiz: [
      {
        questionRoman: '"Receipt" (raseed) ko sahih kaise bola jata hai?',
        options: ['Ri-seet (P silent hai)', 'Ri-seept (P bolte hain)', 'Ree-kept'],
        correctIndex: 0,
        explainRoman: 'Receipt mein "P" bilkul silent hota hai — ise "ri-seet" bolte hain.',
      },
    ],
  },
  {
    id: 36,
    title: '36. Irregular Verbs V1-V2-V3 Speed Deck',
    romanTitle: 'Bina -ED Wale Ahem Verbs Ki Teeno Shaklein',
    category: 'Vocabulary Boost',
    shortDesc: 'Speak-Spoke-Spoken aur Write-Wrote-Written jaise roz bolne wale verbs ek jagah.',
    tipRoman: 'V2 sirf simple past ke liye, aur V3 has/have/had ya passive ke saath aata hai.',
    entries: [
      {
        english: 'Go -> Went -> Gone · Come -> Came -> Come.',
        romanUrdu: 'I went there yesterday. She has already gone.',
      },
      {
        english: 'Speak -> Spoke -> Spoken · Write -> Wrote -> Written.',
        romanUrdu: 'He spoke politely. Have you written the email?',
      },
      {
        english: 'Buy -> Bought -> Bought · Bring -> Brought -> Brought.',
        romanUrdu: 'Baw-t (kharida) aur Braw-t (laya) — dono mein GH silent hai.',
      },
      {
        english: 'See -> Saw -> Seen · Take -> Took -> Taken.',
        romanUrdu: 'I saw him today. I have taken the medicine.',
      },
    ],
    quiz: [
      {
        questionRoman: '"Kya aap ne apna kaam khatam kar liya?" — "Have you ___?" mein kya aayega?',
        options: ['written / finished', 'wrote / finish', 'writing / finishes'],
        correctIndex: 0,
        explainRoman: 'Have/Has ke baad hamesha V3 (Third Form) lagti hai.',
      },
    ],
  },
  {
    id: 37,
    title: '37. Job Interview Answer Coach',
    romanTitle: 'Interview Ke Mushkil Sawalon Ke Shandar Jawab',
    category: 'Career & Tech',
    shortDesc: '"Tell me about yourself", "Strengths", "Salary" jaise 10 aam sawalon ke tayyar jawab.',
    tipRoman: 'Har jawab ko 3 hisson mein rakhein: Aap ka tajurba, aap ki taqat aur aap company ko kya faida dein ge.',
    entries: [
      {
        english: 'My biggest strength is fast learning and staying calm under deadlines.',
        romanUrdu: 'Meri sab se badi khubi tezi se seekhna aur dabao mein sukoon se kaam karna hai.',
      },
      {
        english: 'I want this role because my skills match your team\'s daily goals.',
        romanUrdu: 'Main yeh naukri chahta hoon kyunki mera hunar aap ki team ki zaroorat se milta hai.',
      },
      {
        english: 'I am looking for a fair package based on my skills and market standard.',
        romanUrdu: 'Main apne hunar aur market ke mutabiq ek munasib tankhwah ki umeed rakhta hoon.',
      },
      {
        english: 'Thank you for your time. When can I expect an update?',
        romanUrdu: 'Aap ke waqt ka shukriya. Mujhe jawab kab tak mil sakta hai?',
      },
    ],
    quiz: [
      {
        questionRoman: 'Interview mein apni kamzori (weakness) poochein to sab se smart jawab kya hai?',
        options: [
          'I used to rush details, so now I use a checklist to double-check my work.',
          'I am very lazy and always wake up late.',
          'I have zero weaknesses, I am perfect.',
        ],
        correctIndex: 0,
        explainRoman: 'Aisi chhoti kamzori batayein jis par aap khud kaam karke behtar ho rahe hain.',
      },
    ],
  },
  {
    id: 38,
    title: '38. Professional Email & Leave Composer',
    romanTitle: 'Chutti, Late Aane Ya Kaam Ka Email 1 Click Mein',
    category: 'Career & Tech',
    shortDesc: 'Maqsad chunein, apna naam likhein — turant copy aur listen karne ke liye email tayyar!',
    tipRoman: 'Email hamesha "Dear [Name]," se shuru aur "Best regards," par khatam karein.',
    specialTool: 'email-composer',
    entries: [
      {
        english: 'Subject: Leave Request for Today — Dear Sir, I am unwell today.',
        romanUrdu: 'Bimari ki wajah se ek din ki chutti ki darkhwast.',
      },
      {
        english: 'Subject: Follow-Up on My Application — Kind reminder about my resume.',
        romanUrdu: 'Apni darkhwast ya message ka yaad-dehani email.',
      },
      {
        english: 'Subject: Running 15 Minutes Late — Stuck in traffic, joining soon.',
        romanUrdu: 'Traffic ki wajah se 15 minute late pohanchne ki ittila.',
      },
    ],
    quiz: [
      {
        questionRoman: 'Professional email ke aakhir mein sab se behtar ikhtitam kaunsa hai?',
        options: ['Best regards, [Your Name]', 'Bye bye see ya!', 'Send reply fast'],
        correctIndex: 0,
        explainRoman: '"Best regards" ya "Kind regards" har formal email ke liye perfect hai.',
      },
    ],
  },
  {
    id: 39,
    title: '39. WhatsApp & Office Chat Templates',
    romanTitle: 'Client, Boss Aur Teacher Ko Bhejne Wale Smart Messages',
    category: 'Career & Tech',
    shortDesc: 'Sirf "Ok" ya "Sir plz" ki jagah clean, professional WhatsApp replies.',
    tipRoman: '"Noted with thanks" aur "Sharing the update shortly" office WhatsApp par bohat professional lagte hain.',
    entries: [
      {
        english: 'Noted with thanks! I will share an update shortly.',
        romanUrdu: 'Shukriya, maine note kar liya! Main jald update bhejta hoon.',
      },
      {
        english: 'Sorry for the delayed reply. Let me check this right now.',
        romanUrdu: 'Der se jawab dene ke liye maazrat. Main abhi check karta hoon.',
      },
      {
        english: 'Could you please confirm if 4 PM works for a quick call?',
        romanUrdu: 'Kya aap tasdeeq kar sakte hain ke shaam 4 baje chhoti call theek rahegi?',
      },
      {
        english: 'Apologies for the trouble — I have fixed the issue now.',
        romanUrdu: 'Takleef ke liye maazrat — maine ab masla theek kar diya hai.',
      },
    ],
    quiz: [
      {
        questionRoman: 'Boss ke message par "Samajh aa gaya, kar raha hoon" kaise likhein?',
        options: [
          'Got it, working on this right away.',
          'Ok done maybe.',
          'Yes yes wait.',
        ],
        correctIndex: 0,
        explainRoman: '"Got it, working on this right away" chhota, tez aur professional jawab hai.',
      },
    ],
  },
  {
    id: 40,
    title: '40. Social Media & Video Comment Kit',
    romanTitle: 'YouTube, Instagram Aur LinkedIn Par Sahih English Likhein',
    category: 'Career & Tech',
    shortDesc: 'Kisi ki tareef karne, sawal poochne aur bio likhne ke liye natural English lines.',
    tipRoman: '"Nice pic deer" ki jagah "Loved this shot, great composition!" bohot classy lagta hai.',
    entries: [
      {
        english: 'This was super helpful — thank you for explaining it so clearly!',
        romanUrdu: 'Yeh bohat mufeed tha — itne saaf tareeqe se samjhane ka shukriya!',
      },
      {
        english: 'Huge congratulations on this milestone! Wishing you continued success.',
        romanUrdu: 'Is kamyabi par bohat mubarakbaad! Mazeed taraqqi ki dua.',
      },
      {
        english: 'Could you share where you learned this technique?',
        romanUrdu: 'Kya aap bata sakte hain aap ne yeh tareeqa kahan se seekha?',
      },
    ],
    quiz: [
      {
        questionRoman: 'Kisi ke kamyab hone par LinkedIn/WhatsApp par behtareen mubarakbaad kaunsi hai?',
        options: [
          'Well deserved! Congratulations and best wishes ahead.',
          'Good job bro ok.',
          'Party when giving?',
        ],
        correctIndex: 0,
        explainRoman: '"Well deserved! Congratulations..." bohat izzat-dar aur khubsurat tareef hai.',
      },
    ],
  },
  {
    id: 41,
    title: '41. Phone, App & Tech Help Vocabulary',
    romanTitle: 'Mobile Setting, Wi-Fi, OTP Aur Account Masail',
    category: 'Career & Tech',
    shortDesc: 'Storage full, password reset, screenshot aur customer support chat ke lafz.',
    tipRoman: 'Kisi tech problem mein "Restart", "Clear cache" aur "Verification code" bohot kaam aate hain.',
    entries: [
      {
        english: 'I did not receive the verification OTP on my phone.',
        romanUrdu: 'Mere phone par tasdeeqi OTP code nahi aaya.',
      },
      {
        english: 'My phone storage is almost full, so the app is crashing.',
        romanUrdu: 'Mere phone ki memory bhar gayi hai, is liye app band ho rahi hai.',
      },
      {
        english: 'Please allow microphone permission in app settings.',
        romanUrdu: 'Meharbani karke app settings mein mic ki ijazat (permission) on karein.',
      },
      {
        english: 'Could you send a screenshot of the error message?',
        romanUrdu: 'Kya aap kharabi wale message ka screenshot bhej sakte hain?',
      },
    ],
    quiz: [
      {
        questionRoman: 'Phone ki screen ki tasveer lene ko English mein kya kehte hain?',
        options: ['Take a screenshot', 'Cut the screen', 'Print the display'],
        correctIndex: 0,
        explainRoman: 'Phone ya computer screen ki photo ko "Screenshot" kehte hain.',
      },
    ],
  },
  {
    id: 42,
    title: '42. Numbers, Prices & Time Reader',
    romanTitle: 'Raqam, Waqt Aur Badi Ginti English Mein Bolna Seekhein',
    category: 'Career & Tech',
    shortDesc: 'Koi bhi number ya ghari ka waqt likhein — app English lafz likh kar aur bol kar sunayega!',
    tipRoman: '3:15 = "Quarter past three", 3:30 = "Half past three", 3:45 = "Quarter to four".',
    specialTool: 'number-reader',
    entries: [
      {
        english: '2,500 -> Two thousand five hundred.',
        romanUrdu: 'Badi raqam bolte waqt "hundred" aur "thousand" wahid rehte hain (hundreds nahi).',
      },
      {
        english: '3:15 -> Quarter past three · 3:30 -> Half past three.',
        romanUrdu: 'Sawa teen (quarter past three) aur saadhe teen (half past three).',
      },
      {
        english: '3:45 -> Quarter to four.',
        romanUrdu: 'Paune char (char bajne mein 15 minute baaqi).',
      },
    ],
    quiz: [
      {
        questionRoman: 'Paune paanch (4:45) ko natural English mein kya kehte hain?',
        options: ['Quarter to five', 'Quarter past four', 'Half past five'],
        correctIndex: 0,
        explainRoman: '"To" ka matlab aane wale ghante mein baaqi minute (4:45 = Quarter to five).',
      },
    ],
  },
  {
    id: 43,
    title: '43. Online Meeting & Call Openers',
    romanTitle: 'Zoom, Google Meet Aur Client Call Confidence',
    category: 'Career & Tech',
    shortDesc: 'Aawaz check karna, screen share karna aur aakhir mein call wrap-up karna.',
    tipRoman: '"Am I audible?" (kya meri aawaz aa rahi hai?) aur "You are on mute" har online call mein kaam aata hai.',
    entries: [
      {
        english: 'Hi everyone, can you hear me clearly? Am I audible?',
        romanUrdu: 'Salam sab ko, kya meri aawaz saaf aa rahi hai?',
      },
      {
        english: 'I think you are on mute — could you unmute yourself?',
        romanUrdu: 'Shayad aap ka mic band (mute) hai — on kar lein ge?',
      },
      {
        english: 'Let me share my screen so everyone can see the document.',
        romanUrdu: 'Main apni screen share karta hoon taake sab dekh sakein.',
      },
      {
        english: 'Your voice broke up for a second due to weak internet.',
        romanUrdu: 'Kamzor internet ki wajah se ek second aap ki aawaz kat gayi thi.',
      },
    ],
    quiz: [
      {
        questionRoman: 'Agar call mein samne wale ki aawaz kat rahi ho to kya kahenge?',
        options: [
          'Your voice is breaking up — could you repeat that?',
          'Your voice is broken glass.',
          'Mic dead speak loudly.',
        ],
        correctIndex: 0,
        explainRoman: '"Your voice is breaking up" ya "cutting out" bilkul natural English hai.',
      },
    ],
  },
  {
    id: 44,
    title: '44. Emoji to English Story Decoder',
    romanTitle: 'Emoji Dekh Kar Sahih English Jumla Pehchanein',
    category: 'Fun Games & Mindset',
    shortDesc: 'Khel khel mein idioms aur rozmarra English — emoji clue dekhein, guess karein aur sunein!',
    tipRoman: 'Har emoji group ek mashhoor English expression ko zahir karta hai.',
    specialTool: 'emoji-decoder',
    entries: [
      {
        english: '🌧️ Cats & Dogs -> It is raining cats and dogs.',
        romanUrdu: 'Bohat tez musladhar barish ho rahi hai.',
      },
      {
        english: '🍰 Piece -> It is a piece of cake.',
        romanUrdu: 'Yeh kaam bohat hi aasaan hai.',
      },
      {
        english: '⏰🐦 -> The early bird catches the worm.',
        romanUrdu: 'Jo jaldi uthta aur koshish karta hai woh kamyab hota hai.',
      },
    ],
    quiz: [
      {
        questionRoman: '🧠💡⚡ kis English phrase ka ishara hai?',
        options: ['A bright idea / Brainstorm', 'Sleep early tonight', 'Heavy rainfall'],
        correctIndex: 0,
        explainRoman: 'Dimagh aur roshan bulb = "A bright idea" ya "Brainstorm"!',
      },
    ],
  },
  {
    id: 45,
    title: '45. 10-Second Speed Translation Blitz',
    romanTitle: 'Tez Raftar Urdu Se English Reflex Game',
    category: 'Fun Games & Mindset',
    shortDesc: 'Timer chalne se pehle foran sahih English jumla chunein — bina soche bolne ki adat banayein!',
    tipRoman: 'Asal bol-chaal mein humein 2–3 second mein jawab dena hota hai, yeh game wahi reflex tez karti hai.',
    specialTool: 'speed-blitz',
    entries: [
      {
        english: 'Mujhe thora waqt chahiye -> I need a little time.',
        romanUrdu: 'Tezi se bolne ki practice ke liye chhota jumla.',
      },
      {
        english: 'Aaj ka din kaisa raha? -> How was your day?',
        romanUrdu: 'Roz poocha jane wala sab se aam sawal.',
      },
      {
        english: 'Mujhe bhook nahi hai -> I am not hungry.',
        romanUrdu: 'Sada aur saaf jawab.',
      },
    ],
    quiz: [
      {
        questionRoman: '"Koi baat nahi, fikar mat karo" ka sab se natural English?',
        options: ["No worries, don't stress about it.", 'Not talk, not worry.', 'Zero matter fear.'],
        correctIndex: 0,
        explainRoman: '"No worries" aur "Don\'t worry about it" sab se zyada bola jata hai.',
      },
    ],
  },
  {
    id: 46,
    title: '46. Word Scramble & Spelling Fixer',
    romanTitle: 'Uljhi Hui Spellings Ko Sahih Karein',
    category: 'Fun Games & Mindset',
    shortDesc: 'Tomorrow, Separate, Definitely, Receive — jin lafzon ki spelling aksar galat hoti hai.',
    tipRoman: 'I before E except after C: is rule se "Believe" aur "Receive" hamesha yaad rehte hain!',
    specialTool: 'word-scramble',
    entries: [
      {
        english: 'Tomorrow (1 M, 2 R) · Necessary (1 C, 2 S).',
        romanUrdu: 'Aksar log "tommorow" likh dete hain — sahih hai To-mo-rrow.',
      },
      {
        english: 'Definitely (D-E-F-I-N-I-T-E-L-Y) · Separate (S-E-P-A-R-A-T-E).',
        romanUrdu: 'Separate ke beech mein "A RAT" yaad rakhein (sep-A-RAT-e)!',
      },
      {
        english: 'Receive (E-I after C) · Believe (I-E).',
        romanUrdu: 'C ke baad E pehle aata hai (Receive).',
      },
    ],
    quiz: [
      {
        questionRoman: 'In mein se kaunsi spelling bilkul SAHIH hai?',
        options: ['Definitely', 'Definately', 'Definetly'],
        correctIndex: 0,
        explainRoman: 'Yaad rakhein: "Finite" se "De-finite-ly" banta hai — is mein A nahi aata!',
      },
    ],
  },
  {
    id: 47,
    title: '47. Urdu-to-English Literal Trap Busters',
    romanTitle: 'Seedhe Tarjume Se Hone Wali Ajeeb Galtiyan Theek Karein',
    category: 'Fun Games & Mindset',
    shortDesc: '"Open the light", "Eat my head", "Passed out" jaise desi literal tarjumon se bachein.',
    tipRoman: 'Light ko "Turn on / Switch on" karte hain, "Open" nahi; aur exam pass karne ko "Graduated" kehte hain ("passed out" ka matlab behosh hona hota hai!).',
    entries: [
      {
        english: 'Please turn on the light / fan.',
        romanUrdu: 'Pankha ya batti jalane ke liye "Open" nahi, "Turn on" bolein.',
        contrast: 'Wrong: Open the light!',
      },
      {
        english: 'I graduated from college in 2023.',
        romanUrdu: 'College mukammal karne ko "Graduated" bolein ("passed out" = behosh hona).',
        contrast: 'Wrong: I passed out in 2023!',
      },
      {
        english: 'Please reply soon.',
        romanUrdu: 'Jawab dene ko "Reply" kahein ("Revert back" dohra lafz hai).',
        contrast: 'Wrong: Revert back fast!',
      },
      {
        english: 'My cousin came from Dubai.',
        romanUrdu: '"Cousin brother" nahi bolte, sirf "My cousin" kafi hota hai.',
        contrast: 'Wrong: My cousin brother',
      },
    ],
    quiz: [
      {
        questionRoman: '"Sir dard kar raha hai" ka natural English jumla kaunsa hai?',
        options: ['I have a headache.', 'My head is eating.', 'Head is paining too much.'],
        correctIndex: 0,
        explainRoman: 'English mein "I have a headache" bilkul sahih aur natural hai.',
      },
    ],
  },
  {
    id: 48,
    title: '48. Daily Morning & Night Affirmations',
    romanTitle: 'Aaina Dekh Kar Bolne Wale Confidence Jumle',
    category: 'Fun Games & Mindset',
    shortDesc: 'Har subah aur raat 60 second yeh jumle bol kar apna khauf aur hichkichahat door karein.',
    tipRoman: 'Aawaz nikaal kar (loudly) bolne se dimagh English bolne ka aadi ho jata hai.',
    entries: [
      {
        english: 'Every day, my English is getting clearer and stronger.',
        romanUrdu: 'Har roz meri English pehle se zyada saaf aur mazboot ho rahi hai.',
      },
      {
        english: 'Making mistakes means I am learning and moving forward.',
        romanUrdu: 'Ghaltiyan karne ka matlab hai main seekh raha hoon aur aage barh raha hoon.',
      },
      {
        english: 'I speak calmly, clearly, and without fear.',
        romanUrdu: 'Main sukoon se, saaf aur bina kisi dar ke bolta hoon.',
      },
      {
        english: 'Today I learned new words and practiced out loud.',
        romanUrdu: 'Aaj maine naye lafz seekhe aur bol kar mashq ki.',
      },
    ],
    quiz: [
      {
        questionRoman: 'English seekhne mein sab se badi rukawat aksar kya hoti hai?',
        options: [
          'Ghalti ho jane ka dar aur khamosh rehna',
          'Zyada sunna aur bolna',
          'Roz 10 minute practice karna',
        ],
        correctIndex: 0,
        explainRoman: 'Bina dare bolna shuru karna hi fluency ki pehli aur sab se badi chaabi hai!',
      },
    ],
  },
  {
    id: 49,
    title: '49. Movie Dialogue Style Decoder',
    romanTitle: 'Filmon Aur Dramon Ki Mashhoor Bol-Chaal Samjhein',
    category: 'Fun Games & Mindset',
    shortDesc: 'Tez filmon mein bole jane wale chhote, stylish jumlon ka asli matlab.',
    tipRoman: 'Scene aur lehja samajhne se aadhe se zyada dialogue bina subtitles ke samajh aane lagte hain.',
    entries: [
      {
        english: 'You have got to be kidding me!',
        romanUrdu: 'Tum zaroor mazaq kar rahe ho! (Hairani ya yaqeen na aane par).',
      },
      {
        english: 'I have got your back, no matter what.',
        romanUrdu: 'Chaahe kuch bhi ho jaye, main tumhare saath khada hoon.',
      },
      {
        english: 'Wait a minute — let us talk this through.',
        romanUrdu: 'Ek minute ruko — aao is par araam se baat karte hain.',
      },
      {
        english: 'That was close! Better safe than sorry.',
        romanUrdu: 'Baal-baal bache! Ahtiyat pachtawe se behtar hai.',
      },
    ],
    quiz: [
      {
        questionRoman: 'Dost agar bole "Count me in!", to us ka kya matlab hai?',
        options: ['Mujhe bhi is plan mein shamil samjho!', 'Meri ginti bhool jao.', 'Bahar niklo.'],
        correctIndex: 0,
        explainRoman: '"Count me in" ka matlab main bilkul tayyar hoon, mujhe bhi shamil karo.',
      },
    ],
  },
  {
    id: 50,
    title: '50. Personal 7-Day Fluency Goal Planner',
    romanTitle: 'Apni Marzi Ka Rozana 15-Minute Practice Plan Banayein',
    category: 'Fun Games & Mindset',
    shortDesc: 'Apna maqsad (Job, Safar, Bol-Chaal ya Study) chunein aur roz ka checklist follow karein!',
    tipRoman: 'Haftay mein sirf 15 minute rozana dene se 1 mahine mein farq saaf dikhai deta hai.',
    specialTool: 'goal-planner',
    entries: [
      {
        english: 'Day 1-2: Listen to 5 daily phrases & shadow aloud twice.',
        romanUrdu: 'Pehle 2 din: 5 rozmarra jumle sun kar saath dohraein.',
      },
      {
        english: 'Day 3-4: Practice 10 vocabulary words with Word Lookup.',
        romanUrdu: '3-4 din: 10 naye lafz meanings aur silent letters ke saath yaad karein.',
      },
      {
        english: 'Day 5-7: Record 1 self-intro and complete a Real Book Test.',
        romanUrdu: '5-7 din: Apna taaruf mic par bolein aur Book Test mein marks check karein.',
      },
    ],
    quiz: [
      {
        questionRoman: 'Kamyab English seekhne ka sab se behtareen routine kaunsa hai?',
        options: [
          'Rozana 15 minute sunna, bolna aur chhota quiz karna',
          'Mahine mein ek baar 4 ghante ratta lagana',
          'Sirf grammar ke rules parhna, bolna kabhi nahi',
        ],
        correctIndex: 0,
        explainRoman: 'Rozana thodi thodi aawaz ke saath mashq karna sab se tez nateeje deta hai!',
      },
    ],
  },
];
