import React, { useState } from 'react';
import { AlertTriangle, CheckCircle2, Volume2, XCircle } from 'lucide-react';
import { speakEnglish } from '../../lib/speechEngine';

interface CanCouldGuidePanelProps {
  speechRate: 0.75 | 1;
  showRoman: boolean;
  onPracticeSuccess: (sentence: string) => void;
}

interface ComparisonRow {
  situation: string;
  situationRoman: string;
  canTitle: string;
  canExample: string;
  canRoman: string;
  canNote: string;
  couldTitle: string;
  couldExample: string;
  couldRoman: string;
  couldNote: string;
}

const COMPARISON_ROWS: ComparisonRow[] = [
  {
    situation: '1. Ability (Salahiyat / Taaqat)',
    situationRoman: 'Koi kaam karne ki taaqat ya hunar batana',
    canTitle: 'Can = Abhi kar sakta hoon (Present)',
    canExample: 'I can speak basic English and drive a car.',
    canRoman: 'Main ab aam English bol sakta hoon aur gaadi chala sakta hoon.',
    canNote: 'Aaj / abhi ki salahiyat ke liye hamesha Can.',
    couldTitle: 'Could = Pehle kar sakta tha (Past)',
    couldExample: 'When I was young, I could run for five miles.',
    couldRoman: 'Jab main jawan tha, main paanch meel bhaag sakta tha.',
    couldNote: 'Bachpan ya guzre waqt ki salahiyat ke liye Could.',
  },
  {
    situation: '2. Request (Madad ya Cheez Maangna)',
    situationRoman: 'Kisi se kuch kehna ya madad maangna',
    canTitle: 'Can = Doston / Ghar walon se (Casual)',
    canExample: 'Can you pass me the water bottle?',
    canRoman: 'Kya tum mujhe paani ki botal de sakte ho?',
    canNote: 'Dost, bhai-behan ya barabar walon ke liye bilkul theek hai.',
    couldTitle: 'Could = Office / Ajnabi / Adab se (Polite)',
    couldExample: 'Could you please speak a little slower?',
    couldRoman: 'Kya aap meharbani karke thoda aahista bol sakte hain?',
    couldNote: 'Yahan Could past nahi — abhi ke liye zyada izzat aur narmi dikhata hai!',
  },
  {
    situation: '3. Permission (Ijazat Lena)',
    situationRoman: 'Kisi kaam ke liye haan poochhna',
    canTitle: 'Can I = Aam Ijazat',
    canExample: 'Can I sit in this chair?',
    canRoman: 'Kya main is kursi par baith sakta hoon?',
    canNote: 'Normal jagah ya jaan-pehchan walon mein.',
    couldTitle: 'Could I = Zyada Adab Wali Ijazat',
    couldExample: 'Could I leave ten minutes early today, sir?',
    couldRoman: 'Sir, kya main aaj das minute jaldi ja sakta hoon?',
    couldNote: 'Boss, ustad ya bade buzurgon se poochhne ka sabse behtar tareeqa.',
  },
  {
    situation: '4. Possibility (Shayad / Mumkin Hona)',
    situationRoman: 'Kisi baat ka andaza lagana',
    canTitle: 'Can = Aam taur par mumkin (General truth)',
    canExample: 'Learning a new language can take some time.',
    canRoman: 'Nayi zaban seekhne mein thoda waqt lag sakta hai.',
    canNote: 'Jo baat aam taur par sab ke saath hoti hai.',
    couldTitle: 'Could = Shayad ho jaye (Specific chance)',
    couldExample: 'Take your jacket, it could rain tonight.',
    couldRoman: 'Apni jacket le lein, aaj raat shayad barish ho sakti hai.',
    couldNote: 'Pakka nahi hai, bas ek mumkin chance (50/50) hai.',
  },
  {
    situation: '5. Negative (Nahi Sakna)',
    situationRoman: 'Koi kaam na kar pana',
    canTitle: "Can't = Abhi nahi kar sakta",
    canExample: "Sorry, I can't hear you clearly right now.",
    canRoman: 'Maaf kijiye, mujhe abhi aapki aawaz saaf nahi aa rahi.',
    canNote: 'Abhi ya aane wale waqt ke liye cannot / can\'t.',
    couldTitle: "Couldn't = Pehle nahi kar saka",
    couldExample: "I couldn't sleep well last night.",
    couldRoman: 'Kal raat main theek se so nahi saka.',
    couldNote: 'Guzri hui baat ("nahi kar saka / nahi paaya") ke liye couldn\'t.',
  },
];

