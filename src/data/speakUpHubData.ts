import {
  EXPANDED_PUZZLE_SENTENCES,
  type PuzzleCategory,
  type PuzzleLevel,
  type PuzzleSentence,
} from './puzzleDeck';

export type { PuzzleCategory, PuzzleLevel, PuzzleSentence };

export interface ShadowingItem {
  id: string;
  level: 'Easy' | 'Medium' | 'Natural Fast';
  english: string;
  roman: string;
  chunkGuide: string;
  tipRoman: string;
}

export interface MouthGuideItem {
  id: string;
  soundLabel: string;
  titleRoman: string;
  tonguePos: string;
  airFlow: string;
  wrongHabit: string;
  rightMethodRoman: string;
  words: Array<{ word: string; spoken: string; meaning: string }>;
}

export interface DesiMistakeItem {
  id: string;
  category: string;
  wrongEnglish: string;
  whyWrongRoman: string;
  naturalEnglish: string;
  romanMeaning: string;
}

export interface SosCategory {
  id: string;
  title: string;
  titleRoman: string;
  accent: string;
  phrases: Array<{ english: string; roman: string; spoken: string }>;
}

export interface NaturalPhraseItem {
  id: string;
  group: 'Contractions' | 'Fillers' | 'Polite Softeners' | 'Daily Idioms';
  phrase: string;
  writtenForm: string;
  spokenAs: string;
  romanMeaning: string;
  exampleEnglish: string;
  exampleRoman: string;
}

export interface StoryNode {
  id: string;
  speaker: string;
  textEnglish: string;
  textRoman: string;
  choices?: Array<{
    labelEnglish: string;
    labelRoman: string;
    nextNodeId: string;
  }>;
  endingNoteRoman?: string;
}

export interface InteractiveStory {
  id: string;
  title: string;
  titleRoman: string;
  setting: string;
  accent: string;
  startNodeId: string;
  nodes: Record<string, StoryNode>;
}

export interface AudioTrackItem {
  id: string;
  title: string;
  subtitleRoman: string;
  durationLabel: string;
  lines: Array<{ english: string; roman: string }>;
}

export interface RapidFireQuestion {
  id: string;
  romanPrompt: string;
  correctEnglish: string;
  options: string[];
}

export interface WordFamilyItem {
  root: string;
  rootMeaning: string;
  members: Array<{
    word: string;
    partOfSpeech: string;
    meaningRoman: string;
    example: string;
  }>;
}

export interface DetectiveCase {
  id: string;
  title: string;
  clueAudioEnglish: string;
  clueRomanHint: string;
  questions: Array<{
    q: string;
    options: string[];
    answerIndex: number;
  }>;
}

export interface DailyMuhavra {
  wordOrIdiom: string;
  spokenAs: string;
  romanMeaning: string;
  exampleEnglish: string;
  exampleRoman: string;
}

export interface ProfessionTrack {
  id: string;
  title: string;
  titleRoman: string;
  accent: string;
  phrases: Array<{ english: string; roman: string; situation: string }>;
}

export interface ExamQuestion {
  id: string;
  promptRoman: string;
  options: string[];
  correctIndex: number;
  levelWeight: number;
}

export const SHADOWING_DRILLS: ShadowingItem[] = [
  {
    id: 'sh-1',
    level: 'Easy',
    english: 'Could you please speak a little slower?',
    roman: 'Kya aap thoda aahista bol sakte hain?',
    chunkGuide: 'Kud-yoo pleez · speek a lit-l · sloh-er?',
    tipRoman: '"Could" mein L silent hai aur "speak a little" ko ek saath jor kar bolein.',
  },
  {
    id: 'sh-2',
    level: 'Easy',
    english: 'I am on my way and will reach in ten minutes.',
    roman: 'Main raaste mein hoon aur das minute mein pahunch jaunga.',
    chunkGuide: 'Aim on mai way · and wil reech in ten min-its.',
    tipRoman: '"I am" ko milaa kar chhota "Aim" bolne se aawaz bilkul natural lagti hai.',
  },
  {
    id: 'sh-3',
    level: 'Medium',
    english: 'Let me check my schedule and get back to you.',
    roman: 'Mujhe apna waqt dekhne dein, main aapko batata hoon.',
    chunkGuide: 'Lem-mee chek mai skej-ool · and get bak tu yoo.',
    tipRoman: 'Tez bolne mein "Let me" aksar naram "Lemme" jaisa sunai deta hai.',
  },
  {
    id: 'sh-4',
    level: 'Medium',
    english: 'Honestly, that makes a lot of sense to me.',
    roman: 'Sach kahoon to mujhe yeh baat bilkul samajh aati hai.',
    chunkGuide: 'On-ist-lee, · that mayks a lot ov sens tu mee.',
    tipRoman: '"Honestly" mein shuru ka H bilkul silent hota hai — aawaz "On" se shuru karein.',
  },
  {
    id: 'sh-5',
    level: 'Natural Fast',
    english: 'I am gonna grab a quick coffee before we start.',
    roman: 'Shuru karne se pehle main jaldi se ek coffee lene ja raha hoon.',
    chunkGuide: 'Aim gun-a grab a kwik kaw-fee · bi-for wee start.',
    tipRoman: 'Bolchal mein "going to" ko "gonna" bolte hain. Yeh dostoon aur office mein common hai.',
  },
  {
    id: 'sh-6',
    level: 'Natural Fast',
    english: 'Do you wanna go for a walk after dinner?',
    roman: 'Kya aap khane ke baad walk par chalna chahte hain?',
    chunkGuide: 'D-yoo won-a go for a wawk · af-tur din-ur?',
    tipRoman: '"Want to" ko naram "wanna" aur "walk" mein L ko silent rakhein.',
  },
  {
    id: 'sh-7',
    level: 'Medium',
    english: 'Thank you so much for your help today.',
    roman: 'Aaj aapki madad ke liye bahut shukriya.',
    chunkGuide: 'Thank yoo soh much · for yor help tu-day.',
    tipRoman: '"Thank" mein TH par zubaan daanton ke beech halka sa lagayein — "Tenk" na bolein.',
  },
  {
    id: 'sh-8',
    level: 'Easy',
    english: 'Where can I find the nearest pharmacy?',
    roman: 'Mujhe sab se qareeb dawai ki dukaan kahan milegi?',
    chunkGuide: 'Wair kan ai faind · the neer-ist far-mu-see?',
    tipRoman: '"Pharmacy" mein PH ki aawaz "F" hoti hai aur "Where" mein H naram hota hai.',
  },
];

