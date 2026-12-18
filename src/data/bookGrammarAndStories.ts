import type { BookPageData } from '../types/book';

export const BOOK_GRAMMAR_AND_STORIES_PAGES: BookPageData[] = [
  // 1. BEHAN (SISTER) CONVERSATION
  {
    pageNumber: 0,
    partName: 'Volume 5 · Family Conversations (Behan & Rishtedar)',
    partRoman: 'Hissa 5 · Behan (Sister) Aur Ghar Ki Baat-Cheet',
    chapterNumber: 21,
    chapterTitle: 'Behan (Sister) Ke Saath Mazedaar Guftagu',
    chapterRomanTitle: 'Shopping, Chai, Exam Aur Ghar Ke Kaam Par Baat',
    kind: 'conversation',
    conversationTitle: 'Full 9-Turn Conversation With Sister (Behan)',
    conversationScene:
      'Ghar mein behan ke saath chai, shopping aur aane wale function ki tayyari par halka-phulka aur sacha dialogue.',
    conversationLines: [
      {
        speaker: 'You',
        role: 'A',
        english: 'Hey, did you finish your assignment or are you still writing it?',
        romanUrdu: 'Arey, kya tumne apna assignment khatam kar liya ya abhi bhi likh rahi ho?',
        howBuilt: '"Still writing" = Abhi bhi likh rahi ho. "Writing" mein W silent hai.',
        wordMeanings: [
          { word: 'finish', meaning: 'Khatam karna' },
          { word: 'writing', meaning: 'Likhna', silentNote: 'W silent (raa-i-ting)' },
        ],
      },
      {
        speaker: 'Behan (Sister)',
        role: 'B',
        english: 'Almost done! I just have to check the last paragraph and fix two spelling mistakes.',
        romanUrdu: 'Takreeban ho gaya! Mujhe bas aakhri paragraph check karna hai aur do spelling ki galtiyan theek karni hain.',
        howBuilt: '"Almost done" = Taqreeban mukammal. "Have to" = Karna hai.',
        wordMeanings: [
          { word: 'almost', meaning: 'Taqreeban' },
          { word: 'mistakes', meaning: 'Galtiyan' },
        ],
      },
      {
        speaker: 'You',
        role: 'A',
        english: 'Nice! By the way, are we going to the market this evening for Eid shopping?',
        romanUrdu: 'Zabardast! Waise, kya hum aaj shaam Eid ki shopping ke liye bazaar ja rahe hain?',
        howBuilt: '"By the way" = Baat badalte hue "waise".',
        wordMeanings: [
          { word: 'by the way', meaning: 'Waise / Ek baat aur' },
          { word: 'evening', meaning: 'Shaam' },
        ],
      },
      {
        speaker: 'Behan (Sister)',
        role: 'B',
        english: 'Yes, please! Wait for me at five o’clock. I need to buy matching bangles and a scarf.',
        romanUrdu: 'Haan, zaroor! Paanch baje mera intezar karna. Mujhe matching choodiyan aur ek dupatta lena hai.',
        howBuilt: '"Wait for me" = Mera intezar karo ("for" lagana zaroori hai).',
        wordMeanings: [
          { word: 'bangles', meaning: 'Choodiyan' },
          { word: 'scarf', meaning: 'Dupatta / Scarf' },
        ],
      },
      {
        speaker: 'You',
        role: 'A',
        english: 'Alright, though promise me you will not take two hours in just one shop!',
        romanUrdu: 'Theek hai, lekin mujhse waada karo ke sirf ek hi dukaan mein do ghante nahi lagaogi!',
        howBuilt: 'Pyar se mazak mein shart rakhne ke liye "though promise me..." bolte hain. "Though" mein GH silent hai.',
        wordMeanings: [
          { word: 'promise', meaning: 'Waada karna' },
          { word: 'hours', meaning: 'Ghante', silentNote: 'H silent (aa-warz)' },
        ],
      },
      {
        speaker: 'Behan (Sister)',
        role: 'B',
        english: 'Haha, I promise! If you come quietly without complaining, I will treat you to ice cream.',
        romanUrdu: 'Haha, waada karti hoon! Agar tum bina shikayat kiye chup-chaap chaloge, to main tumhein ice cream khilaungi.',
        howBuilt: '"Treat you to..." = Apni taraf se khilana. "Without" = Ke baghair.',
        wordMeanings: [
          { word: 'complaining', meaning: 'Shikayat karna' },
          { word: 'treat', meaning: 'Dawat / Khilana' },
        ],
      },
      {
        speaker: 'You',
        role: 'A',
        english: 'Now that sounds like a fair deal! Which flavor should I pick later?',
        romanUrdu: 'Ab yeh ek munasib sauda lag raha hai! Baad mein kaun sa flavor loon?',
        howBuilt: '"That sounds like a fair deal" = Yeh barabar ki baat hui.',
        wordMeanings: [
          { word: 'fair deal', meaning: 'Achha sauda / Barabar baat' },
          { word: 'pick', meaning: 'Chunna / Lena' },
        ],
      },
      {
        speaker: 'Behan (Sister)',
        role: 'B',
        english: 'Pick whatever you like! Let me iron my clothes quickly before Ammi calls us.',
        romanUrdu: 'Jo pasand ho le lena! Ammi ke bulane se pehle mujhe jaldi se apne kapde istari karne do.',
        howBuilt: '"Whatever you like" = Jo tumhein pasand ho.',
        wordMeanings: [
          { word: 'whatever', meaning: 'Jo kuch bhi' },
          { word: 'iron', meaning: 'Istari karna', silentNote: 'R soft/silent in UK (aa-yan)' },
        ],
      },
    ],
  },

  // 2. RELATIVES / GUESTS & ELDERS CONVERSATION
  {
    pageNumber: 0,
    partName: 'Volume 5 · Family Conversations (Behan & Rishtedar)',
    partRoman: 'Hissa 5 · Rishtedaron Aur Mehmanon Se Baat',
    chapterNumber: 22,
    chapterTitle: 'Rishtedaron, Chacha Aur Uncle-Aunty Se Baat Karna',
    chapterRomanTitle: 'Shadi, Dawat Aur Ghar Aaye Mehmanon Se Respectful English',
    kind: 'conversation',
    conversationTitle: 'Welcoming Uncle & Aunty Visiting From Another City',
    conversationScene:
      'Doosre shehar se aaye hue chacha aur chachi se izzat, khush-akhlaqi aur confidence ke saath baat karna.',
    conversationLines: [
      {
        speaker: 'You',
        role: 'A',
        english: 'Assalamu Alaikum, Uncle and Aunty! Welcome to our home. How was your journey?',
        romanUrdu: 'Assalamu Alaikum, Uncle aur Aunty! Hamare ghar mein khush-aamdeed. Aapka safar kaisa raha?',
        howBuilt: 'Mehmanon ko receive karte waqt sabse pehla aur pyara sentence.',
        wordMeanings: [
          { word: 'welcome', meaning: 'Khush-aamdeed' },
          { word: 'journey', meaning: 'Safar' },
        ],
      },
      {
        speaker: 'Uncle',
        role: 'B',
        english: 'Walaikum Assalam! The journey was comfortable, though the highway traffic was quite heavy.',
        romanUrdu: 'Walaikum Assalam! Safar aaramdeh tha, halanki highway par traffic kaafi zyada tha.',
        howBuilt: '"Quite heavy" = Kaafi zyada / Bhaari.',
        wordMeanings: [
          { word: 'comfortable', meaning: 'Aaramdeh' },
          { word: 'traffic', meaning: 'Gaadiyon ka rush' },
        ],
      },
      {
        speaker: 'You',
        role: 'A',
        english: 'Please come inside and make yourselves comfortable. Let me carry your luggage upstairs.',
        romanUrdu: 'Meharbani karke andar aaiye aur aaram se baithiye. Mujhe aapka saman upar le jaane dein.',
        howBuilt: '"Make yourselves comfortable" = Apna hi ghar samjhein / Aaram se baithiye.',
        wordMeanings: [
          { word: 'luggage', meaning: 'Safar ka saman' },
          { word: 'upstairs', meaning: 'Upar wali manzil par' },
        ],
      },
      {
        speaker: 'Aunty',
        role: 'B',
        english: 'Bless you, beta. You have grown so tall and polite since we met last year!',
        romanUrdu: 'Khush raho, beta. Pichhle saal milne ke baad se tum kitne lambe aur tameezdar ho gaye ho!',
        howBuilt: '"Since we met last year" = Jab se hum pichhle saal mile the.',
        wordMeanings: [
          { word: 'bless you', meaning: 'Allah khush rakhe / Dua' },
          { word: 'polite', meaning: 'Tameezdar / Narm-mijaz' },
        ],
      },
      {
        speaker: 'You',
        role: 'A',
        english: 'That is very kind of you, Aunty. Would you like cold juice first or hot tea?',
        romanUrdu: 'Yeh aapki meharbani hai, Aunty. Kya aap pehle thanda juice lengi ya garam chai?',
        howBuilt: '"That is very kind of you" = Taareef ka sabse behtareen respectful jawab.',
        wordMeanings: [
          { word: 'kind of you', meaning: 'Aapki meharbani / Achha-pan' },
          { word: 'would you like', meaning: 'Kya aap pasand karengi' },
        ],
      },
      {
        speaker: 'Uncle',
        role: 'B',
        english: 'Just a glass of cold water right now, thank you. Where is your father?',
        romanUrdu: 'Abhi bas ek glass thanda paani, shukriya. Tumhare abbu kahan hain?',
        howBuilt: '"Right now" = Is waqt / Fauran.',
        wordMeanings: [
          { word: 'right now', meaning: 'Is waqt / Abhi' },
          { word: 'glass', meaning: 'Gilaas' },
        ],
      },
      {
        speaker: 'You',
        role: 'A',
        english: 'Abbu just stepped out to buy fresh fruit and will be back in ten minutes.',
        romanUrdu: 'Abbu abhi taaza phal lene bahar gaye hain aur das minute mein wapas aa jayenge.',
        howBuilt: '"Stepped out" = Thodi der ke liye bahar gaye hain.',
        wordMeanings: [
          { word: 'stepped out', meaning: 'Thodi der ke liye bahar jana' },
          { word: 'fresh', meaning: 'Taaza' },
        ],
      },
    ],
  },

  // 3. WORKPLACE / FREELANCING / CLIENT CALL
  {
    pageNumber: 0,
    partName: 'Volume 6 · Professional, Freelancing & Real-World English',
    partRoman: 'Hissa 6 · Freelancing, Client Aur Office Ki Baat',
    chapterNumber: 23,
    chapterTitle: 'Foreign Client Se Call Aur Kaam Ki Baat Karna',
    chapterRomanTitle: 'Deadline, Payment Aur Project Samajhne Ki English',
    kind: 'conversation',
    conversationTitle: 'Online Meeting With an International Client',
    conversationScene:
      'Agar aap online freelancing, remote job ya kisi foreign client se project par baat kar rahe hain to confidence se kaise bolein.',
    conversationLines: [
      {
        speaker: 'Client (Sarah)',
        role: 'B',
        english: 'Hi! Thanks for joining the call on time. Could you walk me through your plan?',
        romanUrdu: 'Hi! Waqt par call join karne ka shukriya. Kya aap mujhe apna plan samjha sakte hain?',
        howBuilt: '"Walk me through..." = Step-by-step samjhana. "Walk" mein L silent hai.',
        wordMeanings: [
          { word: 'walk through', meaning: 'Step-by-step samjhana', silentNote: 'L silent (wauk)' },
          { word: 'on time', meaning: 'Bilkul waqt par' },
        ],
      },
      {
        speaker: 'You',
        role: 'A',
        english: 'Sure, Sarah! First, I will design the layout and share a draft by Wednesday.',
        romanUrdu: 'Zaroor, Sarah! Pehle main layout design karunga aur Budh tak ek draft share kar dunga.',
        howBuilt: '"Wednesday" bolte waqt pehla D silent rakhein ("Wenz-day").',
        wordMeanings: [
          { word: 'design', meaning: 'Design / Naqsha banana', silentNote: 'G silent (di-zaa-in)' },
          { word: 'Wednesday', meaning: 'Budh ka din', silentNote: 'First D silent (wenz-day)' },
        ],
      },
      {
        speaker: 'Client (Sarah)',
        role: 'B',
        english: 'Wednesday works well for us. What happens if we need a few small changes?',
        romanUrdu: 'Budh hamare liye theek hai. Agar humein kuch chhoti tabdeeliyan chahiye hon to kya hoga?',
        howBuilt: '"Works well for us" = Hamare liye munasib hai.',
        wordMeanings: [
          { word: 'works well', meaning: 'Munasib hona / Theek rehna' },
          { word: 'changes', meaning: 'Tabdeeliyan' },
        ],
      },
      {
        speaker: 'You',
        role: 'A',
        english: 'No problem at all. Two rounds of revisions are already included in the budget.',
        romanUrdu: 'Bilkul koi masla nahi. Do martaba revisions pehle hi budget mein shamil hain.',
        howBuilt: '"Included in..." = Ke andar shamil hai.',
        wordMeanings: [
          { word: 'revisions', meaning: 'Dobara behtar banana / Badlao' },
          { word: 'included', meaning: 'Shamil kiya gaya' },
        ],
      },
      {
        speaker: 'Client (Sarah)',
        role: 'B',
        english: 'Great! Just confirm the total deadline and send over the invoice whenever ready.',
        romanUrdu: 'Bahut achha! Bas aakhri deadline confirm kar dein aur jab tayyar ho to invoice bhej dein.',
        howBuilt: '"Whenever ready" = Jab bhi tayyar ho.',
        wordMeanings: [
          { word: 'confirm', meaning: 'Pakka karna' },
          { word: 'invoice', meaning: 'Bill / Raseed' },
        ],
      },
      {
        speaker: 'You',
        role: 'A',
        english: 'I will deliver the complete project by Friday evening and email the details right after this call.',
        romanUrdu: 'Main Jummah shaam tak mukammal project de dunga aur is call ke fauran baad details email kar dunga.',
        howBuilt: '"Right after" = Fauran baad.',
        wordMeanings: [
          { word: 'deliver', meaning: 'Kaam pohanchana / Dena' },
          { word: 'right after', meaning: 'Fauran baad' },
        ],
      },
    ],
  },

  // 4. PREPOSITIONS MASTERY
  {
    pageNumber: 0,
    partName: 'Volume 6 · Complete Grammar & Sentence Mastery',
    partRoman: 'Hissa 6 · Prepositions (In, On, At, By, For, Since)',
    chapterNumber: 24,
    chapterTitle: 'Prepositions Mastery: In, On, At, For, Since & Between',
    chapterRomanTitle: 'Waqt Aur Jagah Batane Wale Chhote Par Zaroori Lafz',
    kind: 'grammar-lesson',
    introRoman:
      'Zyada-tar log English bolte waqt "in", "on", aur "at" mein galti karte hain. Neeche diye gaye seedhe formulas yaad kar lein to kabhi galti nahi hogi.',
    grammarPoints: [
      {
        title: '1. Time Rule: AT (Exact Waqt) · ON (Din/Tarikh) · IN (Mahina/Saal/Hissa)',
        romanExplanation:
          'Ghadi ke waqt ke liye AT, din ya date ke liye ON, aur mahine, saal ya subah/shaam ke liye IN lagayein.',
        formula: 'at 7 AM  |  on Monday / on 14th August  |  in July / in 2026 / in the morning',
        examples: [
          {
            id: 'prep-1',
            english: 'I wake up at six o’clock in the morning on weekdays.',
            romanUrdu: 'Main hafte ke dino mein subah chhah baje uthta hoon.',
            formula: 'at + exact time + in the morning + on + days',
            howBuilt: 'Ek hi sentence mein teeno prepositions dekh kar rule hamesha ke liye pakka ho jata hai.',
            wordMeanings: [
              { word: 'at', meaning: 'Par (exact waqt)' },
              { word: 'in the morning', meaning: 'Subah mein' },
              { word: 'on weekdays', meaning: 'Kaam ke dino mein' },
            ],
          },
          {
            id: 'prep-2',
            english: 'Our flight leaves on Friday night at half past nine.',
            romanUrdu: 'Hamari flight Jummah ki raat saadhe nau baje rawana hogi.',
            formula: 'on + day + at + time',
            howBuilt: 'Jummah (din) ke sath ON aur 9:30 ke sath AT laga.',
            wordMeanings: [
              { word: 'leaves', meaning: 'Nikalti / Rawana hoti hai' },
              { word: 'half past nine', meaning: 'Saadhe nau (9:30)' },
            ],
          },
        ],
      },
      {
        title: '2. For vs Since & Between vs Among',
        romanExplanation:
          'Muddat (2 ghante, 3 saal) ke liye FOR aur shuruati waqt (subah se, 2020 se) ke liye SINCE. Do logon ke beech BETWEEN, do se zyada ke beech AMONG.',
        formula: 'for 2 hours / since morning  |  between two / among friends',
        examples: [
          {
            id: 'prep-3',
            english: 'I have been waiting for my friend since three o’clock.',
            romanUrdu: 'Main teen baje se apne dost ka intezar kar raha hoon.',
            formula: 'have been + V-ing + since + starting time',
            howBuilt: 'Since 3 o’clock = 3 baje se ab tak. Agar "2 hours" hota to "for two hours" bolte.',
            wordMeanings: [
              { word: 'waiting', meaning: 'Intezar karna' },
              { word: 'since', meaning: 'Jab se (shuruati waqt)' },
            ],
          },
          {
            id: 'prep-4',
            english: 'Keep this secret between you and me, not among everyone.',
            romanUrdu: 'Yeh raaz tumhare aur mere beech rakho, sab ke darmiyan nahi.',
            formula: 'between (2 log) vs among (sab log)',
            howBuilt: 'Sirf 2 log hain is liye "between", poori bheed ke liye "among".',
            wordMeanings: [
              { word: 'secret', meaning: 'Raaz' },
              { word: 'among', meaning: 'Kai logon ke darmiyan' },
            ],
          },
        ],
      },
    ],
  },

  // 5. ARTICLES & CONDITIONALS
  {
    pageNumber: 0,
    partName: 'Volume 6 · Complete Grammar & Sentence Mastery',
    partRoman: 'Hissa 6 · A, An, The aur If-Conditionals',
    chapterNumber: 25,
    chapterTitle: 'Articles (A, An, The) Aur Conditionals (Agar... To...)',
    chapterRomanTitle: 'Shart Wale Jumle Aur Sahi Article Lagane Ka Tareeqa',
    kind: 'grammar-lesson',
    introRoman:
      'Har roz hum kehte hain "Agar barish hui to...", "Agar mere paas waqt hota to...". Inhein English mein Conditionals kehte hain.',
    grammarPoints: [
      {
        title: '1. A, An aur The Ka Asli Farq',
        romanExplanation:
          'Vowel SOUND (a, e, i, o, u ki aawaz) se pehle AN lagta hai — is liye "an hour" (H silent hai, aawaz "aa" se hai) aur "a university" (aawaz "yu" se hai) hota hai!',
        formula: 'an + vowel sound (an honest man) | a + consonant sound | the + khaas cheez',
        examples: [
          {
            id: 'art-1',
            english: 'He waited for an hour to meet the honest doctor.',
            romanUrdu: 'Usne us imaandar doctor se milne ke liye ek ghanta intezar kiya.',
            formula: 'an hour (H silent) + the honest doctor (khaas shakhs)',
            howBuilt: 'Hour aur honest dono mein H silent hai, is liye unki aawaz vowel se shuru hoti hai.',
            wordMeanings: [
              { word: 'hour', meaning: 'Ghanta', silentNote: 'H silent (aa-war)' },
              { word: 'honest', meaning: 'Imaandar', silentNote: 'H silent (aa-nest)' },
            ],
          },
        ],
      },
      {
        title: '2. First & Second Conditional (Real vs Dream Situations)',
        romanExplanation:
          'Asli mumkin baat ke liye: If + Present, will + Verb. Khayali/dream baat ke liye: If + Past, would + Verb.',
        formula: 'If + V1, will + V1 (Mumkin)  |  If + V2/were, would + V1 (Khayali)',
        examples: [
          {
            id: 'cond-1',
            english: 'If you practice every day, you will speak English fluently.',
            romanUrdu: 'Agar aap har roz mashq karenge, to aap rawani se English bolenge.',
            formula: 'If + Subject + V1, Subject + will + V1',
            howBuilt: 'Dono taraf future lagane ki galti na karein — "If" wale hisse mein sirf Present aata hai.',
            wordMeanings: [
              { word: 'practice', meaning: 'Mashq karna' },
              { word: 'fluently', meaning: 'Rawani / Baghair ruke' },
            ],
          },
          {
            id: 'cond-2',
            english: 'If I knew his phone number, I would call him right now.',
            romanUrdu: 'Agar mujhe uska phone number pata hota, to main abhi call kar leta.',
            formula: 'If + Subject + V2 (knew), Subject + would + V1',
            howBuilt: '"Knew" mein K silent hai. Abhi pata nahi hai is liye "would" laga.',
            wordMeanings: [
              { word: 'knew', meaning: 'Janta tha / Pata hota', silentNote: 'K silent (nyoo)' },
              { word: 'would', meaning: 'Karta / Kar deta', silentNote: 'L silent (wud)' },
            ],
          },
        ],
      },
    ],
  },

  // 6. ACTIVE/PASSIVE & DIRECT/INDIRECT + CAUSATIVES
  {
    pageNumber: 0,
    partName: 'Volume 6 · Complete Grammar & Sentence Mastery',
    partRoman: 'Hissa 6 · Passive Voice, Reported Speech & Causatives',
    chapterNumber: 26,
    chapterTitle: 'Passive Voice, Doosre Ki Baat Batana & Make/Let/Get',
    chapterRomanTitle: 'Advanced Grammar Aasaan Lafzon Mein',
    kind: 'grammar-lesson',
    introRoman:
      'Jab kaam karne wale se zyada kaam zaroori ho ("Chai ban gayi hai"), ya kisi aur ki baat aage batani ho ("Usne kaha ke..."), ya kisi se kaam karwana ho ("Maine baal katwaye"), tab yeh formulas kaam aate hain.',
    grammarPoints: [
      {
        title: '1. Passive Voice (Kaam Par Focus)',
        romanExplanation:
          'Active mein kaam karne wala aage hota hai ("Ammi ne chai banayi"). Passive mein cheez aage hoti hai ("Chai banayi gayi").',
        formula: 'Object + is/was/has been + Verb 3rd Form',
        examples: [
          {
            id: 'pas-1',
            english: 'English is spoken all over the world today.',
            romanUrdu: 'Aaj poori duniya mein English boli jati hai.',
            formula: 'Subject (English) + is + spoken (V3)',
            howBuilt: 'Kaun bolta hai yeh zaroori nahi, kya bola jata hai woh aham hai.',
            wordMeanings: [
              { word: 'spoken', meaning: 'Boli jati hai' },
              { word: 'all over', meaning: 'Har jagah / Poori' },
            ],
          },
          {
            id: 'pas-2',
            english: 'The broken window was fixed before sunset.',
            romanUrdu: 'Tooti hui khidki sooraj doobne se pehle theek kar di gayi thi.',
            formula: 'Object + was + V3 (fixed)',
            howBuilt: 'Maazi ka passive "was/were + V3" se banta hai.',
            wordMeanings: [
              { word: 'broken', meaning: 'Tooti hui' },
              { word: 'fixed', meaning: 'Theek kar di gayi' },
            ],
          },
        ],
      },
      {
        title: '2. Causatives: LET (Ijazat) · MAKE (Majboor/Hansana) · GET (Karwana)',
        romanExplanation:
          'Kisi ko karne dena = LET. Kisi se karwana = MAKE/GET. "Maine apna phone theek karwaya" = I got my phone repaired.',
        formula: 'let me go  |  made me laugh  |  got my hair cut',
        examples: [
          {
            id: 'cau-1',
            english: 'My friend’s funny story made everyone laugh out loud.',
            romanUrdu: 'Mere dost ki mazahiya kahani ne sab ko zor se hansa diya.',
            formula: 'Subject + made + person + V1',
            howBuilt: 'Laugh mein GH ki aawaz "F" hoti hai (laaf).',
            wordMeanings: [
              { word: 'made laugh', meaning: 'Hansa diya' },
              { word: 'everyone', meaning: 'Har ek / Sab' },
            ],
          },
          {
            id: 'cau-2',
            english: 'I got my motorcycle washed and serviced this morning.',
            romanUrdu: 'Maine aaj subah apni motorcycle dhulwayi aur service karwayi.',
            formula: 'Subject + got + thing + V3 (washed)',
            howBuilt: 'Khud nahi dhoya, kisi aur se karwaya = "got + cheez + 3rd form".',
            wordMeanings: [
              { word: 'washed', meaning: 'Dhulwaya' },
              { word: 'serviced', meaning: 'Service karwayi' },
            ],
          },
        ],
      },
    ],
  },

  // 7. MODALS & CONNECTORS
  {
    pageNumber: 0,
    partName: 'Volume 6 · Complete Grammar & Sentence Mastery',
    partRoman: 'Hissa 6 · Modals & Connectors',
    chapterNumber: 27,
    chapterTitle: 'Should, Could, Would, Must & Sentence Jodna',
    chapterRomanTitle: 'Mashwara, Ijazat, Zaroorat Aur Jumlon Ko Milane Wale Lafz',
    kind: 'grammar-lesson',
    introRoman:
      'English mein L silent wale teen sabse mashhoor lafz hain: Could, Should, Would. Inke saath hamesha Verb ki pehli form lagti hai.',
    grammarPoints: [
      {
        title: '1. Modal Verbs: Can / Could / Should / Must / Might',
        romanExplanation:
          'Can = Taaqat/Sakna, Could = Narm guzarish ya Maazi ki taaqat, Should = Chahiye (mashwara), Must = Lazmi, Might = Shayad.',
        formula: 'Subject + Modal + Verb 1st Form (Bina "to" ke)',
        examples: [
          {
            id: 'mod-1',
            english: 'You should listen carefully and never doubt your own ability.',
            romanUrdu: 'Aapko ghaur se sunna chahiye aur apni qabliyat par kabhi shaq nahi karna chahiye.',
            formula: 'should + listen (T silent) + doubt (B silent)',
            howBuilt: '"Should", "listen", aur "doubt" teeno mein silent letters hain!',
            wordMeanings: [
              { word: 'should', meaning: 'Chahiye', silentNote: 'L silent (shud)' },
              { word: 'listen', meaning: 'Sunna', silentNote: 'T silent (li-san)' },
              { word: 'doubt', meaning: 'Shaq', silentNote: 'B silent (daawt)' },
            ],
          },
          {
            id: 'mod-2',
            english: 'Could you help me carry these heavy boxes? I might drop them.',
            romanUrdu: 'Kya aap yeh bhaari dabbe uthane mein meri madad kar sakte hain? Shayad mujhse gir jayein.',
            formula: 'Could you + V1? | might + V1',
            howBuilt: 'Izzat se madad mangne ke liye "Can you" se zyada pyara "Could you" hai.',
            wordMeanings: [
              { word: 'could', meaning: 'Kya aap kar sakte hain', silentNote: 'L silent (kud)' },
              { word: 'might', meaning: 'Shayad', silentNote: 'GH silent (maa-it)' },
            ],
          },
        ],
      },
      {
        title: '2. Connectors: Although, However, Because, Therefore',
        romanExplanation:
          'Chhote-chhote jumlon ko jod kar lamba aur smart English bolne ke liye in lafzon ka istemal karein.',
        formula: 'Although (Halanki) | Because (Kyunki) | Therefore (Is liye) | However (Lekin)',
        examples: [
          {
            id: 'con-1',
            english: 'Although the weather was cold, we still walked through the quiet park.',
            romanUrdu: 'Halanki mausam thanda tha, phir bhi hum khamosh park se paidal guzre.',
            formula: 'Although + Reason, Main Sentence',
            howBuilt: '"Although", "walked", "through" mein silent letters par dhyan dein.',
            wordMeanings: [
              { word: 'although', meaning: 'Halanki / Bawajood', silentNote: 'GH silent' },
              { word: 'through', meaning: 'Ke andar se / Guzar kar', silentNote: 'GH silent (throo)' },
            ],
          },
        ],
      },
    ],
  },

  // 7B. CAN VS COULD: COMPLETE DETAILED MASTER GUIDE
  {
    pageNumber: 0,
    partName: 'Volume 6 · Complete Grammar & Sentence Mastery',
    partRoman: 'Hissa 6 · Can aur Could Ka Mukammal Istemaal',
    chapterNumber: 27,
    chapterTitle: 'Can vs Could: Mukammal Detail Aur Farq (6 Haalatein + Galtiyan)',
    chapterRomanTitle: 'Kab "Can" Bolein Aur Kab "Could" — Asaan Misalon Aur Quiz Ke Saath',
    kind: 'grammar-lesson',
    introRoman:
      'English bolte waqt log sabse zyada "Can" aur "Could" mein ulajhte hain. Asal rule bilkul seedha hai: Can = Abhi ki taaqat ya aam baat. Could = Guzre waqt ki baat (kar saka), ya abhi kisi se bade adab aur narmi se kuch kehna! Note: Dono ke baad hamesha Verb ki 1st form aati hai (kabhi "to" ya "-ing" nahi lagta).',
    grammarPoints: [
      {
        title: '1. Ability / Taaqat (Abhi: Can vs Guzre Waqt Mein: Could)',
        romanExplanation:
          'Agar aap abhi koi kaam kar sakte hain to "Can" lagayein. Agar bachpan mein ya guzre waqt mein kar sakte the (ya kar sake) to "Could" lagayein.',
        formula: 'Present: Subject + can + V1 | Past: Subject + could + V1',
        examples: [
          {
            id: 'cc-ab-1',
            english: 'I can drive a car and speak basic English now.',
            romanUrdu: 'Main ab gaadi chala sakta hoon aur aam English bol sakta hoon.',
            formula: 'I + can + drive (V1) ...',
            howBuilt: 'Abhi ki maujooda salahiyat dikhane ke liye "can" ke baad seedha Verb 1 ("drive") aaya.',
            wordMeanings: [
              { word: 'can', meaning: 'Kar sakta hoon (Present)' },
              { word: 'drive', meaning: 'Gaadi chalana (V1)' },
            ],
          },
          {
            id: 'cc-ab-2',
            english: 'When I was ten, I could swim across the river easily.',
            romanUrdu: 'Jab main das saal ka tha, main aasani se darya tair kar paar kar sakta tha.',
            formula: 'Past time + I + could + swim (V1)',
            howBuilt: '"When I was ten" purane waqt ki baat hai, is liye "can" ki jagah "could" lagaya gaya.',
            wordMeanings: [
              { word: 'could', meaning: 'Kar sakta tha (Past)', silentNote: 'L silent hai (kud)' },
              { word: 'swim', meaning: 'Tairna (V1)' },
            ],
          },
        ],
      },
      {
        title: '2. Madad Ya Guzarish (Dost: Can vs Adab / Office: Could)',
        romanExplanation:
          'Dono ka matlab "Kya aap kar sakte hain?" hota hai, lekin farq lehje ka hai. Dost/chhoton se "Can you..." chalta hai. Office, boss, anjaan shakhs ya bade log se baat ho to hamesha "Could you..." bolein — yeh zyada izzat aur tameez dikhata hai.',
        formula: 'Casual: Can you + V1? | Polite / Respectful: Could you please + V1?',
        examples: [
          {
            id: 'cc-req-1',
            english: 'Can you send me that photo on WhatsApp?',
            romanUrdu: 'Kya tum mujhe woh photo WhatsApp par bhej sakte ho? (Dost se)',
            formula: 'Can + you + send (V1) ...?',
            howBuilt: 'Dost ya ghar walon se seedha aur tez poochhne ke liye "Can you".',
            wordMeanings: [
              { word: 'Can you', meaning: 'Kya tum kar sakte ho' },
              { word: 'send', meaning: 'Bhejna' },
            ],
          },
          {
            id: 'cc-req-2',
            english: 'Could you please explain this form one more time?',
            romanUrdu: 'Kya aap meharbani karke yeh form ek baar aur samjha sakte hain? (Adab se)',
            formula: 'Could + you + please + explain (V1)?',
            howBuilt: 'Yahan "Could" past nahi hai — balki abhi ki guzarish ko naram aur izzatdar banane ke liye aaya hai!',
            wordMeanings: [
              { word: 'Could you', meaning: 'Kya aap (adab se)...', silentNote: 'L silent (kud)' },
              { word: 'explain', meaning: 'Samjhana' },
            ],
          },
        ],
      },
      {
        title: '3. Ijazat Lena (Permission) & Mumkin Baat (Possibility)',
        romanExplanation:
          'Ijazat lete waqt "Can I..." aam hai aur "Could I..." zyada polite hai. Isi tarah "It can..." aam haqeeqat batata hai, jabki "It could..." batata hai ke shayad aisa ho sakta hai (50% chance).',
        formula: 'Permission: Can I / Could I + V1? | Possibility: It could + V1',
        examples: [
          {
            id: 'cc-perm-1',
            english: 'Excuse me, could I leave ten minutes early today?',
            romanUrdu: 'Maaf kijiye, kya main aaj das minute jaldi ja sakta hoon?',
            formula: 'Could + I + leave (V1) ...?',
            howBuilt: 'Boss ya teacher se ijazat lene ke liye "Can I" se behtar aur pyara "Could I" hai.',
            wordMeanings: [
              { word: 'could I', meaning: 'Kya main (ijazat)', silentNote: 'L silent (kud)' },
              { word: 'leave', meaning: 'Jana / Chhutti lena' },
            ],
          },
          {
            id: 'cc-poss-1',
            english: 'Take an umbrella — it could rain later this evening.',
            romanUrdu: 'Chhatri le lein — aaj shaam ko shayad barish ho sakti hai.',
            formula: 'It + could + rain (V1)',
            howBuilt: 'Jab 100% pakka na ho (shayad ho jaye), tab "could" lagate hain.',
            wordMeanings: [
              { word: 'could rain', meaning: 'Shayad barish ho sakti hai' },
              { word: 'umbrella', meaning: 'Chhatri' },
            ],
          },
        ],
      },
      {
        title: '4. Negative ("Can\'t" vs "Couldn\'t") aur Desi Galtiyan Jinse Bachna Hai',
        romanExplanation:
          'Abhi nahi kar sakta = can\'t (cannot). Guzre waqt mein nahi kar saka = couldn\'t. Yaad rakhein: (1) Kabhi "I can able to" na bolein! (2) Kabhi "can to go" ya "he cans" na bolein!',
        formula: 'Present No: can\'t + V1 | Past No: couldn\'t + V1 (Kabhi "able to" saath mat lagayein)',
        examples: [
          {
            id: 'cc-neg-1',
            english: 'I cannot hear you right now, and I could not reach you yesterday either.',
            romanUrdu: 'Mujhe abhi aapki aawaz nahi aa rahi, aur kal bhi main aapse raabta nahi kar saka tha.',
            formula: 'cannot + hear (abhi) | could not + reach (kal)',
            howBuilt: 'Abhi ke liye "cannot / can\'t", aur kal (past) ke liye "could not / couldn\'t".',
            wordMeanings: [
              { word: 'cannot', meaning: 'Nahi sakta (Abhi)' },
              { word: 'could not', meaning: 'Nahi saka (Pehle / Kal)', silentNote: 'L silent (kud not)' },
            ],
          },
          {
            id: 'cc-fix-1',
            english: 'Wrong: He can to speak fast. -> Right: He can speak fast.',
            romanUrdu: 'Galat: "can to speak" ya "can able to". Sahih: "can speak" ya "is able to speak".',
            formula: 'Subject + can / could + V1 (Bina "to" aur bina "s/es")',
            howBuilt: '"Can" aur "Could" ke baad he/she ke saath bhi "s/es" ya "to" kabhi nahi lagta.',
            wordMeanings: [
              { word: 'can speak', meaning: 'Bol sakta hai (Sahi)' },
              { word: 'able to', meaning: 'Ke qabil (Bina "can" ke)' },
            ],
          },
        ],
      },
    ],
  },

  // 8. LONG STORY 3: BEHAN & THE EID SURPRISE
  {
    pageNumber: 0,
    partName: 'Volume 7 · Long English Reading Stories',
    partRoman: 'Hissa 7 · Lambi Kahaniyan (Reading & Vocabulary)',
    chapterNumber: 28,
    chapterTitle: 'Long Story 3: Behan Aur Eid Ka Chhupa Hua Tohfa',
    chapterRomanTitle: 'Chaaron Taraf Pyar Aur Ghar Ki Kahani — 4 Lambe Paragraphs',
    kind: 'reading-story',
    storyTitle: 'Zoya’s Secret Gift Before Eid',
    storySubtitle: 'Silent letters par nazar rakhein aur har paragraph ka Roman Urdu matlab samjhein.',
    storyParagraphs: [
      {
        id: 'eid-p1',
        english:
          'Two nights before Eid, the whole house was brightly lit and smelled of sweet cardamom and fresh tea. Ammi was busy in the kitchen, while my younger sister Zoya sat quietly in the corner, wrapping a small cardboard box with shiny golden paper. Whenever anyone walked past her room, she quickly hid the box behind her pillow and pretended to write in her notebook.',
        romanUrdu:
          'Eid se do raatein pehle, poora ghar roshni se chamak raha tha aur meethi ilaichi aur taaza chai ki khushboo aa rahi thi. Ammi kitchen mein masroof thin, jabki meri chhoti behan Zoya kone mein khamoshi se baithi ek chhote gatte ke dabbe ko chamakdar sunehre kagaz mein lapet rahi thi. Jab bhi koi uske kamre ke paas se guzarta, woh jaldi se dabba takiye ke peeche chhupa deti aur apni copy mein likhne ka bahana karti.',
        grammarTip: '"whole" (W silent), "wrapped/wrapping" (W silent), "walked" (L silent), "write" (W silent).',
        keyWords: [
          { word: 'whole', meaning: 'Poora', silentNote: 'W silent' },
          { word: 'wrapping', meaning: 'Lapetna', silentNote: 'W silent' },
          { word: 'walked', meaning: 'Chala / Guzra', silentNote: 'L silent' },
          { word: 'write', meaning: 'Likhna', silentNote: 'W silent' },
        ],
      },
      {
        id: 'eid-p2',
        english:
          'I thought she was hiding a broken toy or eating extra chocolates before dinner. On the morning of Eid, however, after Abbu and Bhai returned from the mosque, Zoya brought that golden box into the living room with a nervous smile. She first handed a small card to Abbu, whose glasses sat gently on the tip of his nose as he read her honest, heartfelt words.',
        romanUrdu:
          'Mujhe laga woh koi toota hua khilona chhupa rahi hai ya raat ke khane se pehle chhup kar chocolate kha rahi hai. Lekin Eid ki subah, jab Abbu aur Bhai masjid se wapas aaye, Zoya muskurate hue thodi ghabrahat ke saath woh sunehra dabba sitting room mein le aayi. Usne pehle Abbu ko ek chhota card diya, jinki ainak unki naak par tiki thi jab unhone uske sache aur dil se likhe lafz padhe.',
        grammarTip: '"thought" (GH silent), "brought" (GH silent), "honest" (H silent), "whose" (W silent).',
        keyWords: [
          { word: 'thought', meaning: 'Socha', silentNote: 'GH silent' },
          { word: 'brought', meaning: 'Laayi', silentNote: 'GH silent' },
          { word: 'honest', meaning: 'Sache / Imaandar', silentNote: 'H silent' },
        ],
      },
      {
        id: 'eid-p3',
        english:
          'Inside the box was a handmade key-chain shaped like a tiny book, along with a brand-new black leather wallet for Abbu. Zoya had saved her pocket money for eight whole months without telling a single soul. Her fingers trembled slightly because she wondered whether we would actually like such a simple gift, yet Abbu’s eyes immediately filled with proud tears.',
        romanUrdu:
          'Dabbe ke andar ek chhoti kitab ki shakl ka haath se bana key-chain tha, aur saath hi Abbu ke liye ek bilkul naya kaale chamde ka batwa tha. Zoya ne kisi ko bhi bataye baghair poore aath mahine tak apni jeb kharchi jama ki thi. Uski ungliyan halka sa kaamp rahi thin kyunki woh soch rahi thi ke kya humein itna saada tohfa pasand aayega, magar Abbu ki aankhon mein fauran fakhr ke aansu aa gaye.',
        grammarTip: '"eight" (GH silent), "slightly" (GH silent), "whether" (H silent).',
        keyWords: [
          { word: 'eight', meaning: 'Aath', silentNote: 'GH silent' },
          { word: 'pocket money', meaning: 'Jeb kharchi' },
          { word: 'proud', meaning: 'Fakhr' },
        ],
      },
      {
        id: 'eid-p4',
        english:
          'Abbu hugged her warmly and whispered, "You do not need expensive things to make your family happy; a thoughtful heart is worth more than gold." That morning taught all of us that love is shown through patience, quiet effort, and caring for the people right beside us. Every time I see that little key-chain on the shelf, I remember Zoya’s silent sacrifice.',
        romanUrdu:
          'Abbu ne use pyar se gale lagaya aur dheere se kaha, "Apne ghar walon ko khush karne ke liye mehngi cheezon ki zaroorat nahi hoti; ek sochne aur parwah karne wala dil sone se bhi zyada keemti hota hai." Us subah ne hum sab ko sikhaya ke mohabbat sabr, khamosh mehnat aur apne paas maujood logon ki parwah se zahir hoti hai. Jab bhi main shelf par woh chhota key-chain dekhta hoon, mujhe Zoya ki khamosh qurbani yaad aa jati hai.',
        grammarTip: '"whispered" (H soft), "thoughtful" (GH silent), "taught" (GH silent), "through" (GH silent).',
        keyWords: [
          { word: 'thoughtful', meaning: 'Parwah karne wala', silentNote: 'GH silent' },
          { word: 'taught', meaning: 'Sikhaya', silentNote: 'GH silent' },
          { word: 'through', meaning: 'Ke zariye', silentNote: 'GH silent' },
        ],
      },
    ],
  },

  // 9. LONG STORY 4: FIRST DAY AT THE OFFICE
  {
    pageNumber: 0,
    partName: 'Volume 7 · Long English Reading Stories',
    partRoman: 'Hissa 7 · Lambi Kahaniyan (Office Aur Kaam)',
    chapterNumber: 29,
    chapterTitle: 'Long Story 4: Office Ka Pehla Din Aur Confidence Ki Jeet',
    chapterRomanTitle: 'Ghabrahat Se Kamyabi Tak — 4 Lambe Paragraphs',
    kind: 'reading-story',
    storyTitle: 'Bilal’s First Morning at the New Office',
    storySubtitle: 'Real office English aur lambi reading practice.',
    storyParagraphs: [
      {
        id: 'off-p1',
        english:
          'Bilal woke up half an hour before his alarm rang on Monday morning. He had ironed his crisp white shirt the night before and polished his black shoes until they shone like glass. Still, his stomach felt slightly tight because it was his very first day at an international company where everyone spoke English during meetings.',
        romanUrdu:
          'Bilal Peer ki subah apna alarm bajne se aadha ghanta pehle hi jaag gaya. Usne ek raat pehle apni saaf safed kameez istari kar li thi aur apne kaale jooton ko itna chamkaya tha ke woh sheeshe ki tarah chamak rahe the. Phir bhi uske pet mein halka sa darr tha kyunki yeh ek international company mein uska bilkul pehla din tha jahan meetings mein har koi English bolta tha.',
        grammarTip: '"half" (L silent), "hour" (H silent), "night" (GH silent), "slightly" (GH silent).',
        keyWords: [
          { word: 'half', meaning: 'Aadha', silentNote: 'L silent' },
          { word: 'hour', meaning: 'Ghanta', silentNote: 'H silent' },
          { word: 'polished', meaning: 'Chamkaya / Polish kiya' },
        ],
      },
      {
        id: 'off-p2',
        english:
          'When he reached the third floor at nine o’clock sharp, a friendly colleague named Tariq welcomed him with a warm handshake and showed him his desk near the window. Within ten minutes, the manager knocked gently on the glass door and invited Bilal to join a short team briefing. Bilal took a deep breath, grabbed his notebook and pen, and walked calmly into the conference room.',
        romanUrdu:
          'Jab woh theek nau baje teesri manzil par pahuncha, to Tariq naam ke ek khush-mijaz colleague ne garamjoshi se haath mila kar uska istaqbal kiya aur khidki ke paas uski desk dikhayi. Das minute ke andar manager ne sheeshe ke darwaze par halka sa dastak diya aur Bilal ko ek chhoti team briefing mein bulaya. Bilal ne gehra saans liya, apni copy aur qalam uthaya aur sukoon se conference room mein chala gaya.',
        grammarTip: '"knocked" (K silent), "walked" (L silent), "calmly" (L silent).',
        keyWords: [
          { word: 'colleague', meaning: 'Saathi / Ham-pesha' },
          { word: 'knocked', meaning: 'Dastak di', silentNote: 'K silent' },
          { word: 'calmly', meaning: 'Sukoon se', silentNote: 'L silent' },
        ],
      },
      {
        id: 'off-p3',
        english:
          'At first, when the manager asked him to introduce himself, Bilal felt a sudden lump in his throat. Then he remembered his father’s golden advice: "Speak slowly, use simple words, and listen attentively." Looking straight at the team, Bilal smiled and said clearly, "Good morning, everyone. I am Bilal, I am excited to learn from all of you, and I promise to give my honest best every day."',
        romanUrdu:
          'Shuru mein jab manager ne usse apna taaruf karwane ko kaha, to Bilal ko achanak gala sookhta hua mehsoos hua. Phir use apne Abbu ki sunehri baat yaad aayi: "Aahista bolo, aasaan lafz istemal karo, aur ghaur se suno." Team ki taraf seedha dekhte hue Bilal muskuraya aur saaf bola, "Good morning, everyone. Main Bilal hoon, main aap sab se seekhne ke liye purjosh hoon, aur waada karta hoon ke roz imaandari se apna best dunga."',
        grammarTip: '"listen" (T silent), "straight" (GH silent), "honest" (H silent).',
        keyWords: [
          { word: 'introduce', meaning: 'Taaruf karwana' },
          { word: 'listen', meaning: 'Sunna', silentNote: 'T silent' },
          { word: 'straight', meaning: 'Seedha', silentNote: 'GH silent' },
        ],
      },
      {
        id: 'off-p4',
        english:
          'Everyone nodded warmly, and the tension in the room disappeared in seconds. By five o’clock in the evening, Bilal had already learned the software workflow, answered two client emails politely, and shared lunch with Tariq in the café downstairs. Walking back home under the golden evening sky, Bilal realized that fear only looks big until you take the very first step.',
        romanUrdu:
          'Sab ne khush ho kar sar hilaya, aur kamre ki sari ghabrahat kuch hi seconds mein gayab ho gayi. Shaam paanch baje tak Bilal ne software ka kaam seekh liya tha, do client emails ka tameez se jawab de diya tha, aur neeche cafe mein Tariq ke saath khana bhi kha liya tha. Shaam ke sunehre aasman ke neeche ghar wapas chalte hue Bilal ko ehsaas hua ke darr sirf tab tak bada lagta hai jab tak aap pehla qadam nahi uthate.',
        grammarTip: '"answered" (W silent), "walking" (L silent).',
        keyWords: [
          { word: 'disappeared', meaning: 'Gayab ho gaya' },
          { word: 'answered', meaning: 'Jawab diya', silentNote: 'W silent' },
          { word: 'realized', meaning: 'Ehsaas hua' },
        ],
      },
    ],
  },

  // 10. LONG STORY 5: THE HONEST SHOPKEEPER
  {
    pageNumber: 0,
    partName: 'Volume 7 · Long English Reading Stories',
    partRoman: 'Hissa 7 · Lambi Kahaniyan (Imaandari Ki Kahani)',
    chapterNumber: 30,
    chapterTitle: 'Long Story 5: Imaandar Dukaandar Aur Khoi Hui Ghadi',
    chapterRomanTitle: 'Akhlaq Aur Sachai Par Mabni Mukammal Kahani',
    kind: 'reading-story',
    storyTitle: 'The Lost Watch at the Corner Shop',
    storySubtitle: 'Har paragraph ko padh kar aur sun kar apni fluency badhayein.',
    storyParagraphs: [
      {
        id: 'shop-p1',
        english:
          'Haji Rasheed ran a small grocery store at the corner of Gulberg Street for nearly thirty years. Every neighbor knew his gentle smile and trusted his scales, because he never added a single extra gram of paper to cheat anyone. Even on rainy mornings when the whole street turned muddy, Haji Rasheed opened his wooden shutters at seven o’clock so early workers could buy fresh bread and milk.',
        romanUrdu:
          'Haji Rasheed taqreeban tees saal se Gulberg Street ke kone par ek chhoti kiryana dukaan chalate the. Har padosi unki narm muskurahat ko janta tha aur unke tarazu par bharosa karta tha, kyunki woh kisi ko dhoka dene ke liye kabhi kagaz ka ek gram bhi zyada wazan nahi tolte the. Barish wali subah mein bhi jab poori gali kichad se bhar jati thi, Haji Rasheed saat baje apne lakdi ke shutter khol dete taaki subah ke mazdoor taaza double-roti aur doodh le sakein.',
        grammarTip: '"neighbor" (GH silent), "knew" (K silent), "whole" (W silent).',
        keyWords: [
          { word: 'neighbor', meaning: 'Padosi', silentNote: 'GH silent' },
          { word: 'knew', meaning: 'Janta tha', silentNote: 'K silent' },
          { word: 'trusted', meaning: 'Bharosa karta tha' },
        ],
      },
      {
        id: 'shop-p2',
        english:
          'One Thursday afternoon, a young traveler stopped by in a hurry to buy bottled water and ask for directions to the railway station. After paying for the bottle, the young man rushed out without noticing that his silver wristwatch had slipped from his loose strap and fallen right beside the flour sacks. Twenty minutes later, while sweeping behind the counter, Haji Rasheed spotted the watch shining in the dust.',
        romanUrdu:
          'Ek Jumerat ki dopahar, ek jawan musafir jaldi mein paani ki botal kharidne aur railway station ka rasta poochhne ke liye ruka. Botal ke paise dene ke baad, woh jawan baghair mehsoos kiye tez nikal gaya ke uski chandi ki haath ki ghadi dheele patte se phisal kar aate ke boron ke bilkul paas gir gayi thi. Bees minute baad, counter ke peeche jhadu lagate waqt Haji Rasheed ne dhool mein chamakti hui ghadi dekh li.',
        grammarTip: '"wristwatch" (W aur T silent), "hours" (H silent).',
        keyWords: [
          { word: 'wristwatch', meaning: 'Haath ki ghadi', silentNote: 'W & T silent' },
          { word: 'sweeping', meaning: 'Jhadu lagana' },
          { word: 'spotted', meaning: 'Dekh liya / Pehchan liya' },
        ],
      },
      {
        id: 'shop-p3',
        english:
          'Although closing time was approaching and his knees ached badly, Haji Rasheed locked his shop, picked up his umbrella, and walked straight toward the railway station. When he reached the crowded platform, he searched patiently among dozens of passengers until he recognized the young traveler sitting worriedly on a wooden bench. The young man gasped in disbelief when the old shopkeeper returned the watch, explaining it had been his late grandfather’s last gift.',
        romanUrdu:
          'Halanki dukaan band karne ka waqt qareeb tha aur unke ghutnon mein sakht dard ho raha tha, Haji Rasheed ne apni dukaan ko taala lagaya, chhatri uthayi aur seedhe railway station ki taraf chal pade. Jab woh bheed bhare platform par pahunche, to unhone darjanon musafiron mein sabr se talash kiya jab tak unhone pareshan baithe us jawan musafir ko pehchan nahi liya. Jawan hairat se reh gaya jab buzurg dukaandar ne ghadi wapas ki aur bataya ke woh uske marhoom dada ka aakhri tohfa thi.',
        grammarTip: '"knees" (K silent), "straight" (GH silent), "walked" (L silent).',
        keyWords: [
          { word: 'knees', meaning: 'Ghutne', silentNote: 'K silent' },
          { word: 'disbelief', meaning: 'Yaqeen na aana / Hairat' },
          { word: 'patiently', meaning: 'Sabr se' },
        ],
      },
    ],
  },

  // 11. LONG STORY 6: NIGHT TRAIN JOURNEY
  {
    pageNumber: 0,
    partName: 'Volume 7 · Long English Reading Stories',
    partRoman: 'Hissa 7 · Lambi Kahaniyan (Safar Aur Dosti)',
    chapterNumber: 31,
    chapterTitle: 'Long Story 6: Raat Ki Train Ka Safar Aur Naya Dost',
    chapterRomanTitle: 'Safar Ki Kahani — Travel Vocabulary & Conversation',
    kind: 'reading-story',
    storyTitle: 'A Night Train Across the Plains',
    storySubtitle: 'Train, window seat aur naye logon se dosti ki kahani.',
    storyParagraphs: [
      {
        id: 'trn-p1',
        english:
          'The green express train whistled loudly as it pulled away from Lahore station into the cool autumn night. Omar sat beside the window with a thermos of hot tea and a small bag of roasted almonds. Across from him sat an elderly university professor reading a thick history book under the dim yellow reading lamp.',
        romanUrdu:
          'Sabz express train ne tez seeti bajayi jab woh Lahore station se khizan ki thandi raat mein rawana hui. Omar khidki ke paas garam chai ke thermos aur bhune hue badamon ki chhoti thaili ke saath baitha tha. Uske samne ek buzurg university professor halki peeli reading light ke neeche tareekh ki ek moti kitab padh rahe the.',
        grammarTip: '"whistled" (T silent), "autumn" (N silent), "almonds" (L silent).',
        keyWords: [
          { word: 'whistled', meaning: 'Seeti bajayi', silentNote: 'T silent' },
          { word: 'autumn', meaning: 'Khizan ka mausam', silentNote: 'N silent' },
          { word: 'almonds', meaning: 'Badam', silentNote: 'L silent' },
        ],
      },
      {
        id: 'trn-p2',
        english:
          'Halfway through the journey, the professor closed his book and noticed Omar struggling to understand an English newspaper article. Kindly, he offered to explain two difficult idioms and showed Omar how breaking long sentences into smaller pieces makes reading effortless. Before midnight, the two strangers had shared tea, swapped travel stories, and turned a long boring ride into an unforgettable classroom on wheels.',
        romanUrdu:
          'Aadhe safar mein professor ne apni kitab band ki aur dekha ke Omar ek English akhbar ka article samajhne mein mushkil mehsoos kar raha hai. Meharbani se unhone do mushkil muhaware samjhaane ki peshkash ki aur Omar ko dikhaya ke lambe jumlon ko chhote hisson mein todne se padhna kitna aasaan ho jata hai. Aadhi raat se pehle hi un dono ajnabiyon ne chai share ki, safar ki kahaniyan sunayin aur ek lambe boring safar ko pahiye par chalne wale ek yaadgar classroom mein badal diya.',
        grammarTip: '"halfway" (L silent), "through" (GH silent), "midnight" (GH silent).',
        keyWords: [
          { word: 'struggling', meaning: 'Koshish / Mushkil mein hona' },
          { word: 'effortless', meaning: 'Bilkul aasaan' },
          { word: 'unforgettable', meaning: 'Na bhoolne wala' },
        ],
      },
    ],
  },
];
