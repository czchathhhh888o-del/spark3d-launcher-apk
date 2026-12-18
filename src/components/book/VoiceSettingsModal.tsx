import React, { useEffect, useState } from 'react';
import { Check, Loader2, Play, Square, Volume2, WifiOff, X } from 'lucide-react';
import {
  getSelectedVoiceId,
  getSpeechEngineMode,
  NATURAL_VOICE_OPTIONS,
  NaturalVoiceId,
  setSelectedVoiceId,
  setSpeechEngineMode,
  speakEnglish,
  SpeechEngineMode,
  SpeechPlaybackState,
  stopSpeaking,
  subscribeSpeechState,
} from '../../lib/speechEngine';

interface VoiceSettingsModalProps {
  isOpen: boolean;
  speechRate: 0.75 | 1;
  onSelectRate: (rate: 0.75 | 1) => void;
  onVoiceUpdated: (voiceId: NaturalVoiceId, mode: SpeechEngineMode) => void;
  onClose: () => void;
}

export const VoiceSettingsModal: React.FC<VoiceSettingsModalProps> = ({
  isOpen,
  speechRate,
  onSelectRate,
  onVoiceUpdated,
  onClose,
}) => {
  const [selectedId, setSelectedId] = useState<NaturalVoiceId>(() => getSelectedVoiceId());
  const [mode, setMode] = useState<SpeechEngineMode>(() => getSpeechEngineMode());
  const [testingId, setTestingId] = useState<string | null>(null);
  const [playback, setPlayback] = useState<SpeechPlaybackState>({
    status: 'idle',
    activeText: '',
    usingFallback: false,
    errorNotice: null,
  });

  useEffect(() => {
    if (!isOpen) return;
    setSelectedId(getSelectedVoiceId());
    setMode(getSpeechEngineMode());
    return subscribeSpeechState((next) => {
      setPlayback(next);
      if (next.status === 'idle') {
        setTestingId(null);
      }
    });
  }, [isOpen]);

  if (!isOpen) return null;

  const chooseVoice = (id: NaturalVoiceId) => {
    setSelectedId(id);
    setMode('natural');
    setSelectedVoiceId(id);
    setSpeechEngineMode('natural');
    onVoiceUpdated(id, 'natural');
  };

  const chooseMode = (nextMode: SpeechEngineMode) => {
    setMode(nextMode);
    setSpeechEngineMode(nextMode);
    onVoiceUpdated(selectedId, nextMode);
  };

  const handleTestVoice = (id: NaturalVoiceId) => {
    chooseVoice(id);
    setTestingId(id);
    speakEnglish(
      'Hello my friend! Welcome to Bolo. Listen closely, and practice speaking clear, natural English with me every single day.',
      speechRate
    );
  };

  return (
    <div
      className="fixed inset-0 z-50 bg-black/55 backdrop-blur-sm flex items-end sm:items-center justify-center p-0 sm:p-4"
      onClick={onClose}
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="w-full sm:max-w-lg max-h-[90vh] overflow-y-auto rounded-t-3xl sm:rounded-2xl bg-[#FFFCF5] dark:bg-[#14181F] border border-[#DCD3C4] dark:border-[#242A34] shadow-2xl p-5 sm:p-6 space-y-5"
      >
        <div className="flex items-start justify-between gap-3">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-[#EFF6FF] dark:bg-[#172554] text-[#1E40AF] dark:text-[#60A5FA] flex items-center justify-center shrink-0">
              <Volume2 className="w-5 h-5" />
            </div>
            <div>
              <h2 className="font-book text-xl font-bold text-[#1C1917] dark:text-[#FFFCF5]">
                Real Human Voice Studio
              </h2>
              <p className="text-xs text-[#57534E] dark:text-[#A8A29E]">
                Asli insaan jaisi saaf aur natural aawaz chunein (cartoon/robot aawaz khatam)
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close voice settings"
            className="min-h-[36px] min-w-[36px] rounded-full flex items-center justify-center text-[#57534E] dark:text-[#A8A29E] hover:bg-black/5 dark:hover:bg-white/10 cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Speed Selector */}
        <div className="p-3.5 rounded-xl bg-white dark:bg-[#1A1F27] border border-[#E6DFD3] dark:border-[#282E38] space-y-2">
          <p className="text-xs font-semibold text-[#1C1917] dark:text-[#FFFCF5]">
            Bolne ki Raftar (Reading Speed)
          </p>
          <div className="grid grid-cols-2 gap-2">
            <button
              type="button"
              onClick={() => onSelectRate(1)}
              className={`min-h-[40px] px-3 rounded-lg text-xs font-semibold border transition-colors cursor-pointer ${
                speechRate === 1
                  ? 'bg-[#1E40AF] border-[#1E40AF] text-white'
                  : 'bg-[#FFFCF5] dark:bg-[#14181F] border-[#DFD7CA] dark:border-[#2A303B] text-[#57534E] dark:text-[#A8A29E]'
              }`}
            >
              Normal Natural (1x)
            </button>
            <button
              type="button"
              onClick={() => onSelectRate(0.75)}
              className={`min-h-[40px] px-3 rounded-lg text-xs font-semibold border transition-colors cursor-pointer ${
                speechRate === 0.75
                  ? 'bg-[#1E40AF] border-[#1E40AF] text-white'
                  : 'bg-[#FFFCF5] dark:bg-[#14181F] border-[#DFD7CA] dark:border-[#2A303B] text-[#57534E] dark:text-[#A8A29E]'
              }`}
            >
              Slow &amp; Clear (0.75x)
            </button>
          </div>
        </div>

        {/* Real Human Studio Voices */}
        <div className="space-y-2.5">
          <div className="flex items-center justify-between">
            <p className="text-xs font-semibold uppercase tracking-wider text-[#1E40AF] dark:text-[#60A5FA]">
              Real Human Voices (Studio Quality)
            </p>
            {playback.status !== 'idle' && (
              <button
                type="button"
                onClick={stopSpeaking}
                className="inline-flex items-center gap-1 text-xs font-semibold text-[#DC2626] dark:text-[#FB7185] cursor-pointer"
              >
                <Square className="w-3 h-3 fill-current" />
                <span>Stop</span>
              </button>
            )}
          </div>

          <div className="space-y-2">
            {NATURAL_VOICE_OPTIONS.map((v) => {
              const isActive = mode === 'natural' && selectedId === v.id;
              const isThisTesting = testingId === v.id && playback.status !== 'idle';
              const isLoading = isThisTesting && playback.status === 'loading';

              return (
                <div
                  key={v.id}
                  onClick={() => chooseVoice(v.id)}
                  className={`p-3 rounded-xl border transition-all flex items-center justify-between gap-3 cursor-pointer ${
                    isActive
                      ? 'bg-[#EFF6FF]/75 dark:bg-[#172554]/70 border-[#1E40AF] dark:border-[#60A5FA]'
                      : 'bg-white dark:bg-[#1A1F27] border-[#E6DFD3] dark:border-[#282E38] hover:border-[#1E40AF]/50'
                  }`}
                >
                  <div className="min-w-0 flex-1 space-y-0.5">
                    <div className="flex items-center gap-2 flex-wrap">
                      <span className="font-semibold text-sm text-[#1C1917] dark:text-[#FFFCF5]">
                        {v.label}
                      </span>
                      <span className="text-[11px] font-medium px-2 py-0.5 rounded bg-[#FFFCF5] dark:bg-[#14181F] border border-[#DFD7CA] dark:border-[#2A303B] text-[#1E40AF] dark:text-[#60A5FA]">
                        {v.tag}
                      </span>
                    </div>
                    <p className="text-xs text-[#57534E] dark:text-[#A8A29E] leading-snug">
                      {v.romanSubtitle}
                    </p>
                  </div>

                  <div className="flex items-center gap-2 shrink-0">
                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        if (isThisTesting) {
                          stopSpeaking();
                        } else {
                          handleTestVoice(v.id);
                        }
                      }}
                      className="min-h-[36px] px-3 rounded-lg bg-[#1E40AF] hover:bg-[#1E3A8A] text-white text-xs font-semibold inline-flex items-center gap-1.5 cursor-pointer"
                    >
                      {isLoading ? (
                        <Loader2 className="w-3.5 h-3.5 animate-spin" />
                      ) : isThisTesting ? (
                        <Square className="w-3 h-3 fill-current" />
                      ) : (
                        <Play className="w-3.5 h-3.5 fill-current" />
                      )}
                      <span>{isThisTesting ? 'Stop' : 'Test'}</span>
                    </button>

                    <div
                      className={`w-6 h-6 rounded-full flex items-center justify-center border ${
                        isActive
                          ? 'bg-[#1E40AF] border-[#1E40AF] text-white'
                          : 'border-[#D6CEC0] dark:border-[#303744]'
                      }`}
                    >
                      {isActive && <Check className="w-3.5 h-3.5" />}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Offline Device Fallback Option */}
        <div
          onClick={() => chooseMode('device')}
          className={`p-3 rounded-xl border transition-all flex items-center justify-between gap-3 cursor-pointer ${
            mode === 'device'
              ? 'bg-[#FEF9C3]/70 dark:bg-[#2F2508]/60 border-[#D97706]'
              : 'bg-white/70 dark:bg-[#1A1F27]/70 border-[#E6DFD3] dark:border-[#282E38]'
          }`}
        >
          <div className="flex items-center gap-2.5 min-w-0">
            <WifiOff className="w-4 h-4 text-[#92400E] dark:text-[#FBBF24] shrink-0" />
            <div>
              <p className="text-xs font-semibold text-[#1C1917] dark:text-[#FFFCF5]">
                Offline Phone Voice (Sirf bina internet ke liye)
              </p>
              <p className="text-[11px] text-[#57534E] dark:text-[#A8A29E]">
                Internet band ho to yeh khud fallback par chalti hai; real insani aawaz ke liye upar wali voice rakhein.
              </p>
            </div>
          </div>
          <div
            className={`w-5 h-5 rounded-full flex items-center justify-center border shrink-0 ${
              mode === 'device'
                ? 'bg-[#D97706] border-[#D97706] text-white'
                : 'border-[#D6CEC0] dark:border-[#303744]'
            }`}
          >
            {mode === 'device' && <Check className="w-3 h-3" />}
          </div>
        </div>

        <button
          type="button"
          onClick={onClose}
          className="w-full min-h-[42px] rounded-xl bg-[#1C1917] dark:bg-[#FFFCF5] text-[#FFFCF5] dark:text-[#1C1917] text-sm font-semibold cursor-pointer"
        >
          Done — Book Par Wapas Jayein
        </button>
      </div>
    </div>
  );
};

export const SpeakingStatusBar: React.FC = () => {
  const [state, setState] = useState<SpeechPlaybackState>({
    status: 'idle',
    activeText: '',
    usingFallback: false,
    errorNotice: null,
  });
  const [dismissedNotice, setDismissedNotice] = useState(false);

  useEffect(() => {
    return subscribeSpeechState((next) => {
      setState(next);
      if (next.errorNotice) {
        setDismissedNotice(false);
      }
    });
  }, []);

  useEffect(() => {
    if (!state.errorNotice || dismissedNotice) return;
    const timer = window.setTimeout(() => {
      setDismissedNotice(true);
    }, 4000);
    return () => window.clearTimeout(timer);
  }, [state.errorNotice, dismissedNotice]);

  if (state.status === 'idle' && (!state.errorNotice || dismissedNotice)) {
    return null;
  }

  return (
    <div className="fixed bottom-16 left-3 right-3 sm:left-auto sm:right-6 z-40 sm:max-w-sm">
      {state.status !== 'idle' ? (
        <div className="flex items-center gap-2.5 px-3.5 py-2.5 rounded-2xl bg-[#1C1917] dark:bg-[#1E40AF] text-white shadow-xl border border-white/15">
          {state.status === 'loading' ? (
            <Loader2 className="w-4 h-4 animate-spin text-[#60A5FA] dark:text-white shrink-0" />
          ) : (
            <Volume2 className="w-4 h-4 text-[#60A5FA] dark:text-white animate-pulse shrink-0" />
          )}
          <div className="min-w-0 flex-1">
            <p className="text-[11px] font-semibold leading-tight">
              {state.status === 'loading'
                ? 'Real voice tayyar ho rahi hai...'
                : state.usingFallback
                  ? 'Phone built-in voice bol rahi hai'
                  : 'Real human voice bol rahi hai'}
            </p>
            <p className="text-[11px] text-white/80 truncate">
              {state.activeText}
            </p>
          </div>
          <button
            type="button"
            onClick={stopSpeaking}
            aria-label="Stop speaking"
            className="min-h-[30px] px-2.5 rounded-lg bg-white/15 hover:bg-white/25 text-xs font-semibold inline-flex items-center gap-1 cursor-pointer shrink-0"
          >
            <Square className="w-3 h-3 fill-current" />
            <span>Stop</span>
          </button>
        </div>
      ) : state.errorNotice && !dismissedNotice ? (
        <div className="flex items-center gap-2 px-3 py-2 rounded-xl bg-[#1C1917]/95 text-[#FFFCF5] text-xs shadow-lg border border-white/15">
          <span className="flex-1 line-clamp-2">{state.errorNotice}</span>
          <button
            type="button"
            onClick={() => setDismissedNotice(true)}
            aria-label="Dismiss voice notice"
            className="p-1 hover:bg-white/10 rounded cursor-pointer shrink-0"
          >
            <X className="w-3.5 h-3.5" />
          </button>
        </div>
      ) : null}
    </div>
  );
};