interface PracticeQuestion {
  id: string;
  promptRoman: string;
  sentenceBefore: string;
  sentenceAfter: string;
  correct: 'can' | 'could' | "can't" | "couldn't";
  options: Array<'can' | 'could' | "can't" | "couldn't">;
  explanationRoman: string;
}

const PRACTICE_QUESTIONS: PracticeQuestion[] = [
  {
    id: 'cc-q1',
    promptRoman: 'Office mein kisi anjaan shakhs se adab se madad maangni hai:',
    sentenceBefore: 'Excuse me,',
    sentenceAfter: 'you please tell me where the bank is?',
    correct: 'could',
    options: ['can', 'could'],
    explanationRoman: 'Anjaan shakhs ya office mein bade adab se poochhne ke liye "Could you please..." behtar hai.',
  },
  {
    id: 'cc-q2',
    promptRoman: 'Kal raat aap late tak kaam ki wajah se call nahi kar sake (Past):',
    sentenceBefore: 'Sorry, I was busy, so I',
    sentenceAfter: 'call you last night.',
    correct: "couldn't",
    options: ["can't", "couldn't"],
    explanationRoman: '"Last night" guzre waqt (Past) ki baat hai, is liye "couldn\'t" (nahi kar saka) aayega.',
  },
  {
    id: 'cc-q3',
    promptRoman: 'Aap abhi apni salahiyat bata rahe hain ke main English samajh sakta hoon:',
    sentenceBefore: 'Now I',
    sentenceAfter: 'understand English movies much better.',
    correct: 'can',
    options: ['can', 'could'],
    explanationRoman: '"Now" (abhi) ki maujooda taaqat batane ke liye "can" lagta hai.',
  },
  {
    id: 'cc-q4',
    promptRoman: 'Bachpan mein aap bina thake ghanton khel sakte the:',
    sentenceBefore: 'When I was a kid, I',
    sentenceAfter: 'play cricket all day long.',
    correct: 'could',
    options: ['can', 'could'],
    explanationRoman: '"When I was a kid" bachpan (Past) ki baat hai, is liye "could" sahih hai.',
  },
  {
    id: 'cc-q5',
    promptRoman: 'Aap abhi phone par hain aur shor ki wajah se aawaz nahi sun pa rahe:',
    sentenceBefore: 'It is very noisy here, I',
    sentenceAfter: 'hear you right now.',
    correct: "can't",
    options: ["can't", "couldn't"],
    explanationRoman: '"Right now" abhi ka waqt hai, is liye "can\'t" aayega.',
  },
  {
    id: 'cc-q6',
    promptRoman: 'Asaan andaza lagana (Shayad traffic zyada ho sakta hai):',
    sentenceBefore: 'Leave early because the road',
    sentenceAfter: 'be busy this evening.',
    correct: 'could',
    options: ['can', 'could'],
    explanationRoman: 'Jab shayad kisi baat ka chance ho ("shayad ho sakta hai"), to "could" istemal hota hai.',
  },
  {
    id: 'cc-q7',
    promptRoman: 'Apne dost se seedha ghar mein poochhna:',
    sentenceBefore: 'Hey Ali,',
    sentenceAfter: 'you bring two cups of tea?',
    correct: 'can',
    options: ['can', 'could'],
    explanationRoman: 'Khaas dost ya chhote bhai se informal baat mein "Can you..." bilkul natural lagta hai.',
  },
  {
    id: 'cc-q8',
    promptRoman: 'Boss se chhutti ya jaldi jaane ki adab se ijazat maangna:',
    sentenceBefore: 'Sir,',
    sentenceAfter: 'I take tomorrow off for a family checkup?',
    correct: 'could',
    options: ['can', 'could'],
    explanationRoman: 'Boss ya teacher se ijazat lene ke liye "Could I..." zyada izzat wala hota hai.',
  },
];