export const MOUTH_GUIDES: MouthGuideItem[] = [
  {
    id: 'mg-th',
    soundLabel: 'TH',
    titleRoman: 'Zubaan Daanton Ke Beech (The / Think)',
    tonguePos: 'Zubaan ki nok upar aur neeche ke saamne wale daanton ke beech halka sa rakhein',
    airFlow: 'Halka sa saans bahar chhodein — sakht "D" ya "T" mat banayein',
    wrongHabit: 'Aksar log "The" ko "Da" aur "Three" ko "Tree" bol dete hain.',
    rightMethodRoman:
      'Aaina dekh kar zubaan ki halka si nok daanton par rakhein: "Think" mein hawa bahar niklegi, aur "This" mein gale mein halki vibration hogi.',
    words: [
      { word: 'think', spoken: 'th-ink', meaning: 'Sochna' },
      { word: 'thank', spoken: 'th-ank', meaning: 'Shukriya' },
      { word: 'this', spoken: 'thh-is', meaning: 'Yeh' },
      { word: 'mother', spoken: 'mu-thh-ur', meaning: 'Maa' },
    ],
  },
  {
    id: 'mg-vw',
    soundLabel: 'V vs W',
    titleRoman: 'V aur W ka Asli Farq (Very vs Water)',
    tonguePos: 'V ke liye upar ke daant neeche wale honth par; W ke liye dono honth gol (O jaise)',
    airFlow: 'V mein halki gungunahat; W mein munh gol karke "Woo" ki tarah aawaz',
    wrongHabit: 'Dono V aur W ko ek hi tarah "W" bolna ("Wery good" bolna galat lagta hai).',
    rightMethodRoman:
      'Jab V aaye (Very, Video, Van) to upar ke daant neeche wale honth se halka touch karein. Jab W aaye (Water, Work, Wait) to seeti ki tarah honth gol karein.',
    words: [
      { word: 'very', spoken: 'v-eh-ree', meaning: 'Bahut' },
      { word: 'water', spoken: 'w-aw-tur', meaning: 'Paani' },
      { word: 'voice', spoken: 'v-ois', meaning: 'Aawaz' },
      { word: 'window', spoken: 'w-in-doh', meaning: 'Khidki' },
    ],
  },
  {
    id: 'mg-pf',
    soundLabel: 'P vs F',
    titleRoman: 'F ko Ph mat bolein (Phone, Coffee, Fan)',
    tonguePos: 'F ke liye upar ke daant neeche wale honth par rakh kar saans chhodein',
    airFlow: 'Bina honth band kiye hawa nikaalein (P mein dono honth band hote hain)',
    wrongHabit: '"Coffee" ko "Kaphi" ya "Phone" ko "Pohn" bolna.',
    rightMethodRoman:
      'F aur PH dono ek hi naram hawa wali aawaz hain: "Fffff". P mein dono honth chipak kar phatte hain ("Puh").',
    words: [
      { word: 'coffee', spoken: 'kaw-fee', meaning: 'Coffee' },
      { word: 'phone', spoken: 'fohn', meaning: 'Phone' },
      { word: 'free', spoken: 'free', meaning: 'Azaad / Muft' },
      { word: 'paper', spoken: 'pay-pur', meaning: 'Kaghaz' },
    ],
  },
  {
    id: 'mg-r',
    soundLabel: 'Soft R',
    titleRoman: 'Naram English "R" (Tappe wala R nahi)',
    tonguePos: 'Zubaan ko upar chhat se touch kiye bina halka sa peeche modhein',
    airFlow: 'Smooth lagatar aawaz, jaise gaadi ke aahista chalne ki aawaz',
    wrongHabit: 'Urdu/Hindi ke "Rrr" ki tarah zubaan ko taalu par zor se maarna.',
    rightMethodRoman:
      'English mein "R" bolte waqt zubaan munh ke upar wale hisse ko bilkul touch nahi karti — bas halka sa upar uth kar mud jaati hai.',
    words: [
      { word: 'ready', spoken: 'reh-dee', meaning: 'Tayyar' },
      { word: 'right', spoken: 'rait', meaning: 'Sahih / Daayein' },
      { word: 'brother', spoken: 'bra-thur', meaning: 'Bhai' },
      { word: 'morning', spoken: 'mor-ning', meaning: 'Subah' },
    ],
  },
  {
    id: 'mg-z',
    soundLabel: 'Z vs J',
    titleRoman: 'Z (Zero) aur J (Job) ka Farq',
    tonguePos: 'Z mein makkhi jaisi gungunahat; J mein saaf "J" aawaz',
    airFlow: 'Z daanton ke peeche se zzzzz; J taalu par thahraav ke saath',
    wrongHabit: '"Zero" ko "Jiro" ya "Zoo" ko "Joo" bol dena.',
    rightMethodRoman:
      'Z ke liye daant halka sa mila kar "Zzzz" gungunayein (Zero, Zebra, Busy, Easy). "Busy" aur "Easy" mein S likha hota hai par aawaz Z ki hoti hai!',
    words: [
      { word: 'zero', spoken: 'zee-roh', meaning: 'Sifar' },
      { word: 'easy', spoken: 'ee-zee', meaning: 'Aasaan' },
      { word: 'busy', spoken: 'bi-zee', meaning: 'Masroof' },
      { word: 'job', spoken: 'job', meaning: 'Naukri' },
    ],
  },
];

export const DESI_MISTAKES: DesiMistakeItem[] = [
  {
    id: 'dm-1',
    category: 'Taaruf (Intro)',
    wrongEnglish: 'Myself Ali from Lahore.',
    whyWrongRoman: '"Myself" se apna naam shuru karna English mein galat hota hai.',
    naturalEnglish: "Hi, I'm Ali from Lahore.",
    romanMeaning: 'Salam, main Lahore se Ali hoon.',
  },
  {
    id: 'dm-2',
    category: 'Ghar / Bijli',
    wrongEnglish: 'Please open the light / fan.',
    whyWrongRoman: 'Batti ya pankha "open" nahi hote — darwaza open hota hai.',
    naturalEnglish: 'Please turn on the light.',
    romanMeaning: 'Meharbani karke light chala dein.',
  },
  {
    id: 'dm-3',
    category: 'Ghar / Bijli',
    wrongEnglish: 'Close the TV / AC.',
    whyWrongRoman: 'Electronics ko "close" nahi balki "turn off" kehte hain.',
    naturalEnglish: 'Please turn off the TV.',
    romanMeaning: 'Meharbani karke TV band kar dein.',
  },
  {
    id: 'dm-4',
    category: 'Office / Email',
    wrongEnglish: 'Please revert back soon.',
    whyWrongRoman: 'Revert ka matlab hi wapas mudna hai — saath "back" galat lagta hai.',
    naturalEnglish: 'Please get back to me soon.',
    romanMeaning: 'Meharbani karke jald jawab dein.',
  },
  {
    id: 'dm-5',
    category: 'Taleem (Study)',
    wrongEnglish: 'I passed out in 2022.',
    whyWrongRoman: '"Pass out" ka matlab behosh hona hota hai!',
    naturalEnglish: 'I graduated in 2022.',
    romanMeaning: 'Maine 2022 mein degree mukammal ki.',
  },
  {
    id: 'dm-6',
    category: 'Imtehan (Exam)',
    wrongEnglish: 'I am giving my exam today.',
    whyWrongRoman: 'Ustad exam dete hain (give), talib-e-ilm exam lete hain (take).',
    naturalEnglish: 'I am taking my exam today.',
    romanMeaning: 'Main aaj apna imtehan de raha hoon.',
  },
  {
    id: 'dm-7',
    category: 'Baat-cheet',
    wrongEnglish: 'Discuss about this matter.',
    whyWrongRoman: '"Discuss" ke saath kabhi "about" nahi lagta.',
    naturalEnglish: "Let's discuss this matter.",
    romanMeaning: 'Chalein is maamle par baat karte hain.',
  },
  {
    id: 'dm-8',
    category: 'Waqt / Age',
    wrongEnglish: 'What is your good name?',
    whyWrongRoman: 'Yeh Urdu ka lafzi tarjuma ("Shubh naam") hai, native log nahi bolte.',
    naturalEnglish: 'May I know your name, please?',
    romanMeaning: 'Kya main aapka naam jaan sakta hoon?',
  },
  {
    id: 'dm-9',
    category: 'Khaana / Pina',
    wrongEnglish: 'Do you want to eat water / tea?',
    whyWrongRoman: 'Paani/chai hamesha "have" ya "drink" hote hain.',
    naturalEnglish: 'Would you like some water or tea?',
    romanMeaning: 'Kya aap thoda paani ya chai lenge?',
  },
  {
    id: 'dm-10',
    category: 'Rishtedari',
    wrongEnglish: 'He is my cousin brother.',
    whyWrongRoman: 'Cousin ke saath brother ya sister nahi lagate.',
    naturalEnglish: 'He is my cousin.',
    romanMeaning: 'Woh mera cousin (chachazad/khalazad) hai.',
  },
  {
    id: 'dm-11',
    category: 'Office Leave',
    wrongEnglish: 'I am out of station today.',
    whyWrongRoman: 'Yeh purana lafz hai; modern English mein "out of town" bolte hain.',
    naturalEnglish: 'I am out of town today.',
    romanMeaning: 'Main aaj shehar se bahar hoon.',
  },
  {
    id: 'dm-12',
    category: 'Dobara Baat',
    wrongEnglish: 'Repeat it again please.',
    whyWrongRoman: 'Repeat ka matlab hi dobara hai, isliye "again" ki zaroorat nahi.',
    naturalEnglish: 'Could you please repeat that?',
    romanMeaning: 'Kya aap woh baat dobara keh sakte hain?',
  },
];

