import React, { useEffect, useRef, useState } from 'react';
import {
  CheckCircle2,
  Loader2,
  Mic,
  MicOff,
  PhoneCall,
  PhoneOff,
  RotateCcw,
  Send,
  Sparkles,
  Volume2,
  X,
} from 'lucide-react';
import { safeFetchJson } from '../../lib/apiBase';
import { buildOfflineFriendCallReply } from '../../lib/offlineFriendEngine';
import {
  compareSpokenSentence,
  isSpeechRecognitionSupported,
  speakEnglish,
  startEnglishSpeechCheck,
  stopSpeaking,
} from '../../lib/speechEngine';

interface LiveFriendCallModalProps {
  isOpen: boolean;
  speechRate: 0.75 | 1;
  onPracticeSuccess?: (sentence: string) => void;
  onClose: () => void;
}

type CallMoodId = 'best-friend' | 'morning' | 'hangout' | 'life-work';

interface FriendCallHint {
  english: string;
  roman: string;
}

interface FriendCallTurn {
  id: string;
  role: 'ai' | 'user';
  text: string;
  roman?: string;
  hasMistake?: boolean;
  fluencyScore?: number;
  mistakeFoundRoman?: string;
  sayThisInstead?: string;
  sayThisInsteadSpoken?: string;
  spokenCoachTip?: string;
  repeatStatus?: {
    spoken: string;
    accuracy: number;
    feedbackRoman: string;
  };
}

const CALL_MOODS: Array<{
  id: CallMoodId;
  label: string;
  subtitle: string;
  starterEn: string;
  starterRoman: string;
  hints: FriendCallHint[];
}> = [
  {
    id: 'best-friend',
    label: 'Best Friend (Zain)',
    subtitle: 'Kahan ho, kaise ho, aaj kya kar rahe ho',
    starterEn:
      "Hey bro! Long time no talk! Where are you right now, and how's your day going?",
    starterRoman:
      'Are yaar! Kaafi waqt baad baat hui! Abhi kahan ho, aur aaj ka din kaisa ja raha hai?',
    hints: [
      { english: "I'm at home right now, just relaxing.", roman: 'Main abhi ghar par hoon, bas aaram kar raha hoon.' },
      { english: "I'm doing great! I'm out with a friend.", roman: 'Main bilkul theek hoon! Ek dost ke saath bahar hoon.' },
    ],
  },
  {
    id: 'morning',
    label: 'Morning Check-In',
    subtitle: 'Subah ki baat-cheet aur aaj ka plan',
    starterEn:
      'Good morning buddy! Did you sleep well last night? What are your plans for today?',
    starterRoman:
      'Good morning yaar! Kal raat neend achhi aayi? Aaj ke kya plans hain?',
    hints: [
      { english: 'Yes, I slept well! Today I have to work.', roman: 'Haan, neend achhi aayi! Aaj mujhe kaam karna hai.' },
      { english: "I woke up a bit late, so I'm having breakfast now.", roman: 'Main thoda late utha, to abhi nashta kar raha hoon.' },
    ],
  },
  {
    id: 'hangout',
    label: 'Chai & Outing',
    subtitle: 'Kahin bahar jana hai aaj ya chai peeni hai',
    starterEn:
      'Yo my friend! Are you free this evening, or are you going somewhere today?',
    starterRoman:
      'Suno dost! Kya aaj shaam free ho, ya aaj kahin bahar ja rahe ho?',
    hints: [
      { english: "I'm free after five, let's grab some tea!", roman: 'Main paanch baje ke baad free hoon, chalein chai peete hain!' },
      { english: 'Actually, I have to go to the market today.', roman: 'Asal mein aaj mujhe market jana hai.' },
    ],
  },
  {
    id: 'life-work',
    label: 'Work & Routine',
    subtitle: 'Kaam, padhai aur rozana ki baatein',
    starterEn:
      'Hey! How is your work or study going these days? Anything exciting happening?',
    starterRoman:
      'Aur sunao! Aaj kal kaam ya padhai kaisi chal rahi hai? Koi nayi baat?',
    hints: [
      { english: "It's going well, I'm learning new skills daily.", roman: 'Achha chal raha hai, main roz nayi cheezein seekh raha hoon.' },
      { english: "Work has been busy, so I'm trying to stay focused.", roman: 'Kaam thoda zyada hai, is liye dhyan laga raha hoon.' },
    ],
  },
];

