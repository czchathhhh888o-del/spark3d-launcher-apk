import React, { useEffect, useRef, useState } from 'react';
import {
  Gift,
  GitBranch,
  Headphones,
  Moon,
  Pause,
  Play,
  RotateCcw,
  Sparkles,
  Volume2,
} from 'lucide-react';
import {
  AUDIOBOOK_TRACKS,
  DAILY_MUHAVRAS,
  INTERACTIVE_STORIES,
  NATURAL_ENGLISH_PACK,
} from '../../data/speakUpHubData';
import { speakEnglish, stopSpeaking } from '../../lib/speechEngine';

interface StoriesAudioTabProps {
  speechRate: 0.75 | 1;
}

type StorySubTool = 'natural' | 'branching' | 'audiobook' | 'muhavra' | 'captions';

const COOL_CAPTIONS: Array<{ mood: string; english: string; roman: string }> = [
  { mood: 'Attitude & Growth', english: 'Work in silence, let your results make the noise.', roman: 'Khamoshi se mehnat karein, apni kamyabi ko shor machane dein.' },
  { mood: 'Positivity', english: 'Small daily progress still takes you to the top.', roman: 'Roz ki chhoti si tarakki bhi aapko manzil tak pahuncha deti hai.' },
  { mood: 'Chai Mood', english: 'Good vibes, hot tea, and peaceful minds only.', roman: 'Achha mood, garam chai aur pur-sukoon dimaagh.' },
  { mood: 'Self Belief', english: 'Every expert was once a nervous beginner.', roman: 'Har mahir shakhs kabhi na kabhi ghabrane wala naya shuruati tha.' },
  { mood: 'Friendship', english: 'Real friends check on you even when life gets busy.', roman: 'Asli dost masroof zindagi mein bhi aapka haal poochh lete hain.' },
  { mood: 'Focus', english: 'Better late than never, but consistent is always best.', roman: 'Der se shuru karna na karne se behtar hai, par rozana karna sabse best hai.' },
];

