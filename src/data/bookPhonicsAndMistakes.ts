import type { BookPageData } from '../types/book';

export const BOOK_PHONICS_PAGES: BookPageData[] = [
  {
    pageNumber: 0,
    partName: 'Part 0 · Zero Se Reading (Phonics)',
    partRoman: 'Hissa 0 · A-Z Aawazein Aur Padhne Ka Bunyadi Tareeqa',
    chapterTitle: 'Step 1: A–Z Sounds, Vowels & C/G Reading Rules',
    chapterRomanTitle: 'English Lafz Kaise Padhein? Zero Se Shuruat',
    kind: 'silent-rules',
    introRoman:
      'Agar aapko English padhne mein bilkul shuruat se mushkil hoti hai, to sabse pehle yeh bunyadi aawazein yaad karein. Har letter par tap karke uska talaffuz aur misal sunein.',
    silentRules: [
      {
        letter: 'C & G Rules',
        ruleTitle: 'C kab "K" aur kab "S" bola jata hai? G kab "G" aur kab "J"?',
        romanExplanation:
          'Rule bahut aasaan hai: jab C ke baad E, I, ya Y aaye to woh "S" ki aawaz deta hai (city, center). Baaki har jagah C = "K" (cat, cup). Isi tarah G ke baad E, I, Y aaye to aksar "J" (page, giant), warna "G" (go, bag).',
        examples: [
          {
            word: 'cat / cup',
            spokenAs: 'kat / kap',
            romanMeaning: 'Billi / Piyala (C = K)',
            sampleSentence: 'A black cat sat near my cup.',
            sampleRoman: 'Ek kaali billi mere piyale ke paas baithi thi.',
          },
          {
            word: 'city / center',
            spokenAs: 'si-ti / sen-tar',
            romanMeaning: 'Shehar / Beech (C + i/e = S)',
            sampleSentence: 'Our shop is in the city center.',
            sampleRoman: 'Hamari dukaan shehar ke beech mein hai.',
          },
          {
            word: 'garden / bag',
            spokenAs: 'gaar-dan / bag',
            romanMeaning: 'Bagh / Thaila (G = G)',
            sampleSentence: 'Keep this green bag in the garden.',
            sampleRoman: 'Yeh hara thaila bagh mein rakh dein.',
          },
          {
            word: 'page / orange',
            spokenAs: 'peyj / o-rinj',
            romanMeaning: 'Safha / Santra (G + e = J)',
            sampleSentence: 'Turn the page and drink orange juice.',
            sampleRoman: 'Safha paltein aur santre ka juice piyen.',
          },
        ],
      },
      {
        letter: 'V vs W',
        ruleTitle: 'V aur W bolne ka asli farq (Face-to-Face Clarity)',
        romanExplanation:
          'V bolte waqt upar ke daant neeche wale honth ko halka sa chhoote hain (very, van). W bolte waqt dono honth gol ho jate hain (water, we, window).',
        examples: [
          {
            word: 'very',
            spokenAs: 've-ri (daant + honth)',
            romanMeaning: 'Bahut',
            sampleSentence: 'I am very happy to meet you.',
            sampleRoman: 'Aap se mil kar mujhe bahut khushi hui.',
          },
          {
            word: 'water',
            spokenAs: 'wo-tar (gol honth)',
            romanMeaning: 'Paani',
            sampleSentence: 'Could I have a glass of water?',
            sampleRoman: 'Kya mujhe ek glass paani mil sakta hai?',
          },
        ],
      },
    ],
  },
  {
    pageNumber: 0,
    partName: 'Part 0 · Zero Se Reading (Phonics)',
    partRoman: 'Hissa 0 · Magic E Aur Vowel Pairs',
    chapterTitle: 'Step 2: Magic-E (Bit vs Bite) & Vowel Pairs (oo, ee, ai, oa)',
    chapterRomanTitle: 'Aakhri E Lafz Ki Aawaz Kaise Badalta Hai',
    kind: 'silent-rules',
    introRoman:
      'English mein jab lafz ke aakhir mein chhota "e" aa jaye to woh khud silent rehta hai lekin pehle wale vowel ki aawaz lamba kar deta hai. Aur do vowels mil kar ek nayi aawaz banate hain.',
    silentRules: [
      {
        letter: 'Magic E',
        ruleTitle: 'Aakhir ka silent E pehle vowel ko lamba kar deta hai',
        romanExplanation:
          'Jaise "bit" (chhota i) ban jata hai "bite" (aa-i), "cap" ban jata hai "cape", aur "mad" ban jata hai "made".',
        examples: [
          {
            word: 'bit → bite',
            spokenAs: 'bit → baa-it',
            romanMeaning: 'Thoda sa → Kaatna',
            sampleSentence: 'Wait a bit before you take a bite.',
            sampleRoman: 'Ek niwala kaatne se pehle thoda intezaar karein.',
          },
          {
            word: 'mad → made',
            spokenAs: 'mad → meyd',
            romanMeaning: 'Gussa / Pagal → Banaya',
            sampleSentence: 'He got mad because I made a mistake.',
            sampleRoman: 'Woh gussa ho gaya kyunki maine galti ki.',
          },
          {
            word: 'hop → hope',
            spokenAs: 'hop → hop (lamba o)',
            romanMeaning: 'Koodna → Umeed',
            sampleSentence: 'I hope everything goes well today.',
            sampleRoman: 'Mujhe umeed hai aaj sab achha hoga.',
          },
          {
            word: 'cut → cute',
            spokenAs: 'kat → kyoot',
            romanMeaning: 'Kaatna → Pyara',
            sampleSentence: 'That cute puppy has a small cut.',
            sampleRoman: 'Us pyare pille ko chhota sa zakhm hai.',
          },
        ],
      },
      {
        letter: 'Vowel Pairs',
        ruleTitle: 'Do Vowels Saath Aayein: ee, ea, oo, ai, oa',
        romanExplanation:
          '"ee / ea" = lambi "ee" (see, tea). "oo" = chhota "u" (book) ya lamba "oo" (moon). "ai" = "ey" (rain). "oa" = "o" (boat, road).',
        examples: [
          {
            word: 'book / moon',
            spokenAs: 'buk / moon',
            romanMeaning: 'Kitab / Chaand',
            sampleSentence: 'I read my book under the bright moon.',
            sampleRoman: 'Mainne chamakte chaand ke neeche apni kitab padhi.',
          },
          {
            word: 'tea / rain',
            spokenAs: 'tee / reyn',
            romanMeaning: 'Chai / Barish',
            sampleSentence: 'Hot tea tastes amazing in the rain.',
            sampleRoman: 'Barish mein garam chai ka maza zabardast hota hai.',
          },
        ],
      },
    ],
  },
  {
    pageNumber: 0,
    partName: 'Part 0 · Zero Se Reading (Phonics)',
    partRoman: 'Hissa 0 · Compound Sounds (ch, sh, th, tion, ph)',
    chapterTitle: 'Step 3: Compound Sounds (ch, sh, th, ph, tion, ture)',
    chapterRomanTitle: 'Bade English Lafz Aasani Se Padhne Ki Chabi',
    kind: 'silent-rules',
    introRoman:
      'Jab aap bade English alfaaz dekh kar ghabra jate hain, to in 6 jodon (pairs) ko pehchan lein — 80% bade alfaaz fauran padh lenge.',
    silentRules: [
      {
        letter: 'TH / PH / SH',
        ruleTitle: 'SH = ش (sh), CH = چ (ch), PH = ف (f), TH = ت/د (th/d)',
        romanExplanation:
          '"ph" hamesha "F" ki aawaz deta hai (phone, photo). "th" ke 2 lehje hain: narm "th" (thank, think) aur bhaari "d/dh" (this, brother).',
        examples: [
          {
            word: 'phone / photo',
            spokenAs: 'fon / fo-to',
            romanMeaning: 'Phone / Tasveer (ph = f)',
            sampleSentence: 'Send me that nice photo on my phone.',
            sampleRoman: 'Mujhe woh achhi tasveer mere phone par bhejein.',
          },
          {
            word: 'thank / brother',
            spokenAs: 'thank / bra-dar',
            romanMeaning: 'Shukriya / Bhai',
            sampleSentence: 'Thank you so much, my dear brother.',
            sampleRoman: 'Bahut bahut shukriya, mere pyare bhai.',
          },
        ],
      },
      {
        letter: '-TION / -SION / -TURE',
        ruleTitle: 'Bade Lafzon Ke Aakhir Mein: "-shan", "-zhan", "-char"',
        romanExplanation:
          'Jahan lafz ke aakhir mein "-tion" ho usay "-shan" padhein (station, information). "-ture" ko "-char" padhein (picture, future, nature).',
        examples: [
          {
            word: 'station / information',
            spokenAs: 'stey-shan / in-for-mey-shan',
            romanMeaning: 'Station / Maloomat',
            sampleSentence: 'Can I get train information at the station?',
            sampleRoman: 'Kya mujhe station par train ki maloomat mil sakti hai?',
          },
          {
            word: 'picture / future',
            spokenAs: 'pik-char / fyoo-char',
            romanMeaning: 'Tasveer / Mustaqbil',
            sampleSentence: 'Work hard today for a bright future.',
            sampleRoman: 'Roshan mustaqbil ke liye aaj mehnat karein.',
          },
        ],
      },
    ],
  },
];

