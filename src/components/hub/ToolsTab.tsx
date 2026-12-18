import React, { useMemo, useRef, useState } from 'react';
import {
  ArrowLeftRight,
  Calculator,
  Camera,
  Loader2,
  Mail,
  Maximize2,
  Mic,
  MicOff,
  ShieldPlus,
  Sparkles,
  Upload,
  Volume2,
  X,
} from 'lucide-react';
import { generate12Tenses, SOS_CATEGORIES } from '../../data/speakUpHubData';
import { safeFetchJson } from '../../lib/apiBase';
import { speakEnglish, startEnglishSpeechCheck } from '../../lib/speechEngine';

interface ToolsTabProps {
  speechRate: 0.75 | 1;
}

type SmartTool = 'sos' | 'translator' | 'reply' | 'scanner' | 'tenses';

export const ToolsTab: React.FC<ToolsTabProps> = ({ speechRate }) => {
  const [activeTool, setActiveTool] = useState<SmartTool>('sos');

  // SOS fullscreen card
  const [sosActiveId, setSosActiveId] = useState(SOS_CATEGORIES[0].id);
  const [fullscreenCard, setFullscreenCard] = useState<{
    english: string;
    roman: string;
    spoken: string;
  } | null>(null);

  // Two-way voice translator
  const [transInput, setTransInput] = useState('');
  const [transLoading, setTransLoading] = useState(false);
  const [transResult, setTransResult] = useState<{
    englishText: string;
    romanText: string;
    spokenGuide: string;
    naturalTipRoman: string;
  } | null>(null);
  const [transListening, setTransListening] = useState(false);
  const stopTransMicRef = useRef<(() => void) | null>(null);

  // WhatsApp / Email Reply Helper
  const [replyInput, setReplyInput] = useState('');
  const [replyLoading, setReplyLoading] = useState(false);
  const [replyResult, setReplyResult] = useState<{
    summaryRoman: string;
    replies: Array<{ tone: string; english: string; roman: string; pronunciation: string }>;
  } | null>(null);

  // Photo / Menu Scanner
  const [scanPreview, setScanPreview] = useState<string>('');
  const [scanFocus, setScanFocus] = useState('');
  const [scanLoading, setScanLoading] = useState(false);
  const [scanError, setScanError] = useState('');
  const [scanResult, setScanResult] = useState<{
    extractedText: string;
    mainMeaningRoman: string;
    summaryRoman: string;
    keyWords: Array<{ english: string; spokenAs: string; meaningRoman: string }>;
    usefulPhraseEnglish: string;
    usefulPhraseRoman: string;
  } | null>(null);

  // 12-Tense Generator
  const [tenseVerb, setTenseVerb] = useState('speak');
  const [tenseSubject, setTenseSubject] = useState<'I' | 'We' | 'You' | 'He' | 'She' | 'They'>('I');
  const tenseRows = useMemo(() => generate12Tenses(tenseVerb, tenseSubject), [tenseVerb, tenseSubject]);

  const currentSos = SOS_CATEGORIES.find((c) => c.id === sosActiveId) || SOS_CATEGORIES[0];

  const runTranslator = async (textOverride?: string) => {
    const query = (textOverride ?? transInput).trim();
    if (!query || transLoading) return;
    setTransLoading(true);
    try {
      const result = await safeFetchJson<{
        englishText?: string;
        romanText?: string;
        spokenGuide?: string;
        naturalTipRoman?: string;
        error?: string;
      }>('/api/ai/assistant', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ mode: 'two-way', input: query }),
      });
      if (result.ok && result.data?.englishText) {
        setTransResult({
          englishText: result.data.englishText,
          romanText: result.data.romanText || query,
          spokenGuide: result.data.spokenGuide || '',
          naturalTipRoman: result.data.naturalTipRoman || '',
        });
        speakEnglish(result.data.englishText, speechRate);
      } else {
        setTransResult({
          englishText: query,
          romanText: result.error || 'Online server abhi available nahi hai.',
          spokenGuide: 'Audio sun kar check karein',
          naturalTipRoman: 'App Publish karne ke baad AI translation live kaam karegi.',
        });
      }
    } finally {
      setTransLoading(false);
    }
  };

  const toggleTranslatorMic = () => {
    if (transListening) {
      stopTransMicRef.current?.();
      setTransListening(false);
      return;
    }
    setTransListening(true);
    stopTransMicRef.current = startEnglishSpeechCheck({
      onTranscript: (t, isFinal) => {
        setTransInput(t);
        if (isFinal && t.trim()) void runTranslator(t.trim());
      },
      onError: () => setTransListening(false),
      onEnd: () => setTransListening(false),
    });
  };

  const runReplyHelper = async () => {
    const clean = replyInput.trim();
    if (!clean || replyLoading) return;
    setReplyLoading(true);
    try {
      const result = await safeFetchJson<{
        summaryRoman?: string;
        replies?: Array<{ tone: string; english: string; roman: string; pronunciation: string }>;
        error?: string;
      }>('/api/ai/assistant', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ mode: 'reply-helper', input: clean }),
      });
      if (result.ok && Array.isArray(result.data?.replies)) {
        setReplyResult({
          summaryRoman: result.data.summaryRoman || '',
          replies: result.data.replies,
        });
      } else {
        setReplyResult({
          summaryRoman: result.error || 'Online AI abhi unavailable hai — ready templates dekhein:',
          replies: [
            {
              tone: 'Polite',
              english: 'Thank you for your message! I will check and reply shortly.',
              roman: 'Aapke message ka shukriya! Main check karke jaldi jawab doonga.',
              pronunciation: 'thank yoo for yor mes-ij',
            },
            {
              tone: 'Friendly',
              english: 'Got it, thanks! Sounds good to me.',
              roman: 'Samajh gaya, shukriya! Bilkul theek lagta hai.',
              pronunciation: 'got it thanks soundz gud',
            },
          ],
        });
      }
    } finally {
      setReplyLoading(false);
    }
  };

  const handlePhotoUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setScanError('');
    setScanResult(null);

    const reader = new FileReader();
    reader.onload = () => {
      const img = new Image();
      img.onload = () => {
        // Resize smoothly to keep upload under 1.2MB
        const maxSide = 1280;
        const scale = Math.min(1, maxSide / Math.max(img.width, img.height));
        const canvas = document.createElement('canvas');
        canvas.width = Math.round(img.width * scale);
        canvas.height = Math.round(img.height * scale);
        const ctx = canvas.getContext('2d');
        ctx?.drawImage(img, 0, 0, canvas.width, canvas.height);
        const compressed = canvas.toDataURL('image/jpeg', 0.85);
        setScanPreview(compressed);
        void analyzePhoto(compressed);
      };
      img.src = String(reader.result || '');
    };
    reader.readAsDataURL(file);
  };

  const analyzePhoto = async (dataUrl: string) => {
    setScanLoading(true);
    setScanError('');
    try {
      const result = await safeFetchJson<{
        extractedText: string;
        mainMeaningRoman: string;
        summaryRoman: string;
        keyWords: Array<{ english: string; spokenAs: string; meaningRoman: string }>;
        usefulPhraseEnglish: string;
        usefulPhraseRoman: string;
        error?: string;
      }>('/api/ai/scan-image', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ imageDataUrl: dataUrl, focusQuestion: scanFocus }),
      });
      if (!result.ok || !result.data) {
        throw new Error(result.error || 'Photo scan fail ho gaya.');
      }
      setScanResult(result.data);
    } catch (err) {
      setScanError(err instanceof Error ? err.message : 'Scan nahi ho saka.');
    } finally {
      setScanLoading(false);
    }
  };

  return (
    <div className="space-y-4">
      {/* Sub-navigation */}
      <div className="grid grid-cols-2 sm:grid-cols-5 gap-2">
        {[
          { id: 'sos' as const, label: 'SOS Emergency', sub: 'Foran Dikhao/Suno', icon: ShieldPlus, color: 'from-[#E11D48] to-[#F43F5E]' },
          { id: 'translator' as const, label: 'Voice Translator', sub: '2-Way Urdu/Eng', icon: ArrowLeftRight, color: 'from-[#0284C7] to-[#0EA5E9]' },
          { id: 'reply' as const, label: 'Reply Helper', sub: 'WhatsApp & Email', icon: Mail, color: 'from-[#059669] to-[#10B981]' },
          { id: 'scanner' as const, label: 'Photo Scanner', sub: 'Menu/Dawai Camera', icon: Camera, color: 'from-[#D97706] to-[#F59E0B]' },
          { id: 'tenses' as const, label: '12-Tense Maker', sub: 'Verb Calculator', icon: Calculator, color: 'from-[#7C3AED] to-[#A855F7]' },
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
                  : 'bg-white dark:bg-[#1E293B] border-[#CBD5E1] dark:border-[#334155] text-[#0F172A] dark:text-[#F8FAFC]'
              }`}
            >
              <div className="flex items-center gap-1.5">
                <Icon className="w-4 h-4 shrink-0" />
                <span className="text-xs font-bold leading-tight">{item.label}</span>
              </div>
              <p className={`text-[10.5px] mt-0.5 ${active ? 'text-white/90' : 'text-[#64748B] dark:text-[#94A3B8]'}`}>
                {item.sub}
              </p>
            </button>
          );
        })}
      </div>

      {/* 1. SOS Emergency Cards */}
      {activeTool === 'sos' && (
        <div className="rounded-2xl border border-[#FECDD3] dark:border-[#881337] bg-gradient-to-br from-[#FFF1F2] via-[#FFFCF5] to-[#F0F9FF] dark:from-[#0F172A] dark:to-[#2C0F19] p-4 sm:p-5 space-y-4">
          <div>
            <h3 className="font-book text-lg font-bold text-[#0F172A] dark:text-white">
              Situation SOS Emergency Cards (1-Tap Awaz + Badi Screen)
            </h3>
            <p className="text-xs text-[#475569] dark:text-[#94A3B8]">
              Hospital, Airport, Police ya Bank mein kisi bhi card par tap karke seedha sunayein ya screen dikhayein!
            </p>
          </div>

          <div className="flex items-center gap-2 overflow-x-auto no-scrollbar pb-1">
            {SOS_CATEGORIES.map((cat) => (
              <button
                key={cat.id}
                type="button"
                onClick={() => setSosActiveId(cat.id)}
                className={`min-h-[38px] px-3 py-1.5 rounded-lg text-xs font-bold whitespace-nowrap shrink-0 cursor-pointer border ${
                  cat.id === sosActiveId
                    ? 'text-white border-transparent shadow-sm'
                    : 'bg-white dark:bg-[#1E293B] text-[#0F172A] dark:text-[#E2E8F0] border-[#CBD5E1] dark:border-[#334155]'
                }`}
                style={cat.id === sosActiveId ? { backgroundColor: cat.accent } : undefined}
              >
                {cat.title}
              </button>
            ))}
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {currentSos.phrases.map((ph, idx) => (
              <div
                key={idx}
                className="rounded-xl bg-white dark:bg-[#151923] border border-[#CBD5E1] dark:border-[#334155] p-3.5 space-y-2 shadow-xs"
              >
                <p className="font-book text-base font-bold text-[#0F172A] dark:text-white">{ph.english}</p>
                <p className="text-xs font-semibold text-[#0284C7] dark:text-[#38BDF8]">{ph.spoken}</p>
                <p className="text-xs text-[#475569] dark:text-[#94A3B8]">{ph.roman}</p>
                <div className="flex items-center gap-2 pt-1">
                  <button
                    type="button"
                    onClick={() => speakEnglish(ph.english, speechRate)}
                    className="flex-1 min-h-[38px] rounded-lg bg-[#0284C7] hover:bg-[#0369A1] text-white text-xs font-bold inline-flex items-center justify-center gap-1.5 cursor-pointer"
                  >
                    <Volume2 className="w-3.5 h-3.5" />
                    <span>Play Audio</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      setFullscreenCard(ph);
                      speakEnglish(ph.english, speechRate);
                    }}
                    className="min-h-[38px] px-3 rounded-lg border border-[#CBD5E1] dark:border-[#334155] text-xs font-bold inline-flex items-center gap-1 cursor-pointer hover:bg-[#F1F5F9] dark:hover:bg-[#1E293B]"
                  >
                    <Maximize2 className="w-3.5 h-3.5" />
                    <span>Show Big</span>
                  </button>
                </div>
              </div>
            ))}
          </div>

          {fullscreenCard && (
            <div className="fixed inset-0 z-50 bg-[#0F172A]/95 text-white flex flex-col items-center justify-center p-6 text-center space-y-5">
              <button
                type="button"
                onClick={() => setFullscreenCard(null)}
                className="absolute top-4 right-4 min-h-[44px] min-w-[44px] rounded-xl bg-white/15 inline-flex items-center justify-center cursor-pointer"
              >
                <X className="w-6 h-6" />
              </button>
              <p className="text-xs font-bold tracking-wider uppercase text-[#FBBF24]">
                SpeakUp SOS Show Card
              </p>
              <p className="font-book text-3xl sm:text-5xl font-bold max-w-2xl leading-tight">
                {fullscreenCard.english}
              </p>
              <p className="text-base sm:text-xl text-[#93C5FD]">{fullscreenCard.roman}</p>
              <button
                type="button"
                onClick={() => speakEnglish(fullscreenCard.english, speechRate)}
                className="min-h-[52px] px-8 py-3 rounded-2xl bg-[#10B981] text-[#0F172A] text-base font-bold inline-flex items-center gap-2 cursor-pointer"
              >
                <Volume2 className="w-5 h-5" />
                <span>Dobara Sunayein</span>
              </button>
            </div>
          )}
        </div>
      )}

      {/* 2. Two-Way Live Voice Translator */}
      {activeTool === 'translator' && (
        <div className="rounded-2xl border border-[#BAE6FD] dark:border-[#1E3A8A] bg-gradient-to-br from-[#F0F9FF] via-[#FFFCF5] to-[#ECFDF5] dark:from-[#0F172A] dark:to-[#132030] p-4 sm:p-5 space-y-4">
          <div>
            <h3 className="font-book text-lg font-bold text-[#0F172A] dark:text-white">
              Two-Way Voice &amp; Text Interpreter (Urdu &lt;-&gt; English)
            </h3>
            <p className="text-xs text-[#475569] dark:text-[#94A3B8]">
              Roman Urdu, Urdu ya English mein kuch bhi bolein/likhein — foran natural English aur awaz milegi!
            </p>
          </div>

          <div className="flex flex-wrap gap-2">
            <button
              type="button"
              onClick={toggleTranslatorMic}
              className={`min-h-[46px] px-4 rounded-xl text-xs font-bold inline-flex items-center gap-2 cursor-pointer ${
                transListening
                  ? 'bg-[#E11D48] text-white animate-pulse'
                  : 'bg-[#0284C7] text-white'
              }`}
            >
              {transListening ? <MicOff className="w-4 h-4" /> : <Mic className="w-4 h-4" />}
              <span>{transListening ? 'Sun Raha Hai...' : 'Speak with Mic'}</span>
            </button>
            <input
              type="text"
              value={transInput}
              onChange={(e) => setTransInput(e.target.value)}
              placeholder="e.g. Mujhe kal subah bank jana hai OR How can I help you?"
              className="flex-1 min-w-[220px] min-h-[46px] px-3.5 rounded-xl border border-[#CBD5E1] dark:border-[#334155] bg-white dark:bg-[#0F172A] text-sm"
            />
            <button
              type="button"
              onClick={() => void runTranslator()}
              disabled={transLoading || !transInput.trim()}
              className="min-h-[46px] px-5 rounded-xl bg-[#059669] hover:bg-[#047857] disabled:opacity-50 text-white text-sm font-bold inline-flex items-center gap-2 cursor-pointer"
            >
              {transLoading ? <Loader2 className="w-4 h-4 animate-spin" /> : <Sparkles className="w-4 h-4" />}
              <span>Translate &amp; Speak</span>
            </button>
          </div>

          {transResult && (
            <div className="rounded-xl bg-white dark:bg-[#151923] border border-[#BAE6FD] dark:border-[#1E3A8A] p-4 space-y-2.5">
              <div className="flex items-start justify-between gap-2">
                <div>
                  <p className="text-[11px] font-bold text-[#0284C7] uppercase">Natural English</p>
                  <p className="font-book text-xl font-bold text-[#0F172A] dark:text-white">{transResult.englishText}</p>
                </div>
                <button
                  type="button"
                  onClick={() => speakEnglish(transResult.englishText, speechRate)}
                  className="min-h-[40px] px-3 rounded-lg bg-[#0284C7] text-white text-xs font-bold inline-flex items-center gap-1.5 cursor-pointer shrink-0"
                >
                  <Volume2 className="w-4 h-4" />
                  <span>Sunain</span>
                </button>
              </div>
              <p className="text-sm font-medium text-[#047857] dark:text-[#34D399]">
                Lehja: {transResult.spokenGuide}
              </p>
              <p className="text-sm text-[#334155] dark:text-[#CBD5E1]">
                Roman Urdu: {transResult.romanText}
              </p>
              <p className="text-xs text-[#64748B] dark:text-[#94A3B8] pt-1 border-t border-[#E2E8F0] dark:border-[#1E293B]">
                Tip: {transResult.naturalTipRoman}
              </p>
            </div>
          )}
        </div>
      )}

      {/* 3. WhatsApp & Email Smart Reply Helper */}
      {activeTool === 'reply' && (
        <div className="rounded-2xl border border-[#A7F3D0] dark:border-[#065F46] bg-gradient-to-br from-[#ECFDF5] via-[#FFFCF5] to-[#F0F9FF] dark:from-[#0F172A] dark:to-[#0C241E] p-4 sm:p-5 space-y-4">
          <div>
            <h3 className="font-book text-lg font-bold text-[#0F172A] dark:text-white">
              WhatsApp, SMS &amp; Email Smart Reply Helper
            </h3>
            <p className="text-xs text-[#475569] dark:text-[#94A3B8]">
              Kisi ka mushkil English message paste karein ya apna khayal Roman Urdu mein likhein — 3 behtareen jawab milenge!
            </p>
          </div>

          <textarea
            rows={3}
            value={replyInput}
            onChange={(e) => setReplyInput(e.target.value)}
            placeholder='e.g. "Hi, could you share the updated invoice by 5 PM today?" ya "Boss se adab se kehna hai ke kal kaam bhej doonga"'
            className="w-full p-3.5 rounded-xl border border-[#CBD5E1] dark:border-[#334155] bg-white dark:bg-[#0F172A] text-sm"
          />

          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={() => void runReplyHelper()}
              disabled={replyLoading || !replyInput.trim()}
              className="min-h-[44px] px-5 rounded-xl bg-[#059669] hover:bg-[#047857] disabled:opacity-50 text-white text-sm font-bold inline-flex items-center gap-2 cursor-pointer"
            >
              {replyLoading ? <Loader2 className="w-4 h-4 animate-spin" /> : <Mail className="w-4 h-4" />}
              <span>3 Ready Replies Banayein</span>
            </button>
            <button
              type="button"
              onClick={() => setReplyInput('Hi, could you please send me the final file and price quote today?')}
              className="min-h-[40px] px-3 rounded-lg border border-[#CBD5E1] dark:border-[#334155] bg-white dark:bg-[#1E293B] text-xs cursor-pointer"
            >
              Sample Client Message Bharein
            </button>
          </div>

          {replyResult && (
            <div className="space-y-3">
              <div className="rounded-xl bg-white dark:bg-[#151923] border border-[#A7F3D0] dark:border-[#065F46] p-3 text-sm">
                <p className="font-bold text-[#047857] dark:text-[#34D399] text-xs">Iska Matlab:</p>
                <p className="text-[#0F172A] dark:text-white mt-0.5">{replyResult.summaryRoman}</p>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
                {replyResult.replies.map((rep, idx) => (
                  <div
                    key={idx}
                    className="rounded-xl bg-white dark:bg-[#151923] border border-[#CBD5E1] dark:border-[#334155] p-3.5 space-y-2 flex flex-col justify-between"
                  >
                    <div className="space-y-1.5">
                      <span className="text-[11px] font-bold text-[#0284C7] dark:text-[#38BDF8]">{rep.tone}</span>
                      <p className="text-sm font-bold text-[#0F172A] dark:text-white">{rep.english}</p>
                      <p className="text-xs text-[#475569] dark:text-[#94A3B8]">{rep.roman}</p>
                    </div>
                    <div className="flex items-center gap-1.5 pt-1">
                      <button
                        type="button"
                        onClick={() => speakEnglish(rep.english, speechRate)}
                        className="flex-1 min-h-[36px] rounded-lg bg-[#EFF6FF] dark:bg-[#1E293B] text-[#0284C7] text-xs font-bold inline-flex items-center justify-center gap-1 cursor-pointer"
                      >
                        <Volume2 className="w-3.5 h-3.5" />
                        <span>Suno</span>
                      </button>
                      <button
                        type="button"
                        onClick={() => void navigator.clipboard?.writeText(rep.english)}
                        className="min-h-[36px] px-2.5 rounded-lg border border-[#CBD5E1] dark:border-[#334155] text-xs font-semibold cursor-pointer"
                      >
                        Copy
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      )}

      {/* 4. Photo / Camera Word & Menu Scanner */}
      {activeTool === 'scanner' && (
        <div className="rounded-2xl border border-[#FDE68A] dark:border-[#92400E] bg-gradient-to-br from-[#FFFBEB] via-[#FFFCF5] to-[#FEF2F2] dark:from-[#0F172A] dark:to-[#291E09] p-4 sm:p-5 space-y-4">
          <div>
            <h3 className="font-book text-lg font-bold text-[#0F172A] dark:text-white">
              Photo &amp; Camera English Scanner (Menu, Dawai, Board, Khat)
            </h3>
            <p className="text-xs text-[#475569] dark:text-[#94A3B8]">
              Kisi bhi menu card, dawai ki shishi, signboard ya letter ki photo upload karein — app English padh kar Roman Urdu matlab aur awaz dega!
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2.5">
            <label className="min-h-[46px] px-5 py-2.5 rounded-xl bg-[#D97706] hover:bg-[#B45309] text-white text-sm font-bold inline-flex items-center gap-2 cursor-pointer">
              <Camera className="w-4 h-4" />
              <span>Camera / Photo Chunein</span>
              <input
                type="file"
                accept="image/*"
                capture="environment"
                onChange={handlePhotoUpload}
                className="hidden"
              />
            </label>
            <label className="min-h-[46px] px-4 py-2.5 rounded-xl border border-[#D97706] bg-white dark:bg-[#1E293B] text-[#B45309] dark:text-[#FBBF24] text-sm font-bold inline-flex items-center gap-2 cursor-pointer">
              <Upload className="w-4 h-4" />
              <span>Gallery Se Upload</span>
              <input
                type="file"
                accept="image/*"
                onChange={handlePhotoUpload}
                className="hidden"
              />
            </label>
            <input
              type="text"
              value={scanFocus}
              onChange={(e) => setScanFocus(e.target.value)}
              placeholder="Optional: kya samajhna hai? (e.g. dosage / total price)"
              className="flex-1 min-w-[200px] min-h-[46px] px-3 rounded-xl border border-[#CBD5E1] dark:border-[#334155] bg-white dark:bg-[#0F172A] text-xs"
            />
          </div>

          {scanPreview && (
            <div className="grid grid-cols-1 md:grid-cols-[200px_1fr] gap-4 items-start">
              <img
                src={scanPreview}
                alt="Scanned preview"
                className="w-full max-h-56 object-cover rounded-xl border border-[#CBD5E1] dark:border-[#334155]"
              />
              <div className="space-y-3">
                {scanLoading && (
                  <div className="flex items-center gap-2 text-sm font-semibold text-[#D97706]">
                    <Loader2 className="w-5 h-5 animate-spin" />
                    <span>Photo padhi ja rahi hai aur Roman Urdu tarjuma ban raha hai...</span>
                  </div>
                )}
                {scanError && <p className="text-xs font-semibold text-[#DC2626]">{scanError}</p>}
                {scanResult && (
                  <div className="rounded-xl bg-white dark:bg-[#151923] border border-[#FDE68A] dark:border-[#92400E] p-4 space-y-3">
                    <div>
                      <p className="text-[11px] font-bold text-[#D97706]">Photo Mein Likha Text:</p>
                      <p className="text-sm font-semibold text-[#0F172A] dark:text-white">{scanResult.extractedText}</p>
                    </div>
                    <div>
                      <p className="text-[11px] font-bold text-[#059669]">Aasaan Roman Urdu Matlab:</p>
                      <p className="text-sm text-[#0F172A] dark:text-[#E2E8F0]">{scanResult.mainMeaningRoman}</p>
                      <p className="text-xs text-[#64748B] dark:text-[#94A3B8] mt-1">{scanResult.summaryRoman}</p>
                    </div>
                    {scanResult.keyWords?.length > 0 && (
                      <div className="flex flex-wrap gap-2">
                        {scanResult.keyWords.map((kw, i) => (
                          <button
                            key={i}
                            type="button"
                            onClick={() => speakEnglish(kw.english, speechRate)}
                            className="px-2.5 py-1.5 rounded-lg bg-[#FFFBEB] dark:bg-[#1E293B] border border-[#FDE68A] text-left text-xs cursor-pointer"
                          >
                            <span className="font-bold text-[#0F172A] dark:text-white">{kw.english}</span>{' '}
                            <span className="text-[#D97706]">({kw.spokenAs})</span> — {kw.meaningRoman}
                          </button>
                        ))}
                      </div>
                    )}
                    <button
                      type="button"
                      onClick={() => speakEnglish(scanResult.usefulPhraseEnglish, speechRate)}
                      className="w-full rounded-xl bg-[#ECFDF5] dark:bg-[#064E3B]/40 p-3 text-left flex items-center justify-between gap-2 cursor-pointer"
                    >
                      <div>
                        <p className="text-[11px] font-bold text-[#059669]">Is Waqt Yeh Jumla Bolein:</p>
                        <p className="text-sm font-bold text-[#0F172A] dark:text-white">{scanResult.usefulPhraseEnglish}</p>
                        <p className="text-xs text-[#475569] dark:text-[#CBD5E1]">{scanResult.usefulPhraseRoman}</p>
                      </div>
                      <Volume2 className="w-4 h-4 text-[#059669] shrink-0" />
                    </button>
                  </div>
                )}
              </div>
            </div>
          )}
        </div>
      )}

      {/* 5. 12-Tense Formula Calculator */}
      {activeTool === 'tenses' && (
        <div className="rounded-2xl border border-[#DDD6FE] dark:border-[#4C1D95] bg-gradient-to-br from-[#F5F3FF] via-[#FFFCF5] to-[#F0F9FF] dark:from-[#0F172A] dark:to-[#1E1B4B]/40 p-4 sm:p-5 space-y-4">
          <div>
            <h3 className="font-book text-lg font-bold text-[#0F172A] dark:text-white">
              12-Tense &amp; Sentence Formula Calculator
            </h3>
            <p className="text-xs text-[#475569] dark:text-[#94A3B8]">
              Koi bhi kaam (Verb) likhein aur subject chunein — foran sab 12 zamano ke jumle aur formula tayyar!
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <input
              type="text"
              value={tenseVerb}
              onChange={(e) => setTenseVerb(e.target.value)}
              placeholder="Verb (e.g. speak, go, work)"
              className="w-44 min-h-[42px] px-3 rounded-xl border border-[#CBD5E1] dark:border-[#334155] bg-white dark:bg-[#0F172A] text-sm font-bold"
            />
            {(['speak', 'go', 'work', 'learn', 'eat', 'write'] as const).map((preset) => (
              <button
                key={preset}
                type="button"
                onClick={() => setTenseVerb(preset)}
                className={`min-h-[36px] px-2.5 rounded-lg text-xs font-bold border cursor-pointer ${
                  tenseVerb.toLowerCase() === preset
                    ? 'bg-[#7C3AED] text-white border-[#7C3AED]'
                    : 'bg-white dark:bg-[#1E293B] border-[#CBD5E1] dark:border-[#334155]'
                }`}
              >
                {preset}
              </button>
            ))}
            <select
              value={tenseSubject}
              onChange={(e) => setTenseSubject(e.target.value as typeof tenseSubject)}
              className="min-h-[42px] px-3 rounded-xl border border-[#CBD5E1] dark:border-[#334155] bg-white dark:bg-[#0F172A] text-xs font-bold ml-auto"
            >
              {(['I', 'We', 'You', 'He', 'She', 'They'] as const).map((sub) => (
                <option key={sub} value={sub}>Subject: {sub}</option>
              ))}
            </select>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-3 max-h-[400px] overflow-y-auto book-scroll pr-1">
            {tenseRows.map((row) => (
              <div
                key={row.tenseName}
                className="rounded-xl bg-white dark:bg-[#151923] border border-[#DDD6FE] dark:border-[#334155] p-3.5 space-y-1.5"
              >
                <div className="flex items-center justify-between gap-2">
                  <h4 className="text-xs font-bold text-[#6D28D9] dark:text-[#C4B5FD]">{row.tenseName}</h4>
                  <span className="text-[10.5px] font-formula px-2 py-0.5 rounded bg-[#F5F3FF] dark:bg-[#2E1065] text-[#6D28D9] dark:text-[#DDD6FE]">
                    {row.formula}
                  </span>
                </div>
                <p className="text-xs text-[#64748B] dark:text-[#94A3B8]">{row.romanMeaning}</p>
                <div className="space-y-1 pt-1 text-xs">
                  <button
                    type="button"
                    onClick={() => speakEnglish(row.positive, speechRate)}
                    className="w-full text-left flex items-center justify-between px-2.5 py-1.5 rounded-lg bg-[#ECFDF5] dark:bg-[#064E3B]/40 text-[#065F46] dark:text-[#6EE7B7] font-semibold cursor-pointer"
                  >
                    <span>+ {row.positive}</span>
                    <Volume2 className="w-3.5 h-3.5 shrink-0" />
                  </button>
                  <button
                    type="button"
                    onClick={() => speakEnglish(row.negative, speechRate)}
                    className="w-full text-left flex items-center justify-between px-2.5 py-1 rounded-lg bg-[#FEF2F2] dark:bg-[#4C1D24]/40 text-[#991B1B] dark:text-[#FCA5A5] cursor-pointer"
                  >
                    <span>- {row.negative}</span>
                    <Volume2 className="w-3 h-3 shrink-0" />
                  </button>
                  <button
                    type="button"
                    onClick={() => speakEnglish(row.question, speechRate)}
                    className="w-full text-left flex items-center justify-between px-2.5 py-1 rounded-lg bg-[#EFF6FF] dark:bg-[#172554]/60 text-[#1E40AF] dark:text-[#93C5FD] cursor-pointer"
                  >
                    <span>? {row.question}</span>
                    <Volume2 className="w-3 h-3 shrink-0" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};
