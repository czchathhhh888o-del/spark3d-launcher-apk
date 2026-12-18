export interface SentenceExpansionStep {
  levelLabel: string;
  english: string;
  roman: string;
  addedNoteRoman: string;
}

export interface SentenceExpansionItem {
  id: string;
  title: string;
  starter: string;
  steps: SentenceExpansionStep[];
}

export const SENTENCE_EXPANSIONS: SentenceExpansionItem[] = [
  {
    id: 'exp-1',
    title: 'Rozana English Bolna',
    starter: 'I speak.',
    steps: [
      { levelLabel: 'Step 1 · Basic (2 Lafz)', english: 'I speak.', roman: 'Main bolta hoon.', addedNoteRoman: 'Sirf Subject + Verb.' },
      { levelLabel: 'Step 2 · Object Jodein', english: 'I speak English.', roman: 'Main English bolta hoon.', addedNoteRoman: '"English" object joda.' },
      { levelLabel: 'Step 3 · Waqt Jodein', english: 'I speak English every morning.', roman: 'Main roz subah English bolta hoon.', addedNoteRoman: '"every morning" waqt batane ke liye.' },
      { levelLabel: 'Step 4 · Poora Natural Jumla', english: 'I speak English every morning with my friends to build confidence.', roman: 'Main aitemaad badhane ke liye roz subah apne doston ke saath English bolta hoon.', addedNoteRoman: 'Saath + maqsad ("to build confidence") joda.' },
    ],
  },
  {
    id: 'exp-2',
    title: 'Kaam / Office Jaana',
    starter: 'She works.',
    steps: [
      { levelLabel: 'Step 1 · Basic', english: 'She works.', roman: 'Woh kaam karti hai.', addedNoteRoman: 'He/She ke saath verb mein "s" lagta hai.' },
      { levelLabel: 'Step 2 · Jagah Jodein', english: 'She works at a hospital.', roman: 'Woh ek hospital mein kaam karti hai.', addedNoteRoman: 'Jagah ke liye "at a hospital" joda.' },
      { levelLabel: 'Step 3 · Waqt Jodein', english: 'She works at a hospital from nine to five.', roman: 'Woh subah 9 se shaam 5 baje tak hospital mein kaam karti hai.', addedNoteRoman: '"from nine to five" shift timing ke liye.' },
      { levelLabel: 'Step 4 · Poora Natural Jumla', english: 'She works carefully at a busy hospital from nine to five every weekday.', roman: 'Woh har haftay ke din subah 9 se 5 baje tak ek masroof hospital mein dhyan se kaam karti hai.', addedNoteRoman: 'Andaz ("carefully") aur rozana routine joda.' },
    ],
  },
  {
    id: 'exp-3',
    title: 'Chai Banana',
    starter: 'He made.',
    steps: [
      { levelLabel: 'Step 1 · Basic', english: 'He is making tea.', roman: 'Woh chai bana raha hai.', addedNoteRoman: 'Abhi ho raha kaam (is + ing).' },
      { levelLabel: 'Step 2 · Kiske Liye', english: 'He is making hot tea for his guests.', roman: 'Woh apne mehmaanon ke liye garam chai bana raha hai.', addedNoteRoman: '"hot" aur "for his guests" joda.' },
      { levelLabel: 'Step 3 · Jagah Jodein', english: 'He is making hot tea for his guests in the kitchen.', roman: 'Woh kitchen mein apne mehmaanon ke liye garam chai bana raha hai.', addedNoteRoman: 'Jagah "in the kitchen" joda.' },
      { levelLabel: 'Step 4 · Poora Natural Jumla', english: 'He is happily making hot ginger tea for his guests in the kitchen right now.', roman: 'Woh is waqt kitchen mein khushi se apne mehmaanon ke liye garam adrak wali chai bana raha hai.', addedNoteRoman: '"ginger tea" aur "right now" se poora tasavvur saaf hua.' },
    ],
  },
  {
    id: 'exp-4',
    title: 'Bazar Se Sabzi Kharidna',
    starter: 'We bought.',
    steps: [
      { levelLabel: 'Step 1 · Basic', english: 'We bought vegetables.', roman: 'Humne sabziyan kharidi.', addedNoteRoman: 'Buy ka past form "bought" hai.' },
      { levelLabel: 'Step 2 · Sifat Jodein', english: 'We bought fresh vegetables.', roman: 'Humne taaza sabziyan kharidi.', addedNoteRoman: '"fresh" (taaza) lafz se jumla behtar hua.' },
      { levelLabel: 'Step 3 · Kahan Se', english: 'We bought fresh vegetables from the local market.', roman: 'Humne qareebi bazaar se taaza sabziyan kharidi.', addedNoteRoman: '"from the local market" joda.' },
      { levelLabel: 'Step 4 · Poora Natural Jumla', english: 'We bought fresh vegetables from the local market early this morning for dinner.', roman: 'Humne aaj subah savere raat ke khane ke liye qareebi bazaar se taaza sabziyan kharidi.', addedNoteRoman: 'Waqt aur maqsad ("for dinner") joda.' },
    ],
  },
  {
    id: 'exp-5',
    title: 'Kisi Ka Intezaar Karna',
    starter: 'I waited.',
    steps: [
      { levelLabel: 'Step 1 · Basic', english: 'I waited.', roman: 'Maine intezaar kiya.', addedNoteRoman: 'Past simple action.' },
      { levelLabel: 'Step 2 · Kiska', english: 'I waited for the bus.', roman: 'Maine bus ka intezaar kiya.', addedNoteRoman: '"wait" ke baad hamesha "for" lagta hai.' },
      { levelLabel: 'Step 3 · Kitni Der', english: 'I waited for the bus for twenty minutes.', roman: 'Maine 20 minute tak bus ka intezaar kiya.', addedNoteRoman: 'Muddat ke liye "for twenty minutes" joda.' },
      { levelLabel: 'Step 4 · Poora Natural Jumla', english: 'I waited patiently for the bus outside the station for twenty minutes in the rain.', roman: 'Maine baarish mein station ke bahar 20 minute tak sabr se bus ka intezaar kiya.', addedNoteRoman: 'Haal ("patiently") aur mausam joda.' },
    ],
  },
  {
    id: 'exp-6',
    title: 'Seekhne Ka Wada',
    starter: 'I will learn.',
    steps: [
      { levelLabel: 'Step 1 · Basic', english: 'I will learn.', roman: 'Main seekhunga.', addedNoteRoman: 'Future plan (will + 1st form).' },
      { levelLabel: 'Step 2 · Kya Seekhna Hai', english: 'I will learn computer skills.', roman: 'Main computer skills seekhunga.', addedNoteRoman: 'Skill ka naam joda.' },
      { levelLabel: 'Step 3 · Kab', english: 'I will learn computer skills this month.', roman: 'Main is mahine computer skills seekhunga.', addedNoteRoman: '"this month" waqt bataya.' },
      { levelLabel: 'Step 4 · Poora Natural Jumla', english: 'I will learn useful computer skills this month to find a better job quickly.', roman: 'Main jaldi behtar naukri paane ke liye is mahine mufeed computer skills seekhunga.', addedNoteRoman: 'Maqsad ("to find a better job") joda.' },
    ],
  },
  {
    id: 'exp-7',
    title: 'Doctor Se Milne Jaana',
    starter: 'They went.',
    steps: [
      { levelLabel: 'Step 1 · Basic', english: 'They went.', roman: 'Woh gaye.', addedNoteRoman: 'Go ka past "went".' },
      { levelLabel: 'Step 2 · Kahan', english: 'They went to the clinic.', roman: 'Woh clinic gaye.', addedNoteRoman: 'Jagah "to the clinic" jodi.' },
      { levelLabel: 'Step 3 · Kyun', english: 'They went to the clinic for a checkup.', roman: 'Woh checkup ke liye clinic gaye.', addedNoteRoman: 'Wajah jodi.' },
      { levelLabel: 'Step 4 · Poora Natural Jumla', english: 'They went to the nearby clinic yesterday evening for a quick routine checkup.', roman: 'Woh kal shaam ek aam checkup ke liye qareebi clinic gaye the.', addedNoteRoman: 'Waqt aur tafseel jodi.' },
    ],
  },
  {
    id: 'exp-8',
    title: 'Phone Call Karna',
    starter: 'Please call.',
    steps: [
      { levelLabel: 'Step 1 · Basic', english: 'Please call me.', roman: 'Meherbani kar ke mujhe call karein.', addedNoteRoman: 'Polite request.' },
      { levelLabel: 'Step 2 · Kab', english: 'Please call me tonight.', roman: 'Meherbani kar ke mujhe aaj raat call karein.', addedNoteRoman: '"tonight" waqt joda.' },
      { levelLabel: 'Step 3 · Shart Jodein', english: 'Please call me tonight when you reach home.', roman: 'Jab aap ghar pahunch jayein to mujhe aaj raat call karein.', addedNoteRoman: '"when you reach home" joda.' },
      { levelLabel: 'Step 4 · Poora Natural Jumla', english: 'Please call me tonight as soon as you reach home safely so I do not worry.', roman: 'Jyun hi aap hifazat se ghar pahunch jayein mujhe aaj raat call kar dein taake main fikar na karoon.', addedNoteRoman: '"as soon as" aur wajah jodi.' },
    ],
  },
  {
    id: 'exp-9',
    title: 'Paani Pina',
    starter: 'Drink water.',
    steps: [
      { levelLabel: 'Step 1 · Basic', english: 'Drink water.', roman: 'Paani piyo.', addedNoteRoman: 'Seedha hukm ya mashwara.' },
      { levelLabel: 'Step 2 · Kitna', english: 'Drink plenty of water.', roman: 'Khoob saara paani piyo.', addedNoteRoman: '"plenty of" (bahut saara) joda.' },
      { levelLabel: 'Step 3 · Rozana', english: 'Drink plenty of water every day.', roman: 'Rozana khoob paani piyo.', addedNoteRoman: '"every day" aadat batayi.' },
      { levelLabel: 'Step 4 · Poora Natural Jumla', english: 'Remember to drink plenty of clean water every day especially during hot weather.', roman: 'Yaad se rozana saaf aur khoob paani piyo, khaas taur par garmi ke mausam mein.', addedNoteRoman: '"Remember to" aur mausam joda.' },
    ],
  },
  {
    id: 'exp-10',
    title: 'Darwaza Band Karna',
    starter: 'Close it.',
    steps: [
      { levelLabel: 'Step 1 · Basic', english: 'Close the door.', roman: 'Darwaza band karein.', addedNoteRoman: 'Clear object joda.' },
      { levelLabel: 'Step 2 · Narmi Se', english: 'Please close the door gently.', roman: 'Meherbani kar ke darwaza aahista band karein.', addedNoteRoman: '"Please" aur "gently" se adab aaya.' },
      { levelLabel: 'Step 3 · Kab', english: 'Please close the door gently before you leave.', roman: 'Jaane se pehle meherbani kar ke darwaza aahista band karein.', addedNoteRoman: '"before you leave" joda.' },
      { levelLabel: 'Step 4 · Poora Natural Jumla', english: 'Could you please close the front door gently before you leave the house?', roman: 'Kya aap ghar se nikalne se pehle meherbani kar ke samne wala darwaza aahista band kar denge?', addedNoteRoman: '"Could you please" se bilkul polite sawal bana.' },
    ],
  },
];

