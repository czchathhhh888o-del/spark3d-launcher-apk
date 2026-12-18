import React, { useEffect, useMemo, useState } from 'react';
import { Check, Copy, RefreshCw, Sparkles, Timer, Volume2 } from 'lucide-react';
import type { MegaSpecialTool } from '../../data/megaFeatures50';
import { speakEnglish } from '../../lib/speechEngine';

interface MegaSpecialToolsProps {
  tool: MegaSpecialTool;
  speechRate: 0.75 | 1;
  onComplete?: (label: string) => void;
}

const STRONG_WORD_PAIRS = [
  { weak: 'Very tired', strong: 'Exhausted', roman: 'Behadd thaka hua', example: 'After working all day, I feel exhausted.' },
  { weak: 'Very happy', strong: 'Thrilled', roman: 'Nihayat khush', example: 'I am thrilled to share this good news.' },
  { weak: 'Very big', strong: 'Enormous', roman: 'Bohat bada / azeem', example: 'They built an enormous shopping mall.' },
  { weak: 'Very small', strong: 'Tiny', roman: 'Bilkul chhota sa', example: 'There is a tiny mistake in this line.' },
  { weak: 'Very hungry', strong: 'Starving', roman: 'Shadeed bhooka', example: 'Let us eat now — I am starving!' },
  { weak: 'Very angry', strong: 'Furious', roman: 'Sakht gusse mein', example: 'He was furious about the delay.' },
  { weak: 'Very cold', strong: 'Freezing', roman: 'Jamanay wali thand', example: 'Take a jacket, it is freezing outside.' },
  { weak: 'Very important', strong: 'Essential', roman: 'Nihayat zaroori', example: 'Daily speaking practice is essential.' },
];

const WORD_MULTIPLIER_SETS = [
  {
    root: 'Care',
    romanRoot: 'Parwah / Khayal',
    forms: [
      { word: 'Careful', pos: 'Adjective', roman: 'Mohtat / Dhyan rakhne wala' },
      { word: 'Careless', pos: 'Adjective', roman: 'Laparwah' },
      { word: 'Carefully', pos: 'Adverb', roman: 'Bade dhyan se' },
      { word: 'Carelessness', pos: 'Noun', roman: 'Laparwahi' },
    ],
  },
  {
    root: 'Happy',
    romanRoot: 'Khush',
    forms: [
      { word: 'Unhappy', pos: 'Adjective', roman: 'Udaas / Na-khush' },
      { word: 'Happiness', pos: 'Noun', roman: 'Khushi' },
      { word: 'Happily', pos: 'Adverb', roman: 'Khushi khushi' },
      { word: 'Unhappiness', pos: 'Noun', roman: 'Udaasi / Ranj' },
    ],
  },
  {
    root: 'Success',
    romanRoot: 'Kamyabi',
    forms: [
      { word: 'Successful', pos: 'Adjective', roman: 'Kamyab' },
      { word: 'Unsuccessful', pos: 'Adjective', roman: 'Na-kamyab' },
      { word: 'Successfully', pos: 'Adverb', roman: 'Kamyabi ke saath' },
      { word: 'Succeed', pos: 'Verb', roman: 'Kamyab hona' },
    ],
  },
  {
    root: 'Comfort',
    romanRoot: 'Aaram / Sukoon',
    forms: [
      { word: 'Comfortable', pos: 'Adjective', roman: 'Aaram-deh / Pur-sukoon' },
      { word: 'Uncomfortable', pos: 'Adjective', roman: 'Be-chain / Mushkil' },
      { word: 'Comfortably', pos: 'Adverb', roman: 'Aasani aur aaram se' },
      { word: 'Comforting', pos: 'Adjective', roman: 'Tasalli dene wala' },
    ],
  },
];

