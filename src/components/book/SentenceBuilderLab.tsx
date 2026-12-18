import React, { useMemo, useState } from 'react';
import { Volume2 } from 'lucide-react';
import { speakEnglish } from '../../lib/speechEngine';
import { SilentText } from './SilentText';

interface SentenceBuilderLabProps {
  highlightSilent: boolean;
  speechRate: 0.75 | 1;
  onInspectWord: (word: string) => void;
}

const SUBJECTS = [
  { id: 'I', label: 'I', roman: 'Main', singular3rd: false, bePresent: 'am', bePast: 'was' },
  { id: 'You', label: 'You', roman: 'Aap / Tum', singular3rd: false, bePresent: 'are', bePast: 'were' },
  { id: 'We', label: 'We', roman: 'Hum', singular3rd: false, bePresent: 'are', bePast: 'were' },
  { id: 'They', label: 'They', roman: 'Woh sab', singular3rd: false, bePresent: 'are', bePast: 'were' },
  { id: 'He', label: 'He', roman: 'Woh (ladka)', singular3rd: true, bePresent: 'is', bePast: 'was' },
  { id: 'She', label: 'She', roman: 'Woh (ladki)', singular3rd: true, bePresent: 'is', bePast: 'was' },
] as const;

const TENSE_MODES = [
  { id: 'present-simple', label: 'Rozana (Present)', tag: 'Daily habit' },
  { id: 'present-cont', label: 'Abhi (Now)', tag: 'Happening now' },
  { id: 'past-simple', label: 'Kal (Past)', tag: 'Yesterday' },
  { id: 'future', label: 'Aanewala (Will)', tag: 'Future' },
  { id: 'should', label: 'Chahiye (Should)', tag: 'Advice' },
  { id: 'can', label: 'Sakta (Can)', tag: 'Ability' },
] as const;

const VERBS = [
  { base: 'know', ing: 'knowing', past: 'knew', sForm: 'knows', romanBase: 'janna', romanCont: 'jaan raha', romanPast: 'jaana', objectDefault: 'the right answer' },
  { base: 'write', ing: 'writing', past: 'wrote', sForm: 'writes', romanBase: 'likhna', romanCont: 'likh raha', romanPast: 'likha', objectDefault: 'a calm message' },
  { base: 'walk', ing: 'walking', past: 'walked', sForm: 'walks', romanBase: 'paidal chalna', romanCont: 'chal raha', romanPast: 'chala', objectDefault: 'every morning' },
  { base: 'talk', ing: 'talking', past: 'talked', sForm: 'talks', romanBase: 'baat karna', romanCont: 'baat kar raha', romanPast: 'baat ki', objectDefault: 'with honest friends' },
  { base: 'listen', ing: 'listening', past: 'listened', sForm: 'listens', romanBase: 'sunna', romanCont: 'sun raha', romanPast: 'suna', objectDefault: 'every Wednesday' },
  { base: 'build', ing: 'building', past: 'built', sForm: 'builds', romanBase: 'banana', romanCont: 'bana raha', romanPast: 'banaya', objectDefault: 'good habits' },
] as const;

const OBJECTS = [
  { en: 'the right answer', ur: 'sahi jawab' },
  { en: 'with honest friends', ur: 'imaandar dostoon se' },
  { en: 'every Wednesday', ur: 'har Budh ko' },
  { en: 'before tonight', ur: 'aaj raat se pehle' },
  { en: 'very calmly', ur: 'bahut sukoon se' },
] as const;

type Polarity = 'positive' | 'negative' | 'question';

