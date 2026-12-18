export interface OfflineFriendAnalysis {
  hasMistake: boolean;
  fluencyScore: number;
  mistakeFoundRoman: string;
  sayThisInstead: string;
  sayThisInsteadSpoken: string;
  spokenCoachTip: string;
  friendReplyEnglish: string;
  friendReplyRoman: string;
  quickHints: Array<{ english: string; roman: string }>;
}

const COMMON_ERROR_PATTERNS: Array<{
  regex: RegExp;
  fix: (text: string) => string;
  ruleRoman: string;
}> = [
  {
    regex: /\bi\s+am\s+go\b/i,
    fix: (t) => t.replace(/\bi\s+am\s+go\b/gi, 'I am going'),
    ruleRoman: '"I am" ke baad kaam jari ho to verb ke saath -ing lagate hain (I am going).',
  },
  {
    regex: /\bi\s+go\s+yesterday\b/i,
    fix: (t) => t.replace(/\bi\s+go\s+yesterday\b/gi, 'I went yesterday'),
    ruleRoman: 'Kal (yesterday) ke liye "go" ki 2nd form "went" bolte hain.',
  },
  {
    regex: /\bi\s+am\s+fine\s+and\s+you\b/i,
    fix: () => "I'm doing great, thanks! How about you?",
    ruleRoman: 'Asli dostana English mein "I am fine and you" ki jagah "I\'m doing great, how about you?" zyada natural lagta hai.',
  },
  {
    regex: /\bi\s+(?:stay|live|sitting|in)\s+home\b/i,
    fix: () => "I'm at home right now.",
    ruleRoman: 'Ghar par hone ke liye "at home" bolte hain — "in home" nahi.',
  },
  {
    regex: /\bopen\s+the\s+(light|fan|ac|tv)\b/i,
    fix: (t) => t.replace(/\bopen\s+the\s+(light|fan|ac|tv)\b/gi, 'turn on the $1'),
    ruleRoman: 'Bijli ki cheezon (light, fan, TV) ke liye "open" nahi balke "turn on" bolte hain.',
  },
  {
    regex: /\bclose\s+the\s+(light|fan|ac|tv)\b/i,
    fix: (t) => t.replace(/\bclose\s+the\s+(light|fan|ac|tv)\b/gi, 'turn off the $1'),
    ruleRoman: 'Light ya pankha band karne ke liye "close" nahi, "turn off" use hota hai.',
  },
  {
    regex: /\bi\s+no\s+know\b/i,
    fix: (t) => t.replace(/\bi\s+no\s+know\b/gi, "I don't know"),
    ruleRoman: '"No know" ghalat hai — sahi jumla hai "I don\'t know".',
  },
  {
    regex: /\bhe\s+are\b|\bshe\s+are\b/i,
    fix: (t) => t.replace(/\b(he|she)\s+are\b/gi, '$1 is'),
    ruleRoman: 'He ya She ek shakhs ke liye hota hai, is liye "is" aata hai ("are" nahi).',
  },
  {
    regex: /\bmy\s+self\b/i,
    fix: (t) => t.replace(/\bmy\s+self\s+is\b|\bmy\s+self\b/gi, "I'm"),
    ruleRoman: 'Apna naam batate waqt "Myself..." ki jagah "I\'m..." ya "My name is..." bolein.',
  },
];