const EMOJI_PUZZLES = [
  { emojis: '🌧️ 🐈 🐕', answer: 'It is raining cats and dogs.', options: ['It is raining cats and dogs.', 'Pets are swimming outside.', 'Cats hate cold rain.'], roman: 'Bohat tez barish ho rahi hai.' },
  { emojis: '🍰 ✨ 👌', answer: 'It is a piece of cake.', options: ['Bake a sweet cake.', 'It is a piece of cake.', 'Eat dessert first.'], roman: 'Yeh kaam bohat aasaan hai.' },
  { emojis: '⏰ 🐦 🐛', answer: 'The early bird catches the worm.', options: ['The early bird catches the worm.', 'Birds wake up late.', 'Keep pets healthy.'], roman: 'Jo jaldi koshish karta hai woh kamyab hota hai.' },
  { emojis: '💡 ⚡ 🧠', answer: 'That is a bright idea!', options: ['Switch off the bulb.', 'That is a bright idea!', 'Headache in the morning.'], roman: 'Yeh bohat shandar khayal hai!' },
];

const BLITZ_QUESTIONS = [
  { roman: 'Mujhe thora waqt chahiye.', options: ['I need a little time.', 'I wanting time small.', 'Time is needed me.'], correct: 0 },
  { roman: 'Kya aap meri madad kar sakte hain?', options: ['You help me can?', 'Could you please help me?', 'Help give to me?'], correct: 1 },
  { roman: 'Main abhi aa raha hoon.', options: ['I am coming right now.', 'I come yesterday.', 'I am go now.'], correct: 0 },
  { roman: 'Bura mat maaniye ga.', options: ['Please do not mind.', 'No mind inside.', 'Bad thinking stop.'], correct: 0 },
  { roman: 'Mujhe samajh nahi aaya.', options: ['I did not understand.', 'I no knowing.', 'Understand is missing.'], correct: 0 },
];

const SCRAMBLE_WORDS = [
  { hint: 'Aane wala kal (Spell check!)', correct: 'TOMORROW', scrambled: 'O M T O R W O R' },
  { hint: 'Alag karna (Sep-A-RAT-e)', correct: 'SEPARATE', scrambled: 'P E S A T A R E' },
  { hint: 'Yaqeenan / Bilkul', correct: 'DEFINITELY', scrambled: 'F E D I T I N E L Y' },
  { hint: 'Wusul karna (E-I after C)', correct: 'RECEIVE', scrambled: 'E C R E V I E' },
];

function numberToEnglishWords(raw: number): string {
  if (!Number.isFinite(raw) || raw < 0 || raw > 999999) {
    return 'Please enter a number between 0 and 999,999';
  }
  const n = Math.floor(raw);
  if (n === 0) return 'zero';
  const ones = ['', 'one', 'two', 'three', 'four', 'five', 'six', 'seven', 'eight', 'nine', 'ten', 'eleven', 'twelve', 'thirteen', 'fourteen', 'fifteen', 'sixteen', 'seventeen', 'eighteen', 'nineteen'];
  const tens = ['', '', 'twenty', 'thirty', 'forty', 'fifty', 'sixty', 'seventy', 'eighty', 'ninety'];

  const under1000 = (num: number): string => {
    let out = '';
    if (num >= 100) {
      out += `${ones[Math.floor(num / 100)]} hundred`;
      num %= 100;
      if (num > 0) out += ' ';
    }
    if (num >= 20) {
      out += tens[Math.floor(num / 10)];
      if (num % 10 > 0) out += `-${ones[num % 10]}`;
    } else if (num > 0) {
      out += ones[num];
    }
    return out;
  };

  if (n >= 1000) {
    const thousands = Math.floor(n / 1000);
    const rem = n % 1000;
    return rem > 0 ? `${under1000(thousands)} thousand ${under1000(rem)}` : `${under1000(thousands)} thousand`;
  }
  return under1000(n);
}