export const SentenceBuilderLab: React.FC<SentenceBuilderLabProps> = ({
  highlightSilent,
  speechRate,
  onInspectWord,
}) => {
  const [subIdx, setSubIdx] = useState(0);
  const [tenseIdx, setTenseIdx] = useState(1);
  const [verbIdx, setVerbIdx] = useState(1);
  const [objIdx, setObjIdx] = useState(0);
  const [polarity, setPolarity] = useState<Polarity>('positive');

  const built = useMemo(() => {
    const sub = SUBJECTS[subIdx];
    const tense = TENSE_MODES[tenseIdx];
    const verb = VERBS[verbIdx];
    const obj = OBJECTS[objIdx];

    let english = '';
    let formula = '';
    let romanUrdu = '';
    let explanation = '';

    if (tense.id === 'present-simple') {
      const doVerb = sub.singular3rd ? 'does' : 'do';
      if (polarity === 'positive') {
        const vForm = sub.singular3rd ? verb.sForm : verb.base;
        english = `${sub.label} ${vForm} ${obj.en}.`;
        formula = `${sub.label} (Subject) + ${vForm} (V1${sub.singular3rd ? '+s' : ''}) + ${obj.en}`;
        romanUrdu = `${sub.roman} ${obj.ur} ${verb.romanBase} (rozana/aadatan).`;
        explanation = sub.singular3rd
          ? `"${sub.label}" akela hai isliye Present Simple positive mein verb ke saath "s" (${vForm}) laga.`
          : `"${sub.label}" ke saath verb apni pehli form "${vForm}" mein aata hai.`;
      } else if (polarity === 'negative') {
        english = `${sub.label} ${doVerb} not ${verb.base} ${obj.en}.`;
        formula = `${sub.label} + ${doVerb} not + ${verb.base} (V1) + ${obj.en}`;
        romanUrdu = `${sub.roman} ${obj.ur} nahi ${verb.romanBase}.`;
        explanation = `Negative banane ke liye "${doVerb} not" lagaya aur main verb hamesha 1st form (${verb.base}) mein raha.`;
      } else {
        english = `${doVerb === 'does' ? 'Does' : 'Do'} ${sub.label === 'I' ? 'I' : sub.label.toLowerCase()} ${verb.base} ${obj.en}?`;
        formula = `${doVerb === 'does' ? 'Does' : 'Do'} + ${sub.label} + ${verb.base} (V1) + ${obj.en}?`;
        romanUrdu = `Kya ${sub.roman} ${obj.ur} ${verb.romanBase}?`;
        explanation = `Sawal banane ke liye "${doVerb}" ko subject se pehle rakha gaya.`;
      }
    } else if (tense.id === 'present-cont') {
      const hv = sub.bePresent;
      if (polarity === 'positive') {
        english = `${sub.label} ${hv} ${verb.ing} ${obj.en}.`;
        formula = `${sub.label} + ${hv} + ${verb.ing} (V-ing) + ${obj.en}`;
        romanUrdu = `${sub.roman} abhi ${obj.ur} ${verb.romanCont} hai/hoon.`;
        explanation = `Abhi chal rahe kaam ke liye "${sub.label}" ke saath "${hv}" aur "${verb.ing}" use hua.`;
      } else if (polarity === 'negative') {
        english = `${sub.label} ${hv} not ${verb.ing} ${obj.en}.`;
        formula = `${sub.label} + ${hv} not + ${verb.ing} + ${obj.en}`;
        romanUrdu = `${sub.roman} abhi ${obj.ur} nahi ${verb.romanCont} hai/hoon.`;
        explanation = `Helping verb "${hv}" ke fauran baad "not" lagane se negative ban gaya.`;
      } else {
        const capHv = hv.charAt(0).toUpperCase() + hv.slice(1);
        english = `${capHv} ${sub.label === 'I' ? 'I' : sub.label.toLowerCase()} ${verb.ing} ${obj.en}?`;
        formula = `${capHv} + ${sub.label} + ${verb.ing} + ${obj.en}?`;
        romanUrdu = `Kya ${sub.roman} abhi ${obj.ur} ${verb.romanCont} hai?`;
        explanation = `"${capHv}" ko aage laane par seedha sawal ban gaya!`;
      }
    } else if (tense.id === 'past-simple') {
      if (polarity === 'positive') {
        english = `${sub.label} ${verb.past} ${obj.en}.`;
        formula = `${sub.label} + ${verb.past} (V2) + ${obj.en}`;
        romanUrdu = `${sub.roman} ne ${obj.ur} ${verb.romanPast}.`;
        explanation = `Guzre hue waqt (Past) ke positive jumle mein seedha 2nd form "${verb.past}" aati hai.`;
      } else if (polarity === 'negative') {
        english = `${sub.label} did not ${verb.base} ${obj.en}.`;
        formula = `${sub.label} + did not + ${verb.base} (V1) + ${obj.en}`;
        romanUrdu = `${sub.roman} ne ${obj.ur} nahi ${verb.romanPast}.`;
        explanation = `Yaad rakhein: "did not" aane par "${verb.past}" wapas 1st form "${verb.base}" ban jata hai!`;
      } else {
        english = `Did ${sub.label === 'I' ? 'I' : sub.label.toLowerCase()} ${verb.base} ${obj.en}?`;
        formula = `Did + ${sub.label} + ${verb.base} (V1) + ${obj.en}?`;
        romanUrdu = `Kya ${sub.roman} ne ${obj.ur} ${verb.romanPast}?`;
        explanation = `"Did" ko shuru mein rakh kar Past ka sawal banta hai, aur verb 1st form rehta hai.`;
      }
    } else if (tense.id === 'future') {
      if (polarity === 'positive') {
        english = `${sub.label} will ${verb.base} ${obj.en}.`;
        formula = `${sub.label} + will + ${verb.base} (V1) + ${obj.en}`;
        romanUrdu = `${sub.roman} ${obj.ur} ${verb.romanBase} (future mein).`;
        explanation = `Future ke liye har subject ke saath "will" + V1 lagta hai.`;
      } else if (polarity === 'negative') {
        english = `${sub.label} will not ${verb.base} ${obj.en}.`;
        formula = `${sub.label} + will not + ${verb.base} + ${obj.en}`;
        romanUrdu = `${sub.roman} ${obj.ur} nahi karega.`;
        explanation = `"Will" ke baad "not" lagaya gaya.`;
      } else {
        english = `Will ${sub.label === 'I' ? 'I' : sub.label.toLowerCase()} ${verb.base} ${obj.en}?`;
        formula = `Will + ${sub.label} + ${verb.base} + ${obj.en}?`;
        romanUrdu = `Kya ${sub.roman} ${obj.ur} karega?`;
        explanation = `"Will" ko subject se pehle rakh kar future ka sawal banta hai.`;
      }
    } else {
      const modal = tense.id === 'should' ? 'should' : 'can';
      const capModal = modal.charAt(0).toUpperCase() + modal.slice(1);
      const urTail = modal === 'should' ? 'chahiye' : 'sakta hai';
      if (polarity === 'positive') {
        english = `${sub.label} ${modal} ${verb.base} ${obj.en}.`;
        formula = `${sub.label} + ${modal} + ${verb.base} (V1) + ${obj.en}`;
        romanUrdu = `${sub.roman} ko ${obj.ur} ${verb.romanBase} ${urTail}.`;
        explanation = `Modal "${modal}" ke baad hamesha V1 aata hai.${modal === 'should' ? ' Note: "should" mein L silent hai!' : ''}`;
      } else if (polarity === 'negative') {
        english = `${sub.label} ${modal} not ${verb.base} ${obj.en}.`;
        formula = `${sub.label} + ${modal} not + ${verb.base} + ${obj.en}`;
        romanUrdu = `${sub.roman} ko ${obj.ur} nahi ${verb.romanBase} ${urTail}.`;
        explanation = `Modal ke baad "not" jod diya.`;
      } else {
        english = `${capModal} ${sub.label === 'I' ? 'I' : sub.label.toLowerCase()} ${verb.base} ${obj.en}?`;
        formula = `${capModal} + ${sub.label} + ${verb.base} + ${obj.en}?`;
        romanUrdu = `Kya ${sub.roman} ${obj.ur} ${verb.romanBase} ${urTail}?`;
        explanation = `"${capModal}" ko shuru mein rakhne se polite sawal ya mashwara poochha jata hai.`;
      }
    }

    return { english, formula, romanUrdu, explanation };
  }, [objIdx, polarity, subIdx, tenseIdx, verbIdx]);

  return (
    <div className="space-y-5">
      {/* Live Output Card */}
      <div className="rounded-xl border border-[#1E40AF]/30 dark:border-[#60A5FA]/30 bg-white dark:bg-[#192028] p-4 sm:p-5 space-y-3 shadow-sm">
        <div className="flex items-start justify-between gap-3">
          <div className="space-y-1.5 min-w-0 flex-1">
            <p className="text-xs font-medium text-[#1E40AF] dark:text-[#60A5FA]">
              Aapka Banaya Hua English Jumla
            </p>
            <p className="font-book text-xl sm:text-2xl font-semibold text-[#1C1917] dark:text-[#F5F2EB] leading-snug">
              <SilentText
                text={built.english}
                highlightSilent={highlightSilent}
                onInspectWord={onInspectWord}
              />
            </p>
            <p className="text-sm text-[#57534E] dark:text-[#A8A29E]">
              {built.romanUrdu}
            </p>
          </div>
          <button
            type="button"
            onClick={() => speakEnglish(built.english, speechRate)}
            aria-label="Listen to constructed sentence"
            className="min-h-[44px] min-w-[44px] shrink-0 inline-flex items-center justify-center rounded-xl bg-[#1E40AF] text-white hover:bg-[#1E3A8A] transition-colors cursor-pointer"
          >
            <Volume2 className="w-5 h-5" />
          </button>
        </div>

        <div className="rounded-lg bg-[#FFFCF5] dark:bg-[#12161C] border border-[#E7E0D4] dark:border-[#2A303B] p-3 space-y-1">
          <p className="font-formula text-xs text-[#1C1917] dark:text-[#E7E5E4]">
            {built.formula}
          </p>
          <p className="text-xs text-[#57534E] dark:text-[#A8A29E] leading-relaxed">
            {built.explanation}
          </p>
        </div>
      </div>

      {/* Interactive Selectors */}
      <div className="space-y-4">
        <div className="space-y-1.5">
          <label className="text-xs font-semibold text-[#57534E] dark:text-[#A8A29E]">
            1. Jumle Ki Qism (Positive / Negative / Sawal)
          </label>
          <div className="grid grid-cols-3 gap-2">
            {(
              [
                { id: 'positive', label: 'Seedha (+)' },
                { id: 'negative', label: 'Nahi (-)' },
                { id: 'question', label: 'Sawal (?)' },
              ] as const
            ).map((p) => (
              <button
                key={p.id}
                type="button"
                onClick={() => setPolarity(p.id)}
                className={`min-h-[40px] px-3 py-2 rounded-lg text-xs font-semibold transition-colors cursor-pointer ${
                  polarity === p.id
                    ? 'bg-[#1E40AF] text-white'
                    : 'bg-white/80 dark:bg-[#1D232C] text-[#44403C] dark:text-[#D6D3D1] border border-[#E7E0D4] dark:border-[#2E3542]'
                }`}
              >
                {p.label}
              </button>
            ))}
          </div>
        </div>

        <div className="space-y-1.5">
          <label className="text-xs font-semibold text-[#57534E] dark:text-[#A8A29E]">
            2. Subject Chunein (Kaun Baat Kar Raha Hai)
          </label>
          <div className="flex flex-wrap gap-2">
            {SUBJECTS.map((s, idx) => (
              <button
                key={s.id}
                type="button"
                onClick={() => setSubIdx(idx)}
                className={`min-h-[40px] px-3 py-1.5 rounded-lg text-xs font-medium transition-colors cursor-pointer ${
                  subIdx === idx
                    ? 'bg-[#1C1917] dark:bg-[#F5F2EB] text-white dark:text-[#1C1917]'
                    : 'bg-white/80 dark:bg-[#1D232C] text-[#44403C] dark:text-[#D6D3D1] border border-[#E7E0D4] dark:border-[#2E3542]'
                }`}
              >
                {s.label} ({s.roman})
              </button>
            ))}
          </div>
        </div>

        <div className="space-y-1.5">
          <label className="text-xs font-semibold text-[#57534E] dark:text-[#A8A29E]">
            3. Waqt / Tense Chunein
          </label>
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
            {TENSE_MODES.map((t, idx) => (
              <button
                key={t.id}
                type="button"
                onClick={() => setTenseIdx(idx)}
                className={`min-h-[40px] px-3 py-1.5 rounded-lg text-xs font-medium text-left transition-colors cursor-pointer ${
                  tenseIdx === idx
                    ? 'bg-[#1E40AF] text-white'
                    : 'bg-white/80 dark:bg-[#1D232C] text-[#44403C] dark:text-[#D6D3D1] border border-[#E7E0D4] dark:border-[#2E3542]'
                }`}
              >
                {t.label}
              </button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div className="space-y-1.5">
            <label className="text-xs font-semibold text-[#57534E] dark:text-[#A8A29E]">
              4. Kaam (Verb — Silent Letters Ke Saath)
            </label>
            <div className="flex flex-wrap gap-1.5">
              {VERBS.map((v, idx) => (
                <button
                  key={v.base}
                  type="button"
                  onClick={() => setVerbIdx(idx)}
                  className={`min-h-[38px] px-3 py-1.5 rounded-lg text-xs font-medium transition-colors cursor-pointer ${
                    verbIdx === idx
                      ? 'bg-[#1C1917] dark:bg-[#F5F2EB] text-white dark:text-[#1C1917]'
                      : 'bg-white/80 dark:bg-[#1D232C] text-[#44403C] dark:text-[#D6D3D1] border border-[#E7E0D4] dark:border-[#2E3542]'
                  }`}
                >
                  {v.base} ({v.romanBase})
                </button>
              ))}
            </div>
          </div>

          <div className="space-y-1.5">
            <label className="text-xs font-semibold text-[#57534E] dark:text-[#A8A29E]">
              5. Baqi Baat (Object / Time)
            </label>
            <div className="flex flex-wrap gap-1.5">
              {OBJECTS.map((o, idx) => (
                <button
                  key={o.en}
                  type="button"
                  onClick={() => setObjIdx(idx)}
                  className={`min-h-[38px] px-3 py-1.5 rounded-lg text-xs font-medium transition-colors cursor-pointer ${
                    objIdx === idx
                      ? 'bg-[#1C1917] dark:bg-[#F5F2EB] text-white dark:text-[#1C1917]'
                      : 'bg-white/80 dark:bg-[#1D232C] text-[#44403C] dark:text-[#D6D3D1] border border-[#E7E0D4] dark:border-[#2E3542]'
                  }`}
                >
                  {o.en}
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
