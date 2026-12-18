import type { MegaFeatureItem } from './megaFeatures50';

export const MEGA_FEATURES_PART_1: MegaFeatureItem[] = [
  {
    id: 1,
    title: '01. Airport & Immigration Check',
    romanTitle: 'Safar Aur Passport Counter English',
    category: 'Daily Life',
    shortDesc: 'Passport, boarding pass aur immigration officer ke sawalon ke asaan jawabaat.',
    tipRoman: 'Counter par hamesha chhota aur saaf jawab dein: "I am here for tourism / work."',
    entries: [
      {
        english: 'Here is my passport and boarding pass.',
        romanUrdu: 'Yeh mera passport aur boarding pass hai.',
        spokenHint: 'Hiyar iz mai paas-port end bor-ding paas',
      },
      {
        english: 'I am visiting for two weeks on vacation.',
        romanUrdu: 'Main do hafton ki chuttiyon par ghoomne aaya hoon.',
        spokenHint: 'Ai em vi-zi-ting for too weeks on ve-kay-shun',
      },
      {
        english: 'Where is the baggage claim area?',
        romanUrdu: 'Samaan wapas milne ki jagah kahan hai?',
        spokenHint: 'Wehr iz da ba-gij klaym e-ri-ya',
      },
      {
        english: 'Excuse me, which gate is for Flight 204?',
        romanUrdu: 'Maaf kijiye, Flight 204 kaun se gate par hai?',
        spokenHint: 'Eks-kyooz mee, wich gayt iz for flait 204',
      },
    ],
    quiz: [
      {
        questionRoman: 'Officer pooche "Purpose of visit?" to behtareen jawab kya hoga?',
        options: [
          'I am here for a business conference.',
          'Yes, my bag is very heavy.',
          'Because airplane was late.',
        ],
        correctIndex: 0,
        explainRoman: '"Purpose of visit" ka matlab aane ka maqsad hota hai — "I am here for..." bilkul sahih hai.',
      },
      {
        questionRoman: 'Apna samaan dhoondhne ke liye kya kahenge?',
        options: [
          'Give me my box quickly.',
          'Could you show me the baggage claim?',
          'Where is the ticket seller?',
        ],
        correctIndex: 1,
        explainRoman: '"Baggage claim" woh jagah hoti hai jahan flight ke baad suitcase milte hain.',
      },
    ],
  },
  {
    id: 2,
    title: '02. Restaurant & Cafe Ordering',
    romanTitle: 'Hotel Mein Khana Aur Bill Mangwana',
    category: 'Daily Life',
    shortDesc: 'Waiter se tameez se menu, kam mirch aur bill mangne ke natural jumle.',
    tipRoman: '"Give me" ki jagah "Could I have..." ya "I would like..." bolna bohat polite lagta hai.',
    entries: [
      {
        english: 'Could we see the menu, please?',
        romanUrdu: 'Kya hum menu dekh sakte hain?',
        contrast: 'Give me menu -> Could we see the menu, please?',
      },
      {
        english: 'Could you make it less spicy, please?',
        romanUrdu: 'Kya aap is mein mirch kam rakh sakte hain?',
        spokenHint: 'Kud yoo mayk it les spai-see, pleez',
      },
      {
        english: 'I would like to order grilled chicken and water.',
        romanUrdu: 'Mujhe grilled chicken aur pani chahiye.',
        spokenHint: 'Ai wud laik too or-dur grild chi-kun end wo-tur',
      },
      {
        english: 'Excuse me, could we get the bill, please?',
        romanUrdu: 'Maaf kijiye, kya humein bill mil sakta hai?',
        spokenHint: 'Eks-kyooz mee, kud wee get da bil, pleez',
      },
    ],
    quiz: [
      {
        questionRoman: 'Waiter se politely bill mangne ka sahih tareeqa kya hai?',
        options: [
          'Hey, money paper give.',
          'Could we have the check, please?',
          'I pay you finish now.',
        ],
        correctIndex: 1,
        explainRoman: '"Could we have the check/bill, please?" sab se natural aur tameezdaar tareeqa hai.',
      },
    ],
  },
  {
    id: 3,
    title: '03. Bank & ATM Help Desk',
    romanTitle: 'Account, Card Block Aur Cash Masail',
    category: 'Daily Life',
    shortDesc: 'Bank mein account khulwana, ATM card phas jana ya transfer check karna.',
    tipRoman: 'Bank mein "card stuck" (card phans gaya) aur "withdraw money" (paise nikalna) bohot kaam aate hain.',
    entries: [
      {
        english: 'I would like to open a savings account.',
        romanUrdu: 'Main ek savings account khulwana chahta hoon.',
      },
      {
        english: 'My ATM card got stuck in the machine.',
        romanUrdu: 'Mera ATM card machine mein phans gaya hai.',
      },
      {
        english: 'Please block my lost debit card immediately.',
        romanUrdu: 'Meharbani karke mera ghum shuda card foran block karein.',
      },
      {
        english: 'How much is the international transfer fee?',
        romanUrdu: 'Bahar paise bhejne ki fee kitni hai?',
      },
    ],
    quiz: [
      {
        questionRoman: 'Paise nikalwane ko English mein kya kehte hain?',
        options: ['Withdraw cash', 'Throw cash', 'Open money'],
        correctIndex: 0,
        explainRoman: 'Bank ya ATM se paise nikalne ko "Withdraw cash" kehte hain.',
      },
    ],
  },
  {
    id: 4,
    title: '04. Doctor, Clinic & Pharmacy',
    romanTitle: 'Bukhar, Dard Aur Dawai Samajhna',
    category: 'Daily Life',
    shortDesc: 'Doctor ko apni takleef sahi batana aur medical store se dawai lena.',
    tipRoman: '"I have a headache / fever since yesterday" bol kar apni haalat wazeh karein.',
    entries: [
      {
        english: 'I have had a high fever since last night.',
        romanUrdu: 'Mujhe kal raat se tez bukhar hai.',
      },
      {
        english: 'I feel dizzy and have a sharp headache.',
        romanUrdu: 'Mujhe chakkar aa rahe hain aur sar mein tez dard hai.',
      },
      {
        english: 'Should I take this medicine after meals?',
        romanUrdu: 'Kya mujhe yeh dawai khane ke baad leni chahiye?',
      },
      {
        english: 'I am allergic to penicillin.',
        romanUrdu: 'Mujhe penicillin dawai se allergy hai.',
      },
    ],
    quiz: [
      {
        questionRoman: 'Pet dard batane ke liye kaunsa lafz sahih hai?',
        options: ['Stomachache', 'Headache', 'Toothpaste'],
        correctIndex: 0,
        explainRoman: '"Stomachache" (stuh-muk-ayk) ka matlab pet dard hota hai.',
      },
    ],
  },
  {
    id: 5,
    title: '05. Taxi, Uber & Directions',
    romanTitle: 'Rasta Poochna Aur Ride Guide Karna',
    category: 'Daily Life',
    shortDesc: 'Driver ko dayein-bayein mudna batana aur sahi jagah par utarna.',
    tipRoman: '"Drop me off here" (mujhe yahan utar dein) aur "Go straight" roz kaam aate hain.',
    entries: [
      {
        english: 'Please drop me off near the main gate.',
        romanUrdu: 'Meharbani karke mujhe main gate ke paas utar dein.',
      },
      {
        english: 'Go straight and turn left at the traffic light.',
        romanUrdu: 'Seedhe jayein aur isharay se bayein mud jayein.',
      },
      {
        english: 'Is there heavy traffic on this road?',
        romanUrdu: 'Kya is sarak par zyada traffic jam hai?',
      },
      {
        english: 'How far is the railway station from here?',
        romanUrdu: 'Yahan se railway station kitni door hai?',
      },
    ],
    quiz: [
      {
        questionRoman: 'Agar driver ko aage ja kar rukne ko kehna ho to kya bolenge?',
        options: [
          'Pull over right here, please.',
          'Break the car here.',
          'Sit down outside.',
        ],
        correctIndex: 0,
        explainRoman: '"Pull over" ka matlab gadi ko side mein rokna hota hai.',
      },
    ],
  },
  {
    id: 6,
    title: '06. Hotel Check-in & Room Help',
    romanTitle: 'Kamra Book Karna Aur Wi-Fi/AC Masail',
    category: 'Daily Life',
    shortDesc: 'Reception par booking confirm karna aur kamre ki cheezein mangwana.',
    tipRoman: '"Reservation" ka matlab pehle se ki gayi booking hota hai.',
    entries: [
      {
        english: 'I have a reservation under the name Ali.',
        romanUrdu: 'Meri Ali ke naam se room booking hai.',
      },
      {
        english: 'What is the Wi-Fi password and checkout time?',
        romanUrdu: 'Wi-Fi password aur kamra khali karne ka waqt kya hai?',
      },
      {
        english: 'The air conditioner is not cooling properly.',
        romanUrdu: 'Kamre ka AC theek se thanda nahi kar raha.',
      },
      {
        english: 'Could housekeeping send two extra towels?',
        romanUrdu: 'Kya safai wale do izafi tauliye bhej sakte hain?',
      },
    ],
    quiz: [
      {
        questionRoman: 'Hotel se wapas jane ke waqt ko kya kehte hain?',
        options: ['Check-out time', 'Wake-up meal', 'Room switch'],
        correctIndex: 0,
        explainRoman: 'Aane ko Check-in aur jane ko Check-out kehte hain.',
      },
    ],
  },
  {
    id: 7,
    title: '07. Shopping & Smart Bargaining',
    romanTitle: 'Qeemat Poochna, Size Aur Tabdeel Karna',
    category: 'Daily Life',
    shortDesc: 'Dukan par kapdon ka size, discount aur receipt check karna.',
    tipRoman: '"Try it on" ka matlab kapde pehan kar check karna hota hai.',
    entries: [
      {
        english: 'Do you have this shirt in a medium size?',
        romanUrdu: 'Kya aap ke paas yeh shirt medium size mein hai?',
      },
      {
        english: 'Can you give me a small discount on this?',
        romanUrdu: 'Kya aap is par thori si riyayat de sakte hain?',
      },
      {
        english: 'Where is the fitting room to try this on?',
        romanUrdu: 'Ise pehan kar dekhne ka kamra kahan hai?',
      },
      {
        english: 'Can I exchange it if it does not fit?',
        romanUrdu: 'Agar yeh poora na aaya to kya main badal sakta hoon?',
      },
    ],
    quiz: [
      {
        questionRoman: 'Dukan se cheez wapas karke doosri lene ko kya kehte hain?',
        options: ['Exchange', 'Borrow', 'Donate'],
        correctIndex: 0,
        explainRoman: '"Exchange" ka matlab badalna aur "Refund" ka matlab paise wapas lena hota hai.',
      },
    ],
  },
  {
    id: 8,
    title: '08. Urgent & Emergency Phrases',
    romanTitle: 'Mushkil Waqt Mein Madad Mangna',
    category: 'Daily Life',
    shortDesc: 'Phone ghum jana, aag, chori ya medical emergency mein foran bolne wale jumle.',
    tipRoman: 'Mushkil waqt mein chhote aur seedhe lafz bolein: "Call an ambulance!"',
    entries: [
      {
        english: 'Please help me, it is an emergency!',
        romanUrdu: 'Meharbani karke meri madad karein, bohat zaroori masla hai!',
      },
      {
        english: 'Someone stole my wallet and phone.',
        romanUrdu: 'Kisi ne mera batua aur phone chura liya hai.',
      },
      {
        english: 'Please call an ambulance right away.',
        romanUrdu: 'Foran ambulance ko call karein.',
      },
      {
        english: 'I am lost. Can you help me find this address?',
        romanUrdu: 'Main rasta bhool gaya hoon. Kya aap yeh pata dhoondh dein ge?',
      },
    ],
    quiz: [
      {
        questionRoman: 'Agar aapko foran madad chahiye ho to kaunsa jumla sab se behtar hai?',
        options: [
          'Call the police immediately, please!',
          'Maybe tomorrow morning check.',
          'I am watching TV quietly.',
        ],
        correctIndex: 0,
        explainRoman: '"Immediately" ya "Right away" ka matlab bilkul foran hota hai.',
      },
    ],
  },
  {
    id: 9,
    title: '09. Guests & Neighbor Small Talk',
    romanTitle: 'Mehmanon Se Khush-Akhlaqi Ki Guftagu',
    category: 'Daily Life',
    shortDesc: 'Ghar aaye mehmanon ko chai poochna, hal-chal aur pyar se rukhsat karna.',
    tipRoman: '"Make yourself at home" bolne se mehman bohat comfortable mehsoos karta hai.',
    entries: [
      {
        english: 'Welcome! Please come in and make yourself at home.',
        romanUrdu: 'Khush aamdeed! Andar aayein aur apna hi ghar samjhein.',
      },
      {
        english: 'Would you care for a cup of tea or coffee?',
        romanUrdu: 'Kya aap ek cup chai ya coffee lena pasand kareinge?',
      },
      {
        english: 'It was lovely catching up with you.',
        romanUrdu: 'Aap se mil kar aur purani baatein karke bohat acha laga.',
      },
      {
        english: 'Let me know once you reach home safely.',
        romanUrdu: 'Ghar khairiyat se pohanch kar mujhe bata dijiye ga.',
      },
    ],
    quiz: [
      {
        questionRoman: 'Mehman ko kehna ho "apna hi ghar samjhein" to kya kahenge?',
        options: [
          'Make yourself at home.',
          'Stay in your house.',
          'Clean the room now.',
        ],
        correctIndex: 0,
        explainRoman: '"Make yourself at home" ek khubsurat muhavra hai jiska matlab hai bilkul aaram se rahein.',
      },
    ],
  },
  {
    id: 10,
    title: '10. Connected Speech Decoder',
    romanTitle: 'Tez English Mein Judi Hui Aawazein',
    category: 'Speaking & Accent',
    shortDesc: 'Native speakers "Want to" ko "Wanna" aur "Going to" ko "Gonna" kyun bolte hain.',
    tipRoman: 'Likhte waqt hamesha poora "want to / going to" likhein, sirf bolne aur samajhne mein short form use karein.',
    entries: [
      {
        english: 'I want to learn fast -> I wanna learn fast.',
        romanUrdu: 'Main tezi se seekhna chahta hoon.',
        contrast: 'Want to -> Wanna',
      },
      {
        english: 'I am going to call him -> I am gonna call him.',
        romanUrdu: 'Main use call karne wala hoon.',
        contrast: 'Going to -> Gonna',
      },
      {
        english: 'I have got to go -> I gotta go.',
        romanUrdu: 'Mujhe ab jana hi hoga.',
        contrast: 'Got to -> Gotta',
      },
      {
        english: 'Give me a second -> Gimme a sec.',
        romanUrdu: 'Mujhe ek second dein.',
        contrast: 'Give me -> Gimme',
      },
    ],
    quiz: [
      {
        questionRoman: 'Movie mein agar koi bole "Lemme see", to iska poora matlab kya hai?',
        options: ['Let me see', 'Leave me now', 'Love me more'],
        correctIndex: 0,
        explainRoman: '"Lemme" asal mein "Let me" ki tez boli jane wali shakal hai.',
      },
    ],
  },
  {
    id: 11,
    title: '11. Polite vs Rude Upgrade Tool',
    romanTitle: 'Sakht Jumlon Ko Naram Aur Tameezdaar Banayein',
    category: 'Speaking & Accent',
    shortDesc: 'Seedhe aadesh ki jagah smart aur izzat-dar English bolna seekhein.',
    tipRoman: 'Har request ke shuru mein "Could you..." ya "Would you mind..." lagane se lehja 10 guna behtar ho jata hai.',
    entries: [
      {
        english: 'Could you please send me that file when free?',
        romanUrdu: 'Jab aap farigh hon to kya woh file bhej sakte hain?',
        contrast: 'Rude: Send me file now!',
      },
      {
        english: 'Sorry, I did not quite catch that. Could you repeat?',
        romanUrdu: 'Maaf kijiye, main sahi sun nahi saka. Dubara bolein ge?',
        contrast: 'Rude: What?! Speak louder!',
      },
      {
        english: 'I am afraid I am not available at that time.',
        romanUrdu: 'Maazrat, main us waqt dastiyab nahi hoon.',
        contrast: 'Rude: I cannot come, busy.',
      },
      {
        english: 'Would you mind lowering the volume a little?',
        romanUrdu: 'Kya aap bura na maanein to aawaz thori kam kar dein?',
        contrast: 'Rude: Stop the noise!',
      },
    ],
    quiz: [
      {
        questionRoman: '"Tell me again" ki jagah sab se polite jumla kaunsa hai?',
        options: [
          'Could you say that one more time, please?',
          'Repeat quickly!',
          'Why did you mumble?',
        ],
        correctIndex: 0,
        explainRoman: '"Could you say that one more time, please?" bilkul professional aur polite hai.',
      },
    ],
  },
  {
    id: 12,
    title: '12. Smart Conversation Fillers',
    romanTitle: 'Sochte Waqt Rukne Ki Jagah Natural Lafz',
    category: 'Speaking & Accent',
    shortDesc: 'Bolte waqt lafz bhool jayein to khamosh hone ke bajaye smart fillers use karein.',
    tipRoman: 'Aah-umm karne ki jagah "To be honest..." ya "Let me think..." bol kar waqt hasil karein.',
    entries: [
      {
        english: 'To be honest, I have never thought about it that way.',
        romanUrdu: 'Sach kahoon to maine is tarah kabhi socha hi nahi.',
      },
      {
        english: 'That is a great question. Let me think for a second.',
        romanUrdu: 'Yeh bohat acha sawal hai. Mujhe ek second sochne dein.',
      },
      {
        english: 'What I mean to say is that practice matters most.',
        romanUrdu: 'Mere kehne ka matlab yeh hai ke mashq sab se ahem hai.',
      },
      {
        english: 'By the way, did you check the latest message?',
        romanUrdu: 'Waise ek baat bataiye, kya aapne aakhri message dekha?',
      },
    ],
    quiz: [
      {
        questionRoman: 'Baat badal kar kuch naya yaad dilane ke liye kaunsa filler use hota hai?',
        options: ['By the way...', 'Good night...', 'No problem...'],
        correctIndex: 0,
        explainRoman: '"By the way" (waise / khair) baat mein nayi baat jodne ke liye use hota hai.',
      },
    ],
  },
  {
    id: 13,
    title: '13. Word Stress & Syllable Beats',
    romanTitle: 'Lafz Ke Kis Hisse Par Zor Dena Hai',
    category: 'Speaking & Accent',
    shortDesc: 'Ek hi spelling wale lafz par zor badalne se matlab kaise badal jata hai.',
    tipRoman: 'Aam taur par Noun (cheez) par pehle hisse mein zor hota hai, aur Verb (kaam) par doosre hisse mein.',
    entries: [
      {
        english: 'I bought a PRE-sent. / I will pre-SENT my idea.',
        romanUrdu: 'Maine tohfa kharida (PRE-sent) / Main apna khayal pesh karunga (pre-SENT).',
      },
      {
        english: 'Keep a RE-cord. / Please re-CORD this voice.',
        romanUrdu: 'Hisab rakho (RE-cord) / Aawaz record karo (re-CORD).',
      },
      {
        english: 'Show your PRO-gress. / We want to pro-GRESS fast.',
        romanUrdu: 'Apni taraqqi dikhao (PRO-gress) / Hum aage barhna chahte hain (pro-GRESS).',
      },
      {
        english: 'De-VEL-op-ment, com-FOR-ta-ble, veg-e-TA-ble.',
        romanUrdu: 'Sahih syllable par zor: kuhm-fur-tuh-bul aur vej-tuh-bul.',
      },
    ],
    quiz: [
      {
        questionRoman: '"Comfortable" ka sahih English talaffuz kaunsa hai?',
        options: ['Kumf-tur-bul (3 beats)', 'Kum-for-tay-bul (4 slow)', 'Kam-foot-ball'],
        correctIndex: 0,
        explainRoman: 'Comfortable ko "kumf-tuh-bul" bolte hain, "for-table" alag se nahi kheenchtein.',
      },
    ],
  },
  {
    id: 14,
    title: '14. British vs American Words',
    romanTitle: 'UK Aur US English Ke Mashhoor Farq',
    category: 'Speaking & Accent',
    shortDesc: 'Movies (American) aur books/exams (British) ke ek hi cheez ke do naam samjhein.',
    tipRoman: 'Dono bilkul theek hain, bas ek guftagu mein ek hi style rakhna acha lagta hai.',
    entries: [
      {
        english: 'Flat (UK) vs Apartment (US).',
        romanUrdu: 'Dono ka matlab: Rehaishi flat / apartment.',
      },
      {
        english: 'Lift (UK) vs Elevator (US).',
        romanUrdu: 'Dono ka matlab: Imarat ki lift.',
      },
      {
        english: 'Mobile phone (UK) vs Cell phone (US).',
        romanUrdu: 'Dono ka matlab: Mobile phone.',
      },
      {
        english: 'Holiday (UK) vs Vacation (US) · Petrol vs Gas.',
        romanUrdu: 'Chuttiyan aur gari ka fuel — dono lafz aam hain.',
      },
    ],
    quiz: [
      {
        questionRoman: 'American English mein "Dustbin / Rubbish" ko kya kehte hain?',
        options: ['Trash can / Garbage', 'Boot / Bonnet', 'Lorry'],
        correctIndex: 0,
        explainRoman: 'US mein Trash/Garbage aur UK mein Rubbish/Bin bola jata hai.',
      },
    ],
  },
  {
    id: 15,
    title: '15. Minimal Pairs Ear Trainer',
    romanTitle: 'Milti Julti Aawazon Ka Barik Farq',
    category: 'Speaking & Accent',
    shortDesc: 'Chhoti aur lambi aawaz ke farq se matlab badal jata hai — sun kar pehchanein.',
    tipRoman: 'Ship (chhoti i) aur Sheep (lambi ee) mein honton ki muskan aur lambai ka farq hota hai.',
    entries: [
      {
        english: 'Ship (jahaz) vs Sheep (bhed).',
        romanUrdu: 'Ship chhoti aawaz se aur Sheep lambi "ee" aawaz se bolein.',
      },
      {
        english: 'Live (rehna) vs Leave (jana).',
        romanUrdu: 'I live here (chhoti i) vs I leave at 5 (lambi ee).',
      },
      {
        english: 'Full (bhara hua) vs Fool (bewaqoof).',
        romanUrdu: 'Glass is full (jaldi u) vs Do not fool me (lamba oo).',
      },
      {
        english: 'Cat (billi) vs Cut (kaatna) · Slip vs Sleep.',
        romanUrdu: 'Dono aawazein saaf alag rakhne se aap ki English clean lagti hai.',
      },
    ],
    quiz: [
      {
        questionRoman: '"Main Karachi mein rehta hoon" ke liye sahih lafz kaunsa hai?',
        options: ['I live in Karachi.', 'I leave in Karachi.', 'I leaf in Karachi.'],
        correctIndex: 0,
        explainRoman: '"Live" (rehna) chhoti aawaz hai aur "Leave" (chhodna/jana) lambi aawaz hai.',
      },
    ],
  },
  {
    id: 16,
    title: '16. Tongue Twister Speed Gym',
    romanTitle: 'Zuban Ki Raftar Aur Safai Badhane Ke Challenge',
    category: 'Speaking & Accent',
    shortDesc: 'Mazedar jumle jo S, SH, P, B aur R ki aawaz ko crystal clear banate hain.',
    tipRoman: 'Pehle 0.75x Slow speed par saaf bolein, phir 3 dafa tez dohraein.',
    entries: [
      {
        english: 'She sells seashells by the seashore.',
        romanUrdu: 'S aur SH ki aawaz bilkul alag bolne ki behtareen mashq.',
      },
      {
        english: 'Red lorry, yellow lorry, red lorry, yellow lorry.',
        romanUrdu: 'R aur L ke farq ko saaf karne ka challenge.',
      },
      {
        english: 'Betty bought some bitter butter to make the batter better.',
        romanUrdu: 'B aur T ki tez aur saaf adayegi ke liye.',
      },
      {
        english: 'I saw a kitten eating chicken in the kitchen.',
        romanUrdu: 'K aur CH ki aawaz tez bolne ki mashq.',
      },
    ],
    quiz: [
      {
        questionRoman: 'Tongue twister pehle kis speed par bolna sab se mufeed hota hai?',
        options: [
          'Slow aur saaf, phir aahista aahista tez',
          'Bina soche foran chillana',
          'Sirf dil mein padhna',
        ],
        correctIndex: 0,
        explainRoman: 'Aahista aur saaf bolne se juban ke muscles sahi jagah set ho jate hain.',
      },
    ],
  },
  {
    id: 17,
    title: '17. 60-Second Self Intro Builder',
    romanTitle: 'Apna Taaruf Khud Banayein Aur Sunein',
    category: 'Speaking & Accent',
    shortDesc: 'Apna naam, shehar aur kaam likhein — app turant professional taaruf tayyar karke bolega!',
    tipRoman: 'Interview, dosti ya class ke pehle din yeh 4-line intro hamesha aap ka confidence barhata hai.',
    specialTool: 'intro-builder',
    entries: [
      {
        english: 'Hello everyone, my name is Hamza and I am from Lahore.',
        romanUrdu: 'Sab ko salam, mera naam Hamza hai aur main Lahore se hoon.',
      },
      {
        english: 'I work in digital design and I love learning new skills.',
        romanUrdu: 'Main digital design ka kaam karta hoon aur naye hunar seekhna pasand hai.',
      },
      {
        english: 'Right now, I am improving my spoken English every day.',
        romanUrdu: 'Is waqt main rozana apni English bol-chaal behtar bana raha hoon.',
      },
    ],
    quiz: [
      {
        questionRoman: 'Peshay (profession) batane ka sab se sahi jumla kaunsa hai?',
        options: [
          'I work as a graphic designer.',
          'My doing is graphic design.',
          'I am worker graphic.',
        ],
        correctIndex: 0,
        explainRoman: '"I work as a..." ya "I am a..." apna kaam batane ka sahih tareeqa hai.',
      },
    ],
  },
  {
    id: 18,
    title: '18. Disagree Politely Like a Pro',
    romanTitle: 'Bina Naraaz Kiye Apni Mukhtalif Rai Dena',
    category: 'Speaking & Accent',
    shortDesc: 'Dost ya boss ki baat se ittefaq na ho to tameez se "Nahi" kehne ke smart tareeqe.',
    tipRoman: '"You are wrong" kabhi na bolein — is ki jagah "I see your point, however..." bolein.',
    entries: [
      {
        english: 'I see your point, however, I look at it differently.',
        romanUrdu: 'Main aap ki baat samajhta hoon, lekin mera khayal thora mukhtalif hai.',
        contrast: 'Harsh: You are completely wrong!',
      },
      {
        english: 'That makes sense, but have we considered the cost?',
        romanUrdu: 'Baat to munasib hai, magar kya hum ne kharch par ghaur kiya?',
      },
      {
        english: 'I respectfully disagree on this part.',
        romanUrdu: 'Adab ke saath, main is hisse se ittefaq nahi karta.',
      },
      {
        english: 'Maybe we could try another approach as well?',
        romanUrdu: 'Shayad hum ek aur tareeqa bhi aazma kar dekh sakte hain?',
      },
    ],
    quiz: [
      {
        questionRoman: 'Office meeting mein kisi ki baat se ikhtilaf ho to kya bolna chahiye?',
        options: [
          'I understand your view, though I think another option may work better.',
          'Your idea is useless.',
          'Listen to me only.',
        ],
        correctIndex: 0,
        explainRoman: 'Pehle samne wale ki baat ki izzat karein ("I understand your view"), phir apni rai dein.',
      },
    ],
  },
  {
    id: 19,
    title: '19. Prepositions Map (In / On / At)',
    romanTitle: 'Waqt Aur Jagah Mein In, On, At Ka Asli Farq',
    category: 'Smart Grammar',
    shortDesc: 'Sal, mahine, din, ghante aur jagah ke saath In/On/At kab lagta hai — kabhi galti nahi hogi.',
    tipRoman: 'Pyramid trick yaad rakhein: IN (bada: year/month/city) -> ON (darmiyana: day/date/surface) -> AT (bilkul exact: 5 PM/door).',
    entries: [
      {
        english: 'IN: in 2026, in January, in the morning, in Karachi.',
        romanUrdu: 'Bade waqt aur bade shehar/mulk ke liye IN lagta hai.',
      },
      {
        english: 'ON: on Monday, on July 14, on the table, on the bus.',
        romanUrdu: 'Dinon, tareekhon aur satah (surface) par ON lagta hai.',
      },
      {
        english: 'AT: at 7:30 PM, at night, at the door, at home.',
        romanUrdu: 'Bilkul exact ghari ke waqt aur khas nuqte par AT lagta hai.',
      },
    ],
    quiz: [
      {
        questionRoman: 'Sahih jumla chunein: "Class ___ Monday ___ 9 AM shuru hogi."',
        options: ['on Monday at 9 AM', 'in Monday on 9 AM', 'at Monday in 9 AM'],
        correctIndex: 0,
        explainRoman: 'Din (Monday) ke saath ON aur exact ghante (9 AM) ke saath AT aata hai.',
      },
      {
        questionRoman: '"Mere janam-din ka mahina August mein hai" kaise bolenge?',
        options: ['My birthday is in August.', 'My birthday is at August.', 'My birthday is on August.'],
        correctIndex: 0,
        explainRoman: 'Sirf mahine ka naam ho to IN lagta hai; poori tareekh (August 5) ho to ON lagta hai.',
      },
    ],
  },
  {
    id: 20,
    title: '20. Articles Fixer (A / An / The)',
    romanTitle: 'A, An Aur The Kahan Lagana Aur Kahan Chhodna Hai',
    category: 'Smart Grammar',
    shortDesc: 'Sound ke mutabiq A/An lagana aur khaas cheez ke saath The lagana seekhein.',
    tipRoman: 'Letter par nahi, AAWAAZ par dhyan dein: "An hour" (awaz A ki hai), "A university" (awaz Y ki hai)!',
    entries: [
      {
        english: 'An honest man · An umbrella · An hour.',
        romanUrdu: 'Jahan vowel ki aawaz (a, e, i, o, u sound) aaye wahan AN lagta hai.',
      },
      {
        english: 'A university · A European trip · A useful book.',
        romanUrdu: 'Yahan shuru mein U/E likha hai magar aawaz "Yoo" ki hai, is liye A lagta hai.',
      },
      {
        english: 'I saw a dog. The dog was very friendly.',
        romanUrdu: 'Pehli baar aam zikr = A; doosri baar wohi khaas cheez = THE.',
      },
      {
        english: 'I like tea. (No "the" before general plural/uncountable things).',
        romanUrdu: 'Aam pasand-napasand mein "the" nahi lagta: "I like music", not "the music".',
      },
    ],
    quiz: [
      {
        questionRoman: 'Kaunsa jumla bilkul sahih hai?',
        options: [
          'Wait for me for an hour.',
          'Wait for me for a hour.',
          'Wait for me for the hours.',
        ],
        correctIndex: 0,
        explainRoman: '"Hour" mein H silent hai aur aawaz "aawar" (vowel) se shuru hoti hai, is liye AN aata hai.',
      },
    ],
  },
  {
    id: 21,
    title: '21. Modal Verbs Power Deck',
    romanTitle: 'Must, Should, Might, Would Ka Asal Istemaal',
    category: 'Smart Grammar',
    shortDesc: 'Zaroorat, mashwara, imkaan aur khwahish batane ke 4 sab se ahem lafz.',
    tipRoman: 'Modal verb ke baad hamesha verb ki pehli shakal (V1) aati hai, kabhi "to" ya "-ing" nahi lagta.',
    entries: [
      {
        english: 'You SHOULD drink more water. (Advice / Mashwara)',
        romanUrdu: 'Aap ko zyada pani peena chahiye.',
      },
      {
        english: 'You MUST wear a seatbelt. (Strict rule / Zaroori)',
        romanUrdu: 'Seatbelt pehanna laazmi hai.',
      },
      {
        english: 'It MIGHT rain tonight. (Possibility / Shayad)',
        romanUrdu: 'Shayad aaj raat barish ho sakti hai.',
      },
      {
        english: 'WOULD you like some help? (Polite offer / Naram peshkash)',
        romanUrdu: 'Kya aap ko kisi madad ki zaroorat hai?',
      },
    ],
    quiz: [
      {
        questionRoman: 'Dost ko achi salah (advice) dene ke liye kya lagayenge?',
        options: ['You should sleep early.', 'You should to sleeping early.', 'You musted sleep.'],
        correctIndex: 0,
        explainRoman: 'Mashware ke liye "Should" aur us ke baad seedha V1 ("sleep") aata hai.',
      },
    ],
  },
  {
    id: 22,
    title: '22. Since vs For Time Calculator',
    romanTitle: 'Waqt Ke Saath Since Aur For Kab Lagayein',
    category: 'Smart Grammar',
    shortDesc: 'Start point aur total duration chunein — calculator khud sahih English jumla banayega!',
    tipRoman: 'Total ginti (2 hours, 5 days, 3 years) = FOR. Shuru hone ka naam/point (Monday, 2020, morning) = SINCE.',
    specialTool: 'since-for-calc',
    entries: [
      {
        english: 'I have been learning English FOR three months.',
        romanUrdu: 'Main teen mahinon se English seekh raha hoon (ginti = FOR).',
      },
      {
        english: 'I have been living here SINCE 2022.',
        romanUrdu: 'Main 2022 se yahan reh raha hoon (shuruat = SINCE).',
      },
      {
        english: 'She has waited FOR twenty minutes.',
        romanUrdu: 'Us ne bees minute intezar kiya hai.',
      },
      {
        english: 'It has been raining SINCE morning.',
        romanUrdu: 'Subah se barish ho rahi hai.',
      },
    ],
    quiz: [
      {
        questionRoman: '"Main 5 saal se yahan kaam kar raha hoon" — kya lagayenge?',
        options: ['for five years', 'since five years', 'from five years'],
        correctIndex: 0,
        explainRoman: '"5 years" waqt ki ginti (duration) hai, is liye FOR aayega.',
      },
    ],
  },
  {
    id: 23,
    title: '23. Active to Passive Voice Studio',
    romanTitle: 'Kaam Karne Wale Se Zyada Kaam Par Zor Dena',
    category: 'Smart Grammar',
    shortDesc: 'News, office reports aur formal English mein Passive voice ka istemaal samjhein.',
    tipRoman: 'Jab yeh zaroori ho ke "Kya hua" (na ke kis ne kiya), tab Passive voice (is/was + V3) use karein.',
    entries: [
      {
        english: 'Active: Someone repaired the road. -> Passive: The road was repaired.',
        romanUrdu: 'Sarak ki marammat kar di gayi.',
      },
      {
        english: 'Active: They speak English here. -> Passive: English is spoken here.',
        romanUrdu: 'Yahan English boli jati hai.',
      },
      {
        english: 'Active: The manager approved the plan. -> Passive: The plan was approved.',
        romanUrdu: 'Mansuba manzoor kar liya gaya.',
      },
      {
        english: 'Active: We will deliver your parcel. -> Passive: Your parcel will be delivered.',
        romanUrdu: 'Aap ka parcel pohancha diya jayega.',
      },
    ],
    quiz: [
      {
        questionRoman: '"Yeh kitab 1990 mein likhi gayi thi" ka sahih Passive jumla kya hai?',
        options: [
          'This book was written in 1990.',
          'This book wrote in 1990.',
          'This book is write in 1990.',
        ],
        correctIndex: 0,
        explainRoman: 'Maazi ke Passive mein "was/were + V3 (written)" lagta hai.',
      },
    ],
  },
  {
    id: 24,
    title: '24. Reported Speech (Kisi Ki Baat Batana)',
    romanTitle: 'Kisi Ke Kahe Hue Lafz Apne Lafzon Mein Sunana',
    category: 'Smart Grammar',
    shortDesc: 'Direct dialogue ko natural "He told me that..." style mein badalna seekhein.',
    tipRoman: 'Reported speech mein aam taur par present tense past mein chala jata hai (am -> was, will -> would).',
    entries: [
      {
        english: 'Ali said: "I am tired." -> Ali told me that he was tired.',
        romanUrdu: 'Ali ne mujhe bataya ke woh thaka hua tha.',
      },
      {
        english: 'Sara said: "I will call you." -> Sara promised she would call me.',
        romanUrdu: 'Sara ne wada kiya ke woh mujhe call karegi.',
      },
      {
        english: 'Doctor said: "Drink water." -> The doctor advised me to drink water.',
        romanUrdu: 'Doctor ne mujhe pani peene ka mashwara diya.',
      },
    ],
    quiz: [
      {
        questionRoman: 'Sahi reported speech chunein: "Us ne kaha ke woh ghar ja raha hai."',
        options: [
          'He said that he was going home.',
          'He said me he going home.',
          'He told that I am going home.',
        ],
        correctIndex: 0,
        explainRoman: '"Said" ke baad "that he was going home" bilkul durust hai ("told" ke baad "me" aata hai).',
      },
    ],
  },
  {
    id: 25,
    title: '25. Conditionals ("If" Real & Dream Rules)',
    romanTitle: 'Agar Aisa Ho To Waisa Hoga — 4 Conditionals',
    category: 'Smart Grammar',
    shortDesc: 'Haqeeqat, mumkin plan aur khwab wali "If" sharton ka asaan formula.',
    tipRoman: 'Asal plan: "If + Present, will..." (If it rains, I will stay). Khwab: "If + Past, would..." (If I were rich, I would travel).',
    entries: [
      {
        english: 'If you heat ice, it melts. (Always true / Haqeeqat)',
        romanUrdu: 'Agar aap baraf garam karein to woh pighal jati hai.',
      },
      {
        english: 'If you practice daily, you will speak fluently. (Real future)',
        romanUrdu: 'Agar aap roz mashq karein ge to far-far English bolein ge.',
      },
      {
        english: 'If I had wings, I would fly over the mountains. (Imagination)',
        romanUrdu: 'Agar mere par hote to main pahadon ke upar udta.',
      },
      {
        english: 'If I had woken up earlier, I would have caught the bus. (Regret)',
        romanUrdu: 'Agar main jaldi uth jata to bus pakad leta.',
      },
    ],
    quiz: [
      {
        questionRoman: '"Agar kal mausam acha raha to hum park jayenge" ka sahih English?',
        options: [
          'If the weather is nice tomorrow, we will go to the park.',
          'If the weather will be nice, we go park.',
          'If weather was nice tomorrow, we went.',
        ],
        correctIndex: 0,
        explainRoman: '"If" wale hisse mein "will" nahi lagta — "If + is" aur doosre hisse mein "will go" lagta hai.',
      },
    ],
  },
];
