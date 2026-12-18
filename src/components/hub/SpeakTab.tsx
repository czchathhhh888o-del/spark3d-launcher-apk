import React, { useEffect, useRef, useState } from 'react';
import {
  CheckCircle2,
  Loader2,
  MessageSquare,
  Mic,
  MicOff,
  PhoneCall,
  Send,
  ShieldAlert,
  Sparkles,
  Volume2,
} from 'lucide-react';
import {
  DESI_MISTAKES,
  MOUTH_GUIDES,
  SHADOWING_DRILLS,
} from '../../data/speakUpHubData';
import { safeFetchJson } from '../../lib/apiBase';
import { buildOfflineFriendCallReply } from '../../lib/offlineFriendEngine';
import {
  compareSpokenSentence,
  speakEnglish,
  startEnglishSpeechCheck,
} from '../../lib/speechEngine';

interface SpeakTabProps {
  speechRate: 0.75 | 1;
  onPracticeSuccess?: (sentence: string) => void;
  onOpenFriendCall?: () => void;
}

type SpeakTool = 'shadow' | 'mouth' | 'mistakes' | 'roleplay';

interface RoleplayTurn {
  role: 'ai' | 'user';
  text: string;
  roman?: string;
  feedbackRoman?: string;
  tipBetterEnglish?: string;
}

const SCENARIOS = [
  {
    id: 'shop',
    label: 'Shop & Price',
    roman: 'Dukaan par mol-tol aur kharidari',
    starterEn: 'Hello! Welcome to our store. What are you looking for today?',
    starterRoman: 'Salam! Hamari dukaan par khush aamdeed. Aaj aapko kya chahiye?',
    starters: [
      { english: 'Excuse me, how much is this?', roman: 'Maaf kijiye, yeh kitne ka hai?' },
      { english: 'Do you have this in a larger size?', roman: 'Kya aapke paas iska bada size hai?' },
    ],
  },
  {
    id: 'interview',
    label: 'Job Interview',
    roman: 'Naukri ke interview ki mashq',
    starterEn: 'Good morning! Please have a seat. Can you briefly introduce yourself?',
    starterRoman: 'Subah bakhair! Tashreef rakhein. Apna mukhtasar taaruf karwayein?',
    starters: [
      { english: "Hi, I'm Bilal and I have two years of experience.", roman: 'Salam, main Bilal hoon aur mujhe do saal ka tajurba hai.' },
      { english: 'Thank you for inviting me today.', roman: 'Aaj mujhe bulane ka shukriya.' },
    ],
  },
  {
    id: 'airport',
    label: 'Airport & Visa',
    roman: 'Airport check-in aur safar',
    starterEn: 'Good evening! May I see your passport and ticket please?',
    starterRoman: 'Shaam bakhair! Kya main aapka passport aur ticket dekh sakta hoon?',
    starters: [
      { english: 'Sure, here is my passport.', roman: 'Zaroor, yeh mera passport hai.' },
      { english: 'Could I have a window seat, please?', roman: 'Kya mujhe khidki wali seat mil sakti hai?' },
    ],
  },
  {
    id: 'doctor',
    label: 'Clinic Doctor',
    roman: 'Doctor ko apni takleef batana',
    starterEn: 'Hello! Tell me what brings you to the clinic today.',
    starterRoman: 'Salam! Batayein aaj aap clinic kis takleef ke liye aaye hain.',
    starters: [
      { english: 'I have had a sore throat since yesterday.', roman: 'Kal se mere gale mein dard hai.' },
      { english: 'I have mild fever and headache.', roman: 'Mujhe halka bukhar aur sar dard hai.' },
    ],
  },
  {
    id: 'client',
    label: 'Client Call',
    roman: 'Freelance ya business client baat-cheet',
    starterEn: 'Hi there! Thanks for jumping on this call. Can we finish the project by Friday?',
    starterRoman: 'Salam! Call par aane ka shukriya. Kya hum Jumma tak kaam mukammal kar sakte hain?',
    starters: [
      { english: 'Yes, I can deliver the first draft by Thursday.', roman: 'Ji haan, main Jumerat tak pehla hissa de sakta hoon.' },
      { english: 'Sure, could you please share the full details?', roman: 'Bilkul, kya aap poori tafseel bhej sakte hain?' },
    ],
  },
];