export interface WhQuestionItem {
  id: string;
  whWord: string;
  urduMeaning: string;
  formula: string;
  wrongExample: string;
  correctExample: string;
  romanExample: string;
  quizPromptRoman: string;
  options: string[];
  answerIndex: number;
}

export const WH_QUESTION_ITEMS: WhQuestionItem[] = [
  {
    id: 'wh-what',
    whWord: 'What',
    urduMeaning: 'Kya / Kaunsa kaam',
    formula: 'What + do/does/is/are + Subject + Verb?',
    wrongExample: 'What you are doing?',
    correctExample: 'What are you doing right now?',
    romanExample: 'Aap is waqt kya kar rahe hain?',
    quizPromptRoman: 'Poochhein: "Aapka naam kya hai?"',
    options: ['What your name is?', 'What is your name?', 'What are your name?'],
    answerIndex: 1,
  },
  {
    id: 'wh-where',
    whWord: 'Where',
    urduMeaning: 'Kahan / Kis jagah',
    formula: 'Where + do/does/did/are + Subject + Verb?',
    wrongExample: 'Where you live?',
    correctExample: 'Where do you live in this city?',
    romanExample: 'Aap is shehar mein kahan rehte hain?',
    quizPromptRoman: 'Poochhein: "Nearest pharmacy kahan hai?"',
    options: ['Where is the nearest pharmacy?', 'Where the nearest pharmacy is?', 'Where does nearest pharmacy?'],
    answerIndex: 0,
  },
  {
    id: 'wh-when',
    whWord: 'When',
    urduMeaning: 'Kab / Kis waqt',
    formula: 'When + will/did/does + Subject + Verb?',
    wrongExample: 'When the train arrives?',
    correctExample: 'When does the train arrive?',
    romanExample: 'Train kab aati hai?',
    quizPromptRoman: 'Poochhein: "Aap ghar kab pahunche?"',
    options: ['When did you reach home?', 'When you reached home?', 'When do you reached home?'],
    answerIndex: 0,
  },
  {
    id: 'wh-why',
    whWord: 'Why',
    urduMeaning: 'Kyun / Kis wajah se',
    formula: 'Why + are/did/do + Subject + Verb?',
    wrongExample: 'Why you are late today?',
    correctExample: 'Why are you late today?',
    romanExample: 'Aap aaj late kyun hain?',
    quizPromptRoman: 'Poochhein: "Unhone call kyun nahi uthaya?"',
    options: ['Why she did not answer?', 'Why did she not answer?', 'Why not she answered?'],
    answerIndex: 1,
  },
  {
    id: 'wh-who',
    whWord: 'Who',
    urduMeaning: 'Kaun / Kisne',
    formula: 'Who + Verb (Subject) OR Who + did + Subject + Verb?',
    wrongExample: 'Who did told you this?',
    correctExample: 'Who told you this news?',
    romanExample: 'Aapko yeh khabar kisne di?',
    quizPromptRoman: 'Poochhein: "Darwaze par kaun hai?"',
    options: ['Who is at the door?', 'Who at the door?', 'Who are at the door?'],
    answerIndex: 0,
  },
  {
    id: 'wh-which',
    whWord: 'Which',
    urduMeaning: 'Kaunsa (jab options limited hon)',
    formula: 'Which + Noun + do/is/would + Subject + Verb?',
    wrongExample: 'What colour you like between red and blue?',
    correctExample: 'Which colour do you prefer, red or blue?',
    romanExample: 'Laal ya neele mein se aapko kaunsa rang pasand hai?',
    quizPromptRoman: 'Poochhein: "Hum kaunsi bus lein?"',
    options: ['Which bus should we take?', 'Which bus we should take?', 'What bus should take?'],
    answerIndex: 0,
  },
  {
    id: 'wh-how',
    whWord: 'How',
    urduMeaning: 'Kaise / Kis tarah',
    formula: 'How + do/can/did + Subject + Verb?',
    wrongExample: 'How I can go to the station?',
    correctExample: 'How can I go to the station?',
    romanExample: 'Main station kaise ja sakta hoon?',
    quizPromptRoman: 'Poochhein: "Aapne yeh kaise theek kiya?"',
    options: ['How you fixed this?', 'How did you fix this?', 'How did you fixed this?'],
    answerIndex: 1,
  },
  {
    id: 'wh-howmuch',
    whWord: 'How much',
    urduMeaning: 'Kitna (keemat ya uncountable cheez)',
    formula: 'How much + does/is + Item?',
    wrongExample: 'How many money does it cost?',
    correctExample: 'How much does this jacket cost?',
    romanExample: 'Is jacket ki keemat kitni hai?',
    quizPromptRoman: 'Poochhein: "Is mein kitni cheeni daalni hai?"',
    options: ['How many sugar should I add?', 'How much sugar should I add?', 'How much sugar I should add?'],
    answerIndex: 1,
  },
  {
    id: 'wh-howmany',
    whWord: 'How many',
    urduMeaning: 'Kitne (jin cheezon ko gin sakein)',
    formula: 'How many + Plural Noun + do/are/have + Subject?',
    wrongExample: 'How much brothers do you have?',
    correctExample: 'How many brothers do you have?',
    romanExample: 'Aapke kitne bhai hain?',
    quizPromptRoman: 'Poochhein: "Kitne log aa rahe hain?"',
    options: ['How much people are coming?', 'How many people are coming?', 'How many people is coming?'],
    answerIndex: 1,
  },
  {
    id: 'wh-howlong',
    whWord: 'How long',
    urduMeaning: 'Kitni der / Kitna waqt',
    formula: 'How long + will/does/did + it take?',
    wrongExample: 'How much time it will take?',
    correctExample: 'How long will it take to reach there?',
    romanExample: 'Wahan pahunchne mein kitni der lagegi?',
    quizPromptRoman: 'Poochhein: "Aap yahan kitni der se intezaar kar rahe hain?"',
    options: ['How long have you been waiting here?', 'How long you waiting here?', 'How many time have you waiting?'],
    answerIndex: 0,
  },
];