function formatDuration(sec: number): string {
  const m = Math.floor(sec / 60);
  const s = sec % 60;
  return `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
}

export const LiveFriendCallModal: React.FC<LiveFriendCallModalProps> = ({
  isOpen,
  speechRate,
  onPracticeSuccess,
  onClose,
}) => {
  const [moodId, setMoodId] = useState<CallMoodId>('best-friend');
  const currentMood = CALL_MOODS.find((m) => m.id === moodId) || CALL_MOODS[0];

  const [callActive, setCallActive] = useState(false);
  const [callSeconds, setCallSeconds] = useState(0);
  const [handsFreeMic, setHandsFreeMic] = useState(true);
  const [speakCorrectionsAloud, setSpeakCorrectionsAloud] = useState(true);

  const [phase, setPhase] = useState<'idle' | 'ai-speaking' | 'listening' | 'recording' | 'thinking'>('idle');
  const [turns, setTurns] = useState<FriendCallTurn[]>([]);
  const [hints, setHints] = useState<FriendCallHint[]>(CALL_MOODS[0].hints);
  const [draftInput, setDraftInput] = useState('');
  const [liveTranscript, setLiveTranscript] = useState('');
  const [callError, setCallError] = useState('');
  const [repeatingTurnId, setRepeatingTurnId] = useState<string | null>(null);

  const stopMicRef = useRef<(() => void) | null>(null);
  const mediaRecorderRef = useRef<MediaRecorder | null>(null);
  const mediaStreamRef = useRef<MediaStream | null>(null);
  const audioChunksRef = useRef<Blob[]>([]);
  const callActiveRef = useRef(false);
  const handsFreeRef = useRef(true);
  const scrollEndRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    callActiveRef.current = callActive;
  }, [callActive]);

  useEffect(() => {
    handsFreeRef.current = handsFreeMic;
  }, [handsFreeMic]);

  useEffect(() => {
    if (!callActive) return;
    const id = window.setInterval(() => {
      setCallSeconds((s) => s + 1);
    }, 1000);
    return () => window.clearInterval(id);
  }, [callActive]);

  useEffect(() => {
    scrollEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [turns, phase, liveTranscript]);

  const cleanupAudioInputs = () => {
    stopMicRef.current?.();
    stopMicRef.current = null;
    if (mediaRecorderRef.current && mediaRecorderRef.current.state !== 'inactive') {
      try {
        mediaRecorderRef.current.stop();
      } catch {
        // ignore
      }
    }
    mediaRecorderRef.current = null;
    if (mediaStreamRef.current) {
      mediaStreamRef.current.getTracks().forEach((tr) => tr.stop());
      mediaStreamRef.current = null;
    }
  };

  useEffect(() => {
    if (!isOpen) {
      cleanupAudioInputs();
      stopSpeaking();
      setCallActive(false);
      setPhase('idle');
      setRepeatingTurnId(null);
    }
    return () => {
      cleanupAudioInputs();
      stopSpeaking();
    };
  }, [isOpen]);

  if (!isOpen) return null;

  const stopVoiceCaptureAndTranscribe = () => {
    if (mediaRecorderRef.current && mediaRecorderRef.current.state === 'recording') {
      mediaRecorderRef.current.stop();
      return;
    }
    stopMicRef.current?.();
    stopMicRef.current = null;
    setPhase('idle');
  };

  const startVoiceCapture = (onCapturedText: (spokenText: string) => void) => {
    cleanupAudioInputs();
    setCallError('');
    setLiveTranscript('');

    if (isSpeechRecognitionSupported()) {
      setPhase('listening');
      let latest = '';
      let sent = false;
      stopMicRef.current = startEnglishSpeechCheck({
        onTranscript: (txt, isFinal) => {
          latest = txt;
          setLiveTranscript(txt);
          if (isFinal && txt.trim() && !sent) {
            sent = true;
            setPhase('idle');
            onCapturedText(txt.trim());
          }
        },
        onError: (msg) => {
          setPhase('idle');
          if (!sent) setCallError(msg);
        },
        onEnd: () => {
          setPhase((prev) => (prev === 'listening' ? 'idle' : prev));
          if (!sent && latest.trim()) {
            sent = true;
            onCapturedText(latest.trim());
          }
        },
      });
      return;
    }

    // Fallback for Android APK WebViews without SpeechRecognition: MediaRecorder -> /api/ai/transcribe
    if (typeof navigator === 'undefined' || !navigator.mediaDevices?.getUserMedia || typeof MediaRecorder === 'undefined') {
      setCallError('Is device par live mic available nahi hai — neeche type karke bolein.');
      setPhase('idle');
      return;
    }

    void (async () => {
      try {
        stopSpeaking();
        const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
        mediaStreamRef.current = stream;
        const mimeType = MediaRecorder.isTypeSupported('audio/webm')
          ? 'audio/webm'
          : MediaRecorder.isTypeSupported('audio/mp4')
            ? 'audio/mp4'
            : '';
        const recorder = mimeType
          ? new MediaRecorder(stream, { mimeType })
          : new MediaRecorder(stream);
        mediaRecorderRef.current = recorder;
        audioChunksRef.current = [];

        recorder.ondataavailable = (ev) => {
          if (ev.data.size > 0) audioChunksRef.current.push(ev.data);
        };

        recorder.onstop = async () => {
          const blob = new Blob(audioChunksRef.current, {
            type: recorder.mimeType || 'audio/webm',
          });
          if (mediaStreamRef.current) {
            mediaStreamRef.current.getTracks().forEach((tr) => tr.stop());
            mediaStreamRef.current = null;
          }
          if (blob.size < 400) {
            setPhase('idle');
            return;
          }

          setPhase('thinking');
          try {
            const dataUrl = await new Promise<string>((resolve, reject) => {
              const reader = new FileReader();
              reader.onloadend = () => resolve(String(reader.result || ''));
              reader.onerror = () => reject(new Error('Audio read error'));
              reader.readAsDataURL(blob);
            });
            const result = await safeFetchJson<{ transcript?: string; error?: string }>(
              '/api/ai/transcribe',
              {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                  audioBase64: dataUrl,
                  mimeType: blob.type || 'audio/webm',
                }),
              }
            );
            if (!result.ok || !result.data?.transcript) {
              throw new Error(
                result.error || 'Aawaz samajh nahi aayi — dubara bolein ya neeche type karein.'
              );
            }
            onCapturedText(result.data.transcript);
          } catch (err) {
            setCallError(err instanceof Error ? err.message : 'Voice upload error');
            setPhase('idle');
          }
        };

        setPhase('recording');
        recorder.start();
      } catch {
        setCallError('Microphone permission allow karein taake Zain aapki aawaz sun sake.');
        setPhase('idle');
      }
    })();
  };

  const speakTurnAndListen = (spokenText: string) => {
    setPhase('ai-speaking');
    speakEnglish(spokenText, speechRate, () => {
      if (!callActiveRef.current) {
        setPhase('idle');
        return;
      }
      if (handsFreeRef.current && isSpeechRecognitionSupported()) {
        startVoiceCapture((spoken) => {
          void sendToAiFriend(spoken);
        });
      } else {
        setPhase('idle');
      }
    });
  };

  const startCall = (selectedMoodId: CallMoodId = moodId) => {
    const mood = CALL_MOODS.find((m) => m.id === selectedMoodId) || CALL_MOODS[0];
    cleanupAudioInputs();
    stopSpeaking();
    setMoodId(mood.id);
    setCallActive(true);
    callActiveRef.current = true;
    setCallSeconds(0);
    setCallError('');
    setLiveTranscript('');
    setHints(mood.hints);
    setTurns([
      {
        id: `ai-start-${Date.now()}`,
        role: 'ai',
        text: mood.starterEn,
        roman: mood.starterRoman,
      },
    ]);
    speakTurnAndListen(mood.starterEn);
  };

  const endCall = () => {
    cleanupAudioInputs();
    stopSpeaking();
    setCallActive(false);
    callActiveRef.current = false;
    setPhase('idle');
    setRepeatingTurnId(null);
  };

  const sendToAiFriend = async (rawMessage: string) => {
    const clean = rawMessage.trim();
    if (!clean) return;

    cleanupAudioInputs();
    setDraftInput('');
    setLiveTranscript('');
    setCallError('');
    setPhase('thinking');

    const userTurnId = `u-${Date.now()}`;
    const updatedTurns: FriendCallTurn[] = [
      ...turns,
      { id: userTurnId, role: 'user', text: clean },
    ];
    setTurns(updatedTurns);

    try {
      const result = await safeFetchJson<{
        hasMistake?: boolean;
        fluencyScore?: number;
        mistakeFoundRoman?: string;
        sayThisInstead?: string;
        sayThisInsteadSpoken?: string;
        spokenCoachTip?: string;
        friendReplyEnglish?: string;
        friendReplyRoman?: string;
        quickHints?: FriendCallHint[];
        error?: string;
      }>('/api/ai/friend-call', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          mood: moodId,
          userMessage: clean,
          history: updatedTurns.map((t) => ({ role: t.role, text: t.text })),
        }),
      });

      const liveData = result.data;
      if (result.ok && liveData?.friendReplyEnglish) {
        const aiTurn: FriendCallTurn = {
          id: `ai-${Date.now()}`,
          role: 'ai',
          text: liveData.friendReplyEnglish,
          roman: liveData.friendReplyRoman,
          hasMistake: Boolean(liveData.hasMistake),
          fluencyScore:
            typeof liveData.fluencyScore === 'number' ? liveData.fluencyScore : undefined,
          mistakeFoundRoman: liveData.mistakeFoundRoman,
          sayThisInstead: liveData.sayThisInstead,
          sayThisInsteadSpoken: liveData.sayThisInsteadSpoken,
          spokenCoachTip: liveData.spokenCoachTip,
        };

        setTurns((prev) => [...prev, aiTurn]);
        if (Array.isArray(liveData.quickHints) && liveData.quickHints.length > 0) {
          setHints(liveData.quickHints);
        }
        onPracticeSuccess?.(liveData.sayThisInstead || clean);

        const spokenFull =
          speakCorrectionsAloud && liveData.hasMistake && liveData.spokenCoachTip
            ? `${liveData.spokenCoachTip} Now, ${liveData.friendReplyEnglish}`
            : liveData.friendReplyEnglish;

        speakTurnAndListen(spokenFull);
        return;
      }

      // Graceful Offline/Unpublished Local Coach Fallback so the call NEVER gets stuck
      const offline = buildOfflineFriendCallReply(clean, updatedTurns.length);
      if (result.error) {
        setCallError(
          result.isHtmlOrUnpublished
            ? 'Live AI cloud server abhi Publish nahi hua (ya purani APK hai) — Smart Offline Dost mode mein baat jari hai.'
            : `${result.error} — Smart Offline Dost mode chal raha hai.`
        );
      }

      const aiTurn: FriendCallTurn = {
        id: `ai-${Date.now()}`,
        role: 'ai',
        text: offline.friendReplyEnglish,
        roman: offline.friendReplyRoman,
        hasMistake: offline.hasMistake,
        fluencyScore: offline.fluencyScore,
        mistakeFoundRoman: offline.mistakeFoundRoman,
        sayThisInstead: offline.sayThisInstead,
        sayThisInsteadSpoken: offline.sayThisInsteadSpoken,
        spokenCoachTip: offline.spokenCoachTip,
      };
      setTurns((prev) => [...prev, aiTurn]);
      setHints(offline.quickHints);
      onPracticeSuccess?.(offline.sayThisInstead || clean);
      const spokenFull =
        speakCorrectionsAloud && offline.hasMistake && offline.spokenCoachTip
          ? `${offline.spokenCoachTip} Now, ${offline.friendReplyEnglish}`
          : offline.friendReplyEnglish;
      speakTurnAndListen(spokenFull);
    } catch (err) {
      setCallError(err instanceof Error ? err.message : 'Connection error');
      setPhase('idle');
    }
  };

  const practiceCorrectedLine = (turnId: string, targetEnglish: string) => {
    setRepeatingTurnId(turnId);
    speakEnglish(targetEnglish, speechRate, () => {
      startVoiceCapture((spoken) => {
        const cmp = compareSpokenSentence(targetEnglish, spoken);
        setTurns((prev) =>
          prev.map((t) =>
            t.id === turnId
              ? {
                  ...t,
                  repeatStatus: {
                    spoken,
                    accuracy: cmp.accuracy,
                    feedbackRoman: cmp.feedbackRoman,
                  },
                }
              : t
          )
        );
        setRepeatingTurnId(null);
        if (cmp.accuracy >= 65) {
          onPracticeSuccess?.(targetEnglish);
        }
      });
    });
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-2 sm:p-5">
      <div
        className="fixed inset-0 bg-[#0F172A]/75 backdrop-blur-xs"
        onClick={() => {
          endCall();
          onClose();
        }}
      />

      <div className="relative z-10 w-full max-w-2xl max-h-[93vh] flex flex-col rounded-2xl border border-[#A7F3D0] dark:border-[#065F46] bg-[#FFFCF5] dark:bg-[#0F172A] text-[#0F172A] dark:text-[#F8FAFC] shadow-2xl overflow-hidden">
        {/* Realistic Live Phone Call Header */}
        <div className="bg-gradient-to-r from-[#047857] via-[#059669] to-[#0284C7] text-white px-4 sm:px-6 py-4 flex items-center justify-between gap-3 shrink-0">
          <div className="flex items-center gap-3 min-w-0">
            <div className="relative shrink-0">
              <div
                className={`w-12 h-12 rounded-2xl bg-white/20 border-2 border-white/50 flex items-center justify-center font-book text-xl font-bold ${
                  phase === 'ai-speaking' || phase === 'listening' || phase === 'recording'
                    ? 'animate-pulse'
                    : ''
                }`}
              >
                Z
              </div>
              {callActive && (
                <span className="absolute -bottom-1 -right-1 w-3.5 h-3.5 rounded-full bg-[#4ADE80] border-2 border-[#047857]" />
              )}
            </div>

            <div className="min-w-0">
              <div className="flex items-center gap-2 flex-wrap">
                <h2 className="font-book text-lg sm:text-xl font-bold leading-tight">
                  Zain · AI Best Friend Call
                </h2>
                {callActive && (
                  <span className="font-formula text-xs px-2 py-0.5 rounded-md bg-black/25 tabular-nums">
                    {formatDuration(callSeconds)}
                  </span>
                )}
              </div>
              <p className="text-xs text-white/90 truncate">
                {phase === 'ai-speaking'
                  ? 'Zain bol raha hai — ghaur se sunein...'
                  : phase === 'listening'
                    ? 'Mic ON hai — ab aap English mein bolein...'
                    : phase === 'recording'
                      ? 'Voice record ho rahi hai — bol kar Done dabayein...'
                      : phase === 'thinking'
                        ? 'Zain aapka jumla check kar raha hai...'
                        : 'Real friend jaisi baat-cheet + har galti ki live correction'}
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={() => {
              endCall();
              onClose();
            }}
            aria-label="Close Live Friend Call"
            className="min-h-[40px] min-w-[40px] rounded-xl bg-white/15 hover:bg-white/25 inline-flex items-center justify-center cursor-pointer shrink-0"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Mood Selector & Hands-free Toggles */}
        <div className="px-4 py-2.5 bg-[#ECFDF5] dark:bg-[#132028] border-b border-[#A7F3D0]/60 dark:border-[#1E293B] space-y-2 shrink-0">
          <div className="flex items-center gap-1.5 overflow-x-auto no-scrollbar">
            {CALL_MOODS.map((m) => (
              <button
                key={m.id}
                type="button"
                onClick={() => {
                  if (callActive) {
                    startCall(m.id);
                  } else {
                    setMoodId(m.id);
                    setHints(m.hints);
                  }
                }}
                className={`min-h-[34px] px-3 py-1 rounded-lg text-xs font-bold whitespace-nowrap shrink-0 cursor-pointer border ${
                  moodId === m.id
                    ? 'bg-[#059669] text-white border-[#059669]'
                    : 'bg-white dark:bg-[#1E293B] text-[#0F172A] dark:text-[#E2E8F0] border-[#CBD5E1] dark:border-[#334155]'
                }`}
              >
                {m.label}
              </button>
            ))}
          </div>

          <div className="flex flex-wrap items-center justify-between gap-2 text-[11px]">
            <button
              type="button"
              onClick={() => setHandsFreeMic((v) => !v)}
              className={`px-2.5 py-1 rounded-md font-semibold border cursor-pointer ${
                handsFreeMic
                  ? 'bg-[#DCFCE7] dark:bg-[#064E3B] border-[#10B981] text-[#065F46] dark:text-[#6EE7B7]'
                  : 'bg-white dark:bg-[#1E293B] border-[#CBD5E1] dark:border-[#334155] text-[#475569] dark:text-[#94A3B8]'
              }`}
            >
              Auto Mic (Call Loop): {handsFreeMic ? 'ON' : 'OFF'}
            </button>

            <button
              type="button"
              onClick={() => setSpeakCorrectionsAloud((v) => !v)}
              className={`px-2.5 py-1 rounded-md font-semibold border cursor-pointer ${
                speakCorrectionsAloud
                  ? 'bg-[#EFF6FF] dark:bg-[#172554] border-[#0284C7] text-[#0369A1] dark:text-[#38BDF8]'
                  : 'bg-white dark:bg-[#1E293B] border-[#CBD5E1] dark:border-[#334155] text-[#475569] dark:text-[#94A3B8]'
              }`}
            >
              Galti Bol Kar Bataye: {speakCorrectionsAloud ? 'ON' : 'OFF'}
            </button>
          </div>
        </div>

        {/* Main Body */}
        {!callActive ? (
          <div className="flex-1 overflow-y-auto book-scroll p-6 flex flex-col items-center justify-center text-center space-y-5">
            <div className="w-20 h-20 rounded-3xl bg-gradient-to-br from-[#059669] to-[#0284C7] text-white flex items-center justify-center shadow-lg">
              <PhoneCall className="w-10 h-10" />
            </div>

            <div className="space-y-2 max-w-md">
              <h3 className="font-book text-2xl font-bold text-[#0F172A] dark:text-white">
                Apne AI Dost Zain Se Live Baat Karein
              </h3>
              <p className="text-sm text-[#475569] dark:text-[#94A3B8] leading-relaxed">
                {currentMood.subtitle}. Zain aapse English mein sawal poochega — agar aap tooti-phooti English ya galti bolein to woh foran aapki galti pakad kar sahi jumla batayega aur saath bulwayega!
              </p>
            </div>

            <button
              type="button"
              onClick={() => startCall(moodId)}
              className="min-h-[52px] px-7 py-3 rounded-2xl bg-gradient-to-r from-[#059669] to-[#10B981] hover:brightness-105 text-white text-base font-bold inline-flex items-center gap-2.5 shadow-lg cursor-pointer"
            >
              <PhoneCall className="w-5 h-5" />
              <span>Abhi Call Milayein (Start Voice Call)</span>
            </button>
          </div>
        ) : (
          <>
            {/* Live Call Conversation & Mistake Coach Feed */}
            <div className="flex-1 overflow-y-auto book-scroll p-4 space-y-3">
              {turns.map((turn) => (
                <div key={turn.id} className="space-y-2">
                  {turn.role === 'ai' && (turn.mistakeFoundRoman || turn.sayThisInstead) && (
                    <div
                      className={`rounded-xl border p-3.5 space-y-2 ${
                        turn.hasMistake
                          ? 'bg-[#FFF1F2] dark:bg-[#31121B] border-[#FECDD3] dark:border-[#881337]'
                          : 'bg-[#ECFDF5] dark:bg-[#0B2920] border-[#A7F3D0] dark:border-[#065F46]'
                      }`}
                    >
                      <div className="flex items-center justify-between gap-2">
                        <span
                          className={`text-xs font-bold inline-flex items-center gap-1.5 ${
                            turn.hasMistake
                              ? 'text-[#BE123C] dark:text-[#FDA4AF]'
                              : 'text-[#047857] dark:text-[#34D399]'
                          }`}
                        >
                          <Sparkles className="w-3.5 h-3.5" />
                          <span>
                            {turn.hasMistake
                              ? 'Galti Pakdi Gayi — Aise Sahi Bolein:'
                              : 'Shabash! Bilkul Sahi Bola:'}
                          </span>
                        </span>
                        {typeof turn.fluencyScore === 'number' && (
                          <span className="font-formula text-[11px] font-bold px-2 py-0.5 rounded bg-white/80 dark:bg-black/30 tabular-nums">
                            Score: {turn.fluencyScore}%
                          </span>
                        )}
                      </div>

                      {turn.mistakeFoundRoman && (
                        <p className="text-xs text-[#334155] dark:text-[#E2E8F0] leading-relaxed">
                          {turn.mistakeFoundRoman}
                        </p>
                      )}

                      {turn.sayThisInstead && (
                        <div className="rounded-lg bg-white dark:bg-[#151923] border border-[#E2E8F0] dark:border-[#2A303B] p-2.5 space-y-1.5">
                          <div className="flex items-start justify-between gap-2">
                            <div>
                              <p className="font-book text-sm sm:text-base font-bold text-[#0F172A] dark:text-white">
                                &ldquo;{turn.sayThisInstead}&rdquo;
                              </p>
                              {turn.sayThisInsteadSpoken && (
                                <p className="font-formula text-[11px] text-[#0284C7] dark:text-[#38BDF8]">
                                  [{turn.sayThisInsteadSpoken}]
                                </p>
                              )}
                            </div>

                            <div className="flex items-center gap-1.5 shrink-0">
                              <button
                                type="button"
                                onClick={() => speakEnglish(turn.sayThisInstead!, speechRate)}
                                className="min-h-[34px] px-2.5 rounded-lg bg-[#EFF6FF] dark:bg-[#1E293B] text-[#0284C7] dark:text-[#38BDF8] text-xs font-semibold inline-flex items-center gap-1 cursor-pointer"
                              >
                                <Volume2 className="w-3.5 h-3.5" />
                                <span>Sunein</span>
                              </button>
                              <button
                                type="button"
                                onClick={() =>
                                  practiceCorrectedLine(turn.id, turn.sayThisInstead!)
                                }
                                className="min-h-[34px] px-2.5 rounded-lg bg-[#059669] hover:bg-[#047857] text-white text-xs font-semibold inline-flex items-center gap-1 cursor-pointer"
                              >
                                <RotateCcw className="w-3.5 h-3.5" />
                                <span>
                                  {repeatingTurnId === turn.id ? 'Bolein...' : 'Saath Bolein'}
                                </span>
                              </button>
                            </div>
                          </div>

                          {turn.repeatStatus && (
                            <p className="text-[11px] font-medium text-[#047857] dark:text-[#34D399] inline-flex items-center gap-1">
                              <CheckCircle2 className="w-3.5 h-3.5 shrink-0" />
                              <span>
                                Aapne bola: &quot;{turn.repeatStatus.spoken}&quot; ({turn.repeatStatus.accuracy}% Match) — {turn.repeatStatus.feedbackRoman}
                              </span>
                            </p>
                          )}
                        </div>
                      )}
                    </div>
                  )}

                  {/* Chat / Call Bubble */}
                  <div
                    className={`rounded-2xl p-3.5 text-sm space-y-1.5 ${
                      turn.role === 'ai'
                        ? 'bg-white dark:bg-[#151923] border border-[#CBD5E1] dark:border-[#334155] mr-6 shadow-xs'
                        : 'bg-[#0284C7] text-white ml-8 shadow-xs'
                    }`}
                  >
                    <div className="flex items-start justify-between gap-2">
                      <div className="space-y-1">
                        <p className="text-[10px] font-bold uppercase tracking-wider opacity-70">
                          {turn.role === 'ai' ? 'Zain (Dost)' : 'Aap'}
                        </p>
                        <p className="font-semibold text-sm sm:text-base leading-snug">
                          {turn.text}
                        </p>
                      </div>

                      <button
                        type="button"
                        onClick={() => speakEnglish(turn.text, speechRate)}
                        aria-label="Listen"
                        className={`p-1.5 rounded-lg shrink-0 cursor-pointer ${
                          turn.role === 'ai'
                            ? 'bg-[#EFF6FF] dark:bg-[#1E293B] text-[#0284C7] dark:text-[#38BDF8]'
                            : 'bg-white/20 text-white'
                        }`}
                      >
                        <Volume2 className="w-4 h-4" />
                      </button>
                    </div>

                    {turn.roman && (
                      <p className="text-xs text-[#475569] dark:text-[#94A3B8]">
                        {turn.roman}
                      </p>
                    )}
                  </div>
                </div>
              ))}

              {liveTranscript && (
                <div className="rounded-xl border border-dashed border-[#10B981] bg-[#ECFDF5]/80 dark:bg-[#064E3B]/30 px-3.5 py-2 text-xs text-[#065F46] dark:text-[#6EE7B7]">
                  Sun raha hoon: &ldquo;{liveTranscript}&rdquo;
                </div>
              )}

              {phase === 'thinking' && (
                <div className="flex items-center gap-2 text-xs font-semibold text-[#059669] dark:text-[#34D399] px-2">
                  <Loader2 className="w-4 h-4 animate-spin" />
                  <span>Zain sun kar jawab tayyar kar raha hai...</span>
                </div>
              )}

              <div ref={scrollEndRef} />
            </div>

            {/* Quick Reply Ideas */}
            <div className="px-4 py-2 border-t border-[#E2E8F0] dark:border-[#1E293B] bg-[#F8FAFC] dark:bg-[#111827] space-y-1.5 shrink-0">
              <p className="text-[11px] font-semibold text-[#64748B] dark:text-[#94A3B8]">
                Bolne mein madad chahiye? Yeh bol kar dekhein ya tap karein:
              </p>
              <div className="flex items-center gap-2 overflow-x-auto no-scrollbar pb-0.5">
                {hints.map((h, i) => (
                  <button
                    key={i}
                    type="button"
                    onClick={() => void sendToAiFriend(h.english)}
                    className="text-left rounded-lg border border-[#CBD5E1] dark:border-[#334155] bg-white dark:bg-[#1E293B] px-3 py-1.5 text-xs shrink-0 hover:border-[#059669] cursor-pointer"
                  >
                    <span className="font-bold text-[#0F172A] dark:text-white block">
                      {h.english}
                    </span>
                    <span className="text-[11px] text-[#64748B] dark:text-[#94A3B8]">
                      {h.roman}
                    </span>
                  </button>
                ))}
              </div>
            </div>

            {callError && (
              <div className="px-4 py-1.5 bg-[#FEF2F2] dark:bg-[#3B121D] text-xs font-medium text-[#DC2626] dark:text-[#FDA4AF] shrink-0">
                {callError}
              </div>
            )}

            {/* Bottom Call Control Deck */}
            <div className="p-3 sm:p-4 border-t border-[#CBD5E1] dark:border-[#1E293B] bg-white dark:bg-[#0F172A] space-y-2.5 shrink-0">
              <div className="flex items-center gap-2">
                {phase === 'listening' || phase === 'recording' ? (
                  <button
                    type="button"
                    onClick={stopVoiceCaptureAndTranscribe}
                    className="flex-1 min-h-[46px] px-4 rounded-xl bg-[#E11D48] hover:bg-[#BE123C] text-white text-sm font-bold inline-flex items-center justify-center gap-2 animate-pulse cursor-pointer"
                  >
                    <MicOff className="w-4 h-4" />
                    <span>
                      {phase === 'recording'
                        ? 'Bol Liya — Ab Send Karein'
                        : 'Mic Sun Raha Hai (Stop)'}
                    </span>
                  </button>
                ) : (
                  <button
                    type="button"
                    disabled={phase === 'thinking'}
                    onClick={() =>
                      startVoiceCapture((spoken) => {
                        void sendToAiFriend(spoken);
                      })
                    }
                    className="flex-1 min-h-[46px] px-4 rounded-xl bg-gradient-to-r from-[#059669] to-[#10B981] hover:brightness-105 disabled:opacity-50 text-white text-sm font-bold inline-flex items-center justify-center gap-2 cursor-pointer"
                  >
                    <Mic className="w-4 h-4" />
                    <span>Bolein (Speak to Zain)</span>
                  </button>
                )}

                <button
                  type="button"
                  onClick={endCall}
                  aria-label="Hang up call"
                  className="min-h-[46px] px-4 rounded-xl bg-[#DC2626] hover:bg-[#B91C1C] text-white text-sm font-bold inline-flex items-center gap-1.5 cursor-pointer shrink-0"
                >
                  <PhoneOff className="w-4 h-4" />
                  <span className="hidden sm:inline">End Call</span>
                </button>
              </div>

              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  void sendToAiFriend(draftInput);
                }}
                className="flex items-center gap-2"
              >
                <input
                  type="text"
                  value={draftInput}
                  onChange={(e) => setDraftInput(e.target.value)}
                  placeholder="Ya yahan English / tooti English likh kar send karein..."
                  className="flex-1 min-h-[40px] px-3 rounded-xl border border-[#CBD5E1] dark:border-[#334155] bg-[#FFFCF5] dark:bg-[#1E293B] text-xs sm:text-sm focus:outline-none focus:border-[#059669]"
                />
                <button
                  type="submit"
                  disabled={phase === 'thinking' || !draftInput.trim()}
                  className="min-h-[40px] px-3.5 rounded-xl bg-[#0284C7] hover:bg-[#0369A1] disabled:opacity-45 text-white text-xs font-bold inline-flex items-center gap-1 cursor-pointer shrink-0"
                >
                  <Send className="w-3.5 h-3.5" />
                  <span>Send</span>
                </button>
              </form>
            </div>
          </>
        )}
      </div>
    </div>
  );
};
