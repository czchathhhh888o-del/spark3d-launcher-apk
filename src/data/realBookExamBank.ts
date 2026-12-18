import { ALL_DICTIONARY_COMPACT_PAGES } from './coreSpoken3000All';

export type ExamTopic =
  | 'All'
  | 'Vocabulary'
  | 'Grammar & Modals'
  | 'Silent Letters'
  | 'Bol-Chaal';

export interface ExamQuestion {
  id: string;
  topic: Exclude<ExamTopic, 'All'>;
  kind: 'mcq' | 'listening';
  promptEnglish: string;
  promptRoman: string;
  audioText?: string;
  options: string[];
  correctIndex: number;
  explanationRoman: string;
}

interface CuratedQuestionSeed {
  id: string;
  topic: Exclude<ExamTopic, 'All'>;
  promptEnglish: string;
  promptRoman: string;
  options: [string, string, string, string];
  correctIndex: number;
  explanationRoman: string;
}

const CURATED_BOOK_QUESTIONS: CuratedQuestionSeed[] = [
  // GRAMMAR & MODALS (Can/Could, Tenses, Prepositions, Desi Fixes)
  {
    id: 'bk-gm-1',
    topic: 'Grammar & Modals',
    promptEnglish: 'Excuse me, ___ you please speak a little slower?',
    promptRoman: 'Kisi anjaan ya office mein adab se poochhne ke liye sahi lafz chunein:',
    options: ['could', 'can able', 'did', 'shall'],
    correctIndex: 0,
    explanationRoman: 'Bade adab aur izzat se madad ya guzarish karne ke liye "Could you please..." sabse sahi hota hai.',
  },
  {
    id: 'bk-gm-2',
    topic: 'Grammar & Modals',
    promptEnglish: 'When I was a child, I ___ run very fast.',
    promptRoman: 'Guzre waqt (bachpan) ki taaqat batane ke liye sahi lafz lagayein:',
    options: ['can', 'could', 'must', 'am able'],
    correctIndex: 1,
    explanationRoman: '"When I was a child" guzre waqt (Past) ki baat hai, is liye "could" lagta hai.',
  },
  {
    id: 'bk-gm-3',
    topic: 'Grammar & Modals',
    promptEnglish: 'In mein se bilkul SAHIH English jumla kaun sa hai?',
    promptRoman: '"Can" aur "able to" ka sahi istemal pehchanein:',
    options: [
      'I can able to speak English.',
      'I can to speak English.',
      'I can speak English.',
      'I cans speak English.',
    ],
    correctIndex: 2,
    explanationRoman: '"Can" ke baad kabhi "able to", "to", ya "-s" nahi lagta — seedha Verb ki 1st form ("speak") aati hai.',
  },
  {
    id: 'bk-gm-4',
    topic: 'Grammar & Modals',
    promptEnglish: 'Our flight leaves ___ Friday ___ 9:00 PM.',
    promptRoman: 'Din aur ghadi ke waqt ke saath sahi prepositions lagayein:',
    options: ['in / on', 'on / at', 'at / in', 'by / on'],
    correctIndex: 1,
    explanationRoman: 'Din (Friday) se pehle "on" aur exact ghadi ke waqt (9:00 PM) se pehle "at" aata hai.',
  },
  {
    id: 'bk-gm-5',
    topic: 'Grammar & Modals',
    promptEnglish: 'We have lived in this house ___ 2018.',
    promptRoman: 'Shuruat ka saal (2018) batane ke liye kya lagta hai?',
    options: ['for', 'since', 'from', 'during'],
    correctIndex: 1,
    explanationRoman: 'Pakke waqt ya saal ke naam (2018, Monday, morning) ke liye "since" aur muddat (5 years) ke liye "for" lagta hai.',
  },
  {
    id: 'bk-gm-6',
    topic: 'Grammar & Modals',
    promptEnglish: '___ she go to the office yesterday?',
    promptRoman: 'Kal (Past) ka sawal banane ke liye sahi helping verb chunein:',
    options: ['Does', 'Do', 'Did', 'Was'],
    correctIndex: 2,
    explanationRoman: '"Yesterday" (kal) ka sawal Verb 1 ("go") ke saath "Did" se banta hai.',
  },
  {
    id: 'bk-gm-7',
    topic: 'Grammar & Modals',
    promptEnglish: 'If it rains tomorrow, we ___ at home.',
    promptRoman: 'First Conditional ka sahi jawab chunein:',
    options: ['stayed', 'will stay', 'are stay', 'staying'],
    correctIndex: 1,
    explanationRoman: '"If + Present (rains)" ke baad doosre hisse mein "will + Verb 1" (will stay) aata hai.',
  },
  {
    id: 'bk-gm-8',
    topic: 'Grammar & Modals',
    promptEnglish: 'She ___ not drink coffee in the evening.',
    promptRoman: 'Present Simple Negative mein "She" ke saath kya aata hai?',
    options: ['do', 'does', 'is', 'did'],
    correctIndex: 1,
    explanationRoman: 'He, She, It aur ek naam ke saath Present Simple negative mein "does not" lagta hai.',
  },
  {
    id: 'bk-gm-9',
    topic: 'Grammar & Modals',
    promptEnglish: 'Sorry, I was stuck in traffic so I ___ attend the meeting last night.',
    promptRoman: 'Kal raat "nahi aa saka" ke liye sahi lafz chunein:',
    options: ["can't", "couldn't", "don't can", 'not could'],
    correctIndex: 1,
    explanationRoman: 'Guzre waqt mein "nahi kar saka" ke liye "couldn\'t" (could not) aata hai.',
  },
  {
    id: 'bk-gm-10',
    topic: 'Grammar & Modals',
    promptEnglish: 'You ___ wear a seatbelt while driving — it is the law.',
    promptRoman: 'Qanooni ya bilkul lazmi kaam batane ke liye kya lagta hai?',
    options: ['must', 'might', 'could', 'would'],
    correctIndex: 0,
    explanationRoman: 'Jo kaam bilkul zaroori ya qanoonan lazmi ho, uske liye "must" use hota hai.',
  },
  {
    id: 'bk-gm-11',
    topic: 'Grammar & Modals',
    promptEnglish: 'I ___ to live near the market, but now I live uptown.',
    promptRoman: 'Purani aadat ("pehle rehta tha") batane ka sahi tareeqa:',
    options: ['used', 'use', 'am used', 'was use'],
    correctIndex: 0,
    explanationRoman: 'Maazi ki aadat ke liye "used to + Verb 1" bola jata hai.',
  },
  {
    id: 'bk-gm-12',
    topic: 'Grammar & Modals',
    promptEnglish: 'By next year, I ___ speak English much better.',
    promptRoman: 'Aane wale waqt (Future) ke liye sahi jumla:',
    options: ['will', 'was', 'did', 'had'],
    correctIndex: 0,
    explanationRoman: 'Future plan ya ummeed ke liye "will + Verb 1" lagta hai.',
  },

  // SILENT LETTERS & PRONUNCIATION
  {
    id: 'bk-sl-1',
    topic: 'Silent Letters',
    promptEnglish: '"Could", "Should" aur "Would" mein kaun sa harf hamesha SILENT hota hai?',
    promptRoman: 'Teeno lafzon ko bolte waqt kaun sa letter nahi bola jata?',
    options: ['U', 'L', 'D', 'O'],
    correctIndex: 1,
    explanationRoman: 'Teeno mein "L" bilkul silent hota hai — inhein "kud", "shud", "wud" padha jata hai.',
  },
  {
    id: 'bk-sl-2',
    topic: 'Silent Letters',
    promptEnglish: '"Knowledge" aur "Knife" mein kaun sa letter SILENT hai?',
    promptRoman: 'Shuruat ka silent harf pehchanein:',
    options: ['N', 'K', 'E', 'G'],
    correctIndex: 1,
    explanationRoman: 'Jab "kn" shuru mein aaye to "K" silent rehta hai ("naa-ij", "naa-if").',
  },
  {
    id: 'bk-sl-3',
    topic: 'Silent Letters',
    promptEnglish: '"Wednesday" aur "Sandwich" mein aam taur par kaun sa letter SILENT rehta hai?',
    promptRoman: 'Bol-chaal mein kaun sa letter nahi bola jata?',
    options: ['W', 'N', 'D (pehla D)', 'S'],
    correctIndex: 2,
    explanationRoman: '"Wednesday" ko "wenz-day" aur "Sandwich" ko "san-wich" bola jata hai — D silent rehta hai.',
  },
  {
    id: 'bk-sl-4',
    topic: 'Silent Letters',
    promptEnglish: '"Honest" aur "Hour" ka sahih talaffuz (pronunciation) kya hai?',
    promptRoman: 'In dono lafzon mein shuruat ki aawaz kya hoti hai?',
    options: ['H ke saath ("Ho-nest", "Ha-war")', 'H silent ("O-nest", "Aa-war")', 'N silent', 'R silent'],
    correctIndex: 1,
    explanationRoman: '"Honest", "Hour", aur "Honor" mein shuru ka H bilkul silent hota hai.',
  },
  {
    id: 'bk-sl-5',
    topic: 'Silent Letters',
    promptEnglish: 'In mein se kis lafz mein "P" bilkul SILENT hai?',
    promptRoman: 'Sahi lafz chunein jismein P ki aawaz nahi nikalti:',
    options: ['Paper', 'Receipt', 'People', 'Promise'],
    correctIndex: 1,
    explanationRoman: '"Receipt" ko "ri-seet" padhte hain — is mein "P" bilkul silent hai!',
  },
  {
    id: 'bk-sl-6',
    topic: 'Silent Letters',
    promptEnglish: '"Thumb", "Comb" aur "Plumber" mein kaun sa letter SILENT hota hai?',
    promptRoman: '"mb" saath aane par kaun sa letter chhup jata hai?',
    options: ['M', 'B', 'U', 'T'],
    correctIndex: 1,
    explanationRoman: 'Lafz ke aakhir mein "mb" aaye to "B" silent ho jata hai ("tham", "kom", "pla-mar").',
  },
  {
    id: 'bk-sl-7',
    topic: 'Silent Letters',
    promptEnglish: '"Listen", "Often" aur "Castle" mein kaun sa letter SILENT hai?',
    promptRoman: 'Teeno lafzon mein common silent letter pehchanein:',
    options: ['S', 'T', 'L', 'N'],
    correctIndex: 1,
    explanationRoman: '"Listen" (li-san), "Castle" (kaa-sal) aur "Often" (o-fan) mein "T" silent hota hai.',
  },
  {
    id: 'bk-sl-8',
    topic: 'Silent Letters',
    promptEnglish: '"Wristwatch" aur "Write" mein shuru ka kaun sa letter SILENT hai?',
    promptRoman: '"wr" se shuru hone wale lafzon ka rule batayein:',
    options: ['R', 'W', 'S', 'T'],
    correctIndex: 1,
    explanationRoman: 'Jab "wr" shuru mein aaye to "W" silent rehta hai ("rist-woch", "raait").',
  },

  // BOL-CHAAL & DESI MISTAKES FIX
  {
    id: 'bk-bc-1',
    topic: 'Bol-Chaal',
    promptEnglish: 'Apne cousin ka taaruf karwane ka SAHIH natural tareeqa kya hai?',
    promptRoman: 'Desi galti se bachte hue sahi jumla chunein:',
    options: [
      'He is my cousin brother.',
      'He is my cousin.',
      'Myself cousin he is.',
      'He is brother cousin mine.',
    ],
    correctIndex: 1,
    explanationRoman: 'English mein "cousin brother" ya "cousin sister" nahi bolte — sirf "cousin" bolna kafi aur sahih hai.',
  },
  {
    id: 'bk-bc-2',
    topic: 'Bol-Chaal',
    promptEnglish: 'Apna naam batane ka sabse natural aur professional tareeqa:',
    promptRoman: 'Interview ya kisi se milte waqt kya bolein?',
    options: [
      'Myself Hamza.',
      'My name Hamza.',
      "I'm Hamza. / My name is Hamza.",
      'Me Hamza here.',
    ],
    correctIndex: 2,
    explanationRoman: '"Myself Hamza" galat hai; hamesha "I am..." ya "My name is..." bolein.',
  },
  {
    id: 'bk-bc-3',
    topic: 'Bol-Chaal',
    promptEnglish: '"Light chala dein" ya "Pankha band kar dein" ko English mein kya bolenge?',
    promptRoman: 'Batti/Pankhe ke liye "open/close" ki jagah kya sahi hai?',
    options: [
      'Open the light / Close the fan',
      'Turn on the light / Turn off the fan',
      'Start the light / Finish the fan',
      'Give the light / Cut the fan',
    ],
    correctIndex: 1,
    explanationRoman: 'Bijli ki cheezon ke liye "turn on" (chalana) aur "turn off" (band karna) bolte hain.',
  },
  {
    id: 'bk-bc-4',
    topic: 'Bol-Chaal',
    promptEnglish: 'Agar phone par kisi ki baat samajh na aaye to adab se kya bolein?',
    promptRoman: 'Sabse natural aur polite jumla chunein:',
    options: [
      'What? Speak loud!',
      "Sorry, I didn't catch that. Could you repeat it?",
      'My ear no listen.',
      'Tell again fast.',
    ],
    correctIndex: 1,
    explanationRoman: '"Sorry, I didn\'t catch that" movies aur rozmarra English mein sabse pyara jumla hai.',
  },
  {
    id: 'bk-bc-5',
    topic: 'Bol-Chaal',
    promptEnglish: 'Restaurant ya cafe mein chai mangwane ka sabse tameezdar tareeqa:',
    promptRoman: '"I want" ki jagah kya zyada polite hai?',
    options: [
      'Give me one tea now.',
      'I would like a cup of tea, please.',
      'Bring tea fast.',
      'I am wanting tea.',
    ],
    correctIndex: 1,
    explanationRoman: '"I would like..." order karne aur khwahish zahir karne ka sabse shaaista tareeqa hai.',
  },
  {
    id: 'bk-bc-6',
    topic: 'Bol-Chaal',
    promptEnglish: '"We ran out of sugar" ka asli matlab kya hai?',
    promptRoman: 'Is phrasal verb ka matlab pehchanein:',
    options: [
      'Hum cheeni le kar bahar bhaage',
      'Ghar mein cheeni khatam ho gayi hai',
      'Cheeni meethi nahi hai',
      'Cheeni zameen par gir gayi',
    ],
    correctIndex: 1,
    explanationRoman: '"Run out of..." ka matlab hai kisi cheez ka bilkul khatam ho jana.',
  },
  {
    id: 'bk-bc-7',
    topic: 'Bol-Chaal',
    promptEnglish: 'Agar koi kahe "Take it easy!" to uska kya matlab hota hai?',
    promptRoman: 'Movies aur doston mein bole jane wale is idiom ka matlab:',
    options: [
      'Tezi se kaam karo',
      'Aaram karein / Tension na lein',
      'Yeh cheez utha lo',
      'Bahut mushkil hai',
    ],
    correctIndex: 1,
    explanationRoman: '"Take it easy" matlab sukoon karein, gussa ya fikr na karein.',
  },
  {
    id: 'bk-bc-8',
    topic: 'Bol-Chaal',
    promptEnglish: 'Dukaan par "Yeh kitne ka hai?" poochhne ka SAHIH tareeqa:',
    promptRoman: 'Price poochhne ka sahi sawal chunein:',
    options: [
      'How many rupees this?',
      'How much is this?',
      'What price number?',
      'How much money cost?',
    ],
    correctIndex: 1,
    explanationRoman: 'Qeemat poochhne ke liye hamesha "How much is this?" ya "How much does this cost?" bolte hain.',
  },
  {
    id: 'bk-bc-9',
    topic: 'Bol-Chaal',
    promptEnglish: 'Kisi ki sehat kharab ho to "Cardiologist" kis cheez ka doctor hota hai?',
    promptRoman: 'Book ke Doctors Guide se yaad karein:',
    options: ['Aankhon ka doctor', 'Dil (Heart) ka doctor', 'Haddiyon ka doctor', 'Daanton ka doctor'],
    correctIndex: 1,
    explanationRoman: 'Cardiologist = Dil (Heart) ka mahir doctor.',
  },
  {
    id: 'bk-bc-10',
    topic: 'Bol-Chaal',
    promptEnglish: 'Desi mistake theek karein: "Please return back my book."',
    promptRoman: '"Return" ke saath kya galti hai?',
    options: [
      '"Return" ka matlab hi wapas karna hai — "back" nahi aayega',
      '"Please" nahi aana chahiye',
      '"My" ki jagah "me" lagana hoga',
      'Jumla bilkul theek hai',
    ],
    correctIndex: 0,
    explanationRoman: '"Return" mein pehle se "wapas" shamil hai, is liye "return my book" ya "give back my book" sahi hai.',
  },
];