export interface ToneSwitcherItem {
  id: string;
  situationRoman: string;
  casual: { english: string; roman: string };
  polite: { english: string; roman: string };
  office: { english: string; roman: string };
}

export const TONE_SWITCHER_ITEMS: ToneSwitcherItem[] = [
  {
    id: 'tone-1',
    situationRoman: 'Kisi se paani mangna',
    casual: { english: 'Hey, pass me the water bottle.', roman: 'Yaar, paani ki botal dena.' },
    polite: { english: 'Could you please pass me the water?', roman: 'Kya aap meherbani kar ke paani pakda denge?' },
    office: { english: 'Would you mind passing me a glass of water, please?', roman: 'Barah-e-meherbani kya aap ek glass paani de sakte hain?' },
  },
  {
    id: 'tone-2',
    situationRoman: 'Kisi baat se inkar karna (Mana karna)',
    casual: { english: "No way, I can't do that right now.", roman: 'Nahi yaar, abhi main yeh nahi kar sakta.' },
    polite: { english: "I'm sorry, I won't be able to make it today.", roman: 'Maaf kijiye, main aaj nahi aa paunga.' },
    office: { english: 'Unfortunately, my schedule does not permit me to take this on today.', roman: 'Maazrat ke saath, aaj mere schedule mein iski gunjaish nahi hai.' },
  },
  {
    id: 'tone-3',
    situationRoman: 'Baat samajh na aane par dobara poochhna',
    casual: { english: 'Wait, say that again? I missed it.', roman: 'Ruko, dobara bolna? Suna nahi.' },
    polite: { english: "Sorry, could you please repeat that slowly?", roman: 'Maaf kijiye, kya aap aahista dobara bolenge?' },
    office: { english: 'I beg your pardon, could you clarify that last point once more?', roman: 'Maazrat, kya aap aakhri nukta ek baar phir wazeh farma sakte hain?' },
  },
  {
    id: 'tone-4',
    situationRoman: 'Late ho jaane par batana',
    casual: { english: "Running a bit late, be there in 10!", roman: 'Thoda late ho gaya, 10 minute mein aata hoon!' },
    polite: { english: "So sorry I'm late, traffic was really bad.", roman: 'Maafi chahta hoon late ho gaya, traffic bahut zyada tha.' },
    office: { english: 'I apologize for the delay; I will join the meeting in ten minutes.', roman: 'Takheer ke liye maazrat; main das minute mein meeting join kar loonga.' },
  },
  {
    id: 'tone-5',
    situationRoman: 'Kisi ka kaam check karne ko kehna',
    casual: { english: 'Hey, check this out and tell me if it looks okay.', roman: 'Yeh dekhna zara aur batao theek hai kya.' },
    polite: { english: 'Could you take a quick look at this when you are free?', roman: 'Jab aap free hon to kya isay ek nazar dekh lenge?' },
    office: { english: 'Could you please review this document and share your feedback?', roman: 'Barah-e-meherbani is document ka jaiza le kar apni raaye dein.' },
  },
  {
    id: 'tone-6',
    situationRoman: 'Madad mangna',
    casual: { english: 'Give me a hand with this, please.', roman: 'Zara is mein haath batao.' },
    polite: { english: 'Could you help me with this for a minute?', roman: 'Kya aap ek minute meri madad kar sakte hain?' },
    office: { english: 'Would you be available to assist me with this task briefly?', roman: 'Kya aap thodi der is kaam mein meri madad ke liye dastiyab honge?' },
  },
  {
    id: 'tone-7',
    situationRoman: 'Chhutti lena / Kaam se jaldi jaana',
    casual: { english: "I gotta head out early today, catch you tomorrow.", roman: 'Mujhe aaj jaldi nikalna hai, kal milte hain.' },
    polite: { english: 'Is it okay if I leave a little early today?', roman: 'Agar main aaj thoda jaldi chala jaoon to theek rahega?' },
    office: { english: 'I would like to request half-day leave today due to a personal matter.', roman: 'Ek zaati kaam ki wajah se main aaj half-day chhutti ki darkhwast karta hoon.' },
  },
  {
    id: 'tone-8',
    situationRoman: 'Kisi ke aane par shukriya ada karna',
    casual: { english: 'Thanks a ton for coming over!', roman: 'Aane ke liye bahut shukriya yaar!' },
    polite: { english: 'Thank you so much for taking the time to visit us.', roman: 'Waqt nikal kar hamare paas aane ka bahut shukriya.' },
    office: { english: 'We sincerely appreciate your presence at today’s session.', roman: 'Aaj ke session mein aapki shirkat ka hum dil se shukriya ada karte hain.' },
  },
  {
    id: 'tone-9',
    situationRoman: 'Galti par maafi mangna',
    casual: { english: 'My bad! Totally slipped my mind.', roman: 'Meri galti thi! Bilkul dimagh se nikal gaya.' },
    polite: { english: "I'm really sorry about that, I won't let it happen again.", roman: 'Iske liye waqai maafi chahta hoon, aainda aisa nahi hoga.' },
    office: { english: 'Please accept my sincere apologies for the oversight on my part.', roman: 'Meri taraf se hui kotahi par barah-e-meherbani maazrat qubool farmayein.' },
  },
  {
    id: 'tone-10',
    situationRoman: 'Kisi se raaye lena',
    casual: { english: 'What do you reckon? Good idea or bad?', roman: 'Tumhe kya lagta hai? Sahi hai ya nahi?' },
    polite: { english: 'What do you think about this plan?', roman: 'Is plan ke bare mein aapka kya khayal hai?' },
    office: { english: 'I would value your perspective on how we should proceed.', roman: 'Hum aage kaise badhein, is par aapki qeemti raaye zaroori hogi.' },
  },
];

export interface PhoneCallChoice {
  replyEnglish: string;
  replyRoman: string;
  feedbackRoman: string;
  nextStepId: string | null;
}

export interface PhoneCallStep {
  id: string;
  callerLineEnglish: string;
  callerLineRoman: string;
  choices: PhoneCallChoice[];
  endingSummaryRoman?: string;
}

export interface PhoneCallScenario {
  id: string;
  callerName: string;
  roleLabel: string;
  titleRoman: string;
  startStepId: string;
  steps: Record<string, PhoneCallStep>;
}