export const SpeakTab: React.FC<SpeakTabProps> = ({
  speechRate,
  onPracticeSuccess,
  onOpenFriendCall,
}) => {
  const [activeTool, setActiveTool] = useState<SpeakTool>('roleplay');

  // Shadowing state
  const [shadowIdx, setShadowIdx] = useState(0);
  const [countdown, setCountdown] = useState<number | null>(null);
  const [listening, setListening] = useState(false);
  const [spoken, setSpoken] = useState('');
  const [micErr, setMicErr] = useState('');
  const stopMicRef = useRef<(() => void) | null>(null);

  // Mouth guide state
  const [mouthId, setMouthId] = useState(MOUTH_GUIDES[0].id);

  // Roleplay state
  const [scenarioId, setScenarioId] = useState(SCENARIOS[0].id);
  const currentScenario = SCENARIOS.find((s) => s.id === scenarioId) || SCENARIOS[0];
  const [turns, setTurns] = useState<RoleplayTurn[]>([
    {
      role: 'ai',
      text: SCENARIOS[0].starterEn,
      roman: SCENARIOS[0].starterRoman,
    },
  ]);
  const [suggestedReplies, setSuggestedReplies] = useState(SCENARIOS[0].starters);
  const [chatInput, setChatInput] = useState('');
  const [chatLoading, setChatLoading] = useState(false);
  const [chatError, setChatError] = useState('');

  useEffect(() => {
    return () => {
      stopMicRef.current?.();
    };
  }, []);

  const currentDrill = SHADOWING_DRILLS[shadowIdx] || SHADOWING_DRILLS[0];
  const shadowResult = spoken.trim()
    ? compareSpokenSentence(currentDrill.english, spoken)
    : null;

  const startShadowCycle = () => {
    setSpoken('');
    setMicErr('');
    setCountdown(null);
    speakEnglish(currentDrill.english, speechRate, () => {
      let c = 3;
      setCountdown(c);
      const timer = window.setInterval(() => {
        c -= 1;
        if (c > 0) {
          setCountdown(c);
        } else {
          window.clearInterval(timer);
          setCountdown(null);
          startShadowMic();
        }
      }, 850);
    });
  };

  const startShadowMic = () => {
    if (listening) {
      stopMicRef.current?.();
      setListening(false);
      return;
    }
    setMicErr('');
    setSpoken('');
    setListening(true);
    stopMicRef.current = startEnglishSpeechCheck({
      onTranscript: (txt, isFinal) => {
        setSpoken(txt);
        if (isFinal) {
          const cmp = compareSpokenSentence(currentDrill.english, txt);
          if (cmp.accuracy >= 65) onPracticeSuccess?.(currentDrill.english);
        }
      },
      onError: (msg) => {
        setMicErr(msg);
        setListening(false);
      },
      onEnd: () => setListening(false),
    });
  };

  const switchScenario = (id: string) => {
    const next = SCENARIOS.find((s) => s.id === id) || SCENARIOS[0];
    setScenarioId(id);
    setTurns([{ role: 'ai', text: next.starterEn, roman: next.starterRoman }]);
    setSuggestedReplies(next.starters);
    setChatError('');
    speakEnglish(next.starterEn, speechRate);
  };

  const sendRoleplayMessage = async (msgText: string) => {
    const clean = msgText.trim();
    if (!clean || chatLoading) return;
    setChatInput('');
    setChatError('');

    const nextTurns: RoleplayTurn[] = [...turns, { role: 'user', text: clean }];
    setTurns(nextTurns);
    setChatLoading(true);
    try {
      const result = await safeFetchJson<{
        aiReply?: string;
        aiReplyRoman?: string;
        feedbackRoman?: string;
        tipBetterEnglish?: string;
        suggestedReplies?: Array<{ english: string; roman: string }>;
        error?: string;
      }>('/api/ai/roleplay', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          scenario: scenarioId,
          userMessage: clean,
          history: nextTurns.map((t) => ({ role: t.role, text: t.text })),
        }),
      });

      const data = result.data;
      if (result.ok && data?.aiReply) {
        setTurns((prev) => [
          ...prev,
          {
            role: 'ai',
            text: data.aiReply!,
            roman: data.aiReplyRoman,
            feedbackRoman: data.feedbackRoman,
            tipBetterEnglish: data.tipBetterEnglish,
          },
        ]);
        if (Array.isArray(data.suggestedReplies) && data.suggestedReplies.length > 0) {
          setSuggestedReplies(data.suggestedReplies);
        }
        onPracticeSuccess?.(clean);
        speakEnglish(data.aiReply, speechRate);
        return;
      }

      // Safe local practice fallback instead of crashing on HTML/<!doctype responses
      const offline = buildOfflineFriendCallReply(clean, nextTurns.length);
      setChatError(
        result.isHtmlOrUnpublished
          ? 'Live AI cloud server abhi offline/unpublished hai — neeche Local Practice Reply chal rahi hai (app Publish karke naya APK banayein).'
          : result.error || 'Offline Practice Mode active hai.'
      );
      setTurns((prev) => [
        ...prev,
        {
          role: 'ai',
          text: offline.friendReplyEnglish,
          roman: offline.friendReplyRoman,
          feedbackRoman: offline.mistakeFoundRoman,
          tipBetterEnglish: offline.hasMistake ? offline.sayThisInstead : undefined,
        },
      ]);
      setSuggestedReplies(offline.quickHints);
      onPracticeSuccess?.(clean);
      speakEnglish(offline.friendReplyEnglish, speechRate);
    } catch (err) {
      setChatError(err instanceof Error ? err.message : 'Roleplay error');
    } finally {
      setChatLoading(false);
    }
  };

  const startRoleplayMic = () => {
    if (listening) {
      stopMicRef.current?.();
      setListening(false);
      return;
    }
    setListening(true);
    let latest = '';
    stopMicRef.current = startEnglishSpeechCheck({
      onTranscript: (t, isFinal) => {
        latest = t;
        setChatInput(t);
        if (isFinal && t.trim()) {
          void sendRoleplayMessage(t.trim());
        }
      },
      onError: (msg) => {
        setChatError(msg);
        setListening(false);
      },
      onEnd: () => {
        setListening(false);
        if (latest.trim()) setChatInput(latest.trim());
      },
    });
  };

  const activeMouth = MOUTH_GUIDES.find((m) => m.id === mouthId) || MOUTH_GUIDES[0];

  return (
    <div className="space-y-4">
      {onOpenFriendCall && (
        <div className="rounded-2xl border border-[#A7F3D0] dark:border-[#065F46] bg-gradient-to-r from-[#047857] to-[#0284C7] text-white p-4 flex flex-wrap items-center justify-between gap-3 shadow-sm">
          <div className="space-y-0.5">
            <p className="text-sm sm:text-base font-bold">
              Zain · Live AI Best Friend Voice Call (Mistake Corrector)
            </p>
            <p className="text-xs text-white/90">
              Real dost ki tarah call par baat karein — kahan ho, kaise ho, aaj ka plan — aur har galti foran theek karwayein!
            </p>
          </div>
          <button
            type="button"
            onClick={onOpenFriendCall}
            className="min-h-[42px] px-4 py-2 rounded-xl bg-white text-[#047857] hover:bg-[#ECFDF5] text-xs sm:text-sm font-bold inline-flex items-center gap-2 cursor-pointer shrink-0 shadow-xs"
          >
            <PhoneCall className="w-4 h-4" />
            <span>Call Milayein</span>
          </button>
        </div>
      )}

      {/* Sub-navigation tabs */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
        {[
          { id: 'shadow' as const, label: 'Shadowing Lab', sub: 'Suno -> Bolo', icon: Mic, color: 'from-[#0284C7] to-[#0EA5E9]' },
          { id: 'roleplay' as const, label: 'Live Call Roleplay', sub: 'Asli Guftagu', icon: PhoneCall, color: 'from-[#059669] to-[#10B981]' },
          { id: 'mouth' as const, label: 'Mouth & Tongue', sub: 'Th, V/W, R Guide', icon: Sparkles, color: 'from-[#7C3AED] to-[#A855F7]' },
          { id: 'mistakes' as const, label: 'Desi Mistakes Fix', sub: 'Purani Galtiyan', icon: ShieldAlert, color: 'from-[#E11D48] to-[#F43F5E]' },
        ].map((item) => {
          const Icon = item.icon;
          const active = activeTool === item.id;
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => setActiveTool(item.id)}
              className={`min-h-[54px] p-2.5 rounded-xl border text-left transition-all cursor-pointer ${
                active
                  ? `bg-gradient-to-br ${item.color} text-white border-transparent shadow-md`
                  : 'bg-white dark:bg-[#1E293B] border-[#CBD5E1] dark:border-[#334155] text-[#0F172A] dark:text-[#F8FAFC] hover:border-[#0284C7]'
              }`}
            >
              <div className="flex items-center gap-2">
                <Icon className="w-4 h-4 shrink-0" />
                <span className="text-xs font-bold leading-tight">{item.label}</span>
              </div>
              <p className={`text-[11px] mt-0.5 ${active ? 'text-white/90' : 'text-[#64748B] dark:text-[#94A3B8]'}`}>
                {item.sub}
              </p>
            </button>
          );
        })}
      </div>

      {/* 1. Shadowing Mode */}
      {activeTool === 'shadow' && (
        <div className="rounded-2xl border border-[#BAE6FD] dark:border-[#1E3A8A] bg-gradient-to-br from-[#F0F9FF] via-[#FFFCF5] to-[#ECFDF5] dark:from-[#0F172A] dark:to-[#132030] p-4 sm:p-5 space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div>
              <h3 className="font-book text-lg font-bold text-[#0F172A] dark:text-white">
                Shadowing Practice — Sun Kar Saath Bolein
              </h3>
              <p className="text-xs text-[#475569] dark:text-[#94A3B8]">
                Pehle awaz sunein, phir 3 second mein bilkul usi lehje mein dohrayein.
              </p>
            </div>
            <span className="text-xs font-semibold px-2.5 py-1 rounded-lg bg-[#0284C7]/15 text-[#0369A1] dark:text-[#38BDF8]">
              {shadowIdx + 1} / {SHADOWING_DRILLS.length} · {currentDrill.level}
            </span>
          </div>

          <div className="rounded-xl bg-white dark:bg-[#151923] border border-[#CBD5E1] dark:border-[#334155] p-4 space-y-3">
            <p className="font-book text-xl sm:text-2xl font-bold text-[#0F172A] dark:text-white leading-snug">
              {currentDrill.english}
            </p>
            <p className="text-sm font-medium text-[#0284C7] dark:text-[#38BDF8]">
              Lehja Guide: {currentDrill.chunkGuide}
            </p>
            <p className="text-sm text-[#334155] dark:text-[#CBD5E1]">
              {currentDrill.roman}
            </p>
            <p className="text-xs text-[#047857] dark:text-[#34D399] bg-[#ECFDF5] dark:bg-[#064E3B]/40 rounded-lg px-3 py-2">
              Tip: {currentDrill.tipRoman}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2.5">
            <button
              type="button"
              onClick={startShadowCycle}
              className="min-h-[46px] px-5 py-2.5 rounded-xl bg-[#0284C7] hover:bg-[#0369A1] text-white text-sm font-bold inline-flex items-center gap-2 cursor-pointer shadow-sm"
            >
              <Volume2 className="w-4 h-4" />
              <span>Sunain + 3s Echo Start</span>
            </button>

            <button
              type="button"
              onClick={startShadowMic}
              className={`min-h-[46px] px-4 py-2.5 rounded-xl text-sm font-bold inline-flex items-center gap-2 cursor-pointer border ${
                listening
                  ? 'bg-[#E11D48] text-white border-[#E11D48] animate-pulse'
                  : 'bg-white dark:bg-[#1E293B] border-[#10B981] text-[#047857] dark:text-[#34D399]'
              }`}
            >
              {listening ? <MicOff className="w-4 h-4" /> : <Mic className="w-4 h-4" />}
              <span>{listening ? 'Stop Mic' : 'Direct Mic Check'}</span>
            </button>

            <div className="ml-auto flex items-center gap-2">
              <button
                type="button"
                onClick={() => {
                  setSpoken('');
                  setShadowIdx((i) => (i - 1 + SHADOWING_DRILLS.length) % SHADOWING_DRILLS.length);
                }}
                className="min-h-[42px] px-3 rounded-lg border border-[#CBD5E1] dark:border-[#334155] bg-white dark:bg-[#1E293B] text-xs font-semibold cursor-pointer"
              >
                Pichla
              </button>
              <button
                type="button"
                onClick={() => {
                  setSpoken('');
                  setShadowIdx((i) => (i + 1) % SHADOWING_DRILLS.length);
                }}
                className="min-h-[42px] px-3 rounded-lg bg-[#059669] text-white text-xs font-semibold cursor-pointer"
              >
                Agla Jumla
              </button>
            </div>
          </div>

          {countdown !== null && (
            <div className="rounded-xl bg-[#FEF3C7] dark:bg-[#451A03]/60 border border-[#F59E0B] p-3 text-center text-sm font-bold text-[#92400E] dark:text-[#FCD34D]">
              Taiyaar ho jayein... {countdown} second mein mic on hoga!
            </div>
          )}

          {micErr && (
            <p className="text-xs font-medium text-[#DC2626] dark:text-[#FB7185]">{micErr}</p>
          )}

          {shadowResult && (
            <div className="rounded-xl bg-white dark:bg-[#151923] border border-[#10B981]/50 p-3.5 space-y-2">
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold text-[#0F172A] dark:text-white">
                  Aapne bola: &quot;{spoken}&quot;
                </span>
                <span className="text-sm font-bold tabular-nums text-[#059669] dark:text-[#34D399]">
                  {shadowResult.accuracy}% Match
                </span>
              </div>
              <div className="flex flex-wrap gap-1.5">
                {shadowResult.wordMatches.map((w, idx) => (
                  <span
                    key={`${w.targetWord}-${idx}`}
                    className={`px-2 py-0.5 rounded text-xs font-semibold ${
                      w.matched
                        ? 'bg-[#DCFCE7] text-[#166534] dark:bg-[#064E3B] dark:text-[#6EE7B7]'
                        : 'bg-[#FEE2E2] text-[#991B1B] dark:bg-[#4C1D24] dark:text-[#FCA5A5]'
                    }`}
                  >
                    {w.targetWord}
                  </span>
                ))}
              </div>
              <p className="text-xs text-[#475569] dark:text-[#CBD5E1]">{shadowResult.feedbackRoman}</p>
            </div>
          )}
        </div>
      )}

      {/* 2. Live Call / Conversation Roleplay Simulator */}
      {activeTool === 'roleplay' && (
        <div className="rounded-2xl border border-[#A7F3D0] dark:border-[#065F46] bg-gradient-to-br from-[#ECFDF5] via-[#FFFCF5] to-[#F0F9FF] dark:from-[#0F172A] dark:to-[#0C241E] p-4 sm:p-5 space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div>
              <h3 className="font-book text-lg font-bold text-[#0F172A] dark:text-white">
                Live Situation Call &amp; Chat Simulator
              </h3>
              <p className="text-xs text-[#475569] dark:text-[#94A3B8]">
                {currentScenario.roman} — Bol kar ya type karke asli conversation karein!
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2 overflow-x-auto no-scrollbar pb-1">
            {SCENARIOS.map((sc) => (
              <button
                key={sc.id}
                type="button"
                onClick={() => switchScenario(sc.id)}
                className={`min-h-[38px] px-3 py-1.5 rounded-lg text-xs font-bold whitespace-nowrap shrink-0 cursor-pointer border ${
                  sc.id === scenarioId
                    ? 'bg-[#059669] text-white border-[#059669]'
                    : 'bg-white dark:bg-[#1E293B] text-[#0F172A] dark:text-[#E2E8F0] border-[#CBD5E1] dark:border-[#334155]'
                }`}
              >
                {sc.label}
              </button>
            ))}
          </div>

          <div className="max-h-64 overflow-y-auto book-scroll space-y-2.5 pr-1">
            {turns.map((t, idx) => (
              <div
                key={idx}
                className={`rounded-xl p-3 text-sm space-y-1 ${
                  t.role === 'ai'
                    ? 'bg-white dark:bg-[#151923] border border-[#CBD5E1] dark:border-[#334155]'
                    : 'bg-[#0284C7] text-white ml-6'
                }`}
              >
                <div className="flex items-start justify-between gap-2">
                  <p className="font-semibold leading-snug">{t.text}</p>
                  <button
                    type="button"
                    onClick={() => speakEnglish(t.text, speechRate)}
                    aria-label="Listen"
                    className={`p-1.5 rounded-lg shrink-0 cursor-pointer ${
                      t.role === 'ai'
                        ? 'bg-[#EFF6FF] dark:bg-[#1E293B] text-[#0284C7]'
                        : 'bg-white/20 text-white'
                    }`}
                  >
                    <Volume2 className="w-3.5 h-3.5" />
                  </button>
                </div>
                {t.roman && (
                  <p className="text-xs text-[#475569] dark:text-[#94A3B8]">{t.roman}</p>
                )}
                {t.feedbackRoman && (
                  <p className="text-[11px] text-[#047857] dark:text-[#34D399] pt-1 border-t border-[#E2E8F0] dark:border-[#1E293B]">
                    Coach: {t.feedbackRoman}
                    {t.tipBetterEnglish ? ` · Behtar jumla: "${t.tipBetterEnglish}"` : ''}
                  </p>
                )}
              </div>
            ))}
            {chatLoading && (
              <div className="flex items-center gap-2 text-xs text-[#059669] p-2">
                <Loader2 className="w-4 h-4 animate-spin" />
                <span>Jawab aa raha hai...</span>
              </div>
            )}
          </div>

          {/* Ready tap-to-speak replies */}
          <div className="space-y-1.5">
            <p className="text-[11px] font-semibold text-[#475569] dark:text-[#94A3B8]">
              Madad chahiye? Neeche kisi ready jawab par tap karein:
            </p>
            <div className="flex flex-wrap gap-2">
              {suggestedReplies.map((sr, idx) => (
                <button
                  key={idx}
                  type="button"
                  onClick={() => void sendRoleplayMessage(sr.english)}
                  className="text-left rounded-lg border border-[#A7F3D0] dark:border-[#065F46] bg-white dark:bg-[#1E293B] px-3 py-1.5 text-xs hover:border-[#059669] cursor-pointer"
                >
                  <span className="font-bold text-[#0F172A] dark:text-white block">{sr.english}</span>
                  <span className="text-[11px] text-[#64748B] dark:text-[#94A3B8]">{sr.roman}</span>
                </button>
              ))}
            </div>
          </div>

          {chatError && <p className="text-xs text-[#DC2626]">{chatError}</p>}

          <form
            onSubmit={(e) => {
              e.preventDefault();
              void sendRoleplayMessage(chatInput);
            }}
            className="flex items-center gap-2"
          >
            <button
              type="button"
              onClick={startRoleplayMic}
              aria-label="Speak reply"
              className={`min-h-[44px] min-w-[44px] rounded-xl inline-flex items-center justify-center cursor-pointer shrink-0 ${
                listening
                  ? 'bg-[#E11D48] text-white animate-pulse'
                  : 'bg-white dark:bg-[#1E293B] border border-[#059669] text-[#059669]'
              }`}
            >
              {listening ? <MicOff className="w-4 h-4" /> : <Mic className="w-4 h-4" />}
            </button>
            <input
              type="text"
              value={chatInput}
              onChange={(e) => setChatInput(e.target.value)}
              placeholder="Apna jawab English ya Roman Urdu mein likhein..."
              className="flex-1 min-h-[44px] px-3 rounded-xl border border-[#CBD5E1] dark:border-[#334155] bg-white dark:bg-[#0F172A] text-sm focus:outline-none focus:border-[#059669]"
            />
            <button
              type="submit"
              disabled={chatLoading || !chatInput.trim()}
              className="min-h-[44px] px-4 rounded-xl bg-[#059669] hover:bg-[#047857] disabled:opacity-50 text-white text-sm font-bold inline-flex items-center gap-1.5 cursor-pointer"
            >
              <Send className="w-4 h-4" />
              <span>Bolo</span>
            </button>
          </form>
        </div>
      )}

      {/* 3. Mouth & Tongue Visual Pronunciation Guide */}
      {activeTool === 'mouth' && (
        <div className="rounded-2xl border border-[#DDD6FE] dark:border-[#4C1D95] bg-gradient-to-br from-[#F5F3FF] via-[#FFFCF5] to-[#EFF6FF] dark:from-[#0F172A] dark:to-[#1E1B4B]/50 p-4 sm:p-5 space-y-4">
          <div>
            <h3 className="font-book text-lg font-bold text-[#0F172A] dark:text-white">
              Mouth &amp; Tongue Visual Pronunciation Guide
            </h3>
            <p className="text-xs text-[#475569] dark:text-[#94A3B8]">
              Mushkil aawazein (TH, V vs W, P vs F, Soft R, Z) zubaan aur honthon ki sahi jagah se seekhein.
            </p>
          </div>

          <div className="flex items-center gap-2 overflow-x-auto no-scrollbar">
            {MOUTH_GUIDES.map((g) => (
              <button
                key={g.id}
                type="button"
                onClick={() => setMouthId(g.id)}
                className={`min-h-[40px] px-3.5 py-1.5 rounded-xl text-xs font-bold whitespace-nowrap shrink-0 cursor-pointer border ${
                  g.id === mouthId
                    ? 'bg-[#7C3AED] text-white border-[#7C3AED]'
                    : 'bg-white dark:bg-[#1E293B] border-[#CBD5E1] dark:border-[#334155]'
                }`}
              >
                {g.soundLabel}
              </button>
            ))}
          </div>

          <div className="rounded-xl bg-white dark:bg-[#151923] border border-[#DDD6FE] dark:border-[#4C1D95] p-4 space-y-3">
            <div className="flex items-start justify-between gap-3">
              <div>
                <h4 className="text-base font-bold text-[#6D28D9] dark:text-[#C4B5FD]">
                  {activeMouth.titleRoman}
                </h4>
                <p className="text-xs text-[#475569] dark:text-[#94A3B8] mt-1">
                  {activeMouth.rightMethodRoman}
                </p>
              </div>
              <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-[#7C3AED] to-[#0EA5E9] text-white flex items-center justify-center font-book text-xl font-bold shrink-0 shadow-md">
                {activeMouth.soundLabel}
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 text-xs">
              <div className="rounded-lg bg-[#ECFDF5] dark:bg-[#064E3B]/40 p-3 space-y-1">
                <p className="font-bold text-[#047857] dark:text-[#34D399]">Zubaan aur Honth:</p>
                <p className="text-[#0F172A] dark:text-[#E2E8F0]">{activeMouth.tonguePos}</p>
              </div>
              <div className="rounded-lg bg-[#FEF2F2] dark:bg-[#4C1D24]/40 p-3 space-y-1">
                <p className="font-bold text-[#DC2626] dark:text-[#FB7185]">Aam Galti (Avoid):</p>
                <p className="text-[#0F172A] dark:text-[#E2E8F0]">{activeMouth.wrongHabit}</p>
              </div>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 pt-1">
              {activeMouth.words.map((w) => (
                <button
                  key={w.word}
                  type="button"
                  onClick={() => speakEnglish(w.word, speechRate)}
                  className="p-2.5 rounded-xl border border-[#CBD5E1] dark:border-[#334155] bg-[#F8FAFC] dark:bg-[#1E293B] hover:border-[#7C3AED] text-left cursor-pointer"
                >
                  <div className="flex items-center justify-between">
                    <span className="font-bold text-sm text-[#0F172A] dark:text-white">{w.word}</span>
                    <Volume2 className="w-3.5 h-3.5 text-[#7C3AED]" />
                  </div>
                  <p className="text-[11px] font-medium text-[#7C3AED] dark:text-[#C4B5FD]">{w.spoken}</p>
                  <p className="text-[11px] text-[#64748B] dark:text-[#94A3B8]">{w.meaning}</p>
                </button>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* 4. Desi Mistakes Corrector */}
      {activeTool === 'mistakes' && (
        <div className="rounded-2xl border border-[#FECDD3] dark:border-[#881337] bg-gradient-to-br from-[#FFF1F2] via-[#FFFCF5] to-[#FFFBEB] dark:from-[#0F172A] dark:to-[#2C0F19] p-4 sm:p-5 space-y-3">
          <div>
            <h3 className="font-book text-lg font-bold text-[#0F172A] dark:text-white">
              Desi Mistakes Corrector — Aam Galtiyan Aur Natural English
            </h3>
            <p className="text-xs text-[#475569] dark:text-[#94A3B8]">
              Har lafz par tap karke sunein ki modern native English mein sahi baat kaise bolte hain.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-3 max-h-[420px] overflow-y-auto book-scroll pr-1">
            {DESI_MISTAKES.map((item) => (
              <div
                key={item.id}
                className="rounded-xl bg-white dark:bg-[#151923] border border-[#E2E8F0] dark:border-[#334155] p-3.5 space-y-2"
              >
                <span className="text-[11px] font-bold text-[#E11D48] dark:text-[#FB7185]">
                  {item.category}
                </span>
                <div className="rounded-lg bg-[#FEF2F2] dark:bg-[#4C1D24]/40 px-3 py-1.5 text-xs">
                  <span className="font-bold text-[#DC2626] dark:text-[#FCA5A5] line-through">
                    {item.wrongEnglish}
                  </span>
                  <p className="text-[11px] text-[#7F1D1D] dark:text-[#FECACA] mt-0.5">
                    {item.whyWrongRoman}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => speakEnglish(item.naturalEnglish, speechRate)}
                  className="w-full text-left rounded-lg bg-[#ECFDF5] dark:bg-[#064E3B]/40 hover:bg-[#D1FAE5] px-3 py-2 flex items-center justify-between gap-2 cursor-pointer"
                >
                  <div>
                    <p className="text-sm font-bold text-[#065F46] dark:text-[#6EE7B7] inline-flex items-center gap-1.5">
                      <CheckCircle2 className="w-3.5 h-3.5 shrink-0" />
                      <span>{item.naturalEnglish}</span>
                    </p>
                    <p className="text-xs text-[#047857] dark:text-[#A7F3D0]">{item.romanMeaning}</p>
                  </div>
                  <Volume2 className="w-4 h-4 text-[#059669] shrink-0" />
                </button>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};