export const SOS_CATEGORIES: SosCategory[] = [
  {
    id: 'sos-hospital',
    title: 'Hospital & Doctor',
    titleRoman: 'Haspataal aur Dawai',
    accent: '#E11D48',
    phrases: [
      { english: 'Please help, I need a doctor urgently.', roman: 'Madad karein, mujhe foran doctor ki zaroorat hai.', spoken: 'Pleez help, ai need a dawk-tur ur-jent-lee.' },
      { english: 'I am allergic to this medicine.', roman: 'Mujhe is dawai se allergy hai.', spoken: 'Aim a-lur-jik tu this med-i-sin.' },
      { english: 'How many times a day should I take this?', roman: 'Mujhe yeh din mein kitni baar leni hai?', spoken: 'Hau me-nee taimz a day shud ai tayk this?' },
      { english: 'Please call an ambulance right now.', roman: 'Meharbani karke abhi ambulance bula dein.', spoken: 'Pleez kawl an am-byoo-luns rait nau.' },
    ],
  },
  {
    id: 'sos-airport',
    title: 'Airport & Travel',
    titleRoman: 'Hawai Adda aur Safar',
    accent: '#0284C7',
    phrases: [
      { english: 'Where is the boarding gate for my flight?', roman: 'Meri flight ka boarding gate kahan hai?', spoken: 'Wair iz the bor-ding gayt for mai flait?' },
      { english: 'My luggage has not arrived yet.', roman: 'Mera samaan abhi tak nahi aaya.', spoken: 'Mai lug-ij haz not a-raivd yet.' },
      { english: 'I am visiting for work and tourism.', roman: 'Main kaam aur sair ke liye aaya hoon.', spoken: 'Aim viz-i-ting for wurk and too-riz-um.' },
      { english: 'Could you help me find a taxi stand?', roman: 'Kya aap mujhe taxi stand ka rasta bata sakte hain?', spoken: 'Kud yoo help mee faind a tak-see stand?' },
    ],
  },
  {
    id: 'sos-police',
    title: 'Police & Lost Item',
    titleRoman: 'Police aur Gumshuda Cheez',
    accent: '#D97706',
    phrases: [
      { english: 'I lost my wallet and phone nearby.', roman: 'Mera batua aur phone yahin qareeb gum ho gaya.', spoken: 'Ai lost mai wol-it and fohn neer-bai.' },
      { english: 'Can you help me file a lost report?', roman: 'Kya aap gumshudgi ki report likhwane mein madad kar sakte hain?', spoken: 'Kan yoo help mee fail a lost ri-port?' },
      { english: 'Here is a copy of my ID card.', roman: 'Yeh mere shanakhti card ki copy hai.', spoken: 'Heer iz a kop-ee ov mai ai-dee kard.' },
    ],
  },
  {
    id: 'sos-bank',
    title: 'Bank & ATM',
    titleRoman: 'Bank aur Paise',
    accent: '#059669',
    phrases: [
      { english: 'The ATM kept my card, please help.', roman: 'ATM machine ne mera card rakh liya hai, madad karein.', spoken: 'The ay-tee-em kept mai kard, pleez help.' },
      { english: 'I want to open a savings account.', roman: 'Main ek savings account khulwana chahta hoon.', spoken: 'Ai wont tu oh-pun a say-vingz a-kaunt.' },
      { english: 'Why was my card payment declined?', roman: 'Mere card ki payment kyun ruki?', spoken: 'Wai woz mai kard pay-munt di-klaind?' },
    ],
  },
  {
    id: 'sos-hotel',
    title: 'Hotel & Shop',
    titleRoman: 'Hotel aur Dukaan',
    accent: '#7C3AED',
    phrases: [
      { english: 'I have a room reservation under my name.', roman: 'Mere naam par kamre ki booking hai.', spoken: 'Ai hav a room rez-ur-vay-shun un-dur mai naym.' },
      { english: 'Could you please send clean towels?', roman: 'Kya aap saaf tauliye bhej sakte hain?', spoken: 'Kud yoo pleez send kleen tau-ulz?' },
      { english: 'Can I pay by card or cash?', roman: 'Kya main card ya cash se adaa kar sakta hoon?', spoken: 'Kan ai pay bai kard or kash?' },
    ],
  },
  {
    id: 'sos-car',
    title: 'Car & Road',
    titleRoman: 'Gaadi aur Rasta',
    accent: '#0F766E',
    phrases: [
      { english: 'My car broke down near the highway.', roman: 'Meri gaadi highway ke paas kharab ho gayi.', spoken: 'Mai kar brohk daun neer the hai-way.' },
      { english: 'Please fill the tank with petrol.', roman: 'Meharbani karke tank petrol se bhar dein.', spoken: 'Pleez fil the tank with pet-rol.' },
      { english: 'Is there a mechanic shop nearby?', roman: 'Kya yahan qareeb koi mechanic ki dukaan hai?', spoken: 'Iz thair a mi-kan-ik shop neer-bai?' },
    ],
  },
];

