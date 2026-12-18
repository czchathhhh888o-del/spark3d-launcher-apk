import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import {
  Check,
  Download,
  Loader2,
  Maximize2,
  Minimize2,
  Pause,
  Play,
  RotateCcw,
  RotateCw,
  Subtitles,
  Volume2,
  VolumeX,
  X,
} from 'lucide-react';
import type { MovieItem, SubtitleCue } from '../../data/movieCatalog';
import {
  buildMovieStreamUrl,
  formatMegabytes,
  getSavedVideoBlob,
  writeWatchProgress,
  type DownloadProgressState,
} from '../../lib/offlineGallery';

interface CinemaPlayerModalProps {
  movie: MovieItem;
  isSaved: boolean;
  initialTimeSec?: number;
  downloadProgress?: DownloadProgressState | null;
  onDownload: (movie: MovieItem, quality: '1080p' | '720p') => void;
  onClose: () => void;
}

function formatTime(seconds: number): string {
  if (!Number.isFinite(seconds) || seconds < 0) return '00:00';
  const total = Math.floor(seconds);
  const hrs = Math.floor(total / 3600);
  const mins = Math.floor((total % 3600) / 60);
  const secs = total % 60;
  if (hrs > 0) {
    return `${hrs}:${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
  }
  return `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
}

export const CinemaPlayerModal: React.FC<CinemaPlayerModalProps> = ({
  movie,
  isSaved,
  initialTimeSec = 0,
  downloadProgress,
  onDownload,
  onClose,
}) => {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const lastSpokenCueRef = useRef<number>(-1);

  const [videoSrc, setVideoSrc] = useState<string>(() => buildMovieStreamUrl(movie));
  const [isOfflineSource, setIsOfflineSource] = useState(false);
  const [isBuffering, setIsBuffering] = useState(true);
  const [streamError, setStreamError] = useState<string | null>(null);

  const [isPlaying, setIsPlaying] = useState(false);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(movie.durationSec || 0);
  const [volume, setVolume] = useState(0.9);
  const [isMuted, setIsMuted] = useState(false);
  const [playbackRate, setPlaybackRate] = useState(1);
  const [quality, setQuality] = useState<'1080p' | '720p'>(
    movie.quality.includes('720') ? '720p' : '1080p'
  );
  const [audioTrack, setAudioTrack] = useState<'hindi' | 'original'>('hindi');
  const [subtitleLang, setSubtitleLang] = useState<'hi' | 'en' | 'off'>('hi');
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [liveCues, setLiveCues] = useState<SubtitleCue[]>(movie.hindiCues);

  // Translate discovered movie synopsis into live Hindi dubbing cues
  useEffect(() => {
    setLiveCues(movie.hindiCues);
    if (!movie.isDiscovered || !movie.englishSynopsis) return;

    let cancelled = false;
    fetch('/api/translate', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        text: `${movie.title}. ${movie.englishSynopsis.slice(0, 320)}`,
        targetLang: 'hi',
      }),
    })
      .then((res) => (res.ok ? res.json() : null))
      .then((data: { translatedText?: string } | null) => {
        if (cancelled || !data?.translatedText) return;
        const sentences = data.translatedText
          .split(/[।.!?]+/)
          .map((s) => s.trim())
          .filter(Boolean);
        const generated: SubtitleCue[] = [];
        let cursor = 1;
        for (const sentence of sentences.slice(0, 5)) {
          const span = Math.max(5, Math.min(11, Math.ceil(sentence.length / 10)));
          generated.push({
            start: cursor,
            end: cursor + span,
            hi: sentence,
            en: movie.englishSynopsis.slice(0, 120),
          });
          cursor += span + 1;
        }
        if (generated.length > 0) {
          setLiveCues(generated);
        }
      })
      .catch(() => {
        // Keep default cues silently
      });

    return () => {
      cancelled = true;
    };
  }, [movie]);

  // Load offline blob from IndexedDB if movie was already saved in Gallery
  useEffect(() => {
    let cancelled = false;
    let objectUrl: string | null = null;

    async function resolveSource() {
      const savedBlob = await getSavedVideoBlob(movie.id);
      if (cancelled) return;
      if (savedBlob && savedBlob.size > 0) {
        objectUrl = URL.createObjectURL(savedBlob);
        setVideoSrc(objectUrl);
        setIsOfflineSource(true);
      } else {
        setVideoSrc(buildMovieStreamUrl(movie));
        setIsOfflineSource(false);
      }
    }

    void resolveSource();

    return () => {
      cancelled = true;
      if (objectUrl) {
        URL.revokeObjectURL(objectUrl);
      }
    };
  }, [movie]);

  useEffect(() => {
    return () => {
      if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
        window.speechSynthesis.cancel();
      }
    };
  }, []);

  useEffect(() => {
    if (audioTrack !== 'hindi' && typeof window !== 'undefined' && 'speechSynthesis' in window) {
      window.speechSynthesis.cancel();
    }
    if (videoRef.current) {
      videoRef.current.volume = audioTrack === 'hindi' ? Math.min(volume, 0.45) : volume;
    }
  }, [audioTrack, volume]);

  const activeCue = useMemo(() => {
    const t = currentTime;
    return liveCues.find((c) => t >= c.start && t <= c.end) || null;
  }, [liveCues, currentTime]);

  useEffect(() => {
    if (
      audioTrack !== 'hindi' ||
      !isPlaying ||
      isMuted ||
      typeof window === 'undefined' ||
      !('speechSynthesis' in window)
    ) {
      return;
    }

    const idx = liveCues.findIndex((c) => currentTime >= c.start && currentTime <= c.end);
    if (idx === -1 || idx === lastSpokenCueRef.current) return;

    lastSpokenCueRef.current = idx;
    const cue = liveCues[idx];
    try {
      window.speechSynthesis.cancel();
      const utterance = new SpeechSynthesisUtterance(cue.hi);
      utterance.lang = 'hi-IN';
      utterance.rate = Math.min(1.25, Math.max(0.85, playbackRate));
      utterance.volume = volume;
      window.speechSynthesis.speak(utterance);
    } catch {
      // Speech synthesis unavailable
    }
  }, [audioTrack, currentTime, isMuted, isPlaying, liveCues, playbackRate, volume]);

  const togglePlay = useCallback(() => {
    const video = videoRef.current;
    if (!video) return;
    if (video.paused) {
      void video.play();
    } else {
      video.pause();
      if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
        window.speechSynthesis.cancel();
      }
    }
  }, []);

  const seekBy = useCallback(
    (deltaSec: number) => {
      const video = videoRef.current;
      if (!video) return;
      const target = Math.max(0, Math.min(video.duration || duration, video.currentTime + deltaSec));
      video.currentTime = target;
      lastSpokenCueRef.current = -1;
    },
    [duration]
  );

  const toggleFullscreen = useCallback(async () => {
    const el = containerRef.current;
    if (!el) return;
    try {
      if (!document.fullscreenElement) {
        await el.requestFullscreen();
      } else {
        await document.exitFullscreen();
      }
    } catch {
      // Ignore fullscreen denial
    }
  }, []);

  useEffect(() => {
    const onFsChange = () => setIsFullscreen(Boolean(document.fullscreenElement));
    document.addEventListener('fullscreenchange', onFsChange);
    return () => document.removeEventListener('fullscreenchange', onFsChange);
  }, []);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        if (!document.fullscreenElement) onClose();
      } else if (e.key === ' ') {
        e.preventDefault();
        togglePlay();
      } else if (e.key === 'ArrowLeft') {
        seekBy(-10);
      } else if (e.key === 'ArrowRight') {
        seekBy(10);
      } else if (e.key.toLowerCase() === 'f') {
        void toggleFullscreen();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [onClose, seekBy, toggleFullscreen, togglePlay]);

  const isDownloadingThis = downloadProgress?.movieId === movie.id;

  return (
    <div
      ref={containerRef}
      className="fixed inset-0 z-50 bg-black flex flex-col justify-between select-none"
      role="dialog"
      aria-modal="true"
      aria-label={`Playing ${movie.title}`}
    >
      {/* Top Cinema Header Bar */}
      <div className="relative z-20 flex flex-wrap items-center justify-between gap-3 px-4 sm:px-6 py-3.5 bg-gradient-to-b from-black/90 via-black/60 to-transparent">
        <div className="min-w-0">
          <h2 className="font-display text-base sm:text-lg font-bold text-white truncate">
            {movie.title}
          </h2>
          <p className="text-xs text-[#A1A1AA] truncate mt-0.5 tabular-nums">
            {quality === '1080p' ? '1080p Full HD' : '720p HD'} ·{' '}
            {audioTrack === 'hindi' ? 'Hindi Dub Active' : `${movie.originalLang} Original`} ·{' '}
            {isOfflineSource ? 'Offline Gallery Playback' : 'Ad-Free Direct Stream'}
          </p>
        </div>

        <div className="flex items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={() => onDownload(movie, quality)}
            disabled={isDownloadingThis}
            className={`inline-flex items-center gap-1.5 h-9 px-3.5 rounded-lg text-xs font-semibold border transition-colors cursor-pointer whitespace-nowrap ${
              isSaved
                ? 'bg-emerald-500/20 border-emerald-500/40 text-emerald-200 hover:bg-emerald-500/30'
                : 'bg-[#E50914] border-[#E50914] text-white hover:bg-[#F6121D]'
            } disabled:opacity-60`}
          >
            {isDownloadingThis ? (
              <>
                <Loader2 className="w-3.5 h-3.5 animate-spin" />
                <span className="tabular-nums">
                  {downloadProgress?.percent ?? 0}% ({formatMegabytes(downloadProgress?.loadedBytes ?? 0)})
                </span>
              </>
            ) : isSaved ? (
              <>
                <Check className="w-3.5 h-3.5" />
                <span>Saved in Gallery</span>
              </>
            ) : (
              <>
                <Download className="w-3.5 h-3.5" />
                <span>Download HD</span>
              </>
            )}
          </button>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close player"
            className="inline-flex h-9 w-9 items-center justify-center rounded-lg bg-white/10 hover:bg-white/20 text-white transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>
      </div>

      {/* Main Video Stage */}
      <div className="relative flex-1 flex items-center justify-center overflow-hidden bg-black">
        <video
          ref={videoRef}
          src={videoSrc}
          autoPlay
          playsInline
          onClick={togglePlay}
          onLoadedMetadata={(e) => {
            const vid = e.currentTarget;
            if (vid.duration && Number.isFinite(vid.duration)) {
              setDuration(vid.duration);
            }
            if (initialTimeSec > 3 && initialTimeSec < (vid.duration || 0) - 5) {
              vid.currentTime = initialTimeSec;
            }
            vid.volume = audioTrack === 'hindi' ? Math.min(volume, 0.45) : volume;
            vid.playbackRate = playbackRate;
            setIsBuffering(false);
          }}
          onPlay={() => {
            setIsPlaying(true);
            setIsBuffering(false);
            setStreamError(null);
          }}
          onPause={() => setIsPlaying(false)}
          onWaiting={() => setIsBuffering(true)}
          onCanPlay={() => setIsBuffering(false)}
          onTimeUpdate={(e) => {
            const vid = e.currentTarget;
            setCurrentTime(vid.currentTime);
            if (Math.floor(vid.currentTime) % 4 === 0) {
              writeWatchProgress(movie.id, vid.currentTime, vid.duration || movie.durationSec);
            }
          }}
          onError={() => {
            setIsBuffering(false);
            setStreamError('Unable to load stream right now. Retry or download directly below.');
          }}
          className="max-h-full max-w-full w-full h-full object-contain cursor-pointer"
        >
          <track
            kind="subtitles"
            src={`/api/movies/${encodeURIComponent(movie.id)}/subtitles/hi.vtt`}
            srcLang="hi"
            label="Hindi"
          />
          <track
            kind="subtitles"
            src={`/api/movies/${encodeURIComponent(movie.id)}/subtitles/en.vtt`}
            srcLang="en"
            label="English"
          />
        </video>

        {isBuffering && !streamError && (
          <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
            <div className="flex items-center gap-2.5 rounded-xl bg-black/75 px-4 py-2.5 text-sm text-white border border-white/10">
              <Loader2 className="w-5 h-5 animate-spin text-[#E50914]" />
              <span>Loading HD stream...</span>
            </div>
          </div>
        )}

        {streamError && (
          <div className="absolute inset-0 flex items-center justify-center p-6 bg-black/80">
            <div className="max-w-md text-center space-y-3 rounded-xl bg-[#141418] border border-white/10 p-6">
              <p className="text-sm text-[#F5F5F7]">{streamError}</p>
              <div className="flex items-center justify-center gap-3">
                <button
                  type="button"
                  onClick={() => {
                    setStreamError(null);
                    setIsBuffering(true);
                    setVideoSrc(`${buildMovieStreamUrl(movie)}&retry=${Date.now()}`);
                  }}
                  className="px-4 py-2 rounded-lg bg-[#E50914] text-white text-xs font-semibold cursor-pointer"
                >
                  Retry Stream
                </button>
                <button
                  type="button"
                  onClick={() => onDownload(movie, quality)}
                  className="px-4 py-2 rounded-lg bg-white/10 text-white text-xs font-semibold cursor-pointer"
                >
                  Download Directly
                </button>
              </div>
            </div>
          </div>
        )}

        {subtitleLang !== 'off' && activeCue && (
          <div className="absolute bottom-5 inset-x-4 flex justify-center pointer-events-none">
            <p className="max-w-2xl text-center px-4 py-1.5 rounded-lg bg-black/80 text-white text-sm sm:text-base font-medium leading-relaxed shadow-lg">
              {subtitleLang === 'hi' ? activeCue.hi : activeCue.en}
            </p>
          </div>
        )}
      </div>

      {/* Bottom Controls Bar */}
      <div className="relative z-20 px-4 sm:px-6 pb-4 pt-6 bg-gradient-to-t from-black/95 via-black/80 to-transparent space-y-3">
        <div className="flex items-center gap-3">
          <span className="text-xs text-[#F5F5F7] font-mono-tabular w-12 text-right">
            {formatTime(currentTime)}
          </span>
          <input
            type="range"
            min={0}
            max={Math.max(1, duration)}
            step={0.5}
            value={Math.min(currentTime, Math.max(1, duration))}
            onChange={(e) => {
              const next = Number(e.target.value);
              if (videoRef.current) {
                videoRef.current.currentTime = next;
              }
              setCurrentTime(next);
              lastSpokenCueRef.current = -1;
            }}
            aria-label="Seek timeline"
            className="flex-1 accent-[#E50914] h-1.5 cursor-pointer"
          />
          <span className="text-xs text-[#A1A1AA] font-mono-tabular w-12">
            {formatTime(duration)}
          </span>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={togglePlay}
              aria-label={isPlaying ? 'Pause' : 'Play'}
              className="inline-flex h-10 w-10 items-center justify-center rounded-lg bg-white text-black hover:bg-white/90 transition-colors cursor-pointer"
            >
              {isPlaying ? <Pause className="w-5 h-5 fill-current" /> : <Play className="w-5 h-5 fill-current ml-0.5" />}
            </button>

            <button
              type="button"
              onClick={() => seekBy(-10)}
              aria-label="Rewind 10 seconds"
              className="inline-flex h-9 items-center gap-1 px-2.5 rounded-lg bg-white/10 hover:bg-white/20 text-white text-xs font-medium cursor-pointer"
            >
              <RotateCcw className="w-4 h-4" />
              <span className="tabular-nums">10s</span>
            </button>

            <button
              type="button"
              onClick={() => seekBy(10)}
              aria-label="Forward 10 seconds"
              className="inline-flex h-9 items-center gap-1 px-2.5 rounded-lg bg-white/10 hover:bg-white/20 text-white text-xs font-medium cursor-pointer"
            >
              <RotateCw className="w-4 h-4" />
              <span className="tabular-nums">10s</span>
            </button>

            <div className="hidden sm:flex items-center gap-2 ml-2">
              <button
                type="button"
                onClick={() => {
                  const nextMuted = !isMuted;
                  setIsMuted(nextMuted);
                  if (videoRef.current) videoRef.current.muted = nextMuted;
                }}
                aria-label={isMuted ? 'Unmute' : 'Mute'}
                className="inline-flex h-9 w-9 items-center justify-center rounded-lg bg-white/10 hover:bg-white/20 text-white cursor-pointer"
              >
                {isMuted || volume === 0 ? <VolumeX className="w-4 h-4" /> : <Volume2 className="w-4 h-4" />}
              </button>
              <input
                type="range"
                min={0}
                max={1}
                step={0.05}
                value={isMuted ? 0 : volume}
                onChange={(e) => {
                  const val = Number(e.target.value);
                  setVolume(val);
                  setIsMuted(val === 0);
                  if (videoRef.current) {
                    videoRef.current.muted = val === 0;
                    videoRef.current.volume = audioTrack === 'hindi' ? Math.min(val, 0.45) : val;
                  }
                }}
                aria-label="Volume"
                className="w-20 accent-[#E50914] cursor-pointer"
              />
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            {/* Hindi Dub / Original Audio Switcher */}
            <div className="flex items-center rounded-lg bg-white/10 p-0.5">
              <button
                type="button"
                onClick={() => setAudioTrack('hindi')}
                className={`px-2.5 py-1.5 rounded-md text-xs font-semibold transition-colors cursor-pointer whitespace-nowrap ${
                  audioTrack === 'hindi' ? 'bg-[#E50914] text-white' : 'text-[#A1A1AA] hover:text-white'
                }`}
              >
                Hindi Dub
              </button>
              <button
                type="button"
                onClick={() => setAudioTrack('original')}
                className={`px-2.5 py-1.5 rounded-md text-xs font-semibold transition-colors cursor-pointer whitespace-nowrap ${
                  audioTrack === 'original' ? 'bg-white text-black' : 'text-[#A1A1AA] hover:text-white'
                }`}
              >
                Original
              </button>
            </div>

            <button
              type="button"
              onClick={() =>
                setSubtitleLang((prev) => (prev === 'hi' ? 'en' : prev === 'en' ? 'off' : 'hi'))
              }
              className="inline-flex h-9 items-center gap-1.5 px-2.5 rounded-lg bg-white/10 hover:bg-white/20 text-white text-xs font-medium cursor-pointer whitespace-nowrap"
            >
              <Subtitles className="w-4 h-4" />
              <span>{subtitleLang === 'hi' ? 'Hindi CC' : subtitleLang === 'en' ? 'English CC' : 'CC Off'}</span>
            </button>

            <button
              type="button"
              onClick={() => setQuality((q) => (q === '1080p' ? '720p' : '1080p'))}
              className="inline-flex h-9 items-center px-2.5 rounded-lg bg-white/10 hover:bg-white/20 text-white text-xs font-semibold tabular-nums cursor-pointer whitespace-nowrap"
            >
              {quality === '1080p' ? '1080p HD' : '720p HD'}
            </button>

            <button
              type="button"
              onClick={() => {
                const next =
                  playbackRate === 1 ? 1.25 : playbackRate === 1.25 ? 1.5 : playbackRate === 1.5 ? 0.75 : 1;
                setPlaybackRate(next);
                if (videoRef.current) videoRef.current.playbackRate = next;
              }}
              className="inline-flex h-9 items-center px-2.5 rounded-lg bg-white/10 hover:bg-white/20 text-white text-xs font-semibold tabular-nums cursor-pointer whitespace-nowrap"
            >
              {playbackRate}x
            </button>

            <button
              type="button"
              onClick={() => void toggleFullscreen()}
              aria-label={isFullscreen ? 'Exit fullscreen' : 'Fullscreen'}
              className="inline-flex h-9 w-9 items-center justify-center rounded-lg bg-white/10 hover:bg-white/20 text-white cursor-pointer"
            >
              {isFullscreen ? <Minimize2 className="w-4 h-4" /> : <Maximize2 className="w-4 h-4" />}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