export const PHONE_CALL_SCENARIOS: PhoneCallScenario[] = [
  {
    id: 'call-delivery',
    callerName: 'Delivery Rider',
    roleLabel: 'Courier / Food Parcel',
    titleRoman: 'Parcel Delivery Wale Se Pata Batana',
    startStepId: 's1',
    steps: {
      s1: {
        id: 's1',
        callerLineEnglish: 'Hello! I am calling from FastDeliver. I have a parcel for you. Where exactly is your house?',
        callerLineRoman: 'Hello! Main FastDeliver se bol raha hoon. Aapka parcel hai. Aapka ghar bilkul kahan par hai?',
        choices: [
          {
            replyEnglish: 'Hi! Take a right from the main gate, third house on the left.',
            replyRoman: 'Hi! Main gate se seedhe haath mud jayein, baayein taraf teesra ghar hai.',
            feedbackRoman: 'Shabash! Bilkul saaf aur mukhtasar rasta bataya.',
            nextStepId: 's2',
          },
          {
            replyEnglish: 'Hello, I am not at home. Could you leave it with the security guard?',
            replyRoman: 'Hello, main ghar par nahi hoon. Kya aap security guard ko de sakte hain?',
            feedbackRoman: 'Polite tareeqa! Guard ko parcel chhodne ke liye yeh best sentence hai.',
            nextStepId: 's2-guard',
          },
        ],
      },
      s2: {
        id: 's2',
        callerLineEnglish: 'Got it, I see a blue gate. Should I ring the bell or leave it outside?',
        callerLineRoman: 'Samajh gaya, neela gate dikh raha hai. Ghanti bajaoon ya bahar rakh doon?',
        choices: [
          {
            replyEnglish: 'Please ring the bell, I am coming down right now.',
            replyRoman: 'Meherbani kar ke ghanti baja dein, main abhi neeche aa raha hoon.',
            feedbackRoman: 'Behtareen jawab!',
            nextStepId: 'end',
          },
          {
            replyEnglish: 'It is cash on delivery or already paid?',
            replyRoman: 'Cash dena hai ya pehle se paid hai?',
            feedbackRoman: 'Acha sawal — delivery se pehle confirm kar lena samajhdari hai.',
            nextStepId: 'end',
          },
        ],
      },
      's2-guard': {
        id: 's2-guard',
        callerLineEnglish: 'Sure, no problem. Please share the four-digit delivery PIN code.',
        callerLineRoman: 'Zaroor, koi masla nahi. Barah-e-meherbani 4-hindson ka OTP/PIN bata dein.',
        choices: [
          {
            replyEnglish: 'Yes, the code is four-eight-two-one. Thank you!',
            replyRoman: 'Jee, code 4-8-2-1 hai. Shukriya!',
            feedbackRoman: 'Numbers alag-alag bolna phone par sabse saaf tareeqa hai.',
            nextStepId: 'end',
          },
        ],
      },
      end: {
        id: 'end',
        callerLineEnglish: 'Thank you so much! Have a great day ahead.',
        callerLineRoman: 'Bahut shukriya! Aapka din acha guzre.',
        choices: [],
        endingSummaryRoman: 'Kamaal! Aapne poori delivery phone call confidence ke saath handle ki.',
      },
    },
  },
  {
    id: 'call-doctor',
    callerName: 'City Clinic Reception',
    roleLabel: 'Doctor Appointment',
    titleRoman: 'Doctor Se Appointment Book Karna',
    startStepId: 'd1',
    steps: {
      d1: {
        id: 'd1',
        callerLineEnglish: 'Good morning, City Care Clinic. How may I assist you today?',
        callerLineRoman: 'Good morning, City Care Clinic. Aaj main aapki kya madad kar sakti hoon?',
        choices: [
          {
            replyEnglish: 'Good morning! I would like to book an appointment with Dr. Ahmed today.',
            replyRoman: 'Good morning! Main aaj Dr. Ahmed ke saath appointment book karna chahta hoon.',
            feedbackRoman: '"I would like to..." phone par baat shuru karne ka sabse shaaista tareeqa hai.',
            nextStepId: 'd2',
          },
          {
            replyEnglish: 'Hello, is Dr. Ahmed available this evening around 6 PM?',
            replyRoman: 'Hello, kya Dr. Ahmed aaj shaam 6 baje ke qareeb dastiyab hain?',
            feedbackRoman: 'Seedha aur wazeh waqt poochhna time bachata hai.',
            nextStepId: 'd2',
          },
        ],
      },
      d2: {
        id: 'd2',
        callerLineEnglish: 'Yes, we have a slot at 6:30 PM. May I know your full name and what symptoms you have?',
        callerLineRoman: 'Jee, shaam 6:30 ka waqt khali hai. Aapka poora naam aur kya takleef hai?',
        choices: [
          {
            replyEnglish: 'My name is Tariq Ali, and I have had a mild fever since yesterday.',
            replyRoman: 'Mera naam Tariq Ali hai, aur mujhe kal se halka bukhar hai.',
            feedbackRoman: 'Bilkul sahih! "since yesterday" (kal se) bilkul sahi grammar hai.',
            nextStepId: 'd3',
          },
          {
            replyEnglish: 'I am booking for my mother. She needs a regular blood pressure checkup.',
            replyRoman: 'Main apni walida ke liye book kar raha hoon. Unka routine BP checkup karwana hai.',
            feedbackRoman: 'Bahut saaf aur polite jumla!',
            nextStepId: 'd3',
          },
        ],
      },
      d3: {
        id: 'd3',
        callerLineEnglish: 'Your appointment is confirmed for 6:30 PM. Please arrive 10 minutes early.',
        callerLineRoman: 'Aapka appointment 6:30 ke liye confirm hai. Meherbani kar ke 10 minute pehle tashreef layein.',
        choices: [],
        endingSummaryRoman: 'Zabardast! Ab aap kisi bhi clinic ya hospital mein English mein appointment book kar sakte hain.',
      },
    },
  },
  {
    id: 'call-support',
    callerName: 'Wi-Fi Support Desk',
    roleLabel: 'Customer Care',
    titleRoman: 'Internet Kharab Hone Par Complaint Call',
    startStepId: 'c1',
    steps: {
      c1: {
        id: 'c1',
        callerLineEnglish: 'Thank you for calling FiberNet Support. Please describe the issue you are facing.',
        callerLineRoman: 'FiberNet Support par call karne ka shukriya. Batayein aapko kya masla aa raha hai.',
        choices: [
          {
            replyEnglish: 'Hi, my Wi-Fi has not been working since this morning. The red light is blinking.',
            replyRoman: 'Hi, mera Wi-Fi aaj subah se kaam nahi kar raha. Laal light jal-bujh rahi hai.',
            feedbackRoman: 'Perfect! Blinking red light bolne se agent ko turant masla samajh aata hai.',
            nextStepId: 'c2',
          },
          {
            replyEnglish: 'My internet speed is very slow today even though I restarted the router.',
            replyRoman: 'Router restart karne ke bawajood aaj internet bahut slow hai.',
            feedbackRoman: '"even though I restarted" — advanced aur natural phrasing!',
            nextStepId: 'c2',
          },
        ],
      },
      c2: {
        id: 'c2',
        callerLineEnglish: 'I understand. I am refreshing your connection from here. Can you check if it works now?',
        callerLineRoman: 'Samajh gaya. Main yahan se aapka connection refresh kar raha hoon. Check karein ab chal raha hai?',
        choices: [
          {
            replyEnglish: 'Yes, the green light is back on! Thank you for the quick help.',
            replyRoman: 'Jee, hari light wapas aa gayi! Jaldi madad ka shukriya.',
            feedbackRoman: 'Khush-akhlaq aur clear jawab!',
            nextStepId: 'c3',
          },
          {
            replyEnglish: 'Still no internet. Could you please send a technician tomorrow morning?',
            replyRoman: 'Abhi bhi nahi chal raha. Kya aap kal subah technician bhej sakte hain?',
            feedbackRoman: 'Politely technician request karne ka bilkul sahi tareeqa!',
            nextStepId: 'c3',
          },
        ],
      },
      c3: {
        id: 'c3',
        callerLineEnglish: 'Done! Your complaint reference number is 4092. Reach out anytime.',
        callerLineRoman: 'Ho gaya! Aapka complaint number 4092 hai. Kabhi bhi rabta kar sakte hain.',
        choices: [],
        endingSummaryRoman: 'Shabash! Customer care par English mein shikayat darj karana ab bilkul aasaan hai.',
      },
    },
  },
  {
    id: 'call-job',
    callerName: 'HR Coordinator',
    roleLabel: 'Interview Scheduling',
    titleRoman: 'Job Interview Call Handle Karna',
    startStepId: 'j1',
    steps: {
      j1: {
        id: 'j1',
        callerLineEnglish: 'Hello, this is Sara from Horizon Tech HR. Is this a good time to talk for two minutes?',
        callerLineRoman: 'Hello, main Horizon Tech HR se Sara baat kar rahi hoon. Kya do minute baat karne ka sahi waqt hai?',
        choices: [
          {
            replyEnglish: 'Yes, please go ahead! Thank you for calling.',
            replyRoman: 'Jee bilkul, farmaiye! Call karne ka shukriya.',
            feedbackRoman: 'Confident aur professional shuruat.',
            nextStepId: 'j2',
          },
          {
            replyEnglish: 'I am in a noisy place right now. May I call you back in five minutes?',
            replyRoman: 'Main abhi shor wali jagah par hoon. Kya main 5 minute mein wapas call karoon?',
            feedbackRoman: 'Bahut samajhdari! Shor mein interview call kharab karne se behtar yeh sentence hai.',
            nextStepId: 'j2',
          },
        ],
      },
      j2: {
        id: 'j2',
        callerLineEnglish: 'We shortlisted your profile! Are you available for an in-person interview this Thursday at 11 AM?',
        callerLineRoman: 'Humne aapka resume select kar liya hai! Kya aap is Jumeraat subah 11 baje interview ke liye aa sakte hain?',
        choices: [
          {
            replyEnglish: 'Yes, Thursday at 11 AM works great for me. Please email me the office location.',
            replyRoman: 'Jee, Jumeraat 11 baje mere liye bilkul theek hai. Meherbani kar ke office location email kar dein.',
            feedbackRoman: '"works great for me" — native office speakers roz yeh phrase bolte hain!',
            nextStepId: 'j3',
          },
        ],
      },
      j3: {
        id: 'j3',
        callerLineEnglish: 'Sent! We look forward to meeting you on Thursday. Good luck!',
        callerLineRoman: 'Bhej diya hai! Jumeraat ko aapse milne ka intezaar rahega. Best of luck!',
        choices: [],
        endingSummaryRoman: 'Kamaal! Interview call bilkul professional andaz mein mukammal hui.',
      },
    },
  },
];