export const NATURAL_ENGLISH_PACK: NaturalPhraseItem[] = [
  {
    id: 'nat-1',
    group: 'Contractions',
    phrase: 'Gonna (Going to)',
    writtenForm: 'I am going to call you.',
    spokenAs: 'Aim gun-a kawl yoo.',
    romanMeaning: 'Main aapko call karne wala hoon.',
    exampleEnglish: "I'm gonna call you in five minutes.",
    exampleRoman: 'Main paanch minute mein aapko call karne wala hoon.',
  },
  {
    id: 'nat-2',
    group: 'Contractions',
    phrase: 'Wanna (Want to)',
    writtenForm: 'Do you want to eat?',
    spokenAs: 'D-yoo won-a eet?',
    romanMeaning: 'Kya aap khana chahte hain?',
    exampleEnglish: 'Do you wanna grab lunch together?',
    exampleRoman: 'Kya aap saath dopehar ka khana khana chahte hain?',
  },
  {
    id: 'nat-3',
    group: 'Contractions',
    phrase: 'Gotta (Have got to)',
    writtenForm: 'I have got to go now.',
    spokenAs: 'Ai got-a goh nau.',
    romanMeaning: 'Mujhe abhi jana hi hoga.',
    exampleEnglish: "Sorry buddy, I gotta run now!",
    exampleRoman: 'Maaf karna dost, mujhe abhi jaldi nikalna hai!',
  },
  {
    id: 'nat-4',
    group: 'Contractions',
    phrase: 'Kinda / Sorta',
    writtenForm: 'Kind of tired',
    spokenAs: 'Kain-da tai-urd',
    romanMeaning: 'Thoda sa / Ek tarah se',
    exampleEnglish: "I'm kinda busy right now, text you soon.",
    exampleRoman: 'Main abhi thoda masroof hoon, jald message karta hoon.',
  },
  {
    id: 'nat-5',
    group: 'Fillers',
    phrase: 'Honestly speaking...',
    writtenForm: 'To be honest',
    spokenAs: 'On-ist-lee spee-king',
    romanMeaning: 'Sach baat bataoon to...',
    exampleEnglish: 'Honestly speaking, I loved your presentation.',
    exampleRoman: 'Sach kahoon to mujhe aapka kaam bahut pasand aaya.',
  },
  {
    id: 'nat-6',
    group: 'Fillers',
    phrase: 'By the way...',
    writtenForm: 'By the way',
    spokenAs: 'Bai the way',
    romanMeaning: 'Waise ek baat poochhoon...',
    exampleEnglish: 'By the way, did you reach home safely?',
    exampleRoman: 'Waise, kya aap khairiyat se ghar pahunch gaye?',
  },
  {
    id: 'nat-7',
    group: 'Fillers',
    phrase: 'You know what...',
    writtenForm: 'You know what',
    spokenAs: 'Yoo noh wot',
    romanMeaning: 'Pata hai kya...',
    exampleEnglish: 'You know what, starting today is the best decision.',
    exampleRoman: 'Pata hai, aaj se shuru karna sabse behtareen faisla hai.',
  },
  {
    id: 'nat-8',
    group: 'Polite Softeners',
    phrase: 'Would you mind if...',
    writtenForm: 'Would you mind if I sit here?',
    spokenAs: 'Wud yoo maind if...',
    romanMeaning: 'Agar bura na maanein to kya main...',
    exampleEnglish: 'Would you mind if I open this window?',
    exampleRoman: 'Agar aapko bura na lage to kya main yeh khidki khol doon?',
  },
  {
    id: 'nat-9',
    group: 'Polite Softeners',
    phrase: 'No worries at all!',
    writtenForm: 'No worries',
    spokenAs: 'Noh wur-eez at awl',
    romanMeaning: 'Koi baat nahi / Fikr na karein!',
    exampleEnglish: 'You ran a little late? No worries at all!',
    exampleRoman: 'Thodi der ho gayi? Koi baat nahi bilkul!',
  },
  {
    id: 'nat-10',
    group: 'Daily Idioms',
    phrase: 'Piece of cake',
    writtenForm: 'Easy task',
    spokenAs: 'Pees ov kayk',
    romanMeaning: 'Bilkul aasaan kaam (bachon ka khel)',
    exampleEnglish: 'With daily practice, speaking English becomes a piece of cake.',
    exampleRoman: 'Rozana mashq karne se English bolna bilkul aasaan ho jata hai.',
  },
  {
    id: 'nat-11',
    group: 'Daily Idioms',
    phrase: 'Break a leg!',
    writtenForm: 'Good luck',
    spokenAs: 'Brayk a leg',
    romanMeaning: 'Kamyabi ki dua (Best of luck)',
    exampleEnglish: 'You have your interview today? Go break a leg!',
    exampleRoman: 'Aaj aapka interview hai? Allah kamyab kare, shabash!',
  },
  {
    id: 'nat-12',
    group: 'Daily Idioms',
    phrase: 'Call it a day',
    writtenForm: 'Finish work for today',
    spokenAs: 'Kawl it a day',
    romanMeaning: 'Aaj ka kaam yahin khatam karna',
    exampleEnglish: "We worked hard for eight hours, let's call it a day.",
    exampleRoman: 'Humne aath ghante mehnat ki, chalein aaj ka kaam band karte hain.',
  },
];

export const INTERACTIVE_STORIES: InteractiveStory[] = [
  {
    id: 'story-flight',
    title: 'The Delayed Flight',
    titleRoman: 'Airport Par Flight Late Hone Ka Muamla',
    setting: 'Airport Terminal Desk',
    accent: '#0284C7',
    startNodeId: 's1',
    nodes: {
      s1: {
        id: 's1',
        speaker: 'Airline Officer',
        textEnglish: 'Good evening! Your flight to Dubai is delayed by three hours due to rain. How may I assist you?',
        textRoman: 'Shaam bakhair! Baarish ki wajah se Dubai ki flight teen ghante late hai. Main aapki kya madad karoon?',
        choices: [
          { labelEnglish: 'Ask politely for an earlier connecting flight', labelRoman: 'Adab se kisi jaldi flight ke baare mein poochhein', nextNodeId: 's2a' },
          { labelEnglish: 'Ask for a meal voucher while waiting', labelRoman: 'Intezar ke liye khane ka coupon maangein', nextNodeId: 's2b' },
        ],
      },
      s2a: {
        id: 's2a',
        speaker: 'You & Officer',
        textEnglish: 'You said: "Excuse me, is there any earlier seat available on the next partner flight?" Officer smiles: "Let me check! Yes, one seat just opened at Gate 4!"',
        textRoman: 'Aapne adab se poochha aur officer ne khush hokar Gate 4 par ek khali seat de di!',
        choices: [
          { labelEnglish: 'Thank them warmly and hurry to Gate 4', labelRoman: 'Shukriya adaa karein aur Gate 4 jayein', nextNodeId: 's3win' },
        ],
      },
      s2b: {
        id: 's2b',
        speaker: 'Airline Officer',
        textEnglish: 'Officer says: "Certainly! Here is a complimentary coffee and dinner voucher for the lounge, plus free Wi-Fi."',
        textRoman: 'Bilkul! Yeh lein lounge mein muft coffee aur khane ka coupon, aur free Wi-Fi password.',
        choices: [
          { labelEnglish: 'Ask which lounge is closest', labelRoman: 'Qareebi lounge ka rasta poochhein', nextNodeId: 's3lounge' },
        ],
      },
      s3win: {
        id: 's3win',
        speaker: 'Story Complete',
        textEnglish: 'You boarded early and arrived right on time for your meeting! Polite English opened the door.',
        textRoman: 'Aap waqt par flight mein baith gaye aur apni meeting par pahunch gaye!',
        endingNoteRoman: 'Seekh: "Excuse me, is there any earlier seat available?" musibat mein bahut kaam aata hai.',
      },
      s3lounge: {
        id: 's3lounge',
        speaker: 'Story Complete',
        textEnglish: 'You relaxed in the lounge, made a new friend over coffee, and boarded comfortably.',
        textRoman: 'Aapne aaram se coffee pi, ek naye dost se baat ki aur aaram se safar kiya.',
        endingNoteRoman: 'Seekh: Airport par shanti aur muskurahat ke saath baat karne se har madad milti hai.',
      },
    },
  },
  {
    id: 'story-job',
    title: 'The Dream Job Interview',
    titleRoman: 'Pehli Naukri Ka Interview',
    setting: 'Office Meeting Room',
    accent: '#059669',
    startNodeId: 'j1',
    nodes: {
      j1: {
        id: 'j1',
        speaker: 'Hiring Manager',
        textEnglish: 'Welcome, Hamza! Why do you want to join our company, and what makes you a good fit?',
        textRoman: 'Khush aamdeed Hamza! Aap hamari company kyun join karna chahte hain?',
        choices: [
          { labelEnglish: 'Share your dedication & fast learning', labelRoman: 'Apni mehnat aur jaldi seekhne ki aadat batayein', nextNodeId: 'j2a' },
          { labelEnglish: 'Ask a nervous short reply', labelRoman: 'Sirf "I need money and job" bol dein', nextNodeId: 'j2b' },
        ],
      },
      j2a: {
        id: 'j2a',
        speaker: 'Hiring Manager',
        textEnglish: 'Impressive! We value team players who learn fast. What salary range are you expecting?',
        textRoman: 'Zabardast! Hamein jaldi seekhne wale log pasand hain. Aap kitni tankhwah chahte hain?',
        choices: [
          { labelEnglish: 'Give a polite market-based range', labelRoman: 'Adab se munasib range batayein', nextNodeId: 'j3offer' },
        ],
      },
      j2b: {
        id: 'j2b',
        speaker: 'Hiring Manager',
        textEnglish: 'I appreciate honesty, Hamza. Can you also tell me one skill you are proud of?',
        textRoman: 'Sachai achhi lagi, par apni kisi ek khoobi ke baare mein bhi batayein.',
        choices: [
          { labelEnglish: 'Recover with "I am punctual and honest with clients."', labelRoman: 'Sambhal kar waqt ki pabandi aur imaandari batayein', nextNodeId: 'j3offer' },
        ],
      },
      j3offer: {
        id: 'j3offer',
        speaker: 'Story Complete',
        textEnglish: 'Congratulations! Two days later you received the offer email: "We would love to have you on Monday!"',
        textRoman: 'Mubarak ho! Do din baad aapko job offer mil gaya!',
        endingNoteRoman: 'Seekh: Interview mein hamesha company ko aapki wajah se kya faida hoga, woh batayein.',
      },
    },
  },
];