export const BOOK_MISTAKES_AND_GLUE_PAGES: BookPageData[] = [
  {
    pageNumber: 0,
    partName: 'Volume 6 · Complete Grammar & Sentence Mastery',
    partRoman: 'Hissa 6 · Is/Am/Are vs Do/Does/Did Aur Aam Galtiyan',
    chapterTitle: 'Is / Am / Are vs Do / Does / Did (Sabse Badi Galti)',
    chapterRomanTitle: 'Kab "I am" Lagana Hai Aur Kab "I do / V1"? Hamesha Ke Liye Clear',
    kind: 'grammar-lesson',
    introRoman:
      'Urdu/Hindi bolne wale sabse zyada yeh galti karte hain ke har jumle mein "is/am/are" ghusa dete hain (jaise "I am go" ❌). Neeche iska pakka formula samjhein!',
    grammarPoints: [
      {
        title: '1. Kaam Nahi Sirf Haalat/Pehchan Batani Ho → Is / Am / Are',
        romanExplanation:
          'Agar jumle mein koi kaam (action verb) nahi hai — sirf naam, haal, jagah, ya sifat (adjective) hai — to IS / AM / ARE lagayein. Lekin agar kaam hai aur woh rozana ki aadat hai, to IS/AM/ARE bilkul mat lagayein!',
        formula: 'Haalat: Subject + is/am/are + Noun/Adjective  |  Aadat: Subject + V1 (NO is/am/are)',
        examples: [
          {
            id: 'mist-is-1',
            english: 'I go to the market every evening. (NOT "I am go")',
            romanUrdu: 'Main har shaam bazaar jata hoon. (Rozana ka kaam → "am" nahi aayega)',
            formula: 'I + go (V1) + place + time',
            howBuilt: '"Go" ek action hai aur rozana ki aadat hai, is liye "I am go" galat hai, seedha "I go" sahi hai.',
            wordMeanings: [
              { word: 'every', meaning: 'Har' },
              { word: 'evening', meaning: 'Shaam' },
            ],
          },
          {
            id: 'mist-is-2',
            english: 'I am going to the market right now.',
            romanUrdu: 'Main abhi bazaar ja raha hoon. (Abhi ja raha → "am" + "ing" dono aayenge)',
            formula: 'I + am + going (V-ing) + right now',
            howBuilt: 'Jab "am/is/are" ke saath action lagana ho, to verb mein "-ing" lagna zaroori hai.',
            wordMeanings: [
              { word: 'going', meaning: 'Ja raha' },
              { word: 'right now', meaning: 'Isi waqt / Abhi' },
            ],
          },
          {
            id: 'mist-is-3',
            english: 'Do you like hot tea? (NOT "Are you like tea?")',
            romanUrdu: 'Kya aapko garam chai pasand hai? (Pasand karna = action/state verb → Do se sawal)',
            formula: 'Do + you + V1 + object?',
            howBuilt: 'Action/habit ka sawal hamesha "Do / Does / Did" se poochhein, "Are you" se nahi.',
            wordMeanings: [
              { word: 'like', meaning: 'Pasand karna' },
              { word: 'hot', meaning: 'Garam' },
            ],
          },
        ],
      },
      {
        title: '2. Past Mein Did + V1 (NOT Did + V2)',
        romanExplanation:
          'Jab "did" aa jaye to main verb wapas apni 1st form (V1) mein aa jata hai. "I didn’t went" ❌ hamesha galat hota hai — "I didn’t go" ✅ bilkul sahi hai!',
        formula: 'Subject + did not + V1  |  Did + Subject + V1?',
        examples: [
          {
            id: 'mist-did-1',
            english: 'I did not see him yesterday. (NOT "did not saw")',
            romanUrdu: 'Maine kal usay nahi dekha.',
            formula: 'Subject + did not + see (V1)',
            howBuilt: '"Did" pehle hi past bata deta hai, is liye "see" 1st form mein rahega.',
            wordMeanings: [
              { word: 'see', meaning: 'Dekhna' },
              { word: 'yesterday', meaning: 'Kal (guzra hua)' },
            ],
          },
        ],
      },
    ],
  },
  {
    pageNumber: 0,
    partName: 'Volume 6 · Complete Grammar & Sentence Mastery',
    partRoman: 'Hissa 6 · 16 Common Desi-English Mistakes Fixed',
    chapterTitle: 'Common Mistakes: Yeh Galtiyan Bolte Waqt Mat Karein',
    chapterRomanTitle: 'Rozana Boli Jane Wali Galtiyan Aur Unki Sahi English',
    kind: 'grammar-lesson',
    introRoman:
      'Bahut log English bolte hue seedha Urdu/Hindi ka tarjuma kar dete hain jisse sunne mein ajeeb lagta hai. Yahan un galtiyon ka pakka ilaaj hai.',
    grammarPoints: [
      {
        title: 'Aam Bol-Chaal Ki Sabse Zyada Hone Wali Galtiyan',
        romanExplanation:
          'Har jumle mein pehle sahi sentence diya hai aur bracket mein woh galti hai jo aapko chhodni hai.',
        formula: 'Natural English ✅ vs Literal Translation ❌',
        examples: [
          {
            id: 'desi-1',
            english: 'My name is Hamza, and I work in Lahore. (NOT "Myself Hamza")',
            romanUrdu: 'Mera naam Hamza hai aur main Lahore mein kaam karta hoon.',
            formula: 'My name is... / I am...',
            howBuilt: 'Apna taaruf kabhi "Myself + naam" se shuru na karein; hamesha "I am..." ya "My name is..." bolein.',
            wordMeanings: [
              { word: 'name', meaning: 'Naam' },
              { word: 'work', meaning: 'Kaam karna' },
            ],
          },
          {
            id: 'desi-2',
            english: 'I have two brothers and one sister. (NOT "I am having")',
            romanUrdu: 'Mere do bhai aur ek behan hain.',
            formula: 'Subject + have/has + noun',
            howBuilt: 'Rishton ya malkiyat (bhai, gaadi, ghar) ke liye "I am having" nahi balki "I have" kehte hain.',
            wordMeanings: [
              { word: 'have', meaning: 'Hona / Paas hona' },
              { word: 'brothers', meaning: 'Bhai' },
            ],
          },
          {
            id: 'desi-3',
            english: 'Let us discuss the new plan together. (NOT "discuss about")',
            romanUrdu: 'Chalein mil kar naye plan par baat karte hain.',
            formula: 'discuss + topic (NO "about")',
            howBuilt: '"Discuss" ke andar hi "ke baare mein baat karna" shamil hai, is liye "about" nahi lagta.',
            wordMeanings: [
              { word: 'discuss', meaning: 'Baat-cheet / Mashwara karna' },
              { word: 'together', meaning: 'Saath mil kar' },
            ],
          },
          {
            id: 'desi-4',
            english: 'When will you return from work? (NOT "return back")',
            romanUrdu: 'Aap kaam se wapas kab aayenge?',
            formula: 'return + from + place (NO "back")',
            howBuilt: '"Return" ka matlab hi "wapas aana" hai, to saath "back" lagana galti hai.',
            wordMeanings: [
              { word: 'return', meaning: 'Wapas aana' },
              { word: 'work', meaning: 'Kaam' },
            ],
          },
          {
            id: 'desi-5',
            english: 'He is my cousin. (NOT "cousin brother / cousin sister")',
            romanUrdu: 'Woh mera cousin (chachazad/mamuzaad bhai) hai.',
            formula: 'He/She is my cousin',
            howBuilt: 'Sirf "cousin" kaafi hai — "He" ya "She" se pata chal jata hai ke ladka hai ya ladki.',
            wordMeanings: [
              { word: 'cousin', meaning: 'Chacha/Mamu/Khala/Phupho ki aulad' },
            ],
          },
        ],
      },
    ],
  },
  {
    pageNumber: 0,
    partName: 'Volume 6 · Complete Grammar & Sentence Mastery',
    partRoman: 'Hissa 6 · 6 Spoken Power Formulas (Face-to-Face Fluency)',
    chapterTitle: '6 Spoken Power Formulas: Have to, Used to, Going to, Supposed to',
    chapterRomanTitle: 'Rozana Ki 70% Spoken English In 6 Chhote Formulas Par Chalti Hai',
    kind: 'grammar-lesson',
    introRoman:
      'Agar aap yeh 6 chhote formulas seekh lein, to face-to-face baat karte waqt aapko kabhi jumla banane mein sochna nahi padega.',
    grammarPoints: [
      {
        title: 'Must-Know Conversational Patterns',
        romanExplanation:
          'In 6 patterns ke baad hamesha verb ki pehli form (V1) lagti hai — is se aasaan koi rule nahi!',
        formula: 'Subject + [have to / used to / going to / want to / need to / supposed to] + V1',
        examples: [
          {
            id: 'glue-1',
            english: 'I have to leave early tomorrow morning.',
            romanUrdu: 'Mujhe kal subah jaldi nikalna hai / nikalna padega. (Majboori ya zaroori kaam)',
            formula: 'Subject + have to / has to + V1',
            howBuilt: '"Have to" matlab "karna hai / karna padta hai". Past ke liye "had to" (karna pada).',
            wordMeanings: [
              { word: 'have to', meaning: 'Karna hai / Zaroori hai' },
              { word: 'early', meaning: 'Jaldi' },
            ],
          },
          {
            id: 'glue-2',
            english: 'I used to play cricket with my friends every evening.',
            romanUrdu: 'Main pehle har shaam apne dostoon ke saath cricket khela karta tha.',
            formula: 'Subject + used to + V1',
            howBuilt: 'Purani aadat jo ab chhoot gayi ho usay batane ke liye "used to" lagate hain.',
            wordMeanings: [
              { word: 'used to', meaning: 'Kiya karta tha (purani aadat)' },
              { word: 'play', meaning: 'Khelna' },
            ],
          },
          {
            id: 'glue-3',
            english: 'We are going to visit our grandparents this Friday.',
            romanUrdu: 'Hum is Jummah ko apne dada-dadi se milne ja rahe hain (pakka irada).',
            formula: 'Subject + is/am/are + going to + V1',
            howBuilt: 'Aane wale waqt ka pakka plan batane ke liye "going to" sabse zyada bola jata hai.',
            wordMeanings: [
              { word: 'going to', meaning: 'Karne wale hain / Ja rahe hain' },
              { word: 'visit', meaning: 'Milne jana' },
            ],
          },
          {
            id: 'glue-4',
            english: 'You are supposed to reach the office by nine.',
            romanUrdu: 'Aapko nau baje tak office pahunchna chahiye / aap se yeh umeed hai.',
            formula: 'Subject + is/am/are + supposed to + V1',
            howBuilt: 'Jab koi rule, zimmedari ya waada batana ho to "supposed to" lagate hain.',
            wordMeanings: [
              { word: 'supposed to', meaning: 'Zimmedari / Niyam ke mutabiq karna chahiye' },
              { word: 'reach', meaning: 'Pahunchna' },
            ],
          },
        ],
      },
    ],
  },
];