const FOLLOWUP_FLOW = [
  {
    en: "Oh nice! Tell me, are you staying home today or going somewhere later?",
    ro: 'Achha! Batao aaj ghar par hi ho ya baad mein kahin bahar jana hai?',
    hints: [
      { english: "I'm staying home today to rest.", roman: 'Main aaj aaram ke liye ghar par hi hoon.' },
      { english: 'Later I might go to the market with a friend.', roman: 'Baad mein shayad ek dost ke saath market jaoon.' },
    ],
  },
  {
    en: "Got it bro! What did you eat today, and how is everyone at home?",
    ro: 'Samajh gaya yaar! Aaj khane mein kya khaya aur ghar par sab kaise hain?',
    hints: [
      { english: 'Everyone is doing well, and I just had lunch.', roman: 'Sab bilkul theek hain, aur maine abhi khana khaya hai.' },
      { english: "I haven't eaten yet, I'm feeling hungry now.", roman: 'Maine abhi nahi khaya, ab bhook lag rahi hai.' },
    ],
  },
  {
    en: "Awesome! What's your main goal this week — work, study, or learning something new?",
    ro: 'Zabardast! Is hafte ka kya plan hai — kaam, padhai ya koi nayi cheez seekhna?',
    hints: [
      { english: "I'm practicing English every single day now!", roman: 'Main ab rozana English bolne ki practice kar raha hoon!' },
      { english: "I've been busy with work, trying to stay focused.", roman: 'Kaam mein masroof hoon, poora dhyan lagane ki koshish hai.' },
    ],
  },
  {
    en: "Haha love that! Hey, want to grab tea this evening or catch up tomorrow?",
    ro: 'Haha zabardast! Suno, aaj shaam chai par milein ya kal baat karein?',
    hints: [
      { english: "Sure, let's meet around six for some tea!", roman: 'Zaroor, chalo 6 baje ke qareeb chai par milte hain!' },
      { english: 'Tomorrow works better for me, let’s plan then.', roman: 'Kal mere liye zyada behtar rahega, tab plan banate hain.' },
    ],
  },
];

export function buildOfflineFriendCallReply(
  userMessage: string,
  turnIndex: number
): OfflineFriendAnalysis {
  const clean = userMessage.trim();
  const lower = clean.toLowerCase();

  // Check common mistakes first
  for (const pat of COMMON_ERROR_PATTERNS) {
    if (pat.regex.test(clean)) {
      const corrected = pat.fix(clean);
      const nextFollow = FOLLOWUP_FLOW[turnIndex % FOLLOWUP_FLOW.length];
      return {
        hasMistake: true,
        fluencyScore: 68,
        mistakeFoundRoman: `Offline Coach ne galti pakdi: ${pat.ruleRoman}`,
        sayThisInstead: corrected,
        sayThisInsteadSpoken: corrected.toLowerCase(),
        spokenCoachTip: `Quick tip bro: instead of that, say: ${corrected}`,
        friendReplyEnglish: nextFollow.en,
        friendReplyRoman: nextFollow.ro,
        quickHints: nextFollow.hints,
      };
    }
  }

  // Handle Urdu / greetings / ultra-short replies
  if (clean.split(/\s+/).length <= 2 || /assalam|salam|kya|bhai|yaar|hoon|hai|haan|nahi/i.test(lower)) {
    const suggested =
      /salam|hello|hi/i.test(lower)
        ? "Hey Zain! I'm doing well, how are you?"
        : /ghar|home/i.test(lower)
          ? "I'm at home right now, just chilling."
          : "I'm doing good! I'm practicing my English today.";
    const nextFollow = FOLLOWUP_FLOW[turnIndex % FOLLOWUP_FLOW.length];
    return {
      hasMistake: true,
      fluencyScore: 64,
      mistakeFoundRoman:
        'Aapne bahut chhota ya Roman Urdu lafz bola — real call par poora English jumla bolne ki koshish karein!',
      sayThisInstead: suggested,
      sayThisInsteadSpoken: suggested.toLowerCase(),
      spokenCoachTip: `Try saying a full sentence like: ${suggested}`,
      friendReplyEnglish: nextFollow.en,
      friendReplyRoman: nextFollow.ro,
      quickHints: nextFollow.hints,
    };
  }

  const nextFollow = FOLLOWUP_FLOW[turnIndex % FOLLOWUP_FLOW.length];
  return {
    hasMistake: false,
    fluencyScore: 88,
    mistakeFoundRoman:
      'Shabash! (Offline Practice Mode) Aapka jumla bilkul clear aur samajh aane wala tha — aise hi confidence se bolte rahein!',
    sayThisInstead: clean.charAt(0).toUpperCase() + clean.slice(1),
    sayThisInsteadSpoken: clean.toLowerCase(),
    spokenCoachTip: '',
    friendReplyEnglish: nextFollow.en,
    friendReplyRoman: nextFollow.ro,
    quickHints: nextFollow.hints,
  };
}