export const AUDIOBOOK_TRACKS: AudioTrackItem[] = [
  {
    id: 'ab-1',
    title: 'Morning Confidence Habit',
    subtitleRoman: 'Subah uth kar English sochne ki aadat (2 min)',
    durationLabel: '02:10',
    lines: [
      { english: 'Every morning brings a fresh start for your voice.', roman: 'Har subah aapki aawaz ke liye ek nayi shuruat laati hai.' },
      { english: 'You do not need ten thousand difficult words to speak clearly.', roman: 'Saaf bolne ke liye das hazar mushkil lafzon ki zaroorat nahi hoti.' },
      { english: 'Start by naming three things you see around your room.', roman: 'Kamre mein dikhne wali teen cheezon ke English naam bol kar shuru karein.' },
      { english: 'Take a calm breath, smile, and speak one honest sentence out loud.', roman: 'Aaram se saans lein, muskurayein, aur ek sachha jumla buland aawaz mein bolein.' },
      { english: 'Your accent carries your identity; clarity is what wins every heart.', roman: 'Aapka lehja aapki pehchan hai; saaf bolna hi har dil jeet leta hai.' },
    ],
  },
  {
    id: 'ab-2',
    title: 'A Peaceful Train Journey',
    subtitleRoman: 'Safar aur anjaan dost ki kahani (Travel Listening)',
    durationLabel: '02:45',
    lines: [
      { english: 'The evening train rolled gently past green fields and quiet hills.', roman: 'Shaam ki train hare kheton aur khamosh pahadiyon ke paas se aahista guzar rahi thi.' },
      { english: 'Across from me sat an elderly traveler reading a small blue book.', roman: 'Mere saamne ek buzurg musafir neeli kitab padh rahe the.' },
      { english: 'Excuse me, is this seat taken? he asked with a warm smile.', roman: 'Maaf kijiye, kya yahan koi baitha hai? unhon ne muskurate hue poochha.' },
      { english: 'Not at all, please have a seat, I replied happily.', roman: 'Bilkul nahi, tashreef rakhein, maine khushi se jawab diya.' },
      { english: 'We shared tea and talked about cities, food, and life.', roman: 'Humne chai pi aur shehron, khane aur zindagi par baatein ki.' },
    ],
  },
  {
    id: 'ab-3',
    title: 'Winning With Kind Words',
    subtitleRoman: 'Karobar aur dosti mein naram English ka jadoo',
    durationLabel: '02:20',
    lines: [
      { english: 'Polite words turn strangers into lifelong friends.', roman: 'Naram aur izzat wale lafz ajnabiyon ko hamesha ka dost bana dete hain.' },
      { english: 'Saying Please and Thank you costs nothing, yet builds instant respect.', roman: 'Please aur Thank you kehne mein kuch kharch nahi hota, par izzat foran badh jaati hai.' },
      { english: 'When someone helps you, try saying I really appreciate your kindness.', roman: 'Jab koi madad kare to bolein: Main aapki meharbani ki bahut qadr karta hoon.' },
      { english: 'Good communication is not about speed; it is about making people feel understood.', roman: 'Achhi baat-cheet tez bolne mein nahi, balki doosron ko samajhne mein hai.' },
    ],
  },
];

export const PUZZLE_SENTENCES: PuzzleSentence[] = EXPANDED_PUZZLE_SENTENCES;

export const RAPID_FIRE_QUESTIONS: RapidFireQuestion[] = [
  { id: 'rf-1', romanPrompt: '"Mujhe kal chhutti chahiye" ko adab se kaise bolein?', correctEnglish: 'May I take a day off tomorrow?', options: ['May I take a day off tomorrow?', 'Open my holiday tomorrow.', 'I no come office tomorrow.', 'Give me leave now.'] },
  { id: 'rf-2', romanPrompt: '"Kya aap thoda aahista bol sakte hain?"', correctEnglish: 'Could you speak a bit slower?', options: ['Speak slow very.', 'Could you speak a bit slower?', 'Don’t talk fast you.', 'Slow voice please open.'] },
  { id: 'rf-3', romanPrompt: '"Main Lahore se hoon" ka natural tareeqa?', correctEnglish: "I'm from Lahore.", options: ['Myself Lahore.', "I'm from Lahore.", 'Lahore is my stay.', 'I come Lahore city.'] },
  { id: 'rf-4', romanPrompt: '"Light chala dein" ki sahih English?', correctEnglish: 'Please turn on the light.', options: ['Open the light.', 'Start the bulb.', 'Please turn on the light.', 'Put light on now.'] },
  { id: 'rf-5', romanPrompt: '"Koi baat nahi / Fikr na karein"', correctEnglish: 'No worries at all.', options: ['No tension do.', 'Never mind go.', 'No worries at all.', 'Close your worry.'] },
  { id: 'rf-6', romanPrompt: '"Kitne paise hue?" dukaan par:', correctEnglish: 'How much is the total?', options: ['How many money?', 'How much is the total?', 'Give me bill number.', 'What price number?'] },
  { id: 'rf-7', romanPrompt: '"Main raaste mein hoon":', correctEnglish: "I'm on my way.", options: ['I am in road.', "I'm on my way.", 'Walking road now.', 'My way is coming.'] },
  { id: 'rf-8', romanPrompt: '"Aap kya mashwara dete hain?"', correctEnglish: 'What do you recommend?', options: ['What you say?', 'Tell me good one.', 'What do you recommend?', 'Give me advice brain.'] },
  { id: 'rf-9', romanPrompt: '"Main is par kaam kar raha hoon"', correctEnglish: "I'm working on it right now.", options: ['I doing it now.', "I'm working on it right now.", 'Work is going me.', 'I make work fast.'] },
  { id: 'rf-10', romanPrompt: '"Maaf kijiye, main samjha nahi"', correctEnglish: "Sorry, I didn't catch that.", options: ["Sorry, I didn't catch that.", 'I no understand brain.', 'Mind empty now.', 'Tell again fast.'] },
  { id: 'rf-11', romanPrompt: '"Kya main yahan baith sakta hoon?"', correctEnglish: 'May I sit here?', options: ['I sit here?', 'May I sit here?', 'Give me chair sit.', 'Sitting allowed here?'] },
  { id: 'rf-12', romanPrompt: '"Sab theek ho jayega":', correctEnglish: 'Everything will be alright.', options: ['All good happen.', 'Everything will be alright.', 'Full ok coming.', 'World good stay.'] },
];