export const BOOK_CHAPTER_ONE_START_PAGE: BookPageData = {
  pageNumber: 0,
  partName: 'Part 0 · Chapter 1 (Start Here)',
  partRoman: 'Hissa 0 · Spoken English Yahan Se Shuru Karein',
  chapterNumber: 1,
  chapterTitle: 'Spoken English Shuruat — Kahan Se Aur Kaise Seekhein?',
  chapterRomanTitle: 'Day 1 Foundation Rules: Zero Se Bolna Shuru Karne Ka Sahi Tareeqa',
  kind: 'grammar-lesson',
  introRoman:
    'Agar aap bilkul zero se English bolna, samajhna, padhna aur likhna chahte hain, to idhar-udhar bhatakne ke bajaye yahan se shuru karein. Pehle din in 4 golden rules ko samjhein, har jumla sun kar mic par khud bolein, aur phir agle pages par Phonics aur Silent Letters padhein.',
  grammarPoints: [
    {
      title: 'Rule 1: English Jumle Ka Asli Order (Urdu Se Bilkul Ulta)',
      romanExplanation:
        'Urdu mein kaam aakhir mein aata hai ("Main chai peeta hoon"), lekin English mein pehle Kaun (Subject) + phir Kaam (Verb) + phir Kya/Kahan (Object) aata hai. Yeh ek formula pakad lein to aadhi English wahin aa jati hai.',
      formula: 'Subject (Kaun) + Helping Word + Action (Kaam) + Object (Kya / Kahan)',
      examples: [
        {
          id: 'ch1-rule1-1',
          english: 'I drink tea every morning.',
          romanUrdu: 'Main roz subah chai peeta hoon.',
          formula: 'I (Main) + drink (peeta) + tea (chai) + every morning',
          howBuilt: 'Pehle I (kaun), phir drink (kaam), phir tea (kya) — bilkul seedha order.',
          wordMeanings: [
            { word: 'drink', meaning: 'Peena' },
            { word: 'morning', meaning: 'Subah' },
          ],
        },
        {
          id: 'ch1-rule1-2',
          english: 'I am learning English step by step.',
          romanUrdu: 'Main qadam ba qadam English seekh raha hoon.',
          formula: 'I + am + learning (V1+ing) + English',
          howBuilt: '"Am" lagane se pata chalta hai kaam abhi isi waqt chal raha hai.',
          wordMeanings: [
            { word: 'learning', meaning: 'Seekh raha' },
            { word: 'step', meaning: 'Qadam' },
          ],
        },
      ],
    },
    {
      title: 'Rule 2: 7 Jaadui Helping Words (Am, Is, Are, Was, Were, Will, Can)',
      romanExplanation:
        'Rozmarra ki 80% spoken English in 7 chhote lafzon par chalti hai: Abhi ke liye (am/is/are), Guzre kal ke liye (was/were), Aane wale kal ke liye (will), aur Taqat/Ijazat ke liye (can). Sawal banane ke liye bas inhein sabse aage le aayein!',
      formula: 'Jawab: You are ready.  -->  Sawal: Are you ready?',
      examples: [
        {
          id: 'ch1-rule2-1',
          english: 'Are you free right now?',
          romanUrdu: 'Kya aap abhi farigh hain?',
          formula: 'Are + Subject (you) + free + right now?',
          howBuilt: 'Seedha jumla tha "You are free". "Are" ko aage laate hi sawal ban gaya!',
          wordMeanings: [
            { word: 'free', meaning: 'Farigh / Khali' },
            { word: 'now', meaning: 'Abhi' },
          ],
        },
        {
          id: 'ch1-rule2-2',
          english: 'Can you speak a little slower, please?',
          romanUrdu: 'Kya aap thoda aahista bol sakte hain, meharbani se?',
          formula: 'Can + you + V1 (speak) + slower, please?',
          howBuilt: 'Jab kisi se madad ya aahista bolne ko kehna ho to "Can you..." sabse behtareen shuruat hai.',
          wordMeanings: [
            { word: 'can', meaning: 'Sakta / Sakte hain' },
            { word: 'please', meaning: 'Meharbani se' },
          ],
        },
      ],
    },
    {
      title: 'Rule 3: Day-1 Face-to-Face Starters (Aaj Se Hi Bolna Shuru Karein)',
      romanExplanation:
        'Bade jumlon ka intezaar mat karein! Aaj pehle din se in chhote polite sentences ko zabaan par chadha lein aur har sentence ke neeche "Khud Bolo / Likho" daba kar apni aawaz test karein.',
      formula: 'Polite Starter + Clear Point = Instant Confidence',
      examples: [
        {
          id: 'ch1-rule3-1',
          english: 'Excuse me, could you help me for a minute?',
          romanUrdu: 'Maaf kijiye, kya aap ek minute meri madad kar sakte hain?',
          formula: 'Excuse me + could you + help me',
          howBuilt: 'Ajnabi ya shopkeeper se baat shuru karne ka sabse shaista (polite) tareeqa.',
          wordMeanings: [
            { word: 'excuse', meaning: 'Maaf karna / Dhyan lena' },
            { word: 'help', meaning: 'Madad karna' },
          ],
        },
        {
          id: 'ch1-rule3-2',
          english: 'I did not understand that, please say it again.',
          romanUrdu: 'Mujhe woh samajh nahi aaya, meharbani se dobara kahein.',
          formula: 'I + did not + V1 (understand) + please say it again',
          howBuilt: '"Did not" ke baad hamesha verb ki pehli form (understand) lagti hai.',
          wordMeanings: [
            { word: 'understand', meaning: 'Samajhna' },
            { word: 'again', meaning: 'Dobara' },
          ],
        },
        {
          id: 'ch1-rule3-3',
          english: 'Give me one second, I am coming right now.',
          romanUrdu: 'Mujhe ek second dein, main abhi aa raha hoon.',
          formula: 'Give me + time + I am coming',
          howBuilt: 'Ghar ya office mein foran jawab dene ke liye sabse aam spoken jumla.',
          wordMeanings: [
            { word: 'give', meaning: 'Dena' },
            { word: 'coming', meaning: 'Aa raha' },
          ],
        },
      ],
    },
    {
      title: 'Rule 4: 1-Saal (365-Day) Daily Target Kaise Poora Karein?',
      romanExplanation:
        'Roz sirf 20 minute: (1) Aaj ke 5 naye lafz aur unke meaning yaad karein, (2) Aaj ke chapter ke 5 jumle sun kar Mic par 80%+ match ke saath bolein, (3) 1 conversation ya kahani oonchi aawaz mein padhein. Poora 1-Year Roadmap dekhne ke liye kitab ke End Page (1-Year Plan) par jayein!',
      formula: '20 Min/Day x 365 Days = 1,825 Words + Full Fluent English',
      examples: [
        {
          id: 'ch1-rule4-1',
          english: 'I practice English for twenty minutes every single day.',
          romanUrdu: 'Main har ek roz bees minute English ki mashq karta hoon.',
          formula: 'I + practice + English + for + time + every day',
          howBuilt: 'Rozana ki aadat batane ke liye simple present tense (I + V1) lagta hai.',
          wordMeanings: [
            { word: 'practice', meaning: 'Mashq karna' },
            { word: 'twenty', meaning: 'Bees' },
          ],
        },
      ],
    },
  ],
};

export const BOOK_STUDY_PLAN_END_PAGE: BookPageData = {
  pageNumber: 0,
  partName: 'Volume 12 · End Page (1-Year Roadmap)',
  partRoman: 'Aakhri Safha · 1 Saal Ka Rozana Target Aur Chapter Guide',
  chapterTitle: '365-Day Spoken English Master Plan & Chapter Advisor',
  chapterRomanTitle: 'Ek Saal Mein Poori English Seekhne Ka Rozana Target (Aaj Kya Yaad aur Padhna Hai)',
  kind: 'study-plan',
  introRoman:
    'Yeh safha aapka poora 1-saal (365 din) ka teacher roadmap hai. Yahan dekhein aaj Day # par aapko kaun sa chapter padhna hai, kaun se 5 naye lafz yaad karne hain, aur 12 mahinon mein poori English kaise mukammal hogi.',
};