export const StoriesAudioTab: React.FC<StoriesAudioTabProps> = ({ speechRate }) => {
  const [activeTool, setActiveTool] = useState<StorySubTool>('natural');
  const [naturalFilter, setNaturalFilter] = useState<'All' | 'Contractions' | 'Fillers' | 'Polite Softeners' | 'Daily Idioms'>('All');

  // Branching Interactive Stories
  const [storyId, setStoryId] = useState(INTERACTIVE_STORIES[0].id);
  const currentStory = INTERACTIVE_STORIES.find((s) => s.id === storyId) || INTERACTIVE_STORIES[0];
  const [nodeId, setNodeId] = useState(INTERACTIVE_STORIES[0].startNodeId);
  const currentNode = currentStory.nodes[nodeId] || currentStory.nodes[currentStory.startNodeId];

  // Audiobook Sleep & Travel Player
  const [trackId, setTrackId] = useState(AUDIOBOOK_TRACKS[0].id);
  const currentTrack = AUDIOBOOK_TRACKS.find((t) => t.id === trackId) || AUDIOBOOK_TRACKS[0];
  const [isPlayingBook, setIsPlayingBook] = useState(false);
  const [activeLineIdx, setActiveLineIdx] = useState(0);
  const [sleepMinutes, setSleepMinutes] = useState<0 | 5 | 15 | 30>(0);
  const [sleepRemainingSec, setSleepRemainingSec] = useState(0);
  const playingRef = useRef(false);

  // Daily Muhavra Box
  const [muhavraIdx, setMuhavraIdx] = useState(0);
  const [revealedMuhavra, setRevealedMuhavra] = useState(true);

  useEffect(() => {
    return () => {
      playingRef.current = false;
      stopSpeaking();
    };
  }, []);

  useEffect(() => {
    if (!isPlayingBook || sleepRemainingSec <= 0) return;
    const id = window.setInterval(() => {
      setSleepRemainingSec((prev) => {
        if (prev <= 1) {
          playingRef.current = false;
          setIsPlayingBook(false);
          stopSpeaking();
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
    return () => window.clearInterval(id);
  }, [isPlayingBook, sleepRemainingSec]);

  const playLineSequence = (track: typeof currentTrack, idx: number) => {
    if (!playingRef.current) return;
    if (idx >= track.lines.length) {
      playingRef.current = false;
      setIsPlayingBook(false);
      setActiveLineIdx(0);
      return;
    }
    setActiveLineIdx(idx);
    speakEnglish(track.lines[idx].english, speechRate, () => {
      if (playingRef.current) {
        window.setTimeout(() => playLineSequence(track, idx + 1), 650);
      }
    });
  };

  const togglePlayAudiobook = () => {
    if (isPlayingBook) {
      playingRef.current = false;
      setIsPlayingBook(false);
      stopSpeaking();
      return;
    }
    playingRef.current = true;
    setIsPlayingBook(true);
    playLineSequence(currentTrack, activeLineIdx);
  };

  const selectSleepTimer = (mins: 0 | 5 | 15 | 30) => {
    setSleepMinutes(mins);
    setSleepRemainingSec(mins * 60);
  };

  const filteredNatural = NATURAL_ENGLISH_PACK.filter(
    (item) => naturalFilter === 'All' || item.group === naturalFilter
  );

  const currentMuhavra = DAILY_MUHAVRAS[muhavraIdx] || DAILY_MUHAVRAS[0];

  return (
    <div className="space-y-4">
      <div className="grid grid-cols-2 sm:grid-cols-5 gap-2">
        {[
          { id: 'natural' as const, label: 'Natural English', sub: 'Gonna, Idioms, Fillers', icon: Sparkles, color: 'from-[#059669] to-[#10B981]' },
          { id: 'branching' as const, label: 'Choice Stories', sub: 'Aap Faisla Karein', icon: GitBranch, color: 'from-[#0284C7] to-[#0EA5E9]' },
          { id: 'audiobook' as const, label: 'Sleep Audiobook', sub: 'Safar & Neend Mode', icon: Headphones, color: 'from-[#7C3AED] to-[#A855F7]' },
          { id: 'muhavra' as const, label: 'Daily Word Box', sub: 'Smart Muhavra', icon: Gift, color: 'from-[#D97706] to-[#F59E0B]' },
          { id: 'captions' as const, label: 'Cool Statuses', sub: 'WhatsApp & Bio', icon: Sparkles, color: 'from-[#E11D48] to-[#F43F5E]' },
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

      {/* 1. Natural Everyday English Pack */}
      {activeTool === 'natural' && (
        <div className="rounded-2xl border border-[#A7F3D0] dark:border-[#065F46] bg-gradient-to-br from-[#ECFDF5] via-[#FFFCF5] to-[#F0F9FF] dark:from-[#0F172A] dark:to-[#0C241E] p-4 sm:p-5 space-y-4">
          <div>
            <h3 className="font-book text-lg font-bold text-[#0F172A] dark:text-white">
              Natural Everyday English (Movie, Podcast &amp; Real Bolchal)
            </h3>
            <p className="text-xs text-[#475569] dark:text-[#94A3B8]">
              Kitabi English se hat kar woh asli lafz seekhein jo rozmarra guftagu mein native log bolte hain.
            </p>
          </div>

          <div className="flex items-center gap-2 overflow-x-auto no-scrollbar pb-1">
            {(['All', 'Contractions', 'Fillers', 'Polite Softeners', 'Daily Idioms'] as const).map((grp) => (
              <button
                key={grp}
                type="button"
                onClick={() => setNaturalFilter(grp)}
                className={`min-h-[36px] px-3 rounded-lg text-xs font-bold whitespace-nowrap shrink-0 cursor-pointer border ${
                  naturalFilter === grp
                    ? 'bg-[#059669] text-white border-[#059669]'
                    : 'bg-white dark:bg-[#1E293B] border-[#CBD5E1] dark:border-[#334155]'
                }`}
              >
                {grp}
              </button>
            ))}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-3 max-h-[410px] overflow-y-auto book-scroll pr-1">
            {filteredNatural.map((item) => (
              <div
                key={item.id}
                className="rounded-xl bg-white dark:bg-[#151923] border border-[#CBD5E1] dark:border-[#334155] p-3.5 space-y-2"
              >
                <div className="flex items-start justify-between gap-2">
                  <div>
                    <span className="text-[10.5px] font-bold text-[#059669] dark:text-[#34D399] uppercase">
                      {item.group}
                    </span>
                    <h4 className="font-book text-base font-bold text-[#0F172A] dark:text-white">{item.phrase}</h4>
                  </div>
                  <button
                    type="button"
                    onClick={() => speakEnglish(item.exampleEnglish, speechRate)}
                    className="min-h-[36px] min-w-[36px] rounded-lg bg-[#ECFDF5] dark:bg-[#064E3B] text-[#059669] dark:text-[#6EE7B7] inline-flex items-center justify-center cursor-pointer shrink-0"
                    aria-label="Listen example"
                  >
                    <Volume2 className="w-4 h-4" />
                  </button>
                </div>
                <p className="text-xs text-[#64748B] dark:text-[#94A3B8]">
                  Mukammal shakl: <strong>{item.writtenForm}</strong> · Awaz: <strong>{item.spokenAs}</strong>
                </p>
                <p className="text-xs font-medium text-[#0284C7] dark:text-[#38BDF8]">{item.romanMeaning}</p>
                <div className="rounded-lg bg-[#F8FAFC] dark:bg-[#1E293B] px-3 py-2 text-xs space-y-0.5">
                  <p className="font-bold text-[#0F172A] dark:text-white">&quot;{item.exampleEnglish}&quot;</p>
                  <p className="text-[#475569] dark:text-[#94A3B8]">{item.exampleRoman}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* 2. Interactive Choice-Based Branching Stories */}
      {activeTool === 'branching' && (
        <div className="rounded-2xl border border-[#BAE6FD] dark:border-[#1E3A8A] bg-gradient-to-br from-[#F0F9FF] via-[#FFFCF5] to-[#FEF3C7] dark:from-[#0F172A] dark:to-[#132030] p-4 sm:p-5 space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div>
              <h3 className="font-book text-lg font-bold text-[#0F172A] dark:text-white">
                Interactive Choice Stories — Kahani Ka Rukh Badlein
              </h3>
              <p className="text-xs text-[#475569] dark:text-[#94A3B8]">
                Har scene par aap chunein ke hero English mein kya kahega aur dekhein kahani kaise badalti hai!
              </p>
            </div>
            <div className="flex items-center gap-2">
              {INTERACTIVE_STORIES.map((st) => (
                <button
                  key={st.id}
                  type="button"
                  onClick={() => {
                    setStoryId(st.id);
                    setNodeId(st.startNodeId);
                  }}
                  className={`min-h-[36px] px-3 rounded-lg text-xs font-bold cursor-pointer border ${
                    st.id === storyId
                      ? 'bg-[#0284C7] text-white border-[#0284C7]'
                      : 'bg-white dark:bg-[#1E293B] border-[#CBD5E1] dark:border-[#334155]'
                  }`}
                >
                  {st.title}
                </button>
              ))}
            </div>
          </div>

          <div className="rounded-xl bg-white dark:bg-[#151923] border border-[#BAE6FD] dark:border-[#1E3A8A] p-4 space-y-3">
            <div className="flex items-center justify-between gap-2">
              <span className="text-xs font-bold text-[#0284C7] dark:text-[#38BDF8]">
                {currentStory.setting} · {currentNode.speaker}
              </span>
              <button
                type="button"
                onClick={() => speakEnglish(currentNode.textEnglish, speechRate)}
                className="min-h-[34px] px-3 rounded-lg bg-[#EFF6FF] dark:bg-[#1E293B] text-[#0284C7] text-xs font-bold inline-flex items-center gap-1 cursor-pointer"
              >
                <Volume2 className="w-3.5 h-3.5" />
                <span>Suno</span>
              </button>
            </div>

            <p className="font-book text-lg font-bold text-[#0F172A] dark:text-white leading-relaxed">
              {currentNode.textEnglish}
            </p>
            <p className="text-sm text-[#475569] dark:text-[#CBD5E1]">{currentNode.textRoman}</p>

            {currentNode.endingNoteRoman && (
              <div className="rounded-lg bg-[#ECFDF5] dark:bg-[#064E3B]/40 p-3 text-xs font-semibold text-[#047857] dark:text-[#6EE7B7]">
                {currentNode.endingNoteRoman}
              </div>
            )}

            <div className="pt-2 space-y-2">
              {currentNode.choices ? (
                currentNode.choices.map((ch, idx) => (
                  <button
                    key={idx}
                    type="button"
                    onClick={() => {
                      setNodeId(ch.nextNodeId);
                      const nextNode = currentStory.nodes[ch.nextNodeId];
                      if (nextNode) speakEnglish(nextNode.textEnglish, speechRate);
                    }}
                    className="w-full text-left p-3 rounded-xl border border-[#CBD5E1] dark:border-[#334155] hover:border-[#0284C7] bg-[#F8FAFC] dark:bg-[#1E293B] cursor-pointer space-y-0.5"
                  >
                    <p className="text-sm font-bold text-[#0284C7] dark:text-[#38BDF8]">{ch.labelEnglish}</p>
                    <p className="text-xs text-[#475569] dark:text-[#94A3B8]">{ch.labelRoman}</p>
                  </button>
                ))
              ) : (
                <button
                  type="button"
                  onClick={() => setNodeId(currentStory.startNodeId)}
                  className="min-h-[42px] px-4 rounded-xl bg-[#0284C7] text-white text-xs font-bold inline-flex items-center gap-1.5 cursor-pointer"
                >
                  <RotateCcw className="w-4 h-4" />
                  <span>Dobara Shuru Karein (Naya Faisla Chunein)</span>
                </button>
              )}
            </div>
          </div>
        </div>
      )}

      {/* 3. Audiobook Sleep & Travel Player */}
      {activeTool === 'audiobook' && (
        <div className="rounded-2xl border border-[#DDD6FE] dark:border-[#4C1D95] bg-gradient-to-br from-[#F5F3FF] via-[#FFFCF5] to-[#ECFEFF] dark:from-[#0F172A] dark:to-[#1E1B4B]/50 p-4 sm:p-5 space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div>
              <h3 className="font-book text-lg font-bold text-[#0F172A] dark:text-white">
                Audiobook Safar &amp; Sleep Listening Mode
              </h3>
              <p className="text-xs text-[#475569] dark:text-[#94A3B8]">
                Aankhein band karke ya safar mein lagatar English kahaniyan aur sabaq sunein — timer bhi lagayein!
              </p>
            </div>
            <div className="flex items-center gap-1.5">
              <Moon className="w-4 h-4 text-[#7C3AED]" />
              {([0, 5, 15, 30] as const).map((m) => (
                <button
                  key={m}
                  type="button"
                  onClick={() => selectSleepTimer(m)}
                  className={`min-h-[34px] px-2.5 rounded-lg text-xs font-bold cursor-pointer border ${
                    sleepMinutes === m
                      ? 'bg-[#7C3AED] text-white border-[#7C3AED]'
                      : 'bg-white dark:bg-[#1E293B] border-[#CBD5E1] dark:border-[#334155]'
                  }`}
                >
                  {m === 0 ? 'Timer Off' : `${m}m`}
                </button>
              ))}
            </div>
          </div>

          <div className="flex flex-wrap gap-2">
            {AUDIOBOOK_TRACKS.map((tr) => (
              <button
                key={tr.id}
                type="button"
                onClick={() => {
                  playingRef.current = false;
                  setIsPlayingBook(false);
                  stopSpeaking();
                  setTrackId(tr.id);
                  setActiveLineIdx(0);
                }}
                className={`min-h-[40px] px-3.5 py-1.5 rounded-xl text-xs font-bold cursor-pointer border ${
                  tr.id === trackId
                    ? 'bg-[#7C3AED] text-white border-[#7C3AED]'
                    : 'bg-white dark:bg-[#1E293B] border-[#CBD5E1] dark:border-[#334155]'
                }`}
              >
                {tr.title} ({tr.durationLabel})
              </button>
            ))}
          </div>

          <div className="rounded-xl bg-white dark:bg-[#151923] border border-[#DDD6FE] dark:border-[#4C1D95] p-4 space-y-3">
            <div className="flex items-center justify-between gap-2">
              <div>
                <h4 className="font-book text-base font-bold text-[#0F172A] dark:text-white">{currentTrack.title}</h4>
                <p className="text-xs text-[#64748B] dark:text-[#94A3B8]">{currentTrack.subtitleRoman}</p>
              </div>
              <button
                type="button"
                onClick={togglePlayAudiobook}
                className="min-h-[46px] px-5 rounded-xl bg-[#7C3AED] hover:bg-[#6D28D9] text-white text-sm font-bold inline-flex items-center gap-2 cursor-pointer shadow-sm"
              >
                {isPlayingBook ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4" />}
                <span>{isPlayingBook ? 'Pause' : 'Play Continuous'}</span>
              </button>
            </div>

            {sleepRemainingSec > 0 && (
              <p className="text-xs font-bold tabular-nums text-[#7C3AED]">
                Sleep Timer: {Math.floor(sleepRemainingSec / 60)}:{String(sleepRemainingSec % 60).padStart(2, '0')} baqi
              </p>
            )}

            <div className="space-y-2 pt-1">
              {currentTrack.lines.map((line, idx) => (
                <button
                  key={idx}
                  type="button"
                  onClick={() => {
                    setActiveLineIdx(idx);
                    speakEnglish(line.english, speechRate);
                  }}
                  className={`w-full text-left p-2.5 rounded-lg border transition-colors cursor-pointer ${
                    idx === activeLineIdx
                      ? 'bg-[#F5F3FF] dark:bg-[#2E1065]/60 border-[#7C3AED]'
                      : 'bg-[#F8FAFC] dark:bg-[#1E293B]/60 border-transparent'
                  }`}
                >
                  <p className="text-sm font-bold text-[#0F172A] dark:text-white">{line.english}</p>
                  <p className="text-xs text-[#64748B] dark:text-[#94A3B8]">{line.roman}</p>
                </button>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* 4. Daily Smart Word & Muhavra Box */}
      {activeTool === 'muhavra' && (
        <div className="rounded-2xl border border-[#FDE68A] dark:border-[#92400E] bg-gradient-to-br from-[#FFFBEB] via-[#FFFCF5] to-[#ECFDF5] dark:from-[#0F172A] dark:to-[#291E09] p-4 sm:p-5 space-y-4">
          <div className="flex items-center justify-between">
            <div>
              <h3 className="font-book text-lg font-bold text-[#0F172A] dark:text-white">
                Daily Smart Word &amp; Muhavra Box
              </h3>
              <p className="text-xs text-[#475569] dark:text-[#94A3B8]">
                Har roz ek khubsurat muhavra ya smart lafz kholein aur apni guftagu mein shamil karein.
              </p>
            </div>
            <span className="text-xs font-bold tabular-nums text-[#B45309] dark:text-[#FBBF24]">
              #{muhavraIdx + 1} / {DAILY_MUHAVRAS.length}
            </span>
          </div>

          <div className="rounded-xl bg-white dark:bg-[#151923] border border-[#FDE68A] dark:border-[#92400E] p-5 text-center space-y-3">
            {revealedMuhavra ? (
              <>
                <p className="font-book text-2xl sm:text-3xl font-bold text-[#B45309] dark:text-[#FBBF24]">
                  {currentMuhavra.wordOrIdiom}
                </p>
                <p className="text-xs font-semibold text-[#0284C7] dark:text-[#38BDF8]">
                  Bolein: {currentMuhavra.spokenAs}
                </p>
                <p className="text-sm font-semibold text-[#0F172A] dark:text-white">
                  {currentMuhavra.romanMeaning}
                </p>
                <div className="rounded-xl bg-[#FFFBEB] dark:bg-[#1E293B] p-3 text-xs space-y-1 max-w-md mx-auto">
                  <p className="font-bold text-[#0F172A] dark:text-white">&quot;{currentMuhavra.exampleEnglish}&quot;</p>
                  <p className="text-[#475569] dark:text-[#94A3B8]">{currentMuhavra.exampleRoman}</p>
                </div>
                <div className="flex justify-center gap-2 pt-1">
                  <button
                    type="button"
                    onClick={() => speakEnglish(`${currentMuhavra.wordOrIdiom}. ${currentMuhavra.exampleEnglish}`, speechRate)}
                    className="min-h-[42px] px-5 rounded-xl bg-[#D97706] text-white text-xs font-bold inline-flex items-center gap-1.5 cursor-pointer"
                  >
                    <Volume2 className="w-4 h-4" />
                    <span>Awaz Sunein</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => setMuhavraIdx((i) => (i + 1) % DAILY_MUHAVRAS.length)}
                    className="min-h-[42px] px-5 rounded-xl bg-[#059669] text-white text-xs font-bold cursor-pointer"
                  >
                    Agla Muhavra Kholen
                  </button>
                </div>
              </>
            ) : (
              <button
                type="button"
                onClick={() => setRevealedMuhavra(true)}
                className="min-h-[48px] px-6 rounded-xl bg-[#D97706] text-white text-sm font-bold cursor-pointer"
              >
                Aaj Ka Tohfa Kholen
              </button>
            )}
          </div>
        </div>
      )}

      {/* 5. Cool WhatsApp Status & Bio Captions */}
      {activeTool === 'captions' && (
        <div className="rounded-2xl border border-[#FECDD3] dark:border-[#881337] bg-gradient-to-br from-[#FFF1F2] via-[#FFFCF5] to-[#F0F9FF] dark:from-[#0F172A] dark:to-[#2C0F19] p-4 sm:p-5 space-y-4">
          <div>
            <h3 className="font-book text-lg font-bold text-[#0F172A] dark:text-white">
              WhatsApp Status &amp; Cool English Captions
            </h3>
            <p className="text-xs text-[#475569] dark:text-[#94A3B8]">
              Apne status ya bio mein lagane ke liye zabardast English lines — sun kar copy karein!
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            {COOL_CAPTIONS.map((cap) => (
              <div
                key={cap.english}
                className="rounded-xl bg-white dark:bg-[#151923] border border-[#E2E8F0] dark:border-[#334155] p-3.5 space-y-2"
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="text-[11px] font-bold text-[#E11D48] dark:text-[#FDA4AF]">
                    {cap.mood}
                  </span>
                  <div className="flex items-center gap-1.5">
                    <button
                      type="button"
                      onClick={() => speakEnglish(cap.english, speechRate)}
                      className="min-h-[30px] px-2 rounded-lg bg-[#EFF6FF] dark:bg-[#1E293B] text-[#0284C7] text-xs font-bold inline-flex items-center gap-1 cursor-pointer"
                    >
                      <Volume2 className="w-3.5 h-3.5" />
                      <span>Suno</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => void navigator.clipboard?.writeText(cap.english)}
                      className="min-h-[30px] px-2.5 rounded-lg bg-[#059669] text-white text-xs font-bold cursor-pointer"
                    >
                      Copy
                    </button>
                  </div>
                </div>
                <p className="font-book text-sm sm:text-base font-bold text-[#0F172A] dark:text-white">
                  &ldquo;{cap.english}&rdquo;
                </p>
                <p className="text-xs text-[#64748B] dark:text-[#94A3B8]">{cap.roman}</p>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};