export const WORD_FAMILIES: WordFamilyItem[] = [
  {
    root: 'Care',
    rootMeaning: 'Khayal / Parwah',
    members: [
      { word: 'Careful', partOfSpeech: 'Adjective', meaningRoman: 'Mohtaat / Dhyan se', example: 'Be careful on the wet road.' },
      { word: 'Careless', partOfSpeech: 'Adjective', meaningRoman: 'Laparwah', example: 'Avoid careless mistakes in forms.' },
      { word: 'Carefully', partOfSpeech: 'Adverb', meaningRoman: 'Gaur aur ehtiyat se', example: 'Read every line carefully.' },
      { word: 'Caring', partOfSpeech: 'Adjective', meaningRoman: 'Ham-dard / Khayal rakhne wala', example: 'She is a very caring doctor.' },
    ],
  },
  {
    root: 'Help',
    rootMeaning: 'Madad',
    members: [
      { word: 'Helpful', partOfSpeech: 'Adjective', meaningRoman: 'Madadgar / Mufeed', example: 'This map is very helpful.' },
      { word: 'Helpless', partOfSpeech: 'Adjective', meaningRoman: 'Majboor / Be-bas', example: 'Do not feel helpless, try again.' },
      { word: 'Helper', partOfSpeech: 'Noun', meaningRoman: 'Madad karne wala', example: 'He hired a helper for the shop.' },
      { word: 'Helpfully', partOfSpeech: 'Adverb', meaningRoman: 'Madadgar andaaz se', example: 'The guard helpfully showed the gate.' },
    ],
  },
  {
    root: 'Create',
    rootMeaning: 'Banana / Takhleeq',
    members: [
      { word: 'Creative', partOfSpeech: 'Adjective', meaningRoman: 'Nayi soch wala', example: 'She has creative design ideas.' },
      { word: 'Creator', partOfSpeech: 'Noun', meaningRoman: 'Banane wala', example: 'Every creator starts small.' },
      { word: 'Creation', partOfSpeech: 'Noun', meaningRoman: 'Takhleeq / Bani hui cheez', example: 'Nature is a wonderful creation.' },
      { word: 'Creatively', partOfSpeech: 'Adverb', meaningRoman: 'Naye andaaz se', example: 'Solve the puzzle creatively.' },
    ],
  },
  {
    root: 'Success',
    rootMeaning: 'Kamyabi',
    members: [
      { word: 'Successful', partOfSpeech: 'Adjective', meaningRoman: 'Kamyab', example: 'Practice makes you successful.' },
      { word: 'Succeed', partOfSpeech: 'Verb', meaningRoman: 'Kamyab hona', example: 'You will succeed with patience.' },
      { word: 'Successfully', partOfSpeech: 'Adverb', meaningRoman: 'Kamyabi ke saath', example: 'The plane landed successfully.' },
      { word: 'Unsuccessful', partOfSpeech: 'Adjective', meaningRoman: 'Nakam (temporary)', example: 'Never fear an unsuccessful try.' },
    ],
  },
  {
    root: 'Friend',
    rootMeaning: 'Dost',
    members: [
      { word: 'Friendly', partOfSpeech: 'Adjective', meaningRoman: 'Milansaar / Khush-ikhlaq', example: 'Our neighbors are friendly.' },
      { word: 'Friendship', partOfSpeech: 'Noun', meaningRoman: 'Dosti', example: 'True friendship lasts for years.' },
      { word: 'Befriend', partOfSpeech: 'Verb', meaningRoman: 'Dosti karna', example: 'Try to befriend kind people.' },
      { word: 'Unfriendly', partOfSpeech: 'Adjective', meaningRoman: 'Rookha / Be-rukhi wala', example: 'Do not sound unfriendly on phone.' },
    ],
  },
];

export const DETECTIVE_CASES: DetectiveCase[] = [
  {
    id: 'det-1',
    title: 'Case 1: The Missing Key',
    clueAudioEnglish: 'Hello! I left my blue car key on the kitchen table at eight o clock. After making tea, I went to the garden, and when I came back, only my green umbrella was there.',
    clueRomanHint: 'Sunein: Chaabi kis rang ki thi, kahan rakhi thi, aur baad mein wahan kya mila?',
    questions: [
      { q: 'What color was the car key?', options: ['Green', 'Blue', 'Red'], answerIndex: 1 },
      { q: 'Where did the speaker leave the key?', options: ['Kitchen table', 'Garden bench', 'Car seat'], answerIndex: 0 },
      { q: 'What time was it left there?', options: ['Nine o clock', 'Seven o clock', 'Eight o clock'], answerIndex: 2 },
    ],
  },
  {
    id: 'det-2',
    title: 'Case 2: Express Train Ticket',
    clueAudioEnglish: 'Attention passengers: Train number forty two to Islamabad will depart from Platform six instead of Platform two because of cleaning work. It leaves in fifteen minutes.',
    clueRomanHint: 'Station announcement gaur se sunein aur platform change pakdein!',
    questions: [
      { q: 'Which city is Train 42 going to?', options: ['Karachi', 'Lahore', 'Islamabad'], answerIndex: 2 },
      { q: 'Which NEW platform will it depart from?', options: ['Platform 6', 'Platform 2', 'Platform 4'], answerIndex: 0 },
      { q: 'Why was the platform changed?', options: ['Rain', 'Cleaning work', 'Late driver'], answerIndex: 1 },
    ],
  },
  {
    id: 'det-3',
    title: 'Case 3: Clinic Appointment',
    clueAudioEnglish: 'Good morning Mr. Tariq. Dr. Ayesha is available at eleven thirty AM today. Please bring your old blood test report and arrive ten minutes early.',
    clueRomanHint: 'Doctor ke waqt aur zaroori cheez par dhyan dein.',
    questions: [
      { q: 'What is the doctor name?', options: ['Dr. Sana', 'Dr. Ayesha', 'Dr. Tariq'], answerIndex: 1 },
      { q: 'What time is the appointment?', options: ['11:30 AM', '10:30 AM', '12:30 PM'], answerIndex: 0 },
      { q: 'What should Mr. Tariq bring?', options: ['X-ray film', 'Old blood test report', 'Cash only'], answerIndex: 1 },
    ],
  },
];

export const DAILY_MUHAVRAS: DailyMuhavra[] = [
  { wordOrIdiom: 'Better late than never', spokenAs: 'Be-tur layt than ne-vur', romanMeaning: 'Der aaye durust aaye', exampleEnglish: 'I started learning at forty — better late than never!', exampleRoman: 'Maine 40 ki umr mein seekhna shuru kiya — der aaye durust aaye!' },
  { wordOrIdiom: 'Practice makes perfect', spokenAs: 'Prak-tis mayks pur-fekt', romanMeaning: 'Karat karat abhyaas ke jadmati hot sujaan (Mashq insaan ko maahir banati hai)', exampleEnglish: 'Speak five lines daily; practice makes perfect.', exampleRoman: 'Roz paanch jumle bolein; mashq aapko maahir bana degi.' },
  { wordOrIdiom: 'Gratitude', spokenAs: 'Grat-i-tyood', romanMeaning: 'Shukar-guzari', exampleEnglish: 'Start every morning with gratitude.', exampleRoman: 'Har subah ka aaghaz shukar-guzari se karein.' },
  { wordOrIdiom: 'Under the weather', spokenAs: 'Un-dur the weth-ur', romanMeaning: 'Tabiyat kuch na-saaz hona', exampleEnglish: 'I am feeling a bit under the weather today.', exampleRoman: 'Aaj meri tabiyat thodi si na-saaz hai.' },
  { wordOrIdiom: 'In the long run', spokenAs: 'In the long run', romanMeaning: 'Aage chal kar / Lambi muddat mein', exampleEnglish: 'Reading daily helps a lot in the long run.', exampleRoman: 'Roz padhna aage chal kar bahut kaam aata hai.' },
  { wordOrIdiom: 'Confidence', spokenAs: 'Kon-fi-duns', romanMeaning: 'Khud-aitamadi (Bharosa)', exampleEnglish: 'Speak slowly and with confidence.', exampleRoman: 'Aahista aur khud-aitamadi se bolein.' },
];