export interface ConfusingWordItem {
  id: string;
  title: string;
  entries: Array<{
    word: string;
    meaningRoman: string;
    example: string;
    tipRoman: string;
  }>;
  quickCheckPromptRoman: string;
  options: string[];
  correctIndex: number;
}

export const CONFUSING_WORDS_LIST: ConfusingWordItem[] = [
  {
    id: 'cw-see',
    title: 'See vs Look vs Watch',
    entries: [
      { word: 'See', meaningRoman: 'Koi cheez khud aankhon ke samne aa jana', example: 'I see a bird outside.', tipRoman: 'Bina koshish ke dikhna.' },
      { word: 'Look (at)', meaningRoman: 'Dhyan se kisi taraf dekhna', example: 'Look at this photo.', tipRoman: 'Hamesha "at" lagta hai.' },
      { word: 'Watch', meaningRoman: 'Chalti hui cheez (TV, match) ghaur se dekhna', example: 'We are watching a movie.', tipRoman: 'Video, cricket, movie ke liye.' },
    ],
    quickCheckPromptRoman: 'Main raat ko cricket match dekh raha tha:',
    options: ['I was seeing a cricket match.', 'I was watching a cricket match.', 'I was looking a cricket match.'],
    correctIndex: 1,
  },
  {
    id: 'cw-hear',
    title: 'Hear vs Listen',
    entries: [
      { word: 'Hear', meaningRoman: 'Kaanon mein aawaz padna (chahe dhyan na ho)', example: 'Did you hear that loud noise?', tipRoman: 'Aawaz khud sunayi dena.' },
      { word: 'Listen (to)', meaningRoman: 'Dhyan aur shauq se sunna', example: 'Listen to the teacher carefully.', tipRoman: 'Hamesha "to" lagta hai.' },
    ],
    quickCheckPromptRoman: 'Meherbani kar ke meri baat ghaur se sunein:',
    options: ['Please listen to me carefully.', 'Please hear me carefully.', 'Please listen me carefully.'],
    correctIndex: 0,
  },
  {
    id: 'cw-borrow',
    title: 'Borrow vs Lend',
    entries: [
      { word: 'Borrow', meaningRoman: 'Udhaar LENA', example: 'Can I borrow your pen?', tipRoman: 'Jab aap kisi se lein.' },
      { word: 'Lend', meaningRoman: 'Udhaar DENA', example: 'Can you lend me your pen?', tipRoman: 'Jab koi aapko de.' },
    ],
    quickCheckPromptRoman: 'Kya tum mujhe 500 rupaye udhaar de sakte ho?',
    options: ['Can you borrow me 500 rupees?', 'Can you lend me 500 rupees?', 'Can I lend 500 rupees from you?'],
    correctIndex: 1,
  },
  {
    id: 'cw-say',
    title: 'Say vs Tell',
    entries: [
      { word: 'Say', meaningRoman: 'Kuch kehna (sunne wale ka naam lazmi nahi)', example: 'He said that he was busy.', tipRoman: '"Say me" GALAT hai; "Say to me" ya "Tell me".' },
      { word: 'Tell', meaningRoman: 'Kisi shakhs ko batana', example: 'Tell me the truth.', tipRoman: 'Tell ke baad "me / him / her" zaroor aata hai.' },
    ],
    quickCheckPromptRoman: 'Mujhe sach batao:',
    options: ['Say me the truth.', 'Tell me the truth.', 'Tell to me the truth.'],
    correctIndex: 1,
  },
  {
    id: 'cw-accept',
    title: 'Accept vs Except',
    entries: [
      { word: 'Accept', meaningRoman: 'Qubool karna / Maan lena', example: 'Please accept my apology.', tipRoman: 'A se Accept = Aana / Qubool.' },
      { word: 'Except', meaningRoman: 'Ke ilawa / Chhod kar', example: 'Everyone came except Ali.', tipRoman: 'Ex = Bahar nikalna / chhodna.' },
    ],
    quickCheckPromptRoman: 'Sunday ke ilawa main roz kaam karta hoon:',
    options: ['I work every day accept Sunday.', 'I work every day except Sunday.', 'I work every day expect Sunday.'],
    correctIndex: 1,
  },
  {
    id: 'cw-lose',
    title: 'Lose vs Loose',
    entries: [
      { word: 'Lose (Looz)', meaningRoman: 'Kho dena ya haar jana', example: 'Do not lose your keys.', tipRoman: 'Ek "o" hai -> kho dena.' },
      { word: 'Loose (Loos)', meaningRoman: 'Dheela (kapda ya nut)', example: 'This shirt is too loose.', tipRoman: 'Do "o" hain -> dheela.' },
    ],
    quickCheckPromptRoman: 'Meri kameez thodi dheeli hai:',
    options: ['My shirt is a bit lose.', 'My shirt is a bit loose.', 'My shirt is a bit lost.'],
    correctIndex: 1,
  },
  {
    id: 'cw-advice',
    title: 'Advice vs Advise',
    entries: [
      { word: 'Advice (C)', meaningRoman: 'Mashwara (Noun)', example: 'Thank you for your good advice.', tipRoman: 'C wala lafz "a piece of advice" mein aata hai.' },
      { word: 'Advise (S)', meaningRoman: 'Mashwara DENA (Verb)', example: 'The doctor advised him to rest.', tipRoman: 'S wala lafz action hai.' },
    ],
    quickCheckPromptRoman: 'Usne mujhe acha mashwara diya:',
    options: ['He gave me a good advise.', 'He gave me good advice.', 'He adviced me well.'],
    correctIndex: 1,
  },
  {
    id: 'cw-bring',
    title: 'Bring vs Take',
    entries: [
      { word: 'Bring', meaningRoman: 'Yahan (apni taraf) LAANA', example: 'Bring me a cup of tea.', tipRoman: 'Aate waqt saath laana.' },
      { word: 'Take', meaningRoman: 'Yahan se kahin aur LE JAANA', example: 'Take this umbrella with you.', tipRoman: 'Jaate waqt saath le jaana.' },
    ],
    quickCheckPromptRoman: 'Jaate waqt apna phone saath le jao:',
    options: ['Bring your phone when you leave.', 'Take your phone when you leave.', 'Take your phone here to me.'],
    correctIndex: 1,
  },
];

