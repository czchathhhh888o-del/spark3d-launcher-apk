import type { BookPageData } from '../types/book';

export const BOOK_PART_2_PAGES: BookPageData[] = [
  {
    pageNumber: 13,
    partName: 'Part 2 · Sawal aur Jawab',
    partRoman: 'Hissa 2 · Sawal Poochna Seekhein',
    chapterNumber: 4,
    chapterTitle: 'WH-Question Words (Sawal Kaise Poochhein?)',
    chapterRomanTitle: 'Kya, Kahan, Kab, Kyun, Kaun aur Kaise?',
    kind: 'grammar-lesson',
    introRoman:
      'Kisi se bhi sawal poochne ke liye sirf ek formula yaad rakhein: [WH Word] + [Helping Verb] + [Subject] + [Main Verb]. Note: Helping Verb hamesha Subject se PEHLE aata hai!',
    grammarPoints: [
      {
        title: '1. Basic WH-Words: What, Where, When, Why, Who',
        romanExplanation:
          'What = Kya, Where = Kahan, When = Kab, Why = Kyun, Who = Kaun. Dhyaan dein ke What/Where/When/Why mein "h" halka/silent aur Who mein "w" silent hai!',
        formula: 'WH-Word + (do / does / did / is / are / can / will) + Subject + Verb?',
        examples: [
          {
            id: 'qa-wh-1',
            english: 'Where do you work right now?',
            romanUrdu: 'Aap abhi kahan kaam karte hain?',
            formula: 'Where + do + you + work + right now?',
            howBuilt:
              'Aam kaam poochne ke liye "Where" ke baad "do" lagaya, phir "you", phir "work". "Where you work?" galat hota hai — "do" zaroori hai!',
            wordMeanings: [
              { word: 'Where', meaning: 'Kahan', silentNote: 'H silent (we-ar)' },
              { word: 'do', meaning: '(Present question helper)' },
              { word: 'you', meaning: 'Aap' },
              { word: 'work', meaning: 'Kaam karte hain' },
              { word: 'right now', meaning: 'Abhi' },
            ],
          },
          {
            id: 'qa-wh-2',
            english: 'Why are you laughing so much?',
            romanUrdu: 'Tum itna zyada kyun hans rahe ho?',
            formula: 'Why + are + you + laughing + so much?',
            howBuilt:
              'Kaam abhi ho raha hai, isliye "Why" ke baad "are" aaya aur phir "you" + "laughing".',
            wordMeanings: [
              { word: 'Why', meaning: 'Kyun', silentNote: 'H silent (waa-ee)' },
              { word: 'are', meaning: 'Ho' },
              { word: 'you', meaning: 'Tum' },
              { word: 'laughing', meaning: 'Hans rahe' },
              { word: 'so much', meaning: 'Itna zyada' },
            ],
          },
          {
            id: 'qa-wh-3',
            english: 'Who told you about this plan?',
            romanUrdu: 'Tumhein is plan ke baare mein kisne bataya?',
            formula: 'Who + told (V2) + you + about this plan?',
            howBuilt:
              'Jab "Who" khud kaam karne wale ke baare mein poochhe ("Kisne?"), to "did" lagane ki zaroorat nahi — seedha V2 ("told") aata hai!',
            wordMeanings: [
              { word: 'Who', meaning: 'Kisne / Kaun', silentNote: 'W silent (hoo)' },
              { word: 'told', meaning: 'Bataya' },
              { word: 'you', meaning: 'Tumhein' },
              { word: 'about', meaning: 'Ke baare mein' },
              { word: 'this plan', meaning: 'Yeh plan' },
            ],
          },
        ],
      },
      {
        title: '2. Smart WH-Words: Which, Whose, How, How much, How many',
        romanExplanation:
          'Which = Kaunsa (choice mein), Whose = Kiska, How = Kaise, How much = Kitna (qeemat/miqdar jo gini na jaye), How many = Kitne (jo gina ja sake).',
        formula: 'Which / Whose + Noun + Helping Verb ...?   |   How much / many + ...?',
        examples: [
          {
            id: 'qa-wh-4',
            english: 'How much does this jacket cost?',
            romanUrdu: 'Is jacket ki qeemat kitni hai?',
            formula: 'How much + does + this jacket + cost?',
            howBuilt:
              'Paise ya qeemat poochne ke liye hamesha "How much" use hota hai. "This jacket" akeli cheez hai isliye "does" laga.',
            wordMeanings: [
              { word: 'How much', meaning: 'Kitni / Kitna' },
              { word: 'does', meaning: '(Helper for singular)' },
              { word: 'this jacket', meaning: 'Yeh jacket' },
              { word: 'cost', meaning: 'Qeemat rakhna / Padna' },
            ],
          },
          {
            id: 'qa-wh-5',
            english: 'Which color do you like more?',
            romanUrdu: 'Aapko kaunsa rang zyada pasand hai?',
            formula: 'Which + color + do + you + like more?',
            howBuilt:
              'Choice poochte waqt "Which" ke fauran baad cheez ka naam ("color") aata hai, phir "do you like".',
            wordMeanings: [
              { word: 'Which', meaning: 'Kaunsa', silentNote: 'Pehla H silent (wich)' },
              { word: 'color', meaning: 'Rang' },
              { word: 'do you like', meaning: 'Aapko pasand hai' },
              { word: 'more', meaning: 'Zyada' },
            ],
          },
        ],
      },
    ],
  },
  {
    pageNumber: 14,
    partName: 'Part 2 · Sawal aur Jawab',
    partRoman: 'Hissa 2 · Haan / Nahi Wale Sawal',
    chapterNumber: 4,
    chapterTitle: 'Yes / No Questions (Kya Aap...?)',
    chapterRomanTitle: 'Helping Verb Ko Aage Laa Kar Sawal Banana',
    kind: 'grammar-lesson',
    introRoman:
      'Agar kisi sawal ka jawab "Haan (Yes)" ya "Nahi (No)" mein ho, to WH-word nahi lagta! Sirf Helping Verb (Do, Does, Did, Is, Are, Can, Will, Have) ko jumle ke bilkul shuru mein rakh dein.',
    grammarPoints: [
      {
        title: '1. Yes/No Questions Banane Ka Asaan Tareeqa',
        romanExplanation:
          'Seedha jumla: "You are ready." -> Sawal: "Are you ready?" | Seedha jumla: "You know him." -> Sawal: "Do you know him?"',
        formula: 'Helping Verb (Do/Does/Did/Is/Are/Can/Will/Have) + Subject + Verb?',
        examples: [
          {
            id: 'qa-yn-1',
            english: 'Did you understand my question?',
            romanUrdu: 'Kya aapko mera sawal samajh aaya?',
            formula: 'Did + you + understand (V1) + my question?',
            howBuilt:
              'Guzre lamhe ki baat hai isliye "Did" sabse aage aaya, phir "you", phir verb ki 1st form "understand".',
            wordMeanings: [
              { word: 'Did', meaning: 'Kya (past)' },
              { word: 'you', meaning: 'Aapko' },
              { word: 'understand', meaning: 'Samajh aaya' },
              { word: 'my question', meaning: 'Mera sawal' },
            ],
          },
          {
            id: 'qa-yn-2',
            english: 'Would you like some water or tea?',
            romanUrdu: 'Kya aap thoda paani ya chai lenge?',
            formula: 'Would + you + like + some water or tea?',
            howBuilt:
              'Mehmaan se kuch poochne ke liye "Do you want" se behtar hai "Would you like..." kehna.',
            wordMeanings: [
              { word: 'Would', meaning: 'Kya aap ... pasand karenge', silentNote: 'L silent (wud)' },
              { word: 'you', meaning: 'Aap' },
              { word: 'like', meaning: 'Lena / Pasand karna' },
              { word: 'some', meaning: 'Thoda' },
              { word: 'water or tea', meaning: 'Paani ya chai' },
            ],
          },
        ],
      },
      {
        title: '2. Jawab Dene Ka Golden Rule (Short + Full Reply)',
        romanExplanation:
          'Jab koi Yes/No sawal poochhe, to sirf "Yes" ya "No" bol kar chup na hon — uske saath chhota sa helper jodein (jaise "Yes, I do", "No, I didn\'t", "Sure, I can")!',
        formula: 'Yes, + Subject + Helping Verb.   |   No, + Subject + Helping Verb + not.',
        examples: [
          {
            id: 'qa-yn-3',
            english: 'Yes, I do — I actually live nearby.',
            romanUrdu: 'Haan, bilkul — main asal mein paas hi rehta hoon.',
            formula: 'Yes, I do (Short confirm) + extra detail',
            howBuilt:
              'Agar sawal "Do you..." se tha to jawab "Yes, I do" ya "No, I don\'t" se dein, aur ek chhoti detail jod dein.',
            wordMeanings: [
              { word: 'Yes, I do', meaning: 'Haan, main karta hoon / janta hoon' },
              { word: 'actually', meaning: 'Asal mein' },
              { word: 'live', meaning: 'Rehta hoon' },
              { word: 'nearby', meaning: 'Paas hi' },
            ],
          },
        ],
      },
    ],
  },
  {
    pageNumber: 15,
    partName: 'Part 2 · Sawal aur Jawab',
    partRoman: 'Hissa 2 · Real-Life Sawal-Jawab',
    chapterNumber: 5,
    chapterTitle: 'Jab Koi Aap Se Sawal Kare (Part A: Mulaqat & Taaruf)',
    chapterRomanTitle: 'Har Roz Poochhe Jane Wale Sawal Aur Unke 3 Tarah Ke Jawab',
    kind: 'qa-pairs',
    introRoman:
      'Jab koi aap se milta hai to aksar yehi sawal poochta hai. Har sawal ke neeche 3 jawab diye gaye hain: Simple (Asaan), Polite (Tameezdar), aur Friends (Dostana).',
    qaPairs: [
      {
        id: 'qa-p1',
        situation: 'Haal-Chaal Poochna',
        questionEnglish: 'How are you doing today?',
        questionRoman: 'Aaj aap kaise hain / kya haal hai?',
        questionFormula: 'How + are + you + doing today?',
        questionWords: [
          { word: 'How', meaning: 'Kaise' },
          { word: 'are', meaning: 'Hain' },
          { word: 'you', meaning: 'Aap' },
          { word: 'doing', meaning: 'Chal raha / Haal' },
          { word: 'today', meaning: 'Aaj' },
        ],
        replies: [
          {
            tone: 'Simple',
            english: 'I am doing great, thank you. How about you?',
            romanUrdu: 'Main bilkul theek hoon, shukriya. Aap kaise hain?',
            howBuilt: 'Pehle apna haal bataya ("I am doing great"), phir shukriya kaha, phir wapas poochha ("How about you?").',
            wordMeanings: [
              { word: 'doing great', meaning: 'Bahut achha hoon' },
              { word: 'thank you', meaning: 'Shukriya' },
              { word: 'How about you?', meaning: 'Aur aap sunayein?' },
            ],
          },
          {
            tone: 'Polite',
            english: 'I am very well, thanks for asking!',
            romanUrdu: 'Main bilkul khairiyat se hoon, poochhne ka shukriya!',
            howBuilt: '"I am very well" formal aur classy jawab hai; "thanks for asking" se samne wale ko achha lagta hai.',
            wordMeanings: [
              { word: 'very well', meaning: 'Bilkul khairiyat se' },
              { word: 'thanks for', meaning: 'Shukriya (ke liye)' },
              { word: 'asking', meaning: 'Poochhne' },
            ],
          },
          {
            tone: 'Friends',
            english: 'Pretty good, bro! Just a little busy.',
            romanUrdu: 'Bas badhiya yaar! Thoda masroof hoon.',
            howBuilt: 'Dostoon ke saath "I am" chhod kar seedha "Pretty good!" bolna natural lagta hai.',
            wordMeanings: [
              { word: 'Pretty good', meaning: 'Kaafi achha / Badhiya' },
              { word: 'just', meaning: 'Bas' },
              { word: 'busy', meaning: 'Masroof' },
            ],
          },
        ],
      },
      {
        id: 'qa-p2',
        situation: 'Kaam ya Padhai Ke Baare Mein',
        questionEnglish: 'What do you do for a living?',
        questionRoman: 'Aap kya kaam karte hain (rozi-roti ke liye)?',
        questionFormula: 'What + do + you + do + for a living?',
        questionWords: [
          { word: 'What', meaning: 'Kya' },
          { word: 'do you do', meaning: 'Aap karte hain' },
          { word: 'for a living', meaning: 'Kaam / Rozi ke liye' },
        ],
        replies: [
          {
            tone: 'Simple',
            english: 'I work in a private office as a designer.',
            romanUrdu: 'Main ek private office mein designer ke taur par kaam karta hoon.',
            howBuilt: '"I work in + [jagah] + as a + [ohda/kaam]". Apna kaam yahan rakh kar sentence banayein.',
            wordMeanings: [
              { word: 'I work', meaning: 'Main kaam karta hoon' },
              { word: 'as a', meaning: 'Ke taur par' },
              { word: 'designer', meaning: 'Designer' },
            ],
          },
          {
            tone: 'Polite',
            english: 'I run my own small business in the city.',
            romanUrdu: 'Main shehar mein apna chhota sa karobar chalata hoon.',
            howBuilt: 'Karobar chalane ko "run a business" kehte hain.',
            wordMeanings: [
              { word: 'run', meaning: 'Chalanay' },
              { word: 'my own', meaning: 'Apna khud ka' },
              { word: 'business', meaning: 'Karobar', silentNote: 'I silent (biz-nis)' },
            ],
          },
          {
            tone: 'Friends',
            english: 'I am still studying and learning new skills.',
            romanUrdu: 'Main abhi padhai kar raha hoon aur naye hunar seekh raha hoon.',
            howBuilt: '"Still" ka matlab hai "abhi bhi".',
            wordMeanings: [
              { word: 'still', meaning: 'Abhi bhi' },
              { word: 'studying', meaning: 'Padhai kar raha' },
              { word: 'skills', meaning: 'Hunar / Kaam' },
            ],
          },
        ],
      },
      {
        id: 'qa-p3',
        situation: 'Ghar / Shehar Poochna',
        questionEnglish: 'Where are you from originally?',
        questionRoman: 'Aap asal mein kahan ke rehne wale hain?',
        questionFormula: 'Where + are + you + from originally?',
        questionWords: [
          { word: 'Where', meaning: 'Kahan' },
          { word: 'from', meaning: 'Se' },
          { word: 'originally', meaning: 'Asal mein' },
        ],
        replies: [
          {
            tone: 'Simple',
            english: 'I am from Lahore, and now I live here.',
            romanUrdu: 'Main Lahore se hoon, aur ab main yahan rehta hoon.',
            howBuilt: '"I am from + [Shehar]" se batayein ke aap kahan se hain.',
            wordMeanings: [
              { word: 'I am from', meaning: 'Main ... se hoon' },
              { word: 'now', meaning: 'Ab' },
              { word: 'live here', meaning: 'Yahan rehta hoon' },
            ],
          },
          {
            tone: 'Polite',
            english: 'I grew up in Karachi, though I moved here recently.',
            romanUrdu: 'Main Karachi mein bada hua, halanki haal hi mein yahan aaya hoon.',
            howBuilt: '"Grew up" (bada hua) aur "though" (halanki — GH silent!) bohat pyaare words hain.',
            wordMeanings: [
              { word: 'grew up', meaning: 'Bada hua / Parwarish hui' },
              { word: 'though', meaning: 'Halanki', silentNote: 'GH silent (do)' },
              { word: 'recently', meaning: 'Haal hi mein' },
            ],
          },
          {
            tone: 'Friends',
            english: 'Born and raised right in this town!',
            romanUrdu: 'Yahin paida hua aur yahin bada hua!',
            howBuilt: 'Dostoon ke saath chhota aur stylish jawab: "Born and raised..."',
            wordMeanings: [
              { word: 'Born', meaning: 'Paida hua' },
              { word: 'raised', meaning: 'Bada hua / Pala-badha' },
              { word: 'town', meaning: 'Shehar / Qasba' },
            ],
          },
        ],
      },
    ],
  },
  {
    pageNumber: 16,
    partName: 'Part 2 · Sawal aur Jawab',
    partRoman: 'Hissa 2 · Real-Life Sawal-Jawab',
    chapterNumber: 5,
    chapterTitle: 'Jab Koi Aap Se Sawal Kare (Part B: Wajah, Waqt aur Madad)',
    chapterRomanTitle: 'Der Se Aane, Mashwara Lene Aur Inkaar Karne Ke Jawab',
    kind: 'qa-pairs',
    introRoman:
      'Zindagi mein kai baar humein wazahaten (excuses), mashware, ya tameez se "na" kehna padta hai. Yahan unhi mushkil sawalon ke behtareen jawab hain.',
    qaPairs: [
      {
        id: 'qa-p4',
        situation: 'Der Se Aane Par',
        questionEnglish: 'Why are you late today?',
        questionRoman: 'Aaj aap der se kyun aaye hain?',
        questionFormula: 'Why + are + you + late today?',
        questionWords: [
          { word: 'Why', meaning: 'Kyun' },
          { word: 'late', meaning: 'Der se' },
          { word: 'today', meaning: 'Aaj' },
        ],
        replies: [
          {
            tone: 'Simple',
            english: 'Sorry, there was heavy traffic on the road.',
            romanUrdu: 'Maaf kijiye, sadak par bahut zyada traffic tha.',
            howBuilt: '"There was..." ka matlab hai "wahan tha". Traffic ya bheed ke liye hamesha "There was" use karein.',
            wordMeanings: [
              { word: 'Sorry', meaning: 'Maaf kijiye' },
              { word: 'there was', meaning: 'Wahan tha' },
              { word: 'heavy traffic', meaning: 'Bahut zyada traffic' },
            ],
          },
          {
            tone: 'Polite',
            english: 'I apologize for the delay; my bus arrived late.',
            romanUrdu: 'Der ke liye maazrat chahta hoon; meri bus der se aayi.',
            howBuilt: '"I apologize for the delay" office ya seniors ke liye sabse professional jawab hai.',
            wordMeanings: [
              { word: 'apologize', meaning: 'Maafi mangta hoon' },
              { word: 'delay', meaning: 'Der / Takheer' },
              { word: 'arrived', meaning: 'Pahunchi' },
            ],
          },
          {
            tone: 'Friends',
            english: 'My bad! I woke up half an hour late.',
            romanUrdu: 'Meri galti hai yaar! Main aadha ghanta der se utha.',
            howBuilt: '"My bad!" dostoon mein "meri galti" kehne ka cool tareeqa hai. "Half" mein L aur "hour" mein H silent hain!',
            wordMeanings: [
              { word: 'My bad', meaning: 'Meri galti' },
              { word: 'woke up', meaning: 'Jaaga / Utha' },
              { word: 'half an hour', meaning: 'Aadha ghanta', silentNote: 'L (half) aur H (hour) silent' },
            ],
          },
        ],
      },
      {
        id: 'qa-p5',
        situation: 'Jab Koi Aapki Raye Maange',
        questionEnglish: 'What do you think about this idea?',
        questionRoman: 'Is khayal ke baare mein aapka kya khayal hai?',
        questionFormula: 'What + do you think + about this idea?',
        questionWords: [
          { word: 'What do you think', meaning: 'Aapko kya lagta hai' },
          { word: 'about', meaning: 'Ke baare mein' },
          { word: 'idea', meaning: 'Khayal / Mashwara' },
        ],
        replies: [
          {
            tone: 'Simple',
            english: 'I think it is a really good idea.',
            romanUrdu: 'Mujhe lagta hai yeh waqai ek achha khayal hai.',
            howBuilt: 'Apni raye shuru karne ke liye hamesha "I think..." se shuru karein.',
            wordMeanings: [
              { word: 'I think', meaning: 'Mujhe lagta hai' },
              { word: 'really', meaning: 'Waqai / Sach mein' },
              { word: 'good idea', meaning: 'Achha khayal' },
            ],
          },
          {
            tone: 'Polite',
            english: 'Honestly, I would suggest waiting until Wednesday.',
            romanUrdu: 'Imaandari se kahun to main Budh tak intezaar karne ka mashwara dunga.',
            howBuilt: '"Honestly" (H silent!) aur "I would suggest..." (L silent in would!) se baat mein wazan aata hai.',
            wordMeanings: [
              { word: 'Honestly', meaning: 'Imaandari se', silentNote: 'H silent (aa-nest-li)' },
              { word: 'would suggest', meaning: 'Mashwara dunga', silentNote: 'L silent (wud)' },
              { word: 'until', meaning: 'Tak' },
            ],
          },
          {
            tone: 'Friends',
            english: 'Sounds awesome! Count me in.',
            romanUrdu: 'Zabardast lag raha hai! Mujhe bhi shamil samjho.',
            howBuilt: '"Count me in" ka matlab hai "Main bhi tumhare saath hoon".',
            wordMeanings: [
              { word: 'Sounds awesome', meaning: 'Zabardast lag raha hai' },
              { word: 'Count me in', meaning: 'Mujhe bhi shamil rakho' },
            ],
          },
        ],
      },
      {
        id: 'qa-p6',
        situation: 'Jab Aapko English Samajh Na Aaye',
        questionEnglish: 'Did you get what I just said?',
        questionRoman: 'Kya aapko samajh aaya jo maine abhi kaha?',
        questionFormula: 'Did + you + get + what I just said?',
        questionWords: [
          { word: 'get', meaning: 'Samajhna (spoken mein)' },
          { word: 'what', meaning: 'Jo' },
          { word: 'just said', meaning: 'Abhi kaha' },
        ],
        replies: [
          {
            tone: 'Simple',
            english: 'Sorry, I did not catch that. Could you repeat it?',
            romanUrdu: 'Maaf kijiye, main samajh nahi paya. Kya aap dobara bol sakte hain?',
            howBuilt: 'Yeh line aapki hamesha madad karegi! "Didn\'t catch that" ka matlab hai "baat sun/samajh nahi paya".',
            wordMeanings: [
              { word: 'did not catch', meaning: 'Samajh/sun nahi paya', silentNote: 'T silent in catch' },
              { word: 'repeat', meaning: 'Dobara bolna' },
            ],
          },
          {
            tone: 'Polite',
            english: 'Yes, I got most of it, thank you.',
            romanUrdu: 'Haan, mujhe zyada-tar baat samajh aa gayi, shukriya.',
            howBuilt: '"Most of it" matlab "zyada-tar hissa".',
            wordMeanings: [
              { word: 'got', meaning: 'Samajh gaya' },
              { word: 'most of it', meaning: 'Zyada-tar hissa' },
            ],
          },
          {
            tone: 'Friends',
            english: 'Wait, say that again slowly!',
            romanUrdu: 'Ruko, yeh baat phir se aahista bolo!',
            howBuilt: 'Dostoon se be-takalluf kehne ke liye.',
            wordMeanings: [
              { word: 'Wait', meaning: 'Ruko' },
              { word: 'say that again', meaning: 'Dobara kaho' },
              { word: 'slowly', meaning: 'Aahista' },
            ],
          },
        ],
      },
    ],
  },
  {
    pageNumber: 17,
    partName: 'Part 2 · Interactive Drill',
    partRoman: 'Hissa 2 · Sawal-Jawab Mashq',
    chapterNumber: 5,
    chapterTitle: 'Interactive Q&A Practice Drill',
    chapterRomanTitle: 'Sawal Sunein Aur Sahi Jawab Chunein',
    kind: 'qa-drill',
    introRoman:
      'Yahan aap khud ko test karein! Samne wale ka sawal padhein aur sunein, phir dekhein aapka jawab sahi hai ya nahi aur uska grammar formula kya hai.',
    quizQuestions: [
      {
        id: 'qd-1',
        category: 'Sawal Poochna',
        promptEnglish: 'Kisi se poochhna ho: "Aap kahan rehte hain?" — Sahi English kya hogi?',
        promptRoman: 'Choose the grammatically right spoken English question:',
        options: [
          'Where you live?',
          'Where do you live?',
          'Where are you live?',
          'Where does you live?',
        ],
        correctIndex: 1,
        explanationRoman:
          '"You" ke saath aam aadat/jagah poochne ke liye helping verb "do" zaroor lagta hai: Where + do + you + live?',
      },
      {
        id: 'qd-2',
        category: 'Jawab Dena',
        promptEnglish: 'Koi poochhe: "Could you pass me the water?" — Sabse achha jawab?',
        promptRoman: 'How do you reply politely?',
        options: [
          'Yes, I could.',
          'Sure, here you go!',
          'No, I do not.',
          'Water is there.',
        ],
        correctIndex: 1,
        explanationRoman:
          'Jab koi cheez mangey aur aap de rahe hon, to English mein hamesha kehte hain: "Sure, here you go!" (Bilkul, yeh lijiye!).',
      },
      {
        id: 'qd-3',
        category: 'Sawal Poochna',
        promptEnglish: 'Kisi se poochhna ho: "Tum kal kyun nahi aaye?" — Sahi jumla?',
        promptRoman: 'Select the right Past question:',
        options: [
          'Why did you not come yesterday?',
          'Why you did not came yesterday?',
          'Why do you not came yesterday?',
          'Why did you not came yesterday?',
        ],
        correctIndex: 0,
        explanationRoman:
          'Past mein "did" aane ke baad verb ki 1st form ("come") lagti hai, "came" nahi!',
      },
      {
        id: 'qd-4',
        category: 'Silent Letter Sawal',
        promptEnglish: 'In mein se kis lafz mein "L" silent hai ("shud" bola jata hai)?',
        promptRoman: 'Pick the word with a silent L:',
        options: ['Always', 'Should', 'Hello', 'Listen'],
        correctIndex: 1,
        explanationRoman:
          '"Should" mein L bilkul silent hota hai aur isay "shud" bolte hain. "Listen" mein T silent hota hai.',
      },
    ],
  },
  {
    pageNumber: 18,
    partName: 'Part 3 · Friends Chat',
    partRoman: 'Hissa 3 · Dostoon Se Chatting',
    chapterNumber: 6,
    chapterTitle: 'Dostoon Se English Chat Kaise Karein (WhatsApp & Texting)',
    chapterRomanTitle: 'Normal Chatting, Haal-Chaal Aur Natural Jawab',
    kind: 'friend-chat',
    illustration: '/src/assets/images/conversation_cafe_scene_1797150457781.jpg',
    introRoman:
      'Chat karte waqt log lambi kitabi English nahi bolte! Woh chhote, pyare aur natural messages bhejte hain. Kisi bhi chat bubble par tap karke har lafz ka matlab aur sentence formula dekhein.',
    chatSections: [
      {
        title: 'Chat 1: Shaam Ko Dost Se Haal-Chaal Aur Plan',
        romanSubtitle: 'Bilkul aam WhatsApp chat jaise dost aapas mein karte hain',
        messages: [
          {
            id: 'c1-m1',
            sender: 'me',
            senderName: 'You',
            time: '6:10 PM',
            english: 'Hey bro, what is up? Are you free tonight?',
            romanUrdu: 'Arre bhai, kya haal hai? Kya aaj raat farigh ho?',
            howBuilt:
              '"What is up?" (ya short mein "Wassup?") dostoon se haal poochne ka sabse common tareeqa hai. "Are you free..." = Kya tum farigh ho?',
            wordMeanings: [
              { word: 'Hey bro', meaning: 'Arre bhai' },
              { word: 'what is up', meaning: 'Kya chal raha hai / Kya haal hai' },
              { word: 'free', meaning: 'Farigh' },
              { word: 'tonight', meaning: 'Aaj raat', silentNote: 'GH silent (tu-naa-it)' },
            ],
          },
          {
            id: 'c1-m2',
            sender: 'friend',
            senderName: 'Bilal',
            time: '6:12 PM',
            english: 'Nothing much, just chilling at home. Why, what is the plan?',
            romanUrdu: 'Kuch khaas nahi, bas ghar pe aaram kar raha hoon. Kyun, kya plan hai?',
            howBuilt:
              '"Nothing much" + "just chilling" (bas aaram/timepass karna) — "What is up?" ka sabse natural jawab!',
            wordMeanings: [
              { word: 'Nothing much', meaning: 'Kuch khaas nahi' },
              { word: 'just', meaning: 'Bas' },
              { word: 'chilling', meaning: 'Aaram / Maze kar raha' },
              { word: 'at home', meaning: 'Ghar par' },
              { word: 'plan', meaning: 'Mansuba / Plan' },
            ],
            slangTip: '"Chilling" = relax karna. Dostoon mein bahut use hota hai.',
          },
          {
            id: 'c1-m3',
            sender: 'me',
            senderName: 'You',
            time: '6:13 PM',
            english: 'Let us catch up for chai around eight. I will pick you up.',
            romanUrdu: 'Chalo aath baje ke qareeb chai ke liye milte hain. Main tumhein pick kar lunga.',
            howBuilt:
              '"Let us" (short: "Let\'s") ka matlab hai "Chalo karte hain". "Catch up" = purane dostoon ka mil kar gup-shup karna.',
            wordMeanings: [
              { word: 'Let us', meaning: 'Chalo' },
              { word: 'catch up', meaning: 'Milna aur baatein karna', silentNote: 'T silent in catch' },
              { word: 'around eight', meaning: 'Takreeban aath baje', silentNote: 'GH silent in eight' },
              { word: 'pick up', meaning: 'Ghar se saath le lena' },
            ],
          },
          {
            id: 'c1-m4',
            sender: 'friend',
            senderName: 'Bilal',
            time: '6:14 PM',
            english: 'Sounds great! Text me when you leave your house.',
            romanUrdu: 'Zabardast! Jab ghar se niklo to mujhe message kar dena.',
            howBuilt:
              'Future ki baat hone ke bawajood "when" ke baad "will" nahi lagta — seedha "when you leave" bolte hain!',
            wordMeanings: [
              { word: 'Sounds great', meaning: 'Bahut badhiya lag raha hai' },
              { word: 'Text me', meaning: 'Mujhe message karna' },
              { word: 'when', meaning: 'Jab' },
              { word: 'leave', meaning: 'Niklo' },
            ],
          },
        ],
      },
    ],
  },
  {
    pageNumber: 19,
    partName: 'Part 3 · Friends Chat',
    partRoman: 'Hissa 3 · Chat Shortcuts aur Slang',
    chapterNumber: 6,
    chapterTitle: 'WhatsApp Shortcuts & Modern Chatting',
    chapterRomanTitle: 'BRB, LMK, BTW, IDK, OMW — Dost Kya Likhte Hain?',
    kind: 'friend-chat',
    introRoman:
      'Agar aapka dost chat mein "BRB", "LMK", "OMW", ya "WYD" likhe to confuse na hon! Yahan sabse zaroori chat shortcuts aur unka asli istemal hai.',
    slangList: [
      {
        short: 'BRB',
        fullForm: 'Be Right Back',
        romanMeaning: 'Bas abhi aaya (2 minute mein wapas aata hoon)',
        example: 'Hold on, BRB — someone is knocking at the door.',
        exampleRoman: 'Ruko, abhi aaya — koi darwaze par dastak de raha hai.',
      },
      {
        short: 'LMK',
        fullForm: 'Let Me Know',
        romanMeaning: 'Mujhe bata dena / Khabar kar dena',
        example: 'LMK when you reach home safely.',
        exampleRoman: 'Jab khairiyat se ghar pahunch jao to mujhe bata dena.',
      },
      {
        short: 'OMW',
        fullForm: 'On My Way',
        romanMeaning: 'Raaste mein hoon (aa raha hoon)',
        example: 'Just left the office, OMW!',
        exampleRoman: 'Abhi office se nikla hoon, raaste mein hoon!',
      },
      {
        short: 'BTW',
        fullForm: 'By The Way',
        romanMeaning: 'Waise ek baat bataun / Baat se baat nikli',
        example: 'BTW, did you check the match score?',
        exampleRoman: 'Waise, kya tumne match ka score dekha?',
      },
      {
        short: 'IDK',
        fullForm: 'I Do Not Know',
        romanMeaning: 'Mujhe nahi pata',
        example: 'IDK if he is coming tonight.',
        exampleRoman: 'Mujhe nahi pata ke woh aaj raat aa raha hai ya nahi.',
      },
      {
        short: 'TBH / NGL',
        fullForm: 'To Be Honest / Not Gonna Lie',
        romanMeaning: 'Sach kahun to / Jhoot nahi bolunga',
        example: 'TBH, I was really tired yesterday.',
        exampleRoman: 'Sach kahun to main kal bahut thaka hua tha.',
      },
      {
        short: 'WYD / HBU',
        fullForm: 'What You Doing? / How About You?',
        romanMeaning: 'Kya kar rahe ho? / Tumhara kya haal?',
        example: 'Just watching a movie. WYD?',
        exampleRoman: 'Bas film dekh raha hoon. Tum kya kar rahe ho?',
      },
      {
        short: 'ASAP',
        fullForm: 'As Soon As Possible',
        romanMeaning: 'Jitni jaldi ho sake',
        example: 'Please send me that photo ASAP.',
        exampleRoman: 'Meharbani karke woh tasveer mujhe jitni jaldi ho sake bhej do.',
      },
    ],
  },
  {
    pageNumber: 20,
    partName: 'Part 3 · Friends Chat',
    partRoman: 'Hissa 3 · Mazaak, Madad aur Maafi',
    chapterNumber: 7,
    chapterTitle: 'Dostoon Se Madad Mangna, Mazaak Aur Maafi',
    chapterRomanTitle: 'Dil Jeetne Wale Real Chat Sentences',
    kind: 'friend-chat',
    introRoman:
      'Dostoon se kaam bolna ho, der hone par maafi mangni ho, ya dost ki tareef karni ho — yeh chat thread aapke liye har roz kaam aayega.',
    chatSections: [
      {
        title: 'Chat 2: Madad Mangna, Tareef Aur Maafi',
        romanSubtitle: 'Warm aur dostana andaaz mein baat karne ka tareeqa',
        messages: [
          {
            id: 'c2-m1',
            sender: 'me',
            senderName: 'You',
            time: '11:20 AM',
            english: 'Hey, could you do me a quick favor?',
            romanUrdu: 'Yaar, kya tum mera ek chhota sa kaam kar doge?',
            howBuilt:
              '"Do me a favor" ka matlab hai "mera ek kaam / ehsaan kar dena". Isay bolne se dost khushi se madad karta hai.',
            wordMeanings: [
              { word: 'could you', meaning: 'Kya tum kar sakte ho', silentNote: 'L silent (kud)' },
              { word: 'do me a favor', meaning: 'Mera ek kaam kar do' },
              { word: 'quick', meaning: 'Chhota / Jaldi wala' },
            ],
          },
          {
            id: 'c2-m2',
            sender: 'friend',
            senderName: 'Sara',
            time: '11:21 AM',
            english: 'Of course! Tell me, what do you need?',
            romanUrdu: 'Bilkul! Bato, kya chahiye?',
            howBuilt:
              '"Of course" = Bilkul / Zaroor! Aur "What do you need?" = Tumhein kya chahiye?',
            wordMeanings: [
              { word: 'Of course', meaning: 'Bilkul / Zaroor' },
              { word: 'Tell me', meaning: 'Mujhe batao' },
              { word: 'need', meaning: 'Zaroorat hona' },
            ],
          },
          {
            id: 'c2-m3',
            sender: 'me',
            senderName: 'You',
            time: '11:23 AM',
            english: 'Can you send me yesterday\'s notes? I missed the class.',
            romanUrdu: 'Kya tum mujhe kal ke notes bhej sakti ho? Meri class chhoot gayi thi.',
            howBuilt:
              '"Yesterday\'s notes" mein apostrophe (\'s) ka matlab "kal KE notes" hai.',
            wordMeanings: [
              { word: 'send me', meaning: 'Mujhe bhejo' },
              { word: 'yesterday\'s', meaning: 'Kal ke' },
              { word: 'missed', meaning: 'Chhoot gayi' },
            ],
          },
          {
            id: 'c2-m4',
            sender: 'friend',
            senderName: 'Sara',
            time: '11:24 AM',
            english: 'Just sent them! No worries at all, take care.',
            romanUrdu: 'Abhi bhej diye! Koi baat nahi bilkul, apna khayal rakhna.',
            howBuilt:
              '"No worries" ya "Don\'t mention it" = "Koi baat nahi / Chinta mat karo".',
            wordMeanings: [
              { word: 'Just sent', meaning: 'Abhi bhej diye' },
              { word: 'No worries', meaning: 'Koi masla nahi' },
              { word: 'take care', meaning: 'Khayal rakhna' },
            ],
          },
        ],
      },
    ],
  },
  {
    pageNumber: 21,
    partName: 'Part 3 · Friends Chat',
    partRoman: 'Hissa 3 · Late Reply, Group Chat & Khabar Par Reaction',
    chapterNumber: 7,
    chapterTitle: 'Late Reply, Group Hangout & Achhi Khabar Par Chat',
    chapterRomanTitle: 'Jab Dost Der Se Jawab De Ya Koi Nayi Khabar Sunaye',
    kind: 'friend-chat',
    introRoman:
      'Agar aap kisi dost ka message der se dekhein, ya dost koi khush-khabri sunaye, ya group mein ghoomne ka plan bane — to chat mein kya likhein? Neeche dekhein!',
    chatSections: [
      {
        title: 'Chat 3: Late Reply, Mubarakbad Aur Weekend Group Plan',
        romanSubtitle: 'Bilkul real-life friends WhatsApp chat',
        messages: [
          {
            id: 'c3-m1',
            sender: 'me',
            senderName: 'You',
            time: '9:15 PM',
            english: 'Sorry for the late reply! I was stuck in traffic all evening.',
            romanUrdu: 'Der se jawab dene ke liye maafi! Main poori shaam traffic mein phansa hua tha.',
            howBuilt:
              '"Sorry for the late reply" sabse zaroori chat phrase hai. "Stuck in traffic" = Traffic mein phans jana.',
            wordMeanings: [
              { word: 'late reply', meaning: 'Der se jawab' },
              { word: 'stuck', meaning: 'Phansa hua' },
              { word: 'all evening', meaning: 'Poori shaam' },
            ],
          },
          {
            id: 'c3-m2',
            sender: 'friend',
            senderName: 'Zain',
            time: '9:17 PM',
            english: 'It is totally fine! Guess what? I finally got the new job!',
            romanUrdu: 'Bilkul koi baat nahi! Andaza lagao kya hua? Mujhe aakhirkaar nayi naukri mil gayi!',
            howBuilt:
              '"Guess what?" (U silent in guess!) bol kar dost ko koi excited khabar sunayi jati hai.',
            wordMeanings: [
              { word: 'totally fine', meaning: 'Bilkul theek / Koi masla nahi' },
              { word: 'Guess what', meaning: 'Andaza lagao kya hua', silentNote: 'U silent (ges)' },
              { word: 'finally', meaning: 'Aakhirkaar' },
            ],
          },
          {
            id: 'c3-m3',
            sender: 'me',
            senderName: 'You',
            time: '9:18 PM',
            english: 'Wait, really?! No way! Huge congratulations, you deserve it!',
            romanUrdu: 'Ruko, sach mein?! Kamaal ho gaya! Bahut bahut mubarak ho, tum iske haqdar the!',
            howBuilt:
              'Khushi aur hairat dikhane ke liye "Wait, really?!" aur "No way!" kehte hain.',
            wordMeanings: [
              { word: 'No way', meaning: 'Sach mein / Yaqeen nahi aata' },
              { word: 'congratulations', meaning: 'Mubarakbad' },
              { word: 'deserve', meaning: 'Haqdar hona' },
            ],
          },
          {
            id: 'c3-m4',
            sender: 'friend',
            senderName: 'Zain',
            time: '9:20 PM',
            english: 'Thanks a ton, bro! Dinner is on me this weekend. Are you guys in?',
            romanUrdu: 'Bahut bahut shukriya bhai! Is weekend khana meri taraf se hai. Kya tum log aa rahe ho?',
            howBuilt:
              '"Dinner is on me" = Aaj ka bill/khana meri taraf se! "Are you guys in?" = Kya aap sab shamil hain?',
            wordMeanings: [
              { word: 'Thanks a ton', meaning: 'Bahut zyada shukriya' },
              { word: 'on me', meaning: 'Meri taraf se (treat)' },
              { word: 'Are you in', meaning: 'Kya tum shamil ho' },
            ],
          },
        ],
      },
    ],
  },
];