export const PROFESSION_TRACKS: ProfessionTrack[] = [
  {
    id: 'prof-driver',
    title: 'Driver & Delivery',
    titleRoman: 'Gaadi Chalane aur Delivery Ka Kaam',
    accent: '#0284C7',
    phrases: [
      { situation: 'Pickup', english: 'I have arrived at your pickup location.', roman: 'Main aapki pickup jagah par pahunch gaya hoon.' },
      { situation: 'Traffic', english: 'There is heavy traffic ahead, I may take five extra minutes.', roman: 'Aage traffic zyada hai, mujhe paanch minute zyada lag sakte hain.' },
      { situation: 'Delivery', english: 'Please check your parcel and share the confirmation code.', roman: 'Apna parcel check karein aur confirmation code bata dein.' },
      { situation: 'Address', english: 'Could you please send your exact pin location?', roman: 'Kya aap apni sahih map location bhej sakte hain?' },
    ],
  },
  {
    id: 'prof-shop',
    title: 'Shopkeeper & Sales',
    titleRoman: 'Dukaandar aur Karobari Baat-Cheet',
    accent: '#D97706',
    phrases: [
      { situation: 'Welcome', english: 'Welcome! How may I help you find what you need?', roman: 'Khush aamdeed! Batayein main aapki kya khidmat karoon?' },
      { situation: 'Quality', english: 'This is our best quality item with a full guarantee.', roman: 'Yeh hamari sabse aala quality ki cheez hai mukammal guarantee ke saath.' },
      { situation: 'Discount', english: 'For you, I can offer a special discount today.', roman: 'Aapke liye aaj main khaas riyayat de sakta hoon.' },
      { situation: 'Return', english: 'Keep the receipt safe in case you want an exchange.', roman: 'Raseed sambhal kar rakhein agar tabdeel karni ho.' },
    ],
  },
  {
    id: 'prof-freelance',
    title: 'Freelancer & IT',
    titleRoman: 'Online Client aur Computer Ka Kaam',
    accent: '#7C3AED',
    phrases: [
      { situation: 'Proposal', english: 'Thank you for sharing the project details. I can deliver high quality.', roman: 'Kaam ki tafseel bhejne ka shukriya. Main behtareen quality doonga.' },
      { situation: 'Timeline', english: 'I will share the first preview with you by tomorrow evening.', roman: 'Main kal shaam tak aapko pehli jhalak dikha doonga.' },
      { situation: 'Revision', english: 'Please let me know if you need any changes or revisions.', roman: 'Agar koi tabdeeli chahiye ho to be-jhijhak batayein.' },
      { situation: 'Rate', english: 'My fixed quote for the complete project is two hundred dollars.', roman: 'Poore project ka mera munasib rate 200 dollar hai.' },
    ],
  },
  {
    id: 'prof-office',
    title: 'Office & Job',
    titleRoman: 'Daftar aur Interview Ki English',
    accent: '#059669',
    phrases: [
      { situation: 'Meeting', english: 'Could we schedule a quick five-minute meeting today?', roman: 'Kya hum aaj 5 minute ki chhoti meeting rakh sakte hain?' },
      { situation: 'Update', english: 'Just giving you a quick update: the report is ready.', roman: 'Bas ek mukhtasar update de raha hoon: report tayyar hai.' },
      { situation: 'Help', english: 'Could you please guide me on this task?', roman: 'Kya aap is kaam mein meri rehnumai kar sakte hain?' },
      { situation: 'Leave', english: 'I need one day of leave tomorrow due to a family matter.', roman: 'Ghar ke ek kaam ki wajah se mujhe kal ek din ki chhutti chahiye.' },
    ],
  },
  {
    id: 'prof-home',
    title: 'Home & Family',
    titleRoman: 'Ghar, Bachon aur Rishtedaron Ke Saath',
    accent: '#E11D48',
    phrases: [
      { situation: 'Morning', english: 'Wake up sweetheart, breakfast is ready on the table.', roman: 'Uth jao pyare, nashta mez par tayyar hai.' },
      { situation: 'Study', english: 'Finish your homework first, then you can play outside.', roman: 'Pehle apna school ka kaam khatam karo, phir bahar khelna.' },
      { situation: 'Care', english: 'Drink plenty of water and take some rest today.', roman: 'Khoob paani piyein aur aaj thoda aaram karein.' },
      { situation: 'Guest', english: 'Make yourself at home! Can I get you some tea?', roman: 'Apna hi ghar samjhein! Kya main aapke liye chai laoon?' },
    ],
  },
];

export const LEVEL_EXAM_QUESTIONS: ExamQuestion[] = [
  { id: 'ex-1', promptRoman: '1. "Main students hoon" ki sahih English chunein:', options: ['I student.', 'I am a student.', 'I is student.'], correctIndex: 1, levelWeight: 1 },
  { id: 'ex-2', promptRoman: '2. "Knife" lafz mein kaun sa letter silent hai?', options: ['N', 'I', 'K'], correctIndex: 2, levelWeight: 1 },
  { id: 'ex-3', promptRoman: '3. Kal guzre hue kal (Past) ke liye sahih jumla:', options: ['I went to Lahore yesterday.', 'I go to Lahore yesterday.', 'I going to Lahore yesterday.'], correctIndex: 0, levelWeight: 2 },
  { id: 'ex-4', promptRoman: '4. Adab se madad maangne ka sabse achha tareeqa:', options: ['Give me help!', 'Could you please help me?', 'Help me fast you.'], correctIndex: 1, levelWeight: 2 },
  { id: 'ex-5', promptRoman: '5. "Woh rozana kitab padhti hai" (Present Indefinite):', options: ['She read a book daily.', 'She reading a book daily.', 'She reads a book daily.'], correctIndex: 2, levelWeight: 2 },
  { id: 'ex-6', promptRoman: '6. Desi mistake sudharein: "Please open the fan"', options: ['Please turn on the fan.', 'Please open fan now.', 'Please start opening fan.'], correctIndex: 0, levelWeight: 3 },
  { id: 'ex-7', promptRoman: '7. Natural fast bolchal mein "going to" ko kya bolte hain?', options: ['Gotta', 'Gonna', 'Wanna'], correctIndex: 1, levelWeight: 3 },
  { id: 'ex-8', promptRoman: '8. Client se rate aur waqt ki professional baat:', options: ['Give money fast.', 'I will deliver the first draft by Friday.', 'Money send me now.'], correctIndex: 1, levelWeight: 4 },
];

export interface TenseRow {
  tenseName: string;
  formula: string;
  positive: string;
  negative: string;
  question: string;
  romanMeaning: string;
}

const IRREGULAR_VERBS: Record<string, { v2: string; v3: string; ing: string; romanBase: string }> = {
  speak: { v2: 'spoke', v3: 'spoken', ing: 'speaking', romanBase: 'bolna' },
  go: { v2: 'went', v3: 'gone', ing: 'going', romanBase: 'jana' },
  work: { v2: 'worked', v3: 'worked', ing: 'working', romanBase: 'kaam karna' },
  learn: { v2: 'learned', v3: 'learned', ing: 'learning', romanBase: 'seekhna' },
  eat: { v2: 'ate', v3: 'eaten', ing: 'eating', romanBase: 'khana' },
  write: { v2: 'wrote', v3: 'written', ing: 'writing', romanBase: 'likhna' },
  read: { v2: 'read', v3: 'read', ing: 'reading', romanBase: 'padhna' },
  call: { v2: 'called', v3: 'called', ing: 'calling', romanBase: 'call karna' },
  make: { v2: 'made', v3: 'made', ing: 'making', romanBase: 'banana' },
  come: { v2: 'came', v3: 'come', ing: 'coming', romanBase: 'aana' },
};

