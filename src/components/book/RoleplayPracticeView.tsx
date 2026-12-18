import React, { useState } from 'react';
import { CheckCircle2, Eye, EyeOff, MessageSquare, RotateCcw, Volume2 } from 'lucide-react';
import { speakEnglish } from '../../lib/speechEngine';
import type { RoleplayScenario } from '../../types/book';
import { SentencePracticeCoach } from './SentencePracticeCoach';
import { SilentText } from './SilentText';

interface RoleplayPracticeViewProps {
  scenarios: RoleplayScenario[];
  highlightSilent: boolean;
  showTranslations: boolean;
  speechRate: 0.75 | 1;
  onInspectWord: (word: string) => void;
  onPracticeSuccess?: (sentence: string) => void;
}

export const RoleplayPracticeView: React.FC<RoleplayPracticeViewProps> = ({
  scenarios,
  highlightSilent,
  showTranslations,
  speechRate,
  onInspectWord,
  onPracticeSuccess,
}) => {
  const [scenarioIdx, setScenarioIdx] = useState(0);
  const [stepIdx, setStepIdx] = useState(0);
  const [selectedOption, setSelectedOption] = useState<number | null>(null);
  const [hideOptionsFirst, setHideOptionsFirst] = useState(false);
  const [revealedThisTurn, setRevealedThisTurn] = useState(false);
  const [history, setHistory] = useState<
    Array<{ partner: string; partnerUr: string; you: string; youUr: string }>
  >([]);

  const scenario = scenarios[scenarioIdx] || scenarios[0];
  const currentStep = scenario.steps[stepIdx];
  const isFinished = stepIdx >= scenario.steps.length;

  const handleSelectScenario = (idx: number) => {
    setScenarioIdx(idx);
    setStepIdx(0);
    setSelectedOption(null);
    setRevealedThisTurn(false);
    setHistory([]);
  };

  const handlePickOption = (optIdx: number) => {
    setSelectedOption(optIdx);
    const opt = currentStep.options[optIdx];
    if (opt) {
      speakEnglish(opt.english, speechRate);
    }
  };

  const handleContinue = () => {
    if (selectedOption === null || !currentStep) return;
    const chosen = currentStep.options[selectedOption];
    setHistory((prev) => [
      ...prev,
      {
        partner: currentStep.partnerLine,
        partnerUr: currentStep.partnerRoman,
        you: chosen.english,
        youUr: chosen.romanUrdu,
      },
    ]);
    const nextStep = stepIdx + 1;
    setStepIdx(nextStep);
    setSelectedOption(null);
    setRevealedThisTurn(false);
    if (nextStep < scenario.steps.length) {
      speakEnglish(scenario.steps[nextStep].partnerLine, speechRate);
    }
  };

  const handleReset = () => {
    setStepIdx(0);
    setSelectedOption(null);
    setRevealedThisTurn(false);
    setHistory([]);
  };

  const showReplyChoices = !hideOptionsFirst || revealedThisTurn;

  return (
    <div className="space-y-4">
      {/* Scenario Selector */}
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex flex-wrap gap-2">
          {scenarios.map((sc, idx) => (
            <button
              key={sc.id}
              type="button"
              onClick={() => handleSelectScenario(idx)}
              className={`min-h-[38px] px-3 py-1.5 rounded-lg text-xs font-medium transition-colors cursor-pointer ${
                scenarioIdx === idx
                  ? 'bg-[#1E40AF] text-white'
                  : 'bg-white/80 dark:bg-[#1D232C] text-[#44403C] dark:text-[#D6D3D1] border border-[#E5DDD0] dark:border-[#2E3542]'
              }`}
            >
              {sc.title}
            </button>
          ))}
        </div>

        <button
          type="button"
          onClick={() => {
            setHideOptionsFirst((v) => !v);
            setRevealedThisTurn(false);
          }}
          className={`inline-flex items-center gap-1.5 min-h-[36px] px-3 py-1 rounded-lg border text-xs font-medium transition-colors cursor-pointer whitespace-nowrap ${
            hideOptionsFirst
              ? 'bg-[#1E40AF] border-[#1E40AF] text-white'
              : 'bg-white/80 dark:bg-[#1D232C] border-[#E5DDD0] dark:border-[#2E3542] text-[#44403C] dark:text-[#D6D3D1]'
          }`}
        >
          {hideOptionsFirst ? <EyeOff className="w-3.5 h-3.5" /> : <Eye className="w-3.5 h-3.5" />}
          <span>Think First: {hideOptionsFirst ? 'ON' : 'OFF'}</span>
        </button>
      </div>

      {/* Scenario Context */}
      <div className="rounded-xl border border-[#E5DDD0] dark:border-[#2A303B] bg-white/80 dark:bg-[#1A1F27] p-3.5 flex items-center justify-between gap-3">
        <div>
          <p className="text-xs font-semibold text-[#1E40AF] dark:text-[#60A5FA]">
            {scenario.partnerName} Se Live Guftagu
          </p>
          <p className="text-xs text-[#57534E] dark:text-[#A8A29E] mt-0.5">
            {scenario.situationRoman}
          </p>
        </div>
        <button
          type="button"
          onClick={handleReset}
          className="inline-flex items-center gap-1 text-xs font-medium text-[#1E40AF] dark:text-[#60A5FA] hover:underline shrink-0 cursor-pointer"
        >
          <RotateCcw className="w-3.5 h-3.5" />
          <span>Restart</span>
        </button>
      </div>

      {/* Completed Turns Transcript */}
      {history.length > 0 && (
        <div className="space-y-2 rounded-xl border border-[#E5DDD0] dark:border-[#2A303B] bg-[#F2ECE1]/60 dark:bg-[#11151C] p-3.5">
          {history.map((turn, i) => (
            <div key={i} className="space-y-1.5 text-xs border-b border-black/5 dark:border-white/5 pb-2 last:border-b-0 last:pb-0">
              <p className="text-[#1C1917] dark:text-[#E7E5E4]">
                <strong className="text-[#1E40AF] dark:text-[#60A5FA]">{scenario.partnerName}:</strong>{' '}
                {turn.partner}
              </p>
              <p className="text-[#1C1917] dark:text-[#E7E5E4]">
                <strong className="text-[#B45309] dark:text-[#FBBF24]">Aap:</strong> {turn.you}
              </p>
            </div>
          ))}
        </div>
      )}

      {/* Active Turn */}
      {!isFinished && currentStep ? (
        <div className="rounded-xl border border-[#1E40AF]/35 dark:border-[#60A5FA]/35 bg-white dark:bg-[#191F27] p-4 space-y-4">
          <div className="flex items-start justify-between gap-3">
            <div className="space-y-1">
              <span className="text-[11px] font-semibold text-[#1E40AF] dark:text-[#60A5FA] tabular-nums">
                Step {stepIdx + 1} / {scenario.steps.length} · {scenario.partnerName} bol raha hai:
              </span>
              <p className="font-book text-lg font-semibold text-[#1C1917] dark:text-[#FFFCF5]">
                <SilentText
                  text={currentStep.partnerLine}
                  highlightSilent={highlightSilent}
                  onInspectWord={onInspectWord}
                />
              </p>
              {showTranslations && (
                <p className="text-xs sm:text-sm text-[#57534E] dark:text-[#A8A29E]">
                  {currentStep.partnerRoman}
                </p>
              )}
            </div>

            <button
              type="button"
              onClick={() => speakEnglish(currentStep.partnerLine, speechRate)}
              aria-label="Listen to partner"
              className="min-h-[40px] min-w-[40px] shrink-0 inline-flex items-center justify-center rounded-lg bg-[#1E40AF] text-white cursor-pointer"
            >
              <Volume2 className="w-4 h-4" />
            </button>
          </div>

          <div className="space-y-2.5 pt-2 border-t border-[#EDE6DA] dark:border-[#262C36]">
            {!showReplyChoices ? (
              <div className="rounded-xl border border-dashed border-[#1E40AF]/40 bg-[#FFFCF5] dark:bg-[#13171E] p-4 space-y-2.5 text-center">
                <p className="text-xs sm:text-sm text-[#44403C] dark:text-[#C4BEB4]">
                  Pehle khud sochein ya oonchi aawaz mein bolein ke aap {scenario.partnerName} ko kya jawab denge, phir options dekhein!
                </p>
                <button
                  type="button"
                  onClick={() => setRevealedThisTurn(true)}
                  className="min-h-[38px] px-4 py-1.5 rounded-lg bg-[#1E40AF] text-white text-xs font-semibold cursor-pointer"
                >
                  Options Dikhayein
                </button>
              </div>
            ) : (
              <>
                <p className="text-xs font-semibold text-[#1C1917] dark:text-[#E7E5E4]">
                  Ab Aap Kya Jawab Denge? (Ek option chunein, sunein, aur mic mein bolein):
                </p>
                <div className="space-y-2">
                  {currentStep.options.map((opt, idx) => {
                    const picked = selectedOption === idx;
                    return (
                      <button
                        key={idx}
                        type="button"
                        onClick={() => handlePickOption(idx)}
                        className={`w-full text-left rounded-xl border p-3 transition-colors cursor-pointer space-y-1 ${
                          picked
                            ? 'border-[#1E40AF] bg-[#EFF6FF]/70 dark:bg-[#172554]/70'
                            : 'border-[#E5DDD0] dark:border-[#2E3542] bg-[#FFFCF5]/70 dark:bg-[#13171E] hover:border-[#1E40AF]/60'
                        }`}
                      >
                        <div className="flex items-start justify-between gap-2">
                          <p className="text-sm font-medium text-[#1C1917] dark:text-[#F5F2EB]">
                            <SilentText text={opt.english} highlightSilent={highlightSilent} />
                          </p>
                          <span className="text-[11px] font-semibold text-[#1E40AF] dark:text-[#60A5FA] shrink-0">
                            {opt.tone}
                          </span>
                        </div>
                        {showTranslations && (
                          <p className="text-xs text-[#57534E] dark:text-[#A8A29E]">{opt.romanUrdu}</p>
                        )}
                        {picked && (
                          <p className="text-xs text-[#1E40AF] dark:text-[#60A5FA] pt-1 border-t border-black/5 dark:border-white/5">
                            <strong>Tip:</strong> {opt.tipRoman}
                          </p>
                        )}
                      </button>
                    );
                  })}
                </div>
              </>
            )}
          </div>

          {selectedOption !== null && currentStep.options[selectedOption] && (
            <>
              <SentencePracticeCoach
                targetEnglish={currentStep.options[selectedOption].english}
                promptRoman={currentStep.options[selectedOption].romanUrdu}
                speechRate={speechRate}
                onPracticeSuccess={onPracticeSuccess}
              />

              <button
                type="button"
                onClick={handleContinue}
                className="w-full min-h-[42px] rounded-xl bg-[#1E40AF] hover:bg-[#1E3A8A] text-white text-sm font-semibold transition-colors cursor-pointer flex items-center justify-center gap-2"
              >
                <MessageSquare className="w-4 h-4" />
                <span>
                  {stepIdx + 1 < scenario.steps.length
                    ? 'Agla Jawab Dekhein (Next Turn)'
                    : 'Conversation Mukammal Karein'}
                </span>
              </button>
            </>
          )}
        </div>
      ) : (
        <div className="rounded-xl border border-[#059669]/35 bg-[#ECFDF5]/70 dark:bg-[#064E3B]/25 p-5 text-center space-y-3">
          <CheckCircle2 className="w-8 h-8 text-[#059669] dark:text-[#34D399] mx-auto" />
          <h4 className="font-book text-xl font-bold text-[#1C1917] dark:text-[#FFFCF5]">
            Shabash! Poori Conversation Mukammal Hui
          </h4>
          <p className="text-xs sm:text-sm text-[#44403C] dark:text-[#D6D3D1] max-w-md mx-auto">
            Aapne {scenario.partnerName} ke saath shuru se aakhir tak bilkul natural English mein baat ki. Doosra scenario try karein ya dobara mashq karein!
          </p>
          <button
            type="button"
            onClick={handleReset}
            className="min-h-[40px] px-4 py-2 rounded-lg bg-[#1E40AF] text-white text-xs font-semibold cursor-pointer"
          >
            Dobara Mashq Karein
          </button>
        </div>
      )}
    </div>
  );
};