export interface MovieFastItem {
  id: string;
  kind: 'Fast Speech' | 'Movie Idiom';
  phrase: string;
  fullOrMeaning: string;
  spokenHint: string;
  exampleEnglish: string;
  exampleRoman: string;
}

export const MOVIE_FAST_ENGLISH: MovieFastItem[] = [
  { id: 'mf-1', kind: 'Fast Speech', phrase: 'Gonna', fullOrMeaning: 'Going to (karne wala hoon)', spokenHint: 'ga-na', exampleEnglish: "I'm gonna call him later.", exampleRoman: 'Main usay baad mein call karne wala hoon.' },
  { id: 'mf-2', kind: 'Fast Speech', phrase: 'Wanna', fullOrMeaning: 'Want to (chahta hoon)', spokenHint: 'waa-na', exampleEnglish: 'Do you wanna grab coffee?', exampleRoman: 'Kya tum coffee peena chahte ho?' },
  { id: 'mf-3', kind: 'Fast Speech', phrase: 'Gotta', fullOrMeaning: 'Got to / Have to (karna hi hai)', spokenHint: 'gaw-ta', exampleEnglish: 'I gotta leave right now.', exampleRoman: 'Mujhe abhi nikalna hi padega.' },
  { id: 'mf-4', kind: 'Fast Speech', phrase: 'Dunno', fullOrMeaning: "Don't know (pata nahi)", spokenHint: 'da-no', exampleEnglish: 'I dunno where he went.', exampleRoman: 'Mujhe nahi pata woh kahan gaya.' },
  { id: 'mf-5', kind: 'Fast Speech', phrase: 'Lemme', fullOrMeaning: 'Let me (mujhe karne do)', spokenHint: 'le-mee', exampleEnglish: 'Lemme check my phone.', exampleRoman: 'Mujhe apna phone check karne do.' },
  { id: 'mf-6', kind: 'Fast Speech', phrase: 'Gimme', fullOrMeaning: 'Give me (mujhe do)', spokenHint: 'gi-mee', exampleEnglish: 'Gimme five minutes, please.', exampleRoman: 'Meherbani kar ke mujhe paanch minute do.' },
  { id: 'mf-7', kind: 'Fast Speech', phrase: 'Kinda', fullOrMeaning: 'Kind of (ek tarah se / thoda sa)', spokenHint: 'kain-da', exampleEnglish: "I'm kinda tired today.", exampleRoman: 'Main aaj thoda thaka hua hoon.' },
  { id: 'mf-8', kind: 'Fast Speech', phrase: 'Didja', fullOrMeaning: 'Did you (kya tumne)', spokenHint: 'did-ja', exampleEnglish: 'Didja see that movie?', exampleRoman: 'Kya tumne woh film dekhi?' },
  { id: 'mf-9', kind: 'Fast Speech', phrase: 'Shoulda', fullOrMeaning: 'Should have (karna chahiye tha)', spokenHint: 'shud-a', exampleEnglish: 'You shoulda told me earlier.', exampleRoman: 'Tumhe mujhe pehle batana chahiye tha.' },
  { id: 'mf-10', kind: 'Fast Speech', phrase: 'Whaddaya', fullOrMeaning: 'What do you (tum kya)', spokenHint: 'wa-da-ya', exampleEnglish: 'Whaddaya mean by that?', exampleRoman: 'Is se tumhara kya matlab hai?' },
  { id: 'mf-11', kind: 'Movie Idiom', phrase: 'Piece of cake', fullOrMeaning: 'Bahut hi aasaan kaam', spokenHint: 'pees-ov-kayk', exampleEnglish: 'That English test was a piece of cake!', exampleRoman: 'Woh English test to bahut hi aasaan tha!' },
  { id: 'mf-12', kind: 'Movie Idiom', phrase: 'Break a leg!', fullOrMeaning: 'Best of luck / Kamyab ho jao!', spokenHint: 'brayk-a-leg', exampleEnglish: 'You have an interview today? Break a leg!', exampleRoman: 'Aaj tumhara interview hai? Best of luck!' },
  { id: 'mf-13', kind: 'Movie Idiom', phrase: 'Call it a day', fullOrMeaning: 'Aaj ka kaam khatam karna', spokenHint: 'kawl-it-a-day', exampleEnglish: "We worked eight hours. Let's call it a day.", exampleRoman: 'Humne 8 ghante kaam kar liya, chalo aaj ka kaam khatam karein.' },
  { id: 'mf-14', kind: 'Movie Idiom', phrase: 'Under the weather', fullOrMeaning: 'Tabiyat thodi kharab / sust hona', spokenHint: 'un-der-dha-wedh-er', exampleEnglish: "I'm feeling a bit under the weather today.", exampleRoman: 'Aaj meri tabiyat kuch theek nahi lag rahi.' },
  { id: 'mf-15', kind: 'Movie Idiom', phrase: 'Hang in there', fullOrMeaning: 'Himmat na haaro, bas lage raho', spokenHint: 'hang-in-dher', exampleEnglish: 'Hang in there, things will get better soon.', exampleRoman: 'Himmat rakho, halat jaldi behtar ho jayenge.' },
  { id: 'mf-16', kind: 'Movie Idiom', phrase: 'On the same page', fullOrMeaning: 'Ek hi baat par muttafiq hona', spokenHint: 'on-dha-saym-payj', exampleEnglish: "Let's make sure we are on the same page.", exampleRoman: 'Tasalli kar lein ke hum dono ki soch ek hi hai.' },
];

export interface SpotMistakeRound {
  id: string;
  tokens: string[];
  wrongIndex: number;
  fixOptions: string[];
  correctFixIndex: number;
  correctedSentence: string;
  romanMeaning: string;
  ruleRoman: string;
}