export function generate12Tenses(rawVerb: string, subject = 'I'): TenseRow[] {
  const cleanVerb = rawVerb.trim().toLowerCase().replace(/[^a-z]/g, '') || 'speak';
  const entry = IRREGULAR_VERBS[cleanVerb];
  const v1 = cleanVerb;
  const v2 = entry ? entry.v2 : cleanVerb.endsWith('e') ? `${cleanVerb}d` : `${cleanVerb}ed`;
  const v3 = entry ? entry.v3 : v2;
  const ving = entry
    ? entry.ing
    : cleanVerb.endsWith('e') && cleanVerb.length > 2
      ? `${cleanVerb.slice(0, -1)}ing`
      : `${cleanVerb}ing`;
  const romanVerb = entry ? entry.romanBase : `"${cleanVerb}" karna`;

  const isThirdSingular = subject === 'He' || subject === 'She';
  const v1Sub = isThirdSingular
    ? cleanVerb.endsWith('o') || cleanVerb.endsWith('ch') || cleanVerb.endsWith('sh') || cleanVerb.endsWith('s')
      ? `${cleanVerb}es`
      : `${cleanVerb}s`
    : v1;
  const doDoes = isThirdSingular ? 'does' : 'do';
  const DoDoes = isThirdSingular ? 'Does' : 'Do';
  const isAmAre = subject === 'I' ? 'am' : isThirdSingular ? 'is' : 'are';
  const IsAmAre = isAmAre.charAt(0).toUpperCase() + isAmAre.slice(1);
  const wasWere = subject === 'I' || isThirdSingular ? 'was' : 'were';
  const WasWere = wasWere.charAt(0).toUpperCase() + wasWere.slice(1);
  const hasHave = isThirdSingular ? 'has' : 'have';
  const HasHave = hasHave.charAt(0).toUpperCase() + hasHave.slice(1);

  return [
    {
      tenseName: '1. Present Simple (Aadat / Rozana)',
      formula: 'Subject + V1',
      positive: `${subject} ${v1Sub} daily.`,
      negative: `${subject} ${doDoes} not ${v1} daily.`,
      question: `${DoDoes} ${subject.toLowerCase()} ${v1} daily?`,
      romanMeaning: `${subject} rozana ${romanVerb} hai / hoon.`,
    },
    {
      tenseName: '2. Present Continuous (Abhi Ho Raha)',
      formula: 'Subject + am/is/are + V-ing',
      positive: `${subject} ${isAmAre} ${ving} right now.`,
      negative: `${subject} ${isAmAre} not ${ving} right now.`,
      question: `${IsAmAre} ${subject.toLowerCase()} ${ving} right now?`,
      romanMeaning: `${subject} abhi ${romanVerb} raha hai / hoon.`,
    },
    {
      tenseName: '3. Present Perfect (Kaam Ho Chuka)',
      formula: 'Subject + have/has + V3',
      positive: `${subject} ${hasHave} already ${v3}.`,
      negative: `${subject} ${hasHave} not ${v3} yet.`,
      question: `${HasHave} ${subject.toLowerCase()} ${v3} yet?`,
      romanMeaning: `${subject} yeh kaam kar chuka hai / chuki hai.`,
    },
    {
      tenseName: '4. Present Perfect Continuous (Pehle Se Ab Tak)',
      formula: 'Subject + have/has been + V-ing',
      positive: `${subject} ${hasHave} been ${ving} since morning.`,
      negative: `${subject} ${hasHave} not been ${ving} since morning.`,
      question: `${HasHave} ${subject.toLowerCase()} been ${ving} since morning?`,
      romanMeaning: `${subject} subah se lagatar ${romanVerb} raha hai.`,
    },
    {
      tenseName: '5. Past Simple (Guzra Hua Kal)',
      formula: 'Subject + V2',
      positive: `${subject} ${v2} yesterday.`,
      negative: `${subject} did not ${v1} yesterday.`,
      question: `Did ${subject.toLowerCase()} ${v1} yesterday?`,
      romanMeaning: `${subject} ne kal ${romanVerb} kiya.`,
    },
    {
      tenseName: '6. Past Continuous (Kal Ho Raha Tha)',
      formula: 'Subject + was/were + V-ing',
      positive: `${subject} ${wasWere} ${ving} at that time.`,
      negative: `${subject} ${wasWere} not ${ving} at that time.`,
      question: `${WasWere} ${subject.toLowerCase()} ${ving} at that time?`,
      romanMeaning: `${subject} us waqt ${romanVerb} raha tha.`,
    },
    {
      tenseName: '7. Past Perfect (Us Waqt Tak Ho Chuka Tha)',
      formula: 'Subject + had + V3',
      positive: `${subject} had ${v3} before 8 PM.`,
      negative: `${subject} had not ${v3} before 8 PM.`,
      question: `Had ${subject.toLowerCase()} ${v3} before 8 PM?`,
      romanMeaning: `${subject} 8 baje se pehle hi kar chuka tha.`,
    },
    {
      tenseName: '8. Past Perfect Continuous (Tab Tak Lagatar)',
      formula: 'Subject + had been + V-ing',
      positive: `${subject} had been ${ving} for two hours.`,
      negative: `${subject} had not been ${ving} for two hours.`,
      question: `Had ${subject.toLowerCase()} been ${ving} for two hours?`,
      romanMeaning: `${subject} do ghante se lagatar ${romanVerb} raha tha.`,
    },
    {
      tenseName: '9. Future Simple (Aane Wala Kal)',
      formula: 'Subject + will + V1',
      positive: `${subject} will ${v1} tomorrow.`,
      negative: `${subject} will not ${v1} tomorrow.`,
      question: `Will ${subject.toLowerCase()} ${v1} tomorrow?`,
      romanMeaning: `${subject} kal ${romanVerb} karega / karoonga.`,
    },
    {
      tenseName: '10. Future Continuous (Kal Ho Raha Hoga)',
      formula: 'Subject + will be + V-ing',
      positive: `${subject} will be ${ving} tomorrow morning.`,
      negative: `${subject} will not be ${ving} tomorrow morning.`,
      question: `Will ${subject.toLowerCase()} be ${ving} tomorrow morning?`,
      romanMeaning: `${subject} kal subah ${romanVerb} raha hoga.`,
    },
    {
      tenseName: '11. Future Perfect (Us Waqt Tak Mukammal)',
      formula: 'Subject + will have + V3',
      positive: `${subject} will have ${v3} by Friday.`,
      negative: `${subject} will not have ${v3} by Friday.`,
      question: `Will ${subject.toLowerCase()} have ${v3} by Friday?`,
      romanMeaning: `${subject} Jumma tak kaam mukammal kar chuka hoga.`,
    },
    {
      tenseName: '12. Future Perfect Continuous (Aage Lagatar)',
      formula: 'Subject + will have been + V-ing',
      positive: `${subject} will have been ${ving} for a year.`,
      negative: `${subject} will not have been ${ving} for a year.`,
      question: `Will ${subject.toLowerCase()} have been ${ving} for a year?`,
      romanMeaning: `${subject} ek saal se lagatar ${romanVerb} raha hoga.`,
    },
  ];
}