const COMMON_MISTAKES = [
  {
    wrong: 'I can able to speak English.',
    right: 'I can speak English. (ya: I am able to speak English.)',
    reason: '"Can" aur "able to" dono ka matlab ek hi (taqat) hai — dono ek saath kabhi mat lagayein.',
  },
  {
    wrong: 'Could you to help me?',
    right: 'Could you help me?',
    reason: 'Can aur Could ke baad kabhi "to" nahi lagta — seedha Verb 1st form aati hai.',
  },
  {
    wrong: 'She cans cook very well.',
    right: 'She can cook very well.',
    reason: 'He/She/It ke saath bhi Can ya Could mein kabhi "-s" nahi lagta.',
  },
  {
    wrong: 'Yesterday I can finish my work.',
    right: 'Yesterday I could finish my work.',
    reason: 'Kal ya guzre waqt (Yesterday/Last night) mein "can" nahi, "could" lagta hai.',
  },
];

export const CanCouldGuidePanel: React.FC<CanCouldGuidePanelProps> = ({
  speechRate,
  showRoman,
  onPracticeSuccess,
}) => {
  const [answers, setAnswers] = useState<Record<string, string>>({});

  const correctCount = PRACTICE_QUESTIONS.filter((q) => answers[q.id] === q.correct).length;

  return (
    <div className="space-y-8">
      {/* Quick Rule Strip */}
      <section className="grid grid-cols-1 md:grid-cols-2 gap-5">
        <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-6 space-y-3">
          <div className="text-xs font-semibold text-[#0284C7] dark:text-[#38BDF8]">
            RULE 1 · CAN (Bolne mein: "kaen")
          </div>
          <h2 className="font-display text-xl font-bold text-slate-900 dark:text-white">
            Abhi Ki Taaqat aur Aam Baat
          </h2>
          <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
            Jab aap <strong>abhi</strong> kisi kaam ko karne ki salahiyat batayein (<em>Main kar sakta hoon</em>) ya dost/ghar walon se seedha kuch maangein, tab <strong>Can</strong> lagayein.
          </p>
          <div className="p-3 rounded-lg bg-slate-50 dark:bg-slate-800/60 font-formula text-xs text-slate-800 dark:text-slate-200">
            Formula: Subject + can + Verb (1st form) · Negative: can&apos;t / cannot
          </div>
        </div>

        <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-6 space-y-3">
          <div className="text-xs font-semibold text-emerald-700 dark:text-emerald-400">
            RULE 2 · COULD (Bolne mein: "kud" — L silent!)
          </div>
          <h2 className="font-display text-xl font-bold text-slate-900 dark:text-white">
            Guzra Waqt (Past) + Zyada Adab (Polite)
          </h2>
          <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
            <strong>1)</strong> Purani baat batane ke liye (<em>kar saka / kar sakta tha</em>). <strong>2)</strong> Abhi kisi se bade <strong>adab aur izzat</strong> se madad maangne ke liye (<em>Could you please...</em>). <strong>3)</strong> Jab koi baat <em>shayad</em> mumkin ho.
          </p>
          <div className="p-3 rounded-lg bg-slate-50 dark:bg-slate-800/60 font-formula text-xs text-slate-800 dark:text-slate-200">
            Formula: Subject + could + Verb (1st form) · Negative: couldn&apos;t
          </div>
        </div>
      </section>

      {/* 5 Side-by-Side Situations */}
      <section className="space-y-4">
        <div>
          <h2 className="font-display text-xl font-bold text-slate-900 dark:text-white">
            5 Asli Haalatein: Can vs Could Farq Samjhein
          </h2>
          <p className="text-xs text-slate-500 dark:text-slate-400">
            Har jumle ke saamne speaker par tap karke sahi lahja sunein.
          </p>
        </div>

        <div className="space-y-4">
          {COMPARISON_ROWS.map((row) => (
            <div
              key={row.situation}
              className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-5 space-y-4"
            >
              <div>
                <h3 className="font-display text-base font-bold text-slate-900 dark:text-white">
                  {row.situation}
                </h3>
                <p className="text-xs text-slate-500 dark:text-slate-400">{row.situationRoman}</p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {/* CAN box */}
                <div className="p-4 rounded-lg bg-sky-50/70 dark:bg-sky-950/30 border border-sky-200 dark:border-sky-900 space-y-2">
                  <div className="flex items-start justify-between gap-2">
                    <span className="text-xs font-bold text-[#0284C7] dark:text-[#38BDF8]">
                      {row.canTitle}
                    </span>
                    <button
                      type="button"
                      onClick={() => speakEnglish(row.canExample, speechRate)}
                      aria-label={`Hear: ${row.canExample}`}
                      className="p-1.5 rounded bg-[#0284C7] hover:bg-[#0369A1] text-white cursor-pointer shrink-0"
                    >
                      <Volume2 className="w-3.5 h-3.5" />
                    </button>
                  </div>
                  <p className="text-sm font-bold text-slate-900 dark:text-white">
                    {row.canExample}
                  </p>
                  {showRoman && (
                    <p className="text-xs text-slate-700 dark:text-slate-200">{row.canRoman}</p>
                  )}
                  <p className="text-[11px] text-slate-500 dark:text-slate-400">
                    Tip: {row.canNote}
                  </p>
                </div>

                {/* COULD box */}
                <div className="p-4 rounded-lg bg-emerald-50/70 dark:bg-emerald-950/30 border border-emerald-200 dark:border-emerald-900 space-y-2">
                  <div className="flex items-start justify-between gap-2">
                    <span className="text-xs font-bold text-emerald-700 dark:text-emerald-400">
                      {row.couldTitle}
                    </span>
                    <button
                      type="button"
                      onClick={() => speakEnglish(row.couldExample, speechRate)}
                      aria-label={`Hear: ${row.couldExample}`}
                      className="p-1.5 rounded bg-emerald-600 hover:bg-emerald-700 text-white cursor-pointer shrink-0"
                    >
                      <Volume2 className="w-3.5 h-3.5" />
                    </button>
                  </div>
                  <p className="text-sm font-bold text-slate-900 dark:text-white">
                    {row.couldExample}
                  </p>
                  {showRoman && (
                    <p className="text-xs text-slate-700 dark:text-slate-200">{row.couldRoman}</p>
                  )}
                  <p className="text-[11px] text-slate-500 dark:text-slate-400">
                    Tip: {row.couldNote}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Common Mistakes */}
      <section className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-6 space-y-4">
        <div className="flex items-center gap-2">
          <AlertTriangle className="w-5 h-5 text-amber-500 shrink-0" />
          <h2 className="font-display text-lg font-bold text-slate-900 dark:text-white">
            4 Aam Galtiyan Jinse Hamesha Bachna Hai
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {COMMON_MISTAKES.map((item) => (
            <div
              key={item.wrong}
              className="p-4 rounded-lg border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-800/40 space-y-2"
            >
              <div className="flex items-start gap-2 text-xs text-rose-700 dark:text-rose-400 font-semibold">
                <XCircle className="w-4 h-4 shrink-0 mt-0.5" />
                <span>Galat: {item.wrong}</span>
              </div>
              <div className="flex items-start justify-between gap-2">
                <div className="flex items-start gap-2 text-xs text-emerald-700 dark:text-emerald-400 font-bold">
                  <CheckCircle2 className="w-4 h-4 shrink-0 mt-0.5" />
                  <span>Sahih: {item.right}</span>
                </div>
                <button
                  type="button"
                  onClick={() => speakEnglish(item.right.split('(')[0].trim(), speechRate)}
                  className="p-1.5 rounded bg-slate-200 dark:bg-slate-700 hover:bg-[#0284C7] hover:text-white cursor-pointer shrink-0"
                  aria-label="Hear correct sentence"
                >
                  <Volume2 className="w-3.5 h-3.5" />
                </button>
              </div>
              <p className="text-xs text-slate-600 dark:text-slate-300">{item.reason}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Interactive Can vs Could Practice Quiz */}
      <section className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-6 space-y-5">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h2 className="font-display text-lg font-bold text-slate-900 dark:text-white">
              Ab Khud Test Karein: Can ya Could Chunein!
            </h2>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              Sahi lafz par tap karein aur turant aawaz aur wajah dekhein.
            </p>
          </div>
          <div className="text-xs font-bold text-emerald-700 dark:text-emerald-400 tabular-nums">
            Score: {correctCount} / {PRACTICE_QUESTIONS.length}
          </div>
        </div>

        <div className="space-y-4">
          {PRACTICE_QUESTIONS.map((q, idx) => {
            const picked = answers[q.id];
            const isCorrect = picked === q.correct;
            const fullSentence = `${q.sentenceBefore} ${q.correct} ${q.sentenceAfter}`.trim();

            return (
              <div
                key={q.id}
                className="p-4 rounded-xl border border-slate-200 dark:border-slate-800 space-y-3"
              >
                <div className="text-xs font-medium text-slate-500 dark:text-slate-400">
                  {idx + 1}. {q.promptRoman}
                </div>
                <div className="text-base font-bold text-slate-900 dark:text-white">
                  {q.sentenceBefore}{' '}
                  <span className="inline-block min-w-[64px] px-2 py-0.5 rounded bg-slate-100 dark:bg-slate-800 border border-slate-300 dark:border-slate-700 text-center text-[#0284C7] dark:text-[#38BDF8]">
                    {picked || '____'}
                  </span>{' '}
                  {q.sentenceAfter}
                </div>

                <div className="flex flex-wrap items-center gap-2">
                  {q.options.map((opt) => {
                    const selected = picked === opt;
                    let btnStyle =
                      'border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 hover:border-[#0284C7] text-slate-900 dark:text-white';
                    if (picked) {
                      if (opt === q.correct) {
                        btnStyle =
                          'border-emerald-500 bg-emerald-50 dark:bg-emerald-950/40 text-emerald-800 dark:text-emerald-200';
                      } else if (selected) {
                        btnStyle =
                          'border-rose-500 bg-rose-50 dark:bg-rose-950/40 text-rose-800 dark:text-rose-200';
                      }
                    }

                    return (
                      <button
                        key={opt}
                        type="button"
                        onClick={() => {
                          setAnswers((prev) => ({ ...prev, [q.id]: opt }));
                          const sentenceWithChoice = `${q.sentenceBefore} ${opt} ${q.sentenceAfter}`.trim();
                          speakEnglish(
                            opt === q.correct ? fullSentence : sentenceWithChoice,
                            speechRate
                          );
                          if (opt === q.correct && picked !== q.correct) {
                            onPracticeSuccess(fullSentence);
                          }
                        }}
                        className={`px-4 py-2 rounded-lg border text-sm font-bold cursor-pointer transition-colors ${btnStyle}`}
                      >
                        {opt}
                      </button>
                    );
                  })}

                  {picked && (
                    <button
                      type="button"
                      onClick={() => speakEnglish(fullSentence, speechRate)}
                      className="ml-auto px-3 py-1.5 rounded-lg bg-[#0284C7] text-white text-xs font-semibold inline-flex items-center gap-1.5 cursor-pointer"
                    >
                      <Volume2 className="w-3.5 h-3.5" />
                      <span>Hear Full Sentence</span>
                    </button>
                  )}
                </div>

                {picked && (
                  <p
                    className={`text-xs font-medium ${
                      isCorrect
                        ? 'text-emerald-700 dark:text-emerald-300'
                        : 'text-rose-700 dark:text-rose-300'
                    }`}
                  >
                    {isCorrect ? 'Bilkul Sahi! ' : `Sahi jawab "${q.correct}" hai — `}
                    {q.explanationRoman}
                  </p>
                )}
              </div>
            );
          })}
        </div>
      </section>
    </div>
  );
};