export const SPOT_MISTAKE_ROUNDS: SpotMistakeRound[] = [
  {
    id: 'sm-1',
    tokens: ['She', "don't", 'like', 'spicy', 'food.'],
    wrongIndex: 1,
    fixOptions: ["doesn't", "didn't", "isn't"],
    correctFixIndex: 0,
    correctedSentence: "She doesn't like spicy food.",
    romanMeaning: 'Usay teekha khana pasand nahi hai.',
    ruleRoman: 'He / She / It ke saath "don\'t" nahi balke "doesn\'t" lagta hai.',
  },
  {
    id: 'sm-2',
    tokens: ['I', 'am', 'agree', 'with', 'you.'],
    wrongIndex: 1,
    fixOptions: ['(remove am)', 'have', 'was'],
    correctFixIndex: 0,
    correctedSentence: 'I agree with you.',
    romanMeaning: 'Main aapse muttafiq hoon.',
    ruleRoman: '"Agree" khud aik verb hai — iske saath "am / is / are" nahi lagta!',
  },
  {
    id: 'sm-3',
    tokens: ['He', "didn't", 'went', 'to', 'office', 'yesterday.'],
    wrongIndex: 2,
    fixOptions: ['go', 'going', 'goes'],
    correctFixIndex: 0,
    correctedSentence: "He didn't go to office yesterday.",
    romanMeaning: 'Woh kal office nahi gaya tha.',
    ruleRoman: '"Did / Didn\'t" ke baad hamesha verb ki 1st form ("go") aati hai.',
  },
  {
    id: 'sm-4',
    tokens: ['People', 'is', 'waiting', 'outside', 'now.'],
    wrongIndex: 1,
    fixOptions: ['are', 'was', 'has'],
    correctFixIndex: 0,
    correctedSentence: 'People are waiting outside now.',
    romanMeaning: 'Log abhi bahar intezaar kar rahe hain.',
    ruleRoman: '"People" plural (jama) lafz hai — iske saath "are" lagta hai.',
  },
  {
    id: 'sm-5',
    tokens: ['She', 'is', 'more', 'taller', 'than', 'me.'],
    wrongIndex: 2,
    fixOptions: ['(remove more)', 'very', 'much'],
    correctFixIndex: 0,
    correctedSentence: 'She is taller than me.',
    romanMeaning: 'Woh mujhse lambi hai.',
    ruleRoman: '"Taller" mein pehle hi "er" laga hai — iske saath "more" dobara nahi lagta.',
  },
  {
    id: 'sm-6',
    tokens: ['Can', 'you', 'to', 'help', 'me', 'please?'],
    wrongIndex: 2,
    fixOptions: ['(remove to)', 'will', 'for'],
    correctFixIndex: 0,
    correctedSentence: 'Can you help me please?',
    romanMeaning: 'Kya aap meri madad kar sakte hain?',
    ruleRoman: 'Can / Could / Will / Must ke baad kabhi "to" nahi lagta.',
  },
  {
    id: 'sm-7',
    tokens: ['I', 'have', 'been', 'here', 'since', 'two', 'hours.'],
    wrongIndex: 4,
    fixOptions: ['for', 'from', 'by'],
    correctFixIndex: 0,
    correctedSentence: 'I have been here for two hours.',
    romanMeaning: 'Main yahan do ghante se hoon.',
    ruleRoman: 'Ginti wale waqt (2 hours, 3 days) ke liye "since" nahi balke "for" lagta hai.',
  },
  {
    id: 'sm-8',
    tokens: ['Everyone', 'in', 'class', 'are', 'happy', 'today.'],
    wrongIndex: 3,
    fixOptions: ['is', 'were', 'have'],
    correctFixIndex: 0,
    correctedSentence: 'Everyone in class is happy today.',
    romanMeaning: 'Class mein har koi aaj khush hai.',
    ruleRoman: '"Everyone / Everybody / Someone" ke saath singular "is" lagta hai.',
  },
  {
    id: 'sm-9',
    tokens: ['Please', 'return', 'back', 'my', 'book', 'tomorrow.'],
    wrongIndex: 2,
    fixOptions: ['(remove back)', 'again', 'to'],
    correctFixIndex: 0,
    correctedSentence: 'Please return my book tomorrow.',
    romanMeaning: 'Meherbani kar ke kal meri kitab wapas kar dein.',
    ruleRoman: '"Return" ka matlab hi wapas karna hai — saath "back" lagana galat hai.',
  },
  {
    id: 'sm-10',
    tokens: ['Do', 'you', 'know', 'where', 'is', 'he?'],
    wrongIndex: 4,
    fixOptions: ['he is', 'are he', 'was it'],
    correctFixIndex: 0,
    correctedSentence: 'Do you know where he is?',
    romanMeaning: 'Kya aapko pata hai woh kahan hai?',
    ruleRoman: 'Jab sawal "Do you know..." ke andar aaye to "where is he" nahi balke "where he is" hota hai.',
  },
  {
    id: 'sm-11',
    tokens: ['He', 'gave', 'me', 'many', 'informations', 'today.'],
    wrongIndex: 4,
    fixOptions: ['information', 'informed', 'informs'],
    correctFixIndex: 0,
    correctedSentence: 'He gave me useful information today.',
    romanMeaning: 'Usne aaj mujhe kaam ki maloomat di.',
    ruleRoman: '"Information" aur "Advice" ke end mein kabhi "s" nahi lagta.',
  },
  {
    id: 'sm-12',
    tokens: ['I', 'look', 'forward', 'to', 'meet', 'you.'],
    wrongIndex: 4,
    fixOptions: ['meeting', 'met', 'meets'],
    correctFixIndex: 0,
    correctedSentence: 'I look forward to meeting you.',
    romanMeaning: 'Mujhe aapse milne ka intezaar hai.',
    ruleRoman: '"Look forward to" ke baad verb mein hamesha "ing" (meeting) aata hai.',
  },
  {
    id: 'sm-13',
    tokens: ['Listen', 'me', 'carefully', 'before', 'you', 'go.'],
    wrongIndex: 0,
    fixOptions: ['Listen to', 'Hear to', 'Listening'],
    correctFixIndex: 0,
    correctedSentence: 'Listen to me carefully before you go.',
    romanMeaning: 'Jaane se pehle meri baat ghaur se suno.',
    ruleRoman: '"Listen" ke baad hamesha "to" lagana zaroori hai.',
  },
  {
    id: 'sm-14',
    tokens: ['My', 'brother', 'is', 'good', 'in', 'English.'],
    wrongIndex: 4,
    fixOptions: ['at', 'on', 'with'],
    correctFixIndex: 0,
    correctedSentence: 'My brother is good at English.',
    romanMeaning: 'Mera bhai English mein acha hai.',
    ruleRoman: 'Kisi hunar mein acha hone ke liye "good in" nahi balke "good at" kehte hain.',
  },
  {
    id: 'sm-15',
    tokens: ['Did', 'you', 'saw', 'my', 'keys', 'anywhere?'],
    wrongIndex: 2,
    fixOptions: ['see', 'seen', 'seeing'],
    correctFixIndex: 0,
    correctedSentence: 'Did you see my keys anywhere?',
    romanMeaning: 'Kya aapne meri chabiyan kahin dekhi?',
    ruleRoman: '"Did" aane ke baad verb ki 1st form ("see") aati hai.',
  },
  {
    id: 'sm-16',
    tokens: ['She', 'told', 'to', 'me', 'the', 'whole', 'story.'],
    wrongIndex: 2,
    fixOptions: ['(remove to)', 'for', 'with'],
    correctFixIndex: 0,
    correctedSentence: 'She told me the whole story.',
    romanMeaning: 'Usne mujhe poori kahani batayi.',
    ruleRoman: '"Tell / Told" ke baad "to" nahi lagta ("told me").',
  },
  {
    id: 'sm-17',
    tokens: ['Could', 'you', 'opened', 'the', 'window', 'please?'],
    wrongIndex: 2,
    fixOptions: ['open', 'opening', 'opens'],
    correctFixIndex: 0,
    correctedSentence: 'Could you open the window please?',
    romanMeaning: 'Kya aap meherbani kar ke khidki khol denge?',
    ruleRoman: 'Could ke baad hamesha verb ki 1st form ("open") aati hai.',
  },
  {
    id: 'sm-18',
    tokens: ['One', 'of', 'my', 'friend', 'lives', 'in', 'London.'],
    wrongIndex: 3,
    fixOptions: ['friends', 'friendly', 'friendship'],
    correctFixIndex: 0,
    correctedSentence: 'One of my friends lives in London.',
    romanMeaning: 'Mere doston mein se ek London mein rehta hai.',
    ruleRoman: '"One of my..." ke baad hamesha plural ("friends") aata hai.',
  },
];

export interface DictationItem {
  id: string;
  level: 'Easy' | 'Medium' | 'Sentence';
  targetText: string;
  romanMeaning: string;
  hintRoman: string;
}