export const MegaSpecialTools: React.FC<MegaSpecialToolsProps> = ({
  tool,
  speechRate,
  onComplete,
}) => {
  const [name, setName] = useState('Hamza');
  const [city, setCity] = useState('Lahore');
  const [role, setRole] = useState('software learner');
  const [goal, setGoal] = useState('speak fluent English with confidence');

  const [activity, setActivity] = useState('learning English');
  const [timeType, setTimeType] = useState<'for' | 'since'>('for');
  const [durationVal, setDurationVal] = useState('three months');
  const [sincePoint, setSincePoint] = useState('January');

  const [strongIdx, setStrongIdx] = useState(0);
  const [multIdx, setMultIdx] = useState(0);

  const [emailKind, setEmailKind] = useState<'leave' | 'late' | 'followup'>('leave');
  const [emailRecipient, setEmailRecipient] = useState('Sir');
  const [emailSender, setEmailSender] = useState('Hamza');
  const [copiedEmail, setCopiedEmail] = useState(false);

  const [numInput, setNumInput] = useState('2500');
  const [clockPreset, setClockPreset] = useState('Quarter past three (3:15)');

  const [emojiIdx, setEmojiIdx] = useState(0);
  const [emojiPicked, setEmojiPicked] = useState<string | null>(null);

  const [blitzIdx, setBlitzIdx] = useState(0);
  const [blitzSeconds, setBlitzSeconds] = useState(10);
  const [blitzRunning, setBlitzRunning] = useState(false);
  const [blitzPicked, setBlitzPicked] = useState<string | null>(null);
  const [gameNonce] = useState<number>(() => Math.floor(Math.random() * 100000) + 1);

  const shuffledEmojiOptions = useMemo(() => {
    const item = EMOJI_PUZZLES[emojiIdx % EMOJI_PUZZLES.length];
    const arr = [...item.options];
    let s = (gameNonce + (emojiIdx + 1) * 7919) >>> 0;
    for (let i = arr.length - 1; i > 0; i--) {
      s = (s * 1664525 + 1013904223) >>> 0;
      const j = s % (i + 1);
      [arr[i], arr[j]] = [arr[j], arr[i]];
    }
    return arr;
  }, [emojiIdx, gameNonce]);

  const shuffledBlitz = useMemo(() => {
    const q = BLITZ_QUESTIONS[blitzIdx % BLITZ_QUESTIONS.length];
    const correctText = q.options[q.correct];
    const arr = [...q.options];
    let s = (gameNonce + (blitzIdx + 1) * 104729) >>> 0;
    for (let i = arr.length - 1; i > 0; i--) {
      s = (s * 1664525 + 1013904223) >>> 0;
      const j = s % (i + 1);
      [arr[i], arr[j]] = [arr[j], arr[i]];
    }
    return { roman: q.roman, options: arr, correctText };
  }, [blitzIdx, gameNonce]);

  const [scrambleIdx, setScrambleIdx] = useState(0);
  const [scrambleTyped, setScrambleTyped] = useState('');

  const [goalFocus, setGoalFocus] = useState<'Bol-Chaal' | 'Job & Office' | 'Travel' | 'Exams'>('Bol-Chaal');
  const [doneTasks, setDoneTasks] = useState<number[]>([]);

  useEffect(() => {
    if (!blitzRunning || blitzPicked !== null) return;
    const t = window.setInterval(() => {
      setBlitzSeconds((s) => (s > 0 ? s - 1 : 0));
    }, 1000);
    return () => window.clearInterval(t);
  }, [blitzRunning, blitzPicked]);

  if (tool === 'intro-builder') {
    const builtIntro = `Hello everyone! My name is ${name.trim() || 'Hamza'}, and I am from ${city.trim() || 'Lahore'}. I am a ${role.trim() || 'learner'}, and my goal is to ${goal.trim() || 'speak English fluently'}. Nice to meet you all!`;
    return (
      <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50/80 dark:bg-slate-800/40 p-5 space-y-4">
        <div className="text-xs font-semibold text-[#0284C7] dark:text-[#38BDF8]">
          Live Interactive Tool · Apna Taaruf Khud Banayein
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          <input
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Aap ka naam"
            className="px-3 py-2 text-sm rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-900 dark:text-white"
          />
          <input
            type="text"
            value={city}
            onChange={(e) => setCity(e.target.value)}
            placeholder="Shehar"
            className="px-3 py-2 text-sm rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-900 dark:text-white"
          />
          <input
            type="text"
            value={role}
            onChange={(e) => setRole(e.target.value)}
            placeholder="Peshay / Role (e.g. designer, student)"
            className="px-3 py-2 text-sm rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-900 dark:text-white"
          />
          <input
            type="text"
            value={goal}
            onChange={(e) => setGoal(e.target.value)}
            placeholder="Maqsad"
            className="px-3 py-2 text-sm rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-900 dark:text-white"
          />
        </div>
        <div className="p-4 rounded-lg bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 space-y-3">
          <p className="text-sm font-medium text-slate-900 dark:text-white leading-relaxed">
            {builtIntro}
          </p>
          <button
            type="button"
            onClick={() => {
              speakEnglish(builtIntro, speechRate);
              onComplete?.(builtIntro);
            }}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-[#0284C7] hover:bg-[#0369A1] text-white text-xs font-semibold cursor-pointer"
          >
            <Volume2 className="w-4 h-4" />
            <span>Mera Taaruf Sunein</span>
          </button>
        </div>
      </div>
    );
  }

  if (tool === 'since-for-calc') {
    const phrase =
      timeType === 'for'
        ? `I have been ${activity} for ${durationVal}.`
        : `I have been ${activity} since ${sincePoint}.`;
    return (
      <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50/80 dark:bg-slate-800/40 p-5 space-y-4">
        <div className="text-xs font-semibold text-[#0284C7] dark:text-[#38BDF8]">
          Live Since vs For Calculator
        </div>
        <div className="flex flex-wrap gap-2">
          {(['learning English', 'living in this city', 'working here'] as const).map((act) => (
            <button
              key={act}
              type="button"
              onClick={() => setActivity(act)}
              className={`px-3 py-1.5 text-xs font-medium rounded-md border cursor-pointer ${
                activity === act
                  ? 'bg-[#0284C7] text-white border-[#0284C7]'
                  : 'bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-200'
              }`}
            >
              {act}
            </button>
          ))}
        </div>
        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={() => setTimeType('for')}
            className={`px-3 py-1.5 text-xs font-semibold rounded-md border cursor-pointer ${
              timeType === 'for'
                ? 'bg-emerald-600 text-white border-emerald-600'
                : 'bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-200'
            }`}
          >
            FOR (Ginti / Duration)
          </button>
          <button
            type="button"
            onClick={() => setTimeType('since')}
            className={`px-3 py-1.5 text-xs font-semibold rounded-md border cursor-pointer ${
              timeType === 'since'
                ? 'bg-emerald-600 text-white border-emerald-600'
                : 'bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-200'
            }`}
          >
            SINCE (Start Point)
          </button>
          {timeType === 'for' ? (
            <select
              value={durationVal}
              onChange={(e) => setDurationVal(e.target.value)}
              className="px-3 py-1.5 text-xs rounded-md border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-900 dark:text-white"
            >
              <option value="twenty minutes">twenty minutes</option>
              <option value="three months">three months</option>
              <option value="five years">five years</option>
            </select>
          ) : (
            <select
              value={sincePoint}
              onChange={(e) => setSincePoint(e.target.value)}
              className="px-3 py-1.5 text-xs rounded-md border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-900 dark:text-white"
            >
              <option value="morning">morning</option>
              <option value="Monday">Monday</option>
              <option value="January">January</option>
              <option value="2022">2022</option>
            </select>
          )}
        </div>
        <div className="p-4 rounded-lg bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 flex flex-wrap items-center justify-between gap-3">
          <span className="text-sm font-semibold text-slate-900 dark:text-white">{phrase}</span>
          <button
            type="button"
            onClick={() => {
              speakEnglish(phrase, speechRate);
              onComplete?.(phrase);
            }}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-[#0284C7] text-white text-xs font-semibold cursor-pointer"
          >
            <Volume2 className="w-4 h-4" />
            <span>Sunein</span>
          </button>
        </div>
      </div>
    );
  }

  if (tool === 'strong-upgrade') {
    const active = STRONG_WORD_PAIRS[strongIdx] || STRONG_WORD_PAIRS[0];
    return (
      <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50/80 dark:bg-slate-800/40 p-5 space-y-4">
        <div className="text-xs font-semibold text-[#0284C7] dark:text-[#38BDF8]">
          Interactive Upgrade Deck · Kamzor Lafz Par Click Karein
        </div>
        <div className="flex flex-wrap gap-2">
          {STRONG_WORD_PAIRS.map((p, idx) => (
            <button
              key={p.weak}
              type="button"
              onClick={() => {
                setStrongIdx(idx);
                speakEnglish(p.strong, speechRate);
              }}
              className={`px-3 py-1.5 text-xs font-semibold rounded-md border cursor-pointer ${
                strongIdx === idx
                  ? 'bg-[#0284C7] text-white border-[#0284C7]'
                  : 'bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-200'
              }`}
            >
              {p.weak}
            </button>
          ))}
        </div>
        <div className="p-4 rounded-lg bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 flex flex-wrap items-center justify-between gap-4">
          <div className="space-y-1">
            <div className="text-xs text-slate-500 dark:text-slate-400">
              Weak: <span className="line-through">{active.weak}</span>
            </div>
            <div className="font-display text-2xl font-bold text-emerald-700 dark:text-emerald-400">
              {active.strong}
            </div>
            <div className="text-xs text-slate-600 dark:text-slate-300">
              {active.roman} · {active.example}
            </div>
          </div>
          <button
            type="button"
            onClick={() => {
              speakEnglish(`${active.strong}. ${active.example}`, speechRate);
              onComplete?.(active.example);
            }}
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-[#0284C7] text-white text-xs font-semibold cursor-pointer"
          >
            <Volume2 className="w-4 h-4" />
            <span>Misal Sunein</span>
          </button>
        </div>
      </div>
    );
  }

  if (tool === 'word-multiplier') {
    const active = WORD_MULTIPLIER_SETS[multIdx] || WORD_MULTIPLIER_SETS[0];
    return (
      <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50/80 dark:bg-slate-800/40 p-5 space-y-4">
        <div className="text-xs font-semibold text-[#0284C7] dark:text-[#38BDF8]">
          Word Multiplier · 1 Root Word Se 4 Naye Alfaaz
        </div>
        <div className="flex flex-wrap gap-2">
          {WORD_MULTIPLIER_SETS.map((item, idx) => (
            <button
              key={item.root}
              type="button"
              onClick={() => setMultIdx(idx)}
              className={`px-3 py-1.5 text-xs font-semibold rounded-md border cursor-pointer ${
                multIdx === idx
                  ? 'bg-[#0284C7] text-white border-[#0284C7]'
                  : 'bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-200'
              }`}
            >
              {item.root} ({item.romanRoot})
            </button>
          ))}
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          {active.forms.map((f) => (
            <div
              key={f.word}
              className="p-3 rounded-lg bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 flex items-center justify-between gap-2"
            >
              <div>
                <div className="font-semibold text-sm text-slate-900 dark:text-white">
                  {f.word} <span className="text-xs font-normal text-slate-500">· {f.pos}</span>
                </div>
                <div className="text-xs text-slate-600 dark:text-slate-300">{f.roman}</div>
              </div>
              <button
                type="button"
                onClick={() => {
                  speakEnglish(f.word, speechRate);
                  onComplete?.(f.word);
                }}
                aria-label={`Hear ${f.word}`}
                className="min-h-[36px] min-w-[36px] inline-flex items-center justify-center rounded-md bg-slate-100 dark:bg-slate-800 hover:bg-[#0284C7] hover:text-white text-slate-700 dark:text-slate-200 cursor-pointer"
              >
                <Volume2 className="w-4 h-4" />
              </button>
            </div>
          ))}
        </div>
      </div>
    );
  }

  if (tool === 'email-composer') {
    const bodyMap = {
      leave: `Subject: Sick Leave Request for Today\n\nDear ${emailRecipient || 'Sir'},\n\nI am writing to let you know that I am feeling unwell today and will not be able to come in. I will resume work tomorrow and cover any pending tasks.\n\nBest regards,\n${emailSender || 'Hamza'}`,
      late: `Subject: Running 15 Minutes Late\n\nDear ${emailRecipient || 'Sir'},\n\nI am stuck in heavy traffic on my way and will reach about 15 minutes late. Apologies for the inconvenience.\n\nBest regards,\n${emailSender || 'Hamza'}`,
      followup: `Subject: Polite Follow-Up\n\nDear ${emailRecipient || 'Sir'},\n\nI hope you are doing well. I am following up on my previous message and would appreciate an update whenever convenient.\n\nBest regards,\n${emailSender || 'Hamza'}`,
    };
    const finalEmail = bodyMap[emailKind];
    return (
      <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50/80 dark:bg-slate-800/40 p-5 space-y-4">
        <div className="text-xs font-semibold text-[#0284C7] dark:text-[#38BDF8]">
          1-Click Professional Email Composer
        </div>
        <div className="flex flex-wrap gap-2">
          {(['leave', 'late', 'followup'] as const).map((k) => (
            <button
              key={k}
              type="button"
              onClick={() => setEmailKind(k)}
              className={`px-3 py-1.5 text-xs font-semibold rounded-md border cursor-pointer ${
                emailKind === k
                  ? 'bg-[#0284C7] text-white border-[#0284C7]'
                  : 'bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-200'
              }`}
            >
              {k === 'leave' ? 'Chutti (Leave)' : k === 'late' ? '15 Min Late' : 'Follow-Up'}
            </button>
          ))}
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          <input
            type="text"
            value={emailRecipient}
            onChange={(e) => setEmailRecipient(e.target.value)}
            placeholder="Kisko bhejna hai (e.g. Sir / Manager)"
            className="px-3 py-2 text-xs rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-900 dark:text-white"
          />
          <input
            type="text"
            value={emailSender}
            onChange={(e) => setEmailSender(e.target.value)}
            placeholder="Aap ka naam"
            className="px-3 py-2 text-xs rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-900 dark:text-white"
          />
        </div>
        <pre className="whitespace-pre-wrap font-sans text-xs p-4 rounded-lg bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 text-slate-800 dark:text-slate-100 leading-relaxed">
          {finalEmail}
        </pre>
        <div className="flex flex-wrap gap-2">
          <button
            type="button"
            onClick={() => {
              void navigator.clipboard?.writeText(finalEmail);
              setCopiedEmail(true);
              window.setTimeout(() => setCopiedEmail(false), 1800);
              onComplete?.(finalEmail);
            }}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-emerald-600 text-white text-xs font-semibold cursor-pointer"
          >
            {copiedEmail ? <Check className="w-4 h-4" /> : <Copy className="w-4 h-4" />}
            <span>{copiedEmail ? 'Copied!' : 'Copy Email'}</span>
          </button>
          <button
            type="button"
            onClick={() => speakEnglish(finalEmail.replace(/\n+/g, ' '), speechRate)}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-[#0284C7] text-white text-xs font-semibold cursor-pointer"
          >
            <Volume2 className="w-4 h-4" />
            <span>Email Sunein</span>
          </button>
        </div>
      </div>
    );
  }

  if (tool === 'number-reader') {
    const parsedNum = Number(numInput.replace(/,/g, ''));
    const wordsText = numberToEnglishWords(parsedNum);
    return (
      <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50/80 dark:bg-slate-800/40 p-5 space-y-4">
        <div className="text-xs font-semibold text-[#0284C7] dark:text-[#38BDF8]">
          Live Number, Price &amp; Clock Reader
        </div>
        <div className="flex flex-wrap items-center gap-3">
          <input
            type="number"
            min={0}
            max={999999}
            value={numInput}
            onChange={(e) => setNumInput(e.target.value)}
            className="w-40 px-3 py-2 text-sm font-mono tabular-nums rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-900 dark:text-white"
          />
          <button
            type="button"
            onClick={() => {
              speakEnglish(wordsText, speechRate);
              onComplete?.(wordsText);
            }}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-[#0284C7] text-white text-xs font-semibold cursor-pointer"
          >
            <Volume2 className="w-4 h-4" />
            <span>Read: &quot;{wordsText}&quot;</span>
          </button>
        </div>
        <div className="flex flex-wrap gap-2">
          {[
            'Quarter past three (3:15)',
            'Half past six (6:30)',
            'Quarter to eight (7:45)',
            'Ten past nine (9:10)',
          ].map((t) => (
            <button
              key={t}
              type="button"
              onClick={() => {
                setClockPreset(t);
                speakEnglish(t.split(' (')[0], speechRate);
              }}
              className={`px-3 py-1.5 text-xs font-medium rounded-md border cursor-pointer ${
                clockPreset === t
                  ? 'bg-emerald-600 text-white border-emerald-600'
                  : 'bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-200'
              }`}
            >
              {t}
            </button>
          ))}
        </div>
      </div>
    );
  }

  if (tool === 'emoji-decoder') {
    const item = EMOJI_PUZZLES[emojiIdx % EMOJI_PUZZLES.length];
    return (
      <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50/80 dark:bg-slate-800/40 p-5 space-y-4">
        <div className="flex items-center justify-between">
          <span className="text-xs font-semibold text-[#0284C7] dark:text-[#38BDF8]">
            Emoji Story Decoder · {emojiIdx + 1}/{EMOJI_PUZZLES.length}
          </span>
          <button
            type="button"
            onClick={() => {
              setEmojiIdx((i) => (i + 1) % EMOJI_PUZZLES.length);
              setEmojiPicked(null);
            }}
            className="inline-flex items-center gap-1 text-xs font-semibold text-[#0284C7] cursor-pointer"
          >
            <RefreshCw className="w-3.5 h-3.5" />
            <span>Next Clue</span>
          </button>
        </div>
        <div className="text-3xl tracking-widest py-2">{item.emojis}</div>
        <div className="grid grid-cols-1 gap-2">
          {shuffledEmojiOptions.map((opt) => {
            const isPicked = emojiPicked === opt;
            const isRight = opt === item.answer;
            const answered = emojiPicked !== null;
            return (
              <button
                key={opt}
                type="button"
                onClick={() => {
                  setEmojiPicked(opt);
                  if (isRight) {
                    speakEnglish(item.answer, speechRate);
                    onComplete?.(item.answer);
                  }
                }}
                className={`text-left px-3.5 py-2.5 rounded-lg border text-xs font-semibold cursor-pointer ${
                  answered && isRight
                    ? 'bg-emerald-600 text-white border-emerald-600'
                    : isPicked && !isRight
                      ? 'bg-rose-600 text-white border-rose-600'
                      : 'bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-700 text-slate-800 dark:text-slate-100'
                }`}
              >
                {opt}
              </button>
            );
          })}
        </div>
        {emojiPicked && (
          <p className="text-xs font-medium text-emerald-700 dark:text-emerald-400">
            Matlab: {item.roman}
          </p>
        )}
      </div>
    );
  }

  if (tool === 'speed-blitz') {
    const answered = blitzPicked !== null;
    return (
      <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50/80 dark:bg-slate-800/40 p-5 space-y-4">
        <div className="flex items-center justify-between gap-2">
          <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#0284C7] dark:text-[#38BDF8] tabular-nums">
            <Timer className="w-4 h-4" />
            <span>10s Blitz · {blitzSeconds}s left</span>
          </span>
          <button
            type="button"
            onClick={() => {
              setBlitzSeconds(10);
              setBlitzRunning(true);
              setBlitzPicked(null);
              setBlitzIdx((i) => (i + 1) % BLITZ_QUESTIONS.length);
            }}
            className="px-3 py-1 rounded-md bg-[#0284C7] text-white text-xs font-semibold cursor-pointer"
          >
            {blitzRunning ? 'Next 10s Round' : 'Start Timer'}
          </button>
        </div>
        <div className="text-sm font-bold text-slate-900 dark:text-white">{shuffledBlitz.roman}</div>
        <div className="grid grid-cols-1 gap-2">
          {shuffledBlitz.options.map((opt) => {
            const isPicked = blitzPicked === opt;
            const isRight = opt === shuffledBlitz.correctText;
            return (
              <button
                key={opt}
                type="button"
                onClick={() => {
                  setBlitzPicked(opt);
                  setBlitzRunning(false);
                  if (isRight) {
                    speakEnglish(opt, speechRate);
                    onComplete?.(opt);
                  }
                }}
                className={`text-left px-3.5 py-2.5 rounded-lg border text-xs font-semibold cursor-pointer ${
                  answered && isRight
                    ? 'bg-emerald-600 text-white border-emerald-600'
                    : isPicked && !isRight
                      ? 'bg-rose-600 text-white border-rose-600'
                      : 'bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-700 text-slate-800 dark:text-slate-100'
                }`}
              >
                {opt}
              </button>
            );
          })}
        </div>
      </div>
    );
  }

  if (tool === 'word-scramble') {
    const item = SCRAMBLE_WORDS[scrambleIdx % SCRAMBLE_WORDS.length];
    const cleanTyped = scrambleTyped.trim().toUpperCase();
    const isMatched = cleanTyped === item.correct;
    return (
      <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50/80 dark:bg-slate-800/40 p-5 space-y-4">
        <div className="flex items-center justify-between">
          <span className="text-xs font-semibold text-[#0284C7] dark:text-[#38BDF8]">
            Spelling Fixer · {item.hint}
          </span>
          <button
            type="button"
            onClick={() => {
              setScrambleIdx((i) => (i + 1) % SCRAMBLE_WORDS.length);
              setScrambleTyped('');
            }}
            className="text-xs font-semibold text-[#0284C7] cursor-pointer"
          >
            Next Word →
          </button>
        </div>
        <div className="font-mono text-lg font-bold tracking-widest text-slate-900 dark:text-white">
          {item.scrambled}
        </div>
        <div className="flex flex-wrap items-center gap-2">
          <input
            type="text"
            value={scrambleTyped}
            onChange={(e) => setScrambleTyped(e.target.value)}
            placeholder="Sahih spelling likhein..."
            className="px-3 py-2 text-sm uppercase rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-900 dark:text-white"
          />
          <button
            type="button"
            onClick={() => speakEnglish(item.correct.toLowerCase(), speechRate)}
            className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg bg-[#0284C7] text-white text-xs font-semibold cursor-pointer"
          >
            <Volume2 className="w-4 h-4" />
            <span>Hint Sunein</span>
          </button>
        </div>
        {isMatched && (
          <p className="text-xs font-semibold text-emerald-700 dark:text-emerald-400">
            Shabash! Bilkul sahih spelling: {item.correct}
          </p>
        )}
      </div>
    );
  }

  const focusPlans: Record<typeof goalFocus, string[]> = {
    'Bol-Chaal': [
      'Aaj 5 rozmarra jumle Natural Voice mein sunein',
      'Kisi 1 topic par 30 second aawaz se bolein',
      'Phone Call Simulator ka 1 round khelein',
    ],
    'Job & Office': [
      'Apna 60-Second Self Intro tayyar karke sunein',
      '1 Professional Email composer se copy/practice karein',
      'Meeting Openers ke 4 jumle repeat karein',
    ],
    Travel: [
      'Airport & Hotel Check-in ke jumle sunein',
      'Taxi & Restaurant ordering quiz solve karein',
      'Numbers & Prices reader mein 3 numbers check karein',
    ],
    Exams: [
      'Prepositions (In/On/At) aur Articles quiz mukammal karein',
      'Word Scramble ke 4 spellings sahih karein',
      'Real Book Test ka 1 full round complete karein',
    ],
  };

  return (
    <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50/80 dark:bg-slate-800/40 p-5 space-y-4">
      <div className="flex items-center gap-1.5 text-xs font-semibold text-[#0284C7] dark:text-[#38BDF8]">
        <Sparkles className="w-4 h-4" />
        <span>Custom Daily Checklist Builder</span>
      </div>
      <div className="flex flex-wrap gap-2">
        {(['Bol-Chaal', 'Job & Office', 'Travel', 'Exams'] as const).map((g) => (
          <button
            key={g}
            type="button"
            onClick={() => {
              setGoalFocus(g);
              setDoneTasks([]);
            }}
            className={`px-3 py-1.5 text-xs font-semibold rounded-md border cursor-pointer ${
              goalFocus === g
                ? 'bg-[#0284C7] text-white border-[#0284C7]'
                : 'bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-200'
            }`}
          >
            {g}
          </button>
        ))}
      </div>
      <div className="space-y-2">
        {focusPlans[goalFocus].map((task, idx) => {
          const checked = doneTasks.includes(idx);
          return (
            <button
              key={task}
              type="button"
              onClick={() => {
                setDoneTasks((prev) =>
                  prev.includes(idx) ? prev.filter((x) => x !== idx) : [...prev, idx]
                );
                onComplete?.(task);
              }}
              className={`w-full text-left px-3.5 py-2.5 rounded-lg border text-xs font-medium flex items-center justify-between gap-2 cursor-pointer ${
                checked
                  ? 'bg-emerald-50 dark:bg-emerald-950/30 border-emerald-400 text-emerald-800 dark:text-emerald-300'
                  : 'bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-700 text-slate-800 dark:text-slate-100'
              }`}
            >
              <span>{task}</span>
              <span>{checked ? 'Done ✓' : 'Tap to Mark'}</span>
            </button>
          );
        })}
      </div>
    </div>
  );
};