function shuffleArray<T>(items: T[]): T[] {
  const arr = [...items];
  for (let i = arr.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr;
}

function buildDynamicVocabAndListeningQuestions(
  vocabCount: number,
  listeningCount: number
): ExamQuestion[] {
  const pool: Array<{ word: string; romanMeaning: string; pos: string; example: string }> = [];
  const seen = new Set<string>();

  for (const page of ALL_DICTIONARY_COMPACT_PAGES) {
    for (const [word, pos, , romanMeaning, example] of page.entries) {
      const clean = word.trim();
      const key = clean.toLowerCase();
      if (!clean || clean.includes(' ') || seen.has(key)) continue;
      if (romanMeaning.length < 3 || romanMeaning.length > 55) continue;
      seen.add(key);
      pool.push({ word: clean, romanMeaning: romanMeaning.trim(), pos, example });
    }
  }

  const pickedTargets = shuffleArray(pool).slice(0, vocabCount + listeningCount);
  const questions: ExamQuestion[] = [];

  pickedTargets.forEach((target, idx) => {
    const distractors = shuffleArray(
      pool.filter(
        (candidate) =>
          candidate.word.toLowerCase() !== target.word.toLowerCase() &&
          candidate.romanMeaning.toLowerCase() !== target.romanMeaning.toLowerCase()
      )
    ).slice(0, 3);

    if (distractors.length < 3) return;

    const isListening = idx >= vocabCount;

    if (isListening) {
      // Listening test: hear the English word and identify which English word was spoken
      const sameLetterPool = pool.filter(
        (c) =>
          c.word.toLowerCase() !== target.word.toLowerCase() &&
          c.word[0]?.toLowerCase() === target.word[0]?.toLowerCase()
      );
      const chosenWords = shuffleArray(sameLetterPool).slice(0, 3);
      const finalDistractorWords =
        chosenWords.length === 3 ? chosenWords : distractors;

      const rawOpts = [target.word, ...finalDistractorWords.map((d) => d.word)];
      const shuffledOpts = shuffleArray(rawOpts);
      const correctIndex = shuffledOpts.indexOf(target.word);

      questions.push({
        id: `dyn-lis-${idx}-${target.word}`,
        topic: 'Vocabulary',
        kind: 'listening',
        promptEnglish: 'Speaker par tap karke aawaz sunein — aapne kaun sa English lafz suna?',
        promptRoman: 'Audio sun kar sahih English lafz chunein (asli listening test — jawab check ke baad milega).',
        audioText: target.word,
        options: shuffledOpts,
        correctIndex,
        explanationRoman: `Sahi lafz "${target.word}" hai — matlab: "${target.romanMeaning}". Misal: "${target.example}"`,
      });
    } else if (idx % 2 === 0) {
      // English -> Roman Urdu meaning
      const rawOpts = [target.romanMeaning, ...distractors.map((d) => d.romanMeaning)];
      const shuffledOpts = shuffleArray(rawOpts);
      const correctIndex = shuffledOpts.indexOf(target.romanMeaning);

      questions.push({
        id: `dyn-voc-er-${idx}-${target.word}`,
        topic: 'Vocabulary',
        kind: 'mcq',
        promptEnglish: `"${target.word}" (${target.pos}) ka sahih Roman Urdu matlab kya hai?`,
        promptRoman: `Misal: "${target.example}"`,
        audioText: target.word,
        options: shuffledOpts,
        correctIndex,
        explanationRoman: `"${target.word}" ka sahih matlab "${target.romanMeaning}" hai.`,
      });
    } else {
      // Roman Urdu -> English word
      const rawOpts = [target.word, ...distractors.map((d) => d.word)];
      const shuffledOpts = shuffleArray(rawOpts);
      const correctIndex = shuffledOpts.indexOf(target.word);

      questions.push({
        id: `dyn-voc-re-${idx}-${target.word}`,
        topic: 'Vocabulary',
        kind: 'mcq',
        promptEnglish: `"${target.romanMeaning}" ke liye sahih English lafz kaun sa hai?`,
        promptRoman: 'Dictionary (4,140 words) se sahih English lafz chunein:',
        options: shuffledOpts,
        correctIndex,
        explanationRoman: `"${target.romanMeaning}" ki sahih English "${target.word}" hai. Misal: "${target.example}"`,
      });
    }
  });

  return questions;
}

function hydrateCurated(seed: CuratedQuestionSeed): ExamQuestion {
  const indexed = seed.options.map((text, i) => ({
    text,
    isCorrect: i === seed.correctIndex,
  }));
  const shuffled = shuffleArray(indexed);
  const newCorrectIdx = shuffled.findIndex((x) => x.isCorrect);

  return {
    id: seed.id,
    topic: seed.topic,
    kind: 'mcq',
    promptEnglish: seed.promptEnglish,
    promptRoman: seed.promptRoman,
    options: shuffled.map((x) => x.text),
    correctIndex: newCorrectIdx,
    explanationRoman: seed.explanationRoman,
  };
}

export function generateBookExam(
  totalQuestions: number,
  topicFilter: ExamTopic
): ExamQuestion[] {
  if (topicFilter === 'Vocabulary') {
    const listenCount = Math.max(3, Math.floor(totalQuestions * 0.25));
    const vocabCount = totalQuestions - listenCount;
    return shuffleArray(buildDynamicVocabAndListeningQuestions(vocabCount, listenCount));
  }

  if (topicFilter !== 'All') {
    const matchingCurated = shuffleArray(
      CURATED_BOOK_QUESTIONS.filter((q) => q.topic === topicFilter)
    ).map(hydrateCurated);

    if (matchingCurated.length >= totalQuestions) {
      return matchingCurated.slice(0, totalQuestions);
    }
    const extraVocab = buildDynamicVocabAndListeningQuestions(
      totalQuestions - matchingCurated.length,
      0
    );
    return [...matchingCurated, ...extraVocab].slice(0, totalQuestions);
  }

  // Complete Mixed Book Exam: ~50% Grammar/Silent/Bol-Chaal + ~50% Vocab/Listening
  const curatedTarget = Math.min(CURATED_BOOK_QUESTIONS.length, Math.ceil(totalQuestions * 0.52));
  const curatedPart = shuffleArray(CURATED_BOOK_QUESTIONS)
    .slice(0, curatedTarget)
    .map(hydrateCurated);

  const remaining = Math.max(0, totalQuestions - curatedPart.length);
  const listenCount = Math.max(2, Math.floor(remaining * 0.3));
  const vocabCount = remaining - listenCount;
  const dynamicPart = buildDynamicVocabAndListeningQuestions(vocabCount, listenCount);

  return shuffleArray([...curatedPart, ...dynamicPart]);
}