export const DICTATION_ITEMS: DictationItem[] = [
  { id: 'dic-1', level: 'Easy', targetText: 'knowledge', romanMeaning: 'Ilm / Jankari', hintRoman: 'Pehla harf "K" silent hai (9 letters).' },
  { id: 'dic-2', level: 'Easy', targetText: 'tomorrow', romanMeaning: 'Aane wala kal', hintRoman: 'Ek "m" aur do "r" (8 letters).' },
  { id: 'dic-3', level: 'Easy', targetText: 'receipt', romanMeaning: 'Raseed / Bill', hintRoman: '"p" silent hota hai (7 letters).' },
  { id: 'dic-4', level: 'Easy', targetText: 'Wednesday', romanMeaning: 'Budh ka din', hintRoman: 'Bech mein "d" silent hai.' },
  { id: 'dic-5', level: 'Easy', targetText: 'beautiful', romanMeaning: 'Khoobsurat', hintRoman: 'b-e-a-u-t-i-f-u-l.' },
  { id: 'dic-6', level: 'Easy', targetText: 'listen', romanMeaning: 'Ghaur se sunna', hintRoman: '"t" silent hai (6 letters).' },
  { id: 'dic-7', level: 'Medium', targetText: 'definitely', romanMeaning: 'Yaqeenan / Bilkul', hintRoman: 'd-e-f-i-n-i-t-e-l-y (no "a").' },
  { id: 'dic-8', level: 'Medium', targetText: 'separate', romanMeaning: 'Alag karna', hintRoman: 'Bech mein "par" aata hai (s-e-p-a-r-a-t-e).' },
  { id: 'dic-9', level: 'Medium', targetText: 'appointment', romanMeaning: 'Mulaqat ka waqt', hintRoman: 'Double "p" aata hai.' },
  { id: 'dic-10', level: 'Medium', targetText: 'vegetable', romanMeaning: 'Sabzi', hintRoman: 'v-e-g-e-t-a-b-l-e.' },
  { id: 'dic-11', level: 'Medium', targetText: 'confidence', romanMeaning: 'Aitemaad / Bharosa', hintRoman: 'c-o-n-f-i-d-e-n-c-e.' },
  { id: 'dic-12', level: 'Medium', targetText: 'important', romanMeaning: 'Ahem / Zaroori', hintRoman: '9 letters, "ant" par khatam.' },
  { id: 'dic-13', level: 'Sentence', targetText: 'Could you please help me', romanMeaning: 'Kya aap meri madad kar sakte hain?', hintRoman: '5 chhote lafz.' },
  { id: 'dic-14', level: 'Sentence', targetText: 'I will call you tonight', romanMeaning: 'Main aapko aaj raat call karunga.', hintRoman: '5 lafz ("tonight" ek lafz).' },
  { id: 'dic-15', level: 'Sentence', targetText: 'Where is the train station', romanMeaning: 'Train station kahan hai?', hintRoman: '5 lafz.' },
  { id: 'dic-16', level: 'Sentence', targetText: 'She speaks English very well', romanMeaning: 'Woh bahut achi English bolti hai.', hintRoman: '5 lafz (speaks mein s).' },
  { id: 'dic-17', level: 'Sentence', targetText: 'I forgot my umbrella at home', romanMeaning: 'Main apni chhatri ghar bhool gaya.', hintRoman: '6 lafz.' },
  { id: 'dic-18', level: 'Sentence', targetText: 'Please wait for five minutes', romanMeaning: 'Meherbani kar ke 5 minute intezaar karein.', hintRoman: '5 lafz.' },
];

export interface FastThinkingPrompt {
  id: string;
  situationRoman: string;
  contextTag: string;
  sampleAnswers: Array<{ english: string; roman: string }>;
}

export const FAST_THINKING_PROMPTS: FastThinkingPrompt[] = [
  {
    id: 'ft-1',
    contextTag: 'Office / Boss',
    situationRoman: 'Aap traffic mein phans gaye hain — 10 minute late honge. Boss ko English mein kya bolenge?',
    sampleAnswers: [
      { english: "Sorry, I'm stuck in traffic and will be ten minutes late.", roman: 'Maaf kijiye, main traffic mein phansa hoon aur 10 minute late ho jaunga.' },
      { english: "I'm on my way, just delayed by ten minutes due to heavy traffic.", roman: 'Main raaste mein hoon, zyada traffic ki wajah se 10 minute der ho gayi.' },
    ],
  },
  {
    id: 'ft-2',
    contextTag: 'Shop / Market',
    situationRoman: 'Dukandar ne bahut tez English mein kuch kaha aur aapko samajh nahi aaya. Aap kya bolenge?',
    sampleAnswers: [
      { english: 'Sorry, could you please speak a little slowly?', roman: 'Maaf kijiye, kya aap thoda aahista bol sakte hain?' },
      { english: 'I did not catch that. Could you repeat it please?', roman: 'Main samajh nahi paya. Kya aap dobara bolenge?' },
    ],
  },
  {
    id: 'ft-3',
    contextTag: 'Restaurant',
    situationRoman: 'Aapka khana thanda aaya hai — waiter ko politely change karne ko bolein.',
    sampleAnswers: [
      { english: 'Excuse me, this food is cold. Could you please heat it up?', roman: 'Suniye, yeh khana thanda hai. Kya aap isay garam kar denge?' },
      { english: 'Sorry to bother you, could we get a hot plate instead?', roman: 'Takleef ke liye maazrat, kya humein garam plate mil sakti hai?' },
    ],
  },
  {
    id: 'ft-4',
    contextTag: 'Doctor',
    situationRoman: 'Doctor ko batayein ke aapko 2 din se gala kharab aur khansi hai.',
    sampleAnswers: [
      { english: 'I have had a sore throat and a cough for two days.', roman: 'Mujhe do din se gala kharab aur khansi hai.' },
      { english: 'My throat hurts and I keep coughing since Monday.', roman: 'Mera gala dukhta hai aur Peer se khansi aa rahi hai.' },
    ],
  },
  {
    id: 'ft-5',
    contextTag: 'Friend / Help',
    situationRoman: 'Dost se 2 din ke liye uska charger mangna hai.',
    sampleAnswers: [
      { english: 'Hey, could I borrow your charger for a couple of days?', roman: 'Yaar, kya main do din ke liye tumhara charger le sakta hoon?' },
      { english: 'Can I use your phone charger tonight? I forgot mine at work.', roman: 'Kya main aaj raat tumhara charger istemal kar sakta hoon? Mera kaam par reh gaya.' },
    ],
  },
  {
    id: 'ft-6',
    contextTag: 'Airport / Travel',
    situationRoman: 'Poochhna hai ke Gate Number 5 kis taraf hai aur boarding kab shuru hogi.',
    sampleAnswers: [
      { english: 'Excuse me, where is Gate 5 and when does boarding start?', roman: 'Maaf kijiye, Gate 5 kahan hai aur boarding kab shuru hogi?' },
      { english: 'Could you tell me the way to Gate 5, please?', roman: 'Kya aap mujhe Gate 5 ka rasta bata sakte hain?' },
    ],
  },
  {
    id: 'ft-7',
    contextTag: 'Bank / ATM',
    situationRoman: 'ATM ne paise nahi diye par account se kat gaye — bank officer ko batayein.',
    sampleAnswers: [
      { english: 'The ATM did not give cash, but the amount was deducted from my account.', roman: 'ATM ne cash nahi diya, lekin mere account se paise kat gaye.' },
      { english: 'I need help with a failed ATM transaction from today.', roman: 'Mujhe aaj ke aik nakaam ATM transaction mein madad chahiye.' },
    ],
  },
  {
    id: 'ft-8',
    contextTag: 'Guest / Home',
    situationRoman: 'Mehmaan aaye hain — chai ya coffee poochhein aur aaram se baithne ko bolein.',
    sampleAnswers: [
      { english: 'Please make yourself comfortable. Would you like tea or coffee?', roman: 'Barah-e-meherbani aaram se baithein. Aap chai lenge ya coffee?' },
      { english: 'Have a seat, please! Can I get you some water or tea?', roman: 'Tashreef rakhein! Kya main aapke liye paani ya chai laoon?' },
    ],
  },
];
