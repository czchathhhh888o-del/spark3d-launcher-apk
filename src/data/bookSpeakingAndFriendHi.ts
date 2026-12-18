import type { BookPageData } from '../types/book';

export const BOOK_SPEAKING_AND_FRIEND_HI_PAGES: BookPageData[] = [
  {
    pageNumber: 0,
    partName: 'Part 1 · English Kaise Bolein & Fast Speaking',
    partRoman: 'Hissa 1 · Bina Dare Aur Tezi Se English Bolne Ka Asli Tareeqa',
    chapterNumber: 2,
    chapterTitle: 'English Kaise Bolni Hai? (Bina Soche Aur Bina Dare)',
    chapterRomanTitle: 'Grammar Ke Chakkar Chhodein — 5 Aasaan Qadmon Mein Bolna Shuru Karein',
    kind: 'grammar-lesson',
    introRoman:
      'Ziada tar log English isliye nahi bol paate kyunki woh pehle dimaag mein Urdu se English translate karte hain. Asal mein fluent bolne ke liye aapko bade rules nahi, bas 5 ready-made bolne wale blocks chahiye hote hain.',
    grammarPoints: [
      {
        title: '1. Word-by-Word Translate Mat Karein — Ready Blocks Bolein',
        romanExplanation:
          'Jab bhi bolna ho, poora jumla sochne ke bajaye sirf shuruat ka ek ready block zabaan par layein: "I want to...", "I need to...", "Can you...", "I am going to...", "Let me...". Iske baad bas ek seedha kaam (V1) lagayein aur jumla tayyar!',
        formula: '[Ready Starter Block] + [Simple Verb V1] + [Baat]',
        examples: [
          {
            id: 'spk-1',
            english: 'I want to talk to you for two minutes.',
            romanUrdu: 'Main aapse do minute baat karna chahta hoon.',
            formula: 'I want to + talk (V1) + to you',
            howBuilt: '"I want to" (Main chahta hoon) dimaag mein pakka kar lein — uske baad koi bhi kaam lagayein: eat, sleep, ask, go.',
            wordMeanings: [
              { word: 'want to', meaning: 'Chahta hoon' },
              { word: 'talk', meaning: 'Baat karna', silentNote: 'L silent (taak)' },
              { word: 'minutes', meaning: 'Minute' },
            ],
          },
          {
            id: 'spk-2',
            english: 'I need to reach home before eight.',
            romanUrdu: 'Mujhe aath baje se pehle ghar pahunchna zaroori hai.',
            formula: 'I need to + reach (V1) + home before eight',
            howBuilt: 'Jab koi kaam zaroori ho to "I need to..." bolein. "Eight" mein GH bilkul silent hota hai!',
            wordMeanings: [
              { word: 'need to', meaning: 'Zaroori hai' },
              { word: 'reach', meaning: 'Pahunchna' },
              { word: 'eight', meaning: 'Aath (8)', silentNote: 'GH silent (eyt)' },
            ],
          },
          {
            id: 'spk-3',
            english: 'Let me check my phone and tell you.',
            romanUrdu: 'Mujhe apna phone check karne dein phir aapko batata hoon.',
            formula: 'Let me + V1 (check) + and tell you',
            howBuilt: 'Jab aapko thoda waqt chahiye ho ya koi kaam khud karna ho, to "Let me..." sabse natural shuruat hai.',
            wordMeanings: [
              { word: 'Let me', meaning: 'Mujhe karne do' },
              { word: 'check', meaning: 'Dekhna / Check karna' },
              { word: 'tell', meaning: 'Batana' },
            ],
          },
        ],
      },
      {
        title: '2. Jab Dimag Ruk Jaye — Time Lene Ke Smart Filler Words',
        romanExplanation:
          'Agar baat karte waqt agla lafz yaad na aaye to bilkul chup (freeze) mat hon! Native speakers bhi sochne ke liye yeh 3 chhote alfaaz bolte hain: "Actually...", "You know...", "Let me think..."',
        formula: 'Filler ("Actually / Let me think...") + Aasaan Baat = Zero Ghabrahat',
        examples: [
          {
            id: 'spk-4',
            english: 'Actually, I am a little busy right now. Can we talk later?',
            romanUrdu: 'Asal mein, main abhi thoda masroof hoon. Kya hum baad mein baat kar sakte hain?',
            formula: 'Actually + I am busy + Can we talk later?',
            howBuilt: '"Actually" bolne se aapko sochne ke liye 1-2 second mil jate hain aur English bahut polished lagti hai.',
            wordMeanings: [
              { word: 'Actually', meaning: 'Asal mein / Haqeeqat mein' },
              { word: 'busy', meaning: 'Masroof' },
              { word: 'later', meaning: 'Baad mein' },
            ],
          },
          {
            id: 'spk-5',
            english: 'To be honest, I prefer simple food at home.',
            romanUrdu: 'Sach kahun to mujhe ghar ka saada khana zyada pasand hai.',
            formula: 'To be honest + I prefer + simple food',
            howBuilt: 'Apni raye (opinion) shuru karne ke liye "To be honest" (honest mein H silent!) lajawab starter hai.',
            wordMeanings: [
              { word: 'honest', meaning: 'Imaandar / Sach', silentNote: 'H silent (aa-nest)' },
              { word: 'prefer', meaning: 'Zyada pasand karna' },
              { word: 'simple', meaning: 'Saada' },
            ],
          },
        ],
      },
    ],
  },
  {
    pageNumber: 0,
    partName: 'Part 1 · English Kaise Bolein & Fast Speaking',
    partRoman: 'Hissa 1 · Fast & Natural English Kaise Bolein (Linking & Contractions)',
    chapterNumber: 3,
    chapterTitle: 'Fast English Kaise Bolein? (Real Native Speed Secrets)',
    chapterRomanTitle: 'Slow Se Fast Bolne Ke 12 Linking Rules: Gonna, Wanna, Lemme, Gimme',
    kind: 'grammar-lesson',
    introRoman:
      'Kitabi English mein log ek-ek lafz tod kar bolte hain ("I am going to tell you"), lekin asli zindagi aur movies mein log lafzon ko jod kar FAST bolte hain ("I\'m gonna tell ya"). Pehle upar 0.75x Slow par sun kar samjhein, phir 1x Normal par tez bolne ki mashq karein!',
    grammarPoints: [
      {
        title: '1. Fast Bolne Ke 6 Golden Shortcuts (Bol-Chaal Mein Sab Yahi Bolte Hain)',
        romanExplanation:
          'Likhne mein poora lafz likhein ("going to", "want to"), lekin BOLTE waqt inhein mila kar chhota aur tez kar dein. Is se aapki zabaan atakti nahi aur aap samne wale ki fast English bhi samajh jate hain.',
        formula: 'going to → gonna  |  want to → wanna  |  got to → gotta  |  let me → lemme  |  give me → gimme',
        examples: [
          {
            id: 'fast-1',
            english: 'I am going to call you tonight. (Fast: I\'m gonna call ya tonight)',
            romanUrdu: 'Main aaj raat tumhein phone karne wala hoon.',
            formula: 'going to = gonna ("ga-na")  |  you = ya',
            howBuilt: 'Tez bolte waqt "going to" ko alag-alag nahi balki "gonna" bolte hain. "Tonight" mein GH silent hai!',
            wordMeanings: [
              { word: 'gonna', meaning: 'Going to ka tez bolne wala roop' },
              { word: 'tonight', meaning: 'Aaj raat', silentNote: 'GH silent (tu-naa-it)' },
            ],
          },
          {
            id: 'fast-2',
            english: 'Do you want to grab some tea? (Fast: D\'you wanna grab some tea?)',
            romanUrdu: 'Kya tum thodi chai peena chahte ho?',
            formula: 'want to = wanna ("wa-na")  |  Do you = D\'ya',
            howBuilt: '"Do you want to" bolne mein 4 jhatke lagte hain; fast bolne ke liye bolein "D\'you wanna...?"',
            wordMeanings: [
              { word: 'wanna', meaning: 'Want to ka fast roop (chahna)' },
              { word: 'grab', meaning: 'Jaldi se le lena / peena' },
            ],
          },
          {
            id: 'fast-3',
            english: 'I have got to go now, see you! (Fast: I gotta go now, see ya!)',
            romanUrdu: 'Mujhe ab jana hoga, phir milte hain!',
            formula: 'have got to = gotta ("ga-ta")',
            howBuilt: 'Jaldi nikalte waqt har native speaker "I gotta go!" ya "I gotta run!" bolta hai.',
            wordMeanings: [
              { word: 'gotta', meaning: 'Zaroori jana/karna hai' },
              { word: 'see you', meaning: 'Phir milte hain' },
            ],
          },
          {
            id: 'fast-4',
            english: 'Give me a second, let me check. (Fast: Gimme a sec, lemme check)',
            romanUrdu: 'Ek second do, mujhe check karne do.',
            formula: 'Give me = Gimme  |  Let me = Lemme',
            howBuilt: 'Bolne mein "Give me" ko "Gimme" aur "Let me" ko "Lemme" bolne se speed double ho jati hai.',
            wordMeanings: [
              { word: 'gimme', meaning: 'Mujhe do (give me)' },
              { word: 'lemme', meaning: 'Mujhe karne do (let me)' },
            ],
          },
        ],
      },
      {
        title: '2. Word Linking Trick: Lafzon Ko Aapas Mein Kaise Jodein?',
        romanExplanation:
          'Fast English ka raaz yeh hai ke jab ek lafz Consonant par khatam ho (jaise turn, what, not) aur agla Vowel se shuru ho (it, is, at), to unhein jod kar ek saath padhein: "Turn it off" → "Tur-ni-toff", "What is up?" → "What-sup?", "Not at all" → "No-ta-tall".',
        formula: 'Consonant Ending + Vowel Start = Ek Saath Mila Kar Bolein',
        examples: [
          {
            id: 'fast-5',
            english: 'What are you doing right now? (Fast: Whatcha doing right now?)',
            romanUrdu: 'Tum abhi kya kar rahe ho?',
            formula: 'What are you = Whatcha ("wa-cha")',
            howBuilt: 'Fast conversation mein "What are you" mil kar "Whatcha" aur "Did you" mil kar "Didja" ban jata hai.',
            wordMeanings: [
              { word: 'whatcha', meaning: 'What are you (kya kar rahe ho)' },
              { word: 'doing', meaning: 'Kar rahe' },
            ],
          },
          {
            id: 'fast-6',
            english: 'I do not know what happened. (Fast: I dunno what happened)',
            romanUrdu: 'Mujhe nahi pata kya hua.',
            formula: 'do not know = dunno ("da-no")',
            howBuilt: 'Dostoon ke saath baat karte waqt "I don\'t know" ki jagah "I dunno" sabse tez aur natural hai. Know mein K silent!',
            wordMeanings: [
              { word: 'dunno', meaning: 'Don\'t know ka tez roop' },
              { word: 'happened', meaning: 'Hua / Waqea hua' },
            ],
          },
        ],
      },
    ],
  },
  {
    pageNumber: 0,
    partName: 'Part 1 · Kab Kya Bolna Hai?',
    partRoman: 'Hissa 1 · Har Mauqe Aur Waqt Ke Exact Jawab',
    chapterNumber: 4,
    chapterTitle: 'Kab Kya Bolna Hai? (Morning, Night, Thanks, Sorry, Phone & Guest)',
    chapterRomanTitle: 'Kisi Bhi Situation Mein Foran Sahi English Bolne Ki Mukammal Guide',
    kind: 'qa-pairs',
    introRoman:
      'Bahut baar log galti se raat ko milte hi "Good night" bol dete hain (jabke milte waqt "Good evening" aur rukhsat hote waqt "Good night" bolte hain!), ya "Thank you" ke jawab mein chup reh jate hain. Yahan har situation ka exact jawab hai!',
    qaPairs: [
      {
        id: 'when-1',
        situation: 'Subah, Dopahar, Shaam aur Raat — Kab Kya Bolein?',
        questionEnglish: 'Good evening! How has your day been?',
        questionRoman: 'Shaam/Raat ko milte waqt "Good evening" bolein ("Good night" sirf sone ya alvida ke waqt!).',
        questionFormula: '5am–12pm: Good morning | 12pm–5pm: Good afternoon | 5pm+: Good evening | Bye at night: Good night',
        questionWords: [
          { word: 'evening', meaning: 'Shaam / Raat ki mulaqat' },
          { word: 'night', meaning: 'Sote ya alvida kehte waqt', silentNote: 'GH silent (naa-it)' },
        ],
        replies: [
          {
            tone: 'Simple',
            english: 'Good evening! My day was good, thank you.',
            romanUrdu: 'Aadaab / Salam! Mera din achha tha, shukriya.',
            howBuilt: 'Shaam 5 baje ke baad raat 11 baje bhi kisi se milein to pehle "Good evening" hi bolein.',
            wordMeanings: [
              { word: 'day', meaning: 'Din' },
              { word: 'thank you', meaning: 'Shukriya' },
            ],
          },
          {
            tone: 'Polite',
            english: 'Good evening, sir! It has been a productive day. How about yours?',
            romanUrdu: 'Good evening sir! Aaj ka din bahut kaam ka raha. Aapka kaisa guzra?',
            howBuilt: 'Izzat se wapas saamne wale ka haal poochne ke liye "How about yours?" lagayein.',
            wordMeanings: [
              { word: 'productive', meaning: 'Kaamyab / Kaam se bhara' },
              { word: 'yours', meaning: 'Aapka' },
            ],
          },
          {
            tone: 'Friends',
            english: 'Evening bro! Pretty solid day so far. You good?',
            romanUrdu: 'Shaam bakhair bhai! Din ab tak zabardast raha. Tum theek ho?',
            howBuilt: 'Dost ke saath "Pretty solid" matlab "bahut achha" aur "You good?" matlab "sab theek?"',
            wordMeanings: [
              { word: 'so far', meaning: 'Ab tak' },
              { word: 'solid', meaning: 'Zabardast / Mazboot' },
            ],
          },
        ],
      },
      {
        id: 'when-2',
        situation: 'Jab Koi Aapko "Thank You" Bole — Kya Jawab Dein?',
        questionEnglish: 'Thank you so much for your help!',
        questionRoman: 'Aapki madad ke liye bahut bahut shukriya!',
        questionFormula: 'Reply Options: You are welcome / No problem / Anytime / My pleasure',
        questionWords: [
          { word: 'help', meaning: 'Madad' },
          { word: 'so much', meaning: 'Bahut zyada' },
        ],
        replies: [
          {
            tone: 'Simple',
            english: 'You are welcome! Happy to help.',
            romanUrdu: 'Koi baat nahi! Madad karke khushi hui.',
            howBuilt: 'Sabse aasaan aur har jagah chalne wala jawab: "You\'re welcome".',
            wordMeanings: [{ word: 'welcome', meaning: 'Khush-aamdeed / Koi baat nahi' }],
          },
          {
            tone: 'Polite',
            english: 'It is my pleasure. Please let me know anytime you need help.',
            romanUrdu: 'Yeh mere liye khushi ki baat hai. Jab bhi zaroorat ho zaroor batayein.',
            howBuilt: 'Bado, boss ya mehman ke saamne "My pleasure" bahut shaista lagta hai.',
            wordMeanings: [{ word: 'pleasure', meaning: 'Khushi / Dil se' }],
          },
          {
            tone: 'Friends',
            english: 'No worries at all, bro! Anytime!',
            romanUrdu: 'Bilkul koi masla nahi bhai! Hamesha hazir hoon!',
            howBuilt: 'Dost ko "Anytime!" kehne ka matlab hai "Jab chaho bol dena, main hoon na."',
            wordMeanings: [
              { word: 'No worries', meaning: 'Koi chinta nahi' },
              { word: 'Anytime', meaning: 'Jab chahein / Har waqt' },
            ],
          },
        ],
      },
      {
        id: 'when-3',
        situation: 'Jab Koi "Sorry" Bole Ya Galti Ho Jaye',
        questionEnglish: 'I am really sorry I kept you waiting.',
        questionRoman: 'Mujhe waqai afsos hai maine aapko intezaar karwaya.',
        questionFormula: 'Reply Options: That is okay / Do not worry about it / Happens to all of us',
        questionWords: [
          { word: 'sorry', meaning: 'Maafi' },
          { word: 'waiting', meaning: 'Intezaar karna' },
        ],
        replies: [
          {
            tone: 'Simple',
            english: 'That is completely okay. Please do not worry about it.',
            romanUrdu: 'Bilkul theek hai. Is ki fikar mat karein.',
            howBuilt: 'Saamne wale ko aaram dene ke liye "Don\'t worry about it" sabse behtar hai.',
            wordMeanings: [{ word: 'worry', meaning: 'Fikar karna' }],
          },
          {
            tone: 'Polite',
            english: 'Please do not apologize, I just arrived a couple of minutes ago.',
            romanUrdu: 'Maafi mangne ki zaroorat nahi, main bas do minute pehle hi aaya hoon.',
            howBuilt: '"Apologize" matlab maafi mangna. Yeh sun kar samne wale ko bahut izzat mehsoos hoti hai.',
            wordMeanings: [
              { word: 'apologize', meaning: 'Maafi mangna' },
              { word: 'arrived', meaning: 'Pahuncha' },
            ],
          },
          {
            tone: 'Friends',
            english: 'Chill man, it happens! No big deal at all.',
            romanUrdu: 'Arey chill karo yaar, hota rehta hai! Koi badi baat nahi.',
            howBuilt: '"No big deal" matlab "koi badi baat nahi" — dosti mein bahut chalta hai.',
            wordMeanings: [{ word: 'No big deal', meaning: 'Koi badi baat nahi' }],
          },
        ],
      },
      {
        id: 'when-4',
        situation: 'Jab Samne Wale Ki Baat Samajh Na Aaye Ya Phone Par Network Kharab Ho',
        questionEnglish: 'The connection is breaking up — could you say that again?',
        questionRoman: 'Phone par aawaz kat rahi hai — kya aap dobara bol sakte hain?',
        questionFormula: 'Wait / Repeat: Pardon me? / Could you repeat that? / You are breaking up.',
        questionWords: [
          { word: 'connection', meaning: 'Signal / Raabta' },
          { word: 'repeat', meaning: 'Dohrana' },
        ],
        replies: [
          {
            tone: 'Simple',
            english: 'Sorry, I could not hear you properly. Please speak a little louder.',
            romanUrdu: 'Maaf kijiye, main aapko theek se sun nahi saka. Thoda ooncha bolein.',
            howBuilt: '"Could" mein L silent hai (kud). "Louder" matlab oonchi aawaz mein.',
            wordMeanings: [
              { word: 'could', meaning: 'Saka / Sakte', silentNote: 'L silent (kud)' },
              { word: 'properly', meaning: 'Theek tarah se' },
            ],
          },
          {
            tone: 'Polite',
            english: 'Pardon me, could you please repeat the last line a bit more slowly?',
            romanUrdu: 'Maaf kijiye, kya aap aakhri baat thoda aahista dobara farma sakte hain?',
            howBuilt: '"Pardon me?" bolna "What?" bolne se 100 guna zyada tameezdar hota hai.',
            wordMeanings: [
              { word: 'Pardon me', meaning: 'Maaf kijiye (dobara batayein)' },
              { word: 'slowly', meaning: 'Aahista' },
            ],
          },
          {
            tone: 'Friends',
            english: 'Bro, your voice is cutting out! Let me call you right back.',
            romanUrdu: 'Yaar tumhari aawaz kat rahi hai! Main abhi dobara call karta hoon.',
            howBuilt: 'Phone call par "Your voice is cutting out" ya "You are breaking up" asli spoken English hai.',
            wordMeanings: [
              { word: 'cutting out', meaning: 'Aawaz katna' },
              { word: 'call back', meaning: 'Wapas call karna' },
            ],
          },
        ],
      },
    ],
  },

  // ============================================================================
  // LONG MEGA CHAPTER: DOST AGAR "HI" LIKH DE TO KYA BOLNA HAI? (5 FULL PAGES!)
  // ============================================================================
  {
    pageNumber: 0,
    partName: 'Part 2 · Dost Ka "Hi" Master Chapter (Page 1/5)',
    partRoman: 'Hissa 2 · Jab Dost "Hi / Hey / Hello" Likhe To Kya Bolein?',
    chapterNumber: 5,
    chapterTitle: 'Dost Ne "Hi" Likha Hai — Ab Kya Reply Dein? (20+ Real Jawab)',
    chapterRomanTitle: 'Har Mood Ke Mutabiq Jawab: Simple, Funny, Busy, Purana Dost & Late Night',
    kind: 'friend-chat',
    introRoman:
      'Aksar jab koi dost WhatsApp ya Instagram par sirf "Hi" ya "Hello" likh deta hai, to hum sochte rehte hain ke "Hello" ke aage ab kya bolun ke baat lambi aur natural chale? Yahan har tarah ke dost ke liye 100% asli jawab diye gaye hain!',
    chatSections: [
      {
        title: 'Case 1: Jab Koi Aam Dost Sirf "Hi!" Ya "Hey!" Bheje',
        romanSubtitle: 'Simple "Hi" mat likhein — ek chhota sawal jodein taa ke baat shuru ho!',
        messages: [
          {
            id: 'hi-p1-1',
            sender: 'friend',
            senderName: 'Ayan',
            time: '5:02 PM',
            english: 'Hi!',
            romanUrdu: 'Assalam o Alaikum / Hi!',
            howBuilt: 'Dost ne sirf ek lafz bheja hai — ab aapki zimmedari hai ke baat ko aage badhayein.',
            wordMeanings: [{ word: 'Hi', meaning: 'Salam / Hello' }],
          },
          {
            id: 'hi-p1-2',
            sender: 'me',
            senderName: 'You (Simple & Warm)',
            time: '5:03 PM',
            english: 'Hey Ayan! Good to hear from you. How have you been?',
            romanUrdu: 'Hey Ayan! Tumhara message dekh kar achha laga. Kaise ho aaj kal?',
            howBuilt: '"Good to hear from you" (tumhara message/aawaz sun kar achha laga) bolne se dost foran khush ho jata hai.',
            wordMeanings: [
              { word: 'hear from you', meaning: 'Tumhari khabar milna' },
              { word: 'How have you been', meaning: 'Aaj kal kaise ho' },
            ],
            slangTip: 'Best all-rounder reply — har dost ke saath kaam karta hai.',
          },
          {
            id: 'hi-p1-3',
            sender: 'me',
            senderName: 'You (Casual / Bro Style)',
            time: '5:03 PM',
            english: 'Yo bro! What is going on? Everything good?',
            romanUrdu: 'Aur bhai! Kya chal raha hai? Sab khairiyat?',
            howBuilt: 'Pakke dost ke saath "Yo!" ya "Hey bro!" + "What is going on?" sabse natural lagta hai.',
            wordMeanings: [
              { word: 'going on', meaning: 'Chal raha hai' },
              { word: 'Everything good', meaning: 'Sab theek hai na' },
            ],
          },
        ],
      },
      {
        title: 'Case 2: Jab Koi Purana Dost Mahinon Baad "Hi" Likhe (Ya Aap Busy Hon)',
        romanSubtitle: 'Mazaak mein shikayat karna ya izzat se batana ke main abhi masroof hoon',
        messages: [
          {
            id: 'hi-p1-4',
            sender: 'friend',
            senderName: 'Saad (Purana Dost)',
            time: '7:40 PM',
            english: 'Hello bhai, how are you?',
            romanUrdu: 'Hello bhai, kya haal hain?',
            howBuilt: 'Mahinon baad aane wale dost ko halka sa mazaak karne mein maza aata hai.',
            wordMeanings: [{ word: 'how are you', meaning: 'Aap kaise hain' }],
          },
          {
            id: 'hi-p1-5',
            sender: 'me',
            senderName: 'You (Purane Dost Ke Liye Funny)',
            time: '7:41 PM',
            english: 'Hey stranger! Look who finally remembered me. Where have you been hiding?',
            romanUrdu: 'Arrey ajnabi! Dekho aakhirkaar kis ko meri yaad aa hi gayi. Kahan chhupe hue the?',
            howBuilt: 'Purane dost ko pyar se "Hey stranger!" (arrey ajnabi) aur "Where have you been hiding?" kehna super natural English hai!',
            wordMeanings: [
              { word: 'stranger', meaning: 'Ajnabi (mazaak mein)' },
              { word: 'remembered', meaning: 'Yaad kiya' },
              { word: 'hiding', meaning: 'Chhupna' },
            ],
          },
          {
            id: 'hi-p1-6',
            sender: 'me',
            senderName: 'You (Jab Aap Abhi Busy Hon)',
            time: '7:42 PM',
            english: 'Hey! Just tied up with some work right now. I will ping you in twenty minutes!',
            romanUrdu: 'Hey! Abhi thode kaam mein phansa hoon. Bees minute mein message karta hoon!',
            howBuilt: '"Tied up" ka matlab "kaam mein uljha/masroof hona" aur "ping you" matlab "message karna".',
            wordMeanings: [
              { word: 'tied up', meaning: 'Kaam mein masroof' },
              { word: 'ping you', meaning: 'Message bhejna' },
            ],
            slangTip: 'Seen karke chhodne se behtar hai yeh ek line bhej dein!',
          },
        ],
      },
    ],
  },
  {
    pageNumber: 0,
    partName: 'Part 2 · Dost Ka "Hi" Master Chapter (Page 2/5)',
    partRoman: 'Hissa 2 · "Hi" Ke Baad Poori Lambi Baat Kaise Chalayein?',
    chapterNumber: 5,
    chapterTitle: '"Hi" Ke Baad Baat Aage Kaise Badhayein? (Full 10-Step Chat Flow)',
    chapterRomanTitle: 'Greeting Se Lekar Haal-Chaal, Kaam, Mazaak Aur Meetup Plan Tak',
    kind: 'friend-chat',
    introRoman:
      'Zyada tar log "I am fine, thank you" bol kar atak jate hain aur chat wahin khatam ho jati hai. Neeche dekhein ke "Hi" ke baad baat ko 10 steps tak lamba aur mazedaar kaise rakhte hain!',
    chatSections: [
      {
        title: 'Poori Live Chat: "Hi" Se Chai Ke Plan Tak',
        romanSubtitle: 'Har line ke neeche uska formula dekhein taa ke aap khud bhi bol sakein',
        messages: [
          {
            id: 'hi-p2-1',
            sender: 'friend',
            senderName: 'Hamza',
            time: '4:10 PM',
            english: 'Hey! Free to talk for a minute?',
            romanUrdu: 'Hey! Ek minute baat karne ke liye farigh ho?',
            howBuilt: 'Seedha "Free?" ke bajaye "Free to talk for a minute?" zyada clear aur polite hai.',
            wordMeanings: [{ word: 'for a minute', meaning: 'Ek minute ke liye' }],
          },
          {
            id: 'hi-p2-2',
            sender: 'me',
            senderName: 'You',
            time: '4:11 PM',
            english: 'Yeah, always free for you! Just finished lunch. How is your week going?',
            romanUrdu: 'Haan, tumhare liye hamesha farigh hoon! Abhi dopahar ka khana khatam kiya. Tumhara hafta kaisa guzar raha hai?',
            howBuilt: 'Apna kaam bata kar saamne wale se ek khula sawal ("How is your week going?") poochhne se chat lambi chalti hai.',
            wordMeanings: [
              { word: 'finished', meaning: 'Khatam kiya' },
              { word: 'week', meaning: 'Hafta' },
            ],
          },
          {
            id: 'hi-p2-3',
            sender: 'friend',
            senderName: 'Hamza',
            time: '4:12 PM',
            english: 'Honestly, it has been super hectic. Work is nonstop this week.',
            romanUrdu: 'Sach bataun to bahut bhag-daud wala raha. Is hafte kaam ruk hi nahi raha.',
            howBuilt: '"Hectic" matlab bahut masroof aur thakane wala. "Honestly" mein H silent hai!',
            wordMeanings: [
              { word: 'Honestly', meaning: 'Sach kahun to', silentNote: 'H silent (aa-nest-li)' },
              { word: 'hectic', meaning: 'Bahut masroof / bhag-daud' },
              { word: 'nonstop', meaning: 'Lagataar / bina ruke' },
            ],
          },
          {
            id: 'hi-p2-4',
            sender: 'me',
            senderName: 'You',
            time: '4:13 PM',
            english: 'I feel you, man! You really need a break. Let us meet up tonight and unwind.',
            romanUrdu: 'Main samajh sakta hoon yaar! Tumhein waqai ek break ki zaroorat hai. Chalo aaj raat milte hain aur thoda relax karte hain.',
            howBuilt: '"I feel you" = Main tumhari baat samajhta hoon. "Unwind" = thakan utarna / relax hona.',
            wordMeanings: [
              { word: 'I feel you', meaning: 'Main samajh sakta hoon' },
              { word: 'break', meaning: 'Aaram / Waqfa' },
              { word: 'unwind', meaning: 'Thakan utarna / Relax karna' },
            ],
          },
          {
            id: 'hi-p2-5',
            sender: 'friend',
            senderName: 'Hamza',
            time: '4:14 PM',
            english: 'I am down! What time works best for you?',
            romanUrdu: 'Main tayyar hoon! Tumhein kaunsa waqt sabse sahi rahega?',
            howBuilt: '"I am down!" = Main bilkul tayyar hoon! Aur waqt poochhne ke liye "What time works for you?" best hai.',
            wordMeanings: [
              { word: 'I am down', meaning: 'Main tayyar / raazi hoon' },
              { word: 'works for you', meaning: 'Tumhare liye munasib ho' },
            ],
          },
        ],
      },
    ],
  },
  {
    pageNumber: 0,
    partName: 'Part 2 · Dost Ka "Hi" Master Chapter (Page 3/5)',
    partRoman: 'Hissa 2 · Dost Ki Har Haalat Aur Message Par Exact Reply',
    chapterNumber: 5,
    chapterTitle: 'Dost Ke Har Message Ka Jawab: Bore, Mood Off, Madad, Paise & Plan',
    chapterRomanTitle: 'Chahe Dost Khush Ho, Udaas Ho, Ya Koi Bahana Banaye — Aapke Paas Jawab Hoga',
    kind: 'qa-pairs',
    introRoman:
      'Dostoon ki guftagu sirf "Hi" par nahi rukti — kabhi dost kehta hai "Bore ho raha hoon", kabhi "Mood kharab hai", kabhi "Paise chahiye", aur kabhi "Aaj nahi mil sakta". Har situation ke 3 ready jawab yahan hain:',
    qaPairs: [
      {
        id: 'fr-sit-1',
        situation: 'Jab Dost Likhe: "I am getting so bored" (Bore Ho Raha Hoon)',
        questionEnglish: 'Hey bro, I am so bored sitting at home. Got any ideas?',
        questionRoman: 'Yaar ghar baithe bahut bore ho raha hoon. Koi idea hai?',
        questionFormula: 'Reply with an activity: Let us play / Let us go out / Watch this',
        questionWords: [
          { word: 'bored', meaning: 'Ukta gaya / Bore ho raha' },
          { word: 'ideas', meaning: 'Tarkeebein / Plans' },
        ],
        replies: [
          {
            tone: 'Simple',
            english: 'Let us go out for a walk and grab some chai.',
            romanUrdu: 'Chalo bahar walk ke liye chalte hain aur chai peete hain.',
            howBuilt: '"Walk" mein L silent hai (waak). "Let us" se koi bhi plan propose kar sakte hain.',
            wordMeanings: [{ word: 'walk', meaning: 'Chalna / Tehalna', silentNote: 'L silent (waak)' }],
          },
          {
            tone: 'Polite',
            english: 'Why do we not catch up at our usual spot around seven?',
            romanUrdu: 'Kyun na hum shaam saat baje apni purani jagah par mil lein?',
            howBuilt: '"Usual spot" = woh jagah jahan aap dost aksar milte hain.',
            wordMeanings: [{ word: 'usual spot', meaning: 'Rozana wali jagah' }],
          },
          {
            tone: 'Friends',
            english: 'Same here! Get dressed, I am picking you up in ten minutes.',
            romanUrdu: 'Mera bhi yahi haal hai! Tayyar ho jao, main das minute mein tumhein lene aa raha hoon.',
            howBuilt: '"Same here" = Mera bhi bilkul yahi haal hai!',
            wordMeanings: [{ word: 'Same here', meaning: 'Mera bhi yahi haal hai' }],
          },
        ],
      },
      {
        id: 'fr-sit-2',
        situation: 'Jab Dost Udaas Ho Ya Kahe: "My mood is really off today"',
        questionEnglish: 'Not feeling great today, honestly. Everything feels stressful.',
        questionRoman: 'Aaj tabiyat aur mood theek nahi lag raha. Sab kuch tension wala lag raha hai.',
        questionFormula: 'Support First: What happened? + I am here for you + Want to talk?',
        questionWords: [
          { word: 'feeling great', meaning: 'Achha mehsoos karna' },
          { word: 'stressful', meaning: 'Tension / Pareshani wala' },
        ],
        replies: [
          {
            tone: 'Simple',
            english: 'What happened, my friend? You can tell me everything.',
            romanUrdu: 'Kya hua mere dost? Tum mujhe sab kuch bata sakte ho.',
            howBuilt: 'Seedha aur dil se poochhna: "What happened?" (kya hua?)',
            wordMeanings: [{ word: 'everything', meaning: 'Sab kuch' }],
          },
          {
            tone: 'Polite',
            english: 'I am sorry you are going through a tough day. I am always here if you want to talk.',
            romanUrdu: 'Afsos hai ke tumhara din mushkil guzar raha hai. Jab baat karni ho main hamesha saath hoon.',
            howBuilt: '"Going through a tough day" = mushkil waqt se guzarna.',
            wordMeanings: [{ word: 'tough', meaning: 'Mushkil / Sakht', silentNote: 'GH = F (taf)' }],
          },
          {
            tone: 'Friends',
            english: 'Hey, do not stress alone! Call me right now, we will sort it out together.',
            romanUrdu: 'Yaar akele tension mat lo! Abhi call karo, hum mil kar hal nikal lenge.',
            howBuilt: '"Sort it out" = kisi masle ko suljhana.',
            wordMeanings: [{ word: 'sort it out', meaning: 'Masla suljhana' }],
          },
        ],
      },
      {
        id: 'fr-sit-3',
        situation: 'Jab Dost Aapka Mazaak Udaye Ya Tang Kare (Playful Roasting)',
        questionEnglish: 'Haha, why are you dressed so fancy today? Going to a wedding?',
        questionRoman: 'Haha, aaj itne saj-dhaj kar kahan ja rahe ho? Shaadi mein ja rahe ho kya?',
        questionFormula: 'Play along with confidence: Look good, feel good! / Just matching your level',
        questionWords: [
          { word: 'fancy', meaning: 'Saj-dhaj kar / Khaas' },
          { word: 'wedding', meaning: 'Shaadi' },
        ],
        replies: [
          {
            tone: 'Simple',
            english: 'Just felt like dressing up nicely today!',
            romanUrdu: 'Bas aaj achhe kapde pehanne ka dil kar raha tha!',
            howBuilt: '"Felt like + V-ing" matlab "dil kar raha tha".',
            wordMeanings: [{ word: 'dressing up', meaning: 'Tayyar hona' }],
          },
          {
            tone: 'Polite',
            english: 'Thank you for noticing! It is always good to look sharp.',
            romanUrdu: 'Ghaur karne ka shukriya! Hamesha saaf-suthra aur smart lagna achha hota hai.',
            howBuilt: '"Look sharp" = smart aur clean dikhna.',
            wordMeanings: [{ word: 'sharp', meaning: 'Smart / Chust' }],
          },
          {
            tone: 'Friends',
            english: 'Haha, someone has to look good in this group, bro!',
            romanUrdu: 'Haha, is group mein kisi ek ko to hero dikhna padega na bhai!',
            howBuilt: 'Halke phulke mazaak ka hamesha muskurate hue jawab dein.',
            wordMeanings: [{ word: 'someone', meaning: 'Koi ek' }],
          },
        ],
      },
    ],
  },
  {
    pageNumber: 0,
    partName: 'Part 2 · Dost Ka "Hi" Master Chapter (Page 4/5)',
    partRoman: 'Hissa 2 · Voice Note, Call, Seen & Bye Bolne Ke Sahi Alfaaz',
    chapterNumber: 5,
    chapterTitle: 'Voice Note Bhejna, Call Pe Bulana Aur Chat Pyar Se Khatam Karna',
    chapterRomanTitle: 'Aisa Na Lage Ke Aapne Achanak Chat Band Kar Di — Sahi Ending Sentences',
    kind: 'friend-chat',
    introRoman:
      'Chat shuru karne ke saath-saath chat ko pyar aur izzat se khatam (End) karna bhi ek skill hai. Agar aapko kaam aa jaye, battery khatam ho rahi ho, ya voice note bhejna ho to yeh sentences yaad rakhein!',
    chatSections: [
      {
        title: 'Voice Note, Call Switch aur Safe Bye Sentences',
        romanSubtitle: 'Bilkul modern aur natural friend chatting',
        messages: [
          {
            id: 'hi-p4-1',
            sender: 'me',
            senderName: 'You (Voice Note Bhejte Waqt)',
            time: '8:05 PM',
            english: 'Typing is taking too long, let me send you a quick voice note!',
            romanUrdu: 'Likhne mein bahut waqt lag raha hai, main tumhein ek chhota voice note bhejta hoon!',
            howBuilt: '"Taking too long" = bahut der lagna. "Quick voice note" = chhota sa voice message.',
            wordMeanings: [
              { word: 'taking too long', meaning: 'Zyada waqt lagna' },
              { word: 'voice note', meaning: 'Aawaz wala message' },
            ],
          },
          {
            id: 'hi-p4-2',
            sender: 'friend',
            senderName: 'Bilal (Call Ke Liye Poochna)',
            time: '8:06 PM',
            english: 'Yeah sure, or are you free for a two-minute call right now?',
            romanUrdu: 'Haan bilkul, ya kya tum abhi do minute ki call ke liye farigh ho?',
            howBuilt: 'Bina poochhe call milane se pehle "Free for a quick call?" likhna sabse achi aadat hai.',
            wordMeanings: [{ word: 'quick call', meaning: 'Chhoti si phone call' }],
          },
          {
            id: 'hi-p4-3',
            sender: 'me',
            senderName: 'You (Jab Battery Kam Ho Ya Sona Ho)',
            time: '11:45 PM',
            english: 'My phone is about to die! Talk to you tomorrow morning, sleep well.',
            romanUrdu: 'Mera phone band hone wala hai! Kal subah baat karte hain, aaram se so jao.',
            howBuilt: '"About to die" battery khatam hone ke liye bolte hain. "Sleep well" = achhi neend aaye.',
            wordMeanings: [
              { word: 'about to die', meaning: 'Battery khatam hone wali hai' },
              { word: 'tomorrow', meaning: 'Kal subah' },
            ],
          },
          {
            id: 'hi-p4-4',
            sender: 'friend',
            senderName: 'Bilal (Chat Khatam Karna)',
            time: '11:46 PM',
            english: 'Alright bro, gotta run! Catch you tomorrow. Take care!',
            romanUrdu: 'Theek hai bhai, ab nikalna/sona hoga! Kal milte hain. Apna khayal rakhna!',
            howBuilt: '"Catch you tomorrow" aur "Take care!" dosti mein sabse pyaari bye hai.',
            wordMeanings: [
              { word: 'Catch you', meaning: 'Phir baat/mulaqat hogi' },
              { word: 'Take care', meaning: 'Khayal rakhna' },
            ],
          },
        ],
      },
    ],
  },
  {
    pageNumber: 0,
    partName: 'Part 2 · Dost Ka "Hi" Master Chapter (Page 5/5)',
    partRoman: 'Hissa 2 · Interactive Friend "Hi" Practice Simulator',
    chapterNumber: 5,
    chapterTitle: 'Live Simulator: Dost Ne "Hi" Likha — Ab Aap Reply Chunein Aur Bolein!',
    chapterRomanTitle: '3 Asli Chat Scenarios Jinhein Aap Khud Khel Kar Bolne Ki Mashq Karenge',
    kind: 'roleplay-practice',
    introRoman:
      'Padhna kaafi nahi — ab neeche diye gaye live chat simulator mein dost ke "Hi" ka jawab chunein, aawaz sunein, aur apni aawaz mein bol kar 100% confidence hasil karein!',
    roleplayScenarios: [
      {
        id: 'rp-friend-hi-1',
        title: 'Scenario 1: Dost Ka "Hi!"',
        partnerName: 'Ayan',
        situationRoman: 'Ayan ne WhatsApp par abhi likha hai: "Hi bro!" — ab poori baat aage badhayein.',
        steps: [
          {
            partnerLine: 'Hi bro! What are you up to right now?',
            partnerRoman: 'Hi bhai! Abhi kya kar rahe ho?',
            options: [
              {
                tone: 'Simple',
                english: 'Hey Ayan! Nothing much, just relaxing at home. How about you?',
                romanUrdu: 'Hey Ayan! Kuch khaas nahi, bas ghar par aaram kar raha hoon. Tum sunao?',
                tipRoman: 'Baat aage badhane ke liye hamesha aakhir mein "How about you?" lagayein.',
              },
              {
                tone: 'Funny',
                english: 'Hey! Just thinking about you, honestly! What is the big news?',
                romanUrdu: 'Hey! Sach kahun to tumhare baare mein hi soch raha tha! Kya badi khabar hai?',
                tipRoman: '"Honestly" mein H silent hai (aa-nest-li).',
              },
              {
                tone: 'Busy',
                english: 'Hi! Caught up with some family work right now, give me ten minutes.',
                romanUrdu: 'Hi! Abhi ghar ke kaam mein phansa hoon, mujhe das minute do.',
                tipRoman: '"Caught up" matlab masroof hona. "Caught" mein GH silent hai!',
              },
            ],
          },
          {
            partnerLine: 'Haha nice! Listen, are you free for chai around eight tonight?',
            partnerRoman: 'Haha badhiya! Suno, kya tum aaj raat aath baje chai ke liye farigh ho?',
            options: [
              {
                tone: 'Ready',
                english: 'Yes, I am totally in! Text me when you leave your house.',
                romanUrdu: 'Haan, main bilkul tayyar hoon! Jab ghar se niklo to message kar dena.',
                tipRoman: '"I am totally in" = Main pakka aa raha hoon!',
              },
              {
                tone: 'Delay',
                english: 'Can we make it eight thirty? I have to finish one quick task first.',
                romanUrdu: 'Kya hum saadhe aath kar sakte hain? Mujhe pehle ek chhota kaam khatam karna hai.',
                tipRoman: '"Can we make it + time?" time badalne ka best tareeqa hai.',
              },
            ],
          },
        ],
      },
      {
        id: 'rp-friend-hi-2',
        title: 'Scenario 2: Purana Dost Mahinon Baad',
        partnerName: 'Saad',
        situationRoman: 'Aapka school/college ka purana dost mahinon baad "Long time no see!" bhejta hai.',
        steps: [
          {
            partnerLine: 'Hey! Long time no see, bro! Where have you been?',
            partnerRoman: 'Hey! Bahut waqt ho gaya mile hue, bhai! Kahan the aaj kal?',
            options: [
              {
                tone: 'Warm',
                english: 'Hey Saad! So good to hear from you! Just been busy learning new skills.',
                romanUrdu: 'Hey Saad! Tumhara message dekh kar bahut khushi hui! Bas nayi cheezein seekhne mein masroof tha.',
                tipRoman: '"So good to hear from you" dil se baat shuru karta hai.',
              },
              {
                tone: 'Playful',
                english: 'Look who finally remembered me! I am right here, you are the one who vanished!',
                romanUrdu: 'Dekho kis ko aakhirkaar yaad aa gayi! Main to yahin hoon, ghaib to tum ho gaye the!',
                tipRoman: '"Vanished" matlab ghaib ho jana.',
              },
            ],
          },
          {
            partnerLine: 'Haha true, my bad! Let us catch up on a quick call this weekend.',
            partnerRoman: 'Haha sach hai, meri galti! Chalo is weekend ek chhoti call par baatein karte hain.',
            options: [
              {
                tone: 'Agree',
                english: 'Sounds like a plan! Message me on Saturday afternoon, take care!',
                romanUrdu: 'Plan bilkul pakka raha! Haftay ki dopahar ko message kar dena, khayal rakhna!',
                tipRoman: '"Sounds like a plan!" matlab baat bilkul pakki hui!',
              },
            ],
          },
        ],
      },
    ],
  },
];
