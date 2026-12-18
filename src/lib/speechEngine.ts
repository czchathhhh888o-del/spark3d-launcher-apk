import { apiUrl, isOfflineOnlyMode } from './apiBase';

export type NaturalVoiceId = 'Charon' | 'Kore' | 'Fenrir' | 'Zephyr' | 'Puck';
export type SpeechEngineMode = 'natural' | 'device';

export interface NaturalVoiceOption {
  id: NaturalVoiceId;
  label: string;
  romanSubtitle: string;
  tag: string;
}

export const NATURAL_VOICE_OPTIONS: NaturalVoiceOption[] = [
  {
    id: 'Charon',
    label: 'Hamza (UK Teacher)',
    romanSubtitle: 'Gehri, saaf aur real insani British aawaz — har lafz bilkul wazeh',
    tag: 'Best Default',
  },
  {
    id: 'Kore',
    label: 'Ayesha (US Teacher)',
    romanSubtitle: 'Naram, saaf aur real teacher jaisi natural American aawaz',
    tag: 'Clear Female',
  },
  {
    id: 'Fenrir',
    label: 'Tariq (Story Narrator)',
    romanSubtitle: 'Pur-sukoon aur barpoor UK aawaz — lambi stories sunne ke liye behtareen',
    tag: 'Real Stories',
  },
  {
    id: 'Zephyr',
    label: 'Sana (Gentle Tutor)',
    romanSubtitle: 'Aahista aur pyari natural US aawaz — beginners ke liye aasaan',
    tag: 'Soft Pace',
  },
  {
    id: 'Puck',
    label: 'Bilal (Friend Chat)',
    romanSubtitle: 'Dostana aur rozmarra guftagu jaisi natural Australian bol-chaal aawaz',
    tag: 'Casual Chat',
  },
];

export interface SpeechPlaybackState {
  status: 'idle' | 'loading' | 'playing';
  activeText: string;
  usingFallback: boolean;
  errorNotice: string | null;
}

const STORAGE_VOICE_ID = 'lafz_kitab_natural_voice_v1';
const STORAGE_ENGINE_MODE = 'lafz_kitab_speech_mode_v1';

const VALID_VOICE_IDS = new Set<NaturalVoiceId>(['Charon', 'Kore', 'Fenrir', 'Zephyr', 'Puck']);

let audioCtx: AudioContext | null = null;
let activeBufferSource: AudioBufferSourceNode | null = null;
let activeFetchController: AbortController | null = null;
let playbackToken = 0;

// In-memory audio payload cache so tapped words/sentences replay instantly
const CLIENT_CACHE_MAX = 90;

let currentState: SpeechPlaybackState = {
  status: 'idle',
  activeText: '',
  usingFallback: false,
  errorNotice: null,
};

const stateListeners = new Set<(state: SpeechPlaybackState) => void>();

function emitState(partial: Partial<SpeechPlaybackState>): void {
  currentState = { ...currentState, ...partial };
  for (const listener of stateListeners) {
    listener(currentState);
  }
}

export function getSpeechState(): SpeechPlaybackState {
  return currentState;
}

export function subscribeSpeechState(
  listener: (state: SpeechPlaybackState) => void
): () => void {
  stateListeners.add(listener);
  listener(currentState);
  return () => {
    stateListeners.delete(listener);
  };
}

export function getSelectedVoiceId(): NaturalVoiceId {
  try {
    const raw = window.localStorage.getItem(STORAGE_VOICE_ID);
    if (raw && VALID_VOICE_IDS.has(raw as NaturalVoiceId)) {
      return raw as NaturalVoiceId;
    }
  } catch {
    // ignore
  }
  return 'Charon';
}

export function setSelectedVoiceId(voiceId: NaturalVoiceId): void {
  try {
    window.localStorage.setItem(STORAGE_VOICE_ID, voiceId);
  } catch {
    // ignore
  }
}

export function getSpeechEngineMode(): SpeechEngineMode {
  try {
    const raw = window.localStorage.getItem(STORAGE_ENGINE_MODE);
    if (raw === 'device' || raw === 'natural') {
      return raw;
    }
  } catch {
    // ignore
  }
  return 'natural';
}

export function setSpeechEngineMode(mode: SpeechEngineMode): void {
  try {
    window.localStorage.setItem(STORAGE_ENGINE_MODE, mode);
  } catch {
    // ignore
  }
}

interface CachedAudioPayload {
  buffer: ArrayBuffer;
  mimeType: string;
  provider: 'gemini' | 'fallback';
}

const typedClientAudioCache = new Map<string, CachedAudioPayload>();
let sharedAudioEl: HTMLAudioElement | null = null;
let activeStreamTimer: number | null = null;
let deviceSpeakDelayTimer: number | null = null;

if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
  try {
    window.speechSynthesis.getVoices();
    window.speechSynthesis.addEventListener?.('voiceschanged', () => {
      window.speechSynthesis.getVoices();
    });
  } catch {
    // ignore
  }
}

function getOrCreateSharedAudioEl(): HTMLAudioElement | null {
  if (typeof window === 'undefined') return null;
  if (!sharedAudioEl) {
    const el = new Audio();
    el.preload = 'auto';
    el.setAttribute('playsinline', 'true');
    el.setAttribute('webkit-playsinline', 'true');
    el.muted = false;
    el.volume = 1;
    sharedAudioEl = el;
  }
  return sharedAudioEl;
}

function buildTtsStreamUrl(
  text: string,
  voiceName: NaturalVoiceId,
  rate: 0.75 | 1
): string {
  const params = new URLSearchParams({
    text,
    voiceName,
    rate: String(rate),
  });
  return apiUrl(`/api/tts?${params.toString()}`);
}

function unlockAudioContextSync(ctx: AudioContext): void {
  try {
    if (ctx.state !== 'running') {
      void ctx.resume();
    }
    const silentBuffer = ctx.createBuffer(1, 1, 22050);
    const silentSource = ctx.createBufferSource();
    silentSource.buffer = silentBuffer;
    silentSource.connect(ctx.destination);
    silentSource.start(0);
  } catch {
    // Ignore unlock errors
  }
}

function getOrCreateAudioContext(): AudioContext | null {
  if (typeof window === 'undefined') return null;
  const Ctx =
    window.AudioContext ||
    (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
  if (!Ctx) return null;
  if (!audioCtx) {
    audioCtx = new Ctx();
  }
  unlockAudioContextSync(audioCtx);
  return audioCtx;
}

function splitSpeechChunks(input: string, maxLen = 170): string[] {
  const normalized = input.replace(/\s+/g, ' ').trim();
  if (!normalized) return [];
  if (normalized.length <= maxLen) return [normalized];

  const sentences = normalized.split(/(?<=[.!?])\s+/);
  const chunks: string[] = [];
  let buffer = '';

  for (const sentence of sentences) {
    if (!sentence) continue;
    if (sentence.length > maxLen) {
      if (buffer) {
        chunks.push(buffer.trim());
        buffer = '';
      }
      const words = sentence.split(' ');
      let part = '';
      for (const word of words) {
        if ((part + ' ' + word).trim().length > maxLen && part) {
          chunks.push(part.trim());
          part = word;
        } else {
          part = part ? `${part} ${word}` : word;
        }
      }
      if (part) chunks.push(part.trim());
      continue;
    }

    if ((buffer + ' ' + sentence).trim().length > maxLen && buffer) {
      chunks.push(buffer.trim());
      buffer = sentence;
    } else {
      buffer = buffer ? `${buffer} ${sentence}` : sentence;
    }
  }

  if (buffer) {
    chunks.push(buffer.trim());
  }
  return chunks;
}

function storeTypedAudioInCache(key: string, payload: CachedAudioPayload): void {
  typedClientAudioCache.set(key, payload);
  if (typedClientAudioCache.size > CLIENT_CACHE_MAX) {
    const oldest = typedClientAudioCache.keys().next().value;
    if (oldest) typedClientAudioCache.delete(oldest);
  }
}

const inFlightTtsRequests = new Map<string, Promise<CachedAudioPayload>>();

const FALLBACK_VOICE_DETUNE: Record<NaturalVoiceId, number> = {
  Charon: -115,
  Fenrir: -55,
  Kore: 145,
  Zephyr: 75,
  Puck: 25,
};

async function fetchNaturalTtsPayload(
  text: string,
  voiceName: NaturalVoiceId,
  rate: 0.75 | 1,
  signal?: AbortSignal
): Promise<CachedAudioPayload> {
  const cacheKey = `${voiceName}|${rate}|${text}`;
  const cached = typedClientAudioCache.get(cacheKey);
  if (cached) {
    typedClientAudioCache.delete(cacheKey);
    typedClientAudioCache.set(cacheKey, cached);
    return cached;
  }

  let sharedPromise = inFlightTtsRequests.get(cacheKey);
  if (!sharedPromise) {
    sharedPromise = (async () => {
      const timeoutController = new AbortController();
      const timeoutId = window.setTimeout(() => timeoutController.abort(), 5500);
      let res: Response;
      try {
        res = await fetch(apiUrl('/api/tts'), {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ text, voiceName, rate }),
          signal: timeoutController.signal,
        });
      } finally {
        window.clearTimeout(timeoutId);
      }

      if (!res.ok) {
        let errMsg = 'Natural voice temporary issue.';
        try {
          const json = (await res.json()) as { error?: string };
          if (json.error) errMsg = json.error;
        } catch {
          // ignore parse failure
        }
        throw new Error(errMsg);
      }

      const mimeType = (res.headers.get('content-type') || 'audio/wav').split(';')[0].trim();
      const providerHeader = (res.headers.get('x-tts-provider') || '').toLowerCase();
      const provider: 'gemini' | 'fallback' =
        providerHeader === 'gemini' || mimeType.includes('wav') ? 'gemini' : 'fallback';
      const buffer = await res.arrayBuffer();
      if (buffer.byteLength < 64) {
        throw new Error('Empty audio payload.');
      }
      const payload: CachedAudioPayload = { buffer, mimeType, provider };
      storeTypedAudioInCache(cacheKey, payload);
      return payload;
    })().finally(() => {
      inFlightTtsRequests.delete(cacheKey);
    });
    inFlightTtsRequests.set(cacheKey, sharedPromise);
  }

  if (!signal) {
    return sharedPromise;
  }

  return new Promise<CachedAudioPayload>((resolve, reject) => {
    if (signal.aborted) {
      reject(new DOMException('Aborted', 'AbortError'));
      return;
    }
    const onAbort = () => reject(new DOMException('Aborted', 'AbortError'));
    signal.addEventListener('abort', onAbort, { once: true });
    sharedPromise!
      .then((res) => {
        signal.removeEventListener('abort', onAbort);
        resolve(res);
      })
      .catch((err) => {
        signal.removeEventListener('abort', onAbort);
        reject(err);
      });
  });
}

// (handled inside sharedPromise above)

function clearStreamTimer(): void {
  if (activeStreamTimer !== null) {
    window.clearTimeout(activeStreamTimer);
    activeStreamTimer = null;
  }
}

function cleanupHtmlAudio(): void {
  clearStreamTimer();
  if (sharedAudioEl) {
    try {
      sharedAudioEl.onplaying = null;
      sharedAudioEl.onloadedmetadata = null;
      sharedAudioEl.onended = null;
      sharedAudioEl.onerror = null;
      sharedAudioEl.pause();
    } catch {
      // ignore
    }
  }
}

async function playPayloadViaBlobAudio(
  payload: CachedAudioPayload,
  token: number,
  rate: 0.75 | 1
): Promise<void> {
  if (token !== playbackToken) return;
  const audioEl = getOrCreateSharedAudioEl();
  if (!audioEl) throw new Error('Audio element unavailable');

  const blob = new Blob([payload.buffer], { type: payload.mimeType || 'audio/wav' });
  const blobUrl = URL.createObjectURL(blob);
  const desiredRate = payload.provider === 'gemini' ? 1 : rate === 0.75 ? 0.85 : 1;

  try {
    await new Promise<void>((resolve, reject) => {
      if (token !== playbackToken) {
        resolve();
        return;
      }
      audioEl.defaultPlaybackRate = desiredRate;
      audioEl.playbackRate = desiredRate;
      audioEl.muted = false;
      audioEl.volume = 1;
      audioEl.onloadedmetadata = () => {
        audioEl.playbackRate = desiredRate;
      };
      audioEl.onended = () => resolve();
      audioEl.onerror = () => reject(new Error('Blob audio playback failed'));
      audioEl.src = blobUrl;
      const playPromise = audioEl.play();
      if (playPromise && typeof playPromise.catch === 'function') {
        playPromise.catch((err) => reject(err));
      }
    });
  } finally {
    cleanupHtmlAudio();
    URL.revokeObjectURL(blobUrl);
  }
}

async function playPayloadViaAudioContext(
  ctx: AudioContext | null,
  payload: CachedAudioPayload,
  token: number,
  rate: 0.75 | 1,
  voiceId: NaturalVoiceId
): Promise<void> {
  if (token !== playbackToken) return;
  if (!ctx) {
    await playPayloadViaBlobAudio(payload, token, rate);
    return;
  }

  try {
    if (ctx.state !== 'running') {
      await ctx.resume();
    }
    if (ctx.state !== 'running') {
      throw new Error('AudioContext remained suspended');
    }
    const cloned = payload.buffer.slice(0);
    const decoded = await ctx.decodeAudioData(cloned);
    if (token !== playbackToken) return;

    await new Promise<void>((resolve) => {
      if (token !== playbackToken) {
        resolve();
        return;
      }
      const source = ctx.createBufferSource();
      source.buffer = decoded;
      const playbackSpeed = payload.provider === 'gemini' ? 1 : rate === 0.75 ? 0.85 : 1;
      source.playbackRate.value = playbackSpeed;
      if (payload.provider === 'fallback' && 'detune' in source && source.detune) {
        source.detune.value = FALLBACK_VOICE_DETUNE[voiceId] || 0;
      }
      source.connect(ctx.destination);
      activeBufferSource = source;

      let settled = false;
      const expectedMs = Math.max(3500, Math.ceil((decoded.duration / playbackSpeed) * 1000) + 2000);
      const safetyTimer = window.setTimeout(() => {
        if (settled) return;
        settled = true;
        if (activeBufferSource === source) {
          activeBufferSource = null;
        }
        resolve();
      }, expectedMs);

      source.onended = () => {
        if (settled) return;
        settled = true;
        window.clearTimeout(safetyTimer);
        if (activeBufferSource === source) {
          activeBufferSource = null;
        }
        resolve();
      };
      source.start(0);
    });
  } catch {
    if (token !== playbackToken) return;
    await playPayloadViaBlobAudio(payload, token, rate);
  }
}

function pickBestDeviceVoice(
  voices: SpeechSynthesisVoice[],
  preferredVoiceId?: NaturalVoiceId
): SpeechSynthesisVoice | undefined {
  const englishVoices = voices.filter((v) => v.lang.toLowerCase().startsWith('en'));
  if (englishVoices.length === 0) return undefined;

  const wantsFemale = preferredVoiceId === 'Kore' || preferredVoiceId === 'Zephyr';
  const wantsUk = preferredVoiceId === 'Charon' || preferredVoiceId === 'Fenrir';
  const wantsAu = preferredVoiceId === 'Puck';

  const scoreVoice = (v: SpeechSynthesisVoice): number => {
    const name = v.name.toLowerCase();
    const lang = v.lang.toLowerCase();
    let score = 0;
    if (name.includes('natural')) score += 60;
    if (name.includes('neural')) score += 55;
    if (name.includes('google us english') || name.includes('google uk english')) score += 45;
    if (name.includes('samantha') || name.includes('daniel') || name.includes('karen') || name.includes('serena')) score += 40;
    if (name.includes('enhanced') || name.includes('premium')) score += 35;
    if (!v.localService) score += 15;
    if (wantsUk && lang.startsWith('en-gb')) score += 25;
    if (wantsAu && lang.startsWith('en-au')) score += 25;
    if (wantsFemale && (name.includes('female') || name.includes('samantha') || name.includes('karen') || name.includes('serena') || name.includes('zira') || name.includes('victoria'))) {
      score += 20;
    }
    if (!wantsFemale && (name.includes('male') || name.includes('daniel') || name.includes('david') || name.includes('alex') || name.includes('george'))) {
      score += 20;
    }
    if (lang.startsWith('en-us') || lang.startsWith('en-gb')) score += 10;
    if (name.includes('espeak') || name.includes('compact')) score -= 50;
    return score;
  };

  return [...englishVoices].sort((a, b) => scoreVoice(b) - scoreVoice(a))[0];
}

function speakViaDeviceFallback(
  text: string,
  rate: 0.75 | 1,
  token: number,
  notice: string | null,
  onEnd?: () => void
): void {
  if (typeof window === 'undefined' || !('speechSynthesis' in window)) {
    emitState({
      status: 'idle',
      activeText: '',
      usingFallback: true,
      errorNotice: notice || 'Is browser mein audio voice available nahi hai.',
    });
    onEnd?.();
    return;
  }

  try {
    const synth = window.speechSynthesis;
    const needsCancel = synth.speaking || synth.pending;
    if (needsCancel) {
      synth.cancel();
    }

    const startUtterance = (usePreferredVoice = true) => {
      if (token !== playbackToken) return;
      synth.resume();

      const utterance = new SpeechSynthesisUtterance(text);
      const voices = synth.getVoices();
      const preferred = usePreferredVoice
        ? pickBestDeviceVoice(voices, getSelectedVoiceId())
        : undefined;
      if (preferred) {
        utterance.voice = preferred;
      }
      utterance.lang = preferred?.lang || 'en-US';
      utterance.rate = rate;
      utterance.pitch = 1;
      utterance.volume = 1;

      emitState({
        status: 'playing',
        activeText: text,
        usingFallback: true,
        errorNotice: notice,
      });

      let settled = false;
      let started = false;
      const safetyMs = Math.min(18000, Math.max(4500, text.length * 140));
      const safetyTimer = window.setTimeout(() => {
        if (settled) return;
        settled = true;
        if (token === playbackToken) {
          emitState({
            status: 'idle',
            activeText: '',
            usingFallback: false,
            errorNotice: !started && voices.length === 0
              ? 'Browser/Phone mein voice pack band hai — Natural Voice ya device speaker check karein.'
              : notice,
          });
        }
        onEnd?.();
      }, safetyMs);

      utterance.onstart = () => {
        started = true;
      };
      utterance.onend = () => {
        if (settled) return;
        settled = true;
        window.clearTimeout(safetyTimer);
        if (token === playbackToken) {
          emitState({ status: 'idle', activeText: '', usingFallback: false });
        }
        onEnd?.();
      };
      utterance.onerror = () => {
        if (settled) return;
        settled = true;
        window.clearTimeout(safetyTimer);
        if (usePreferredVoice && preferred && token === playbackToken) {
          startUtterance(false);
          return;
        }
        if (token === playbackToken) {
          emitState({
            status: 'idle',
            activeText: '',
            usingFallback: false,
            errorNotice: 'Phone voice nahi chal saki. Device volume aur Natural Voice check karein.',
          });
        }
        onEnd?.();
      };
      synth.speak(utterance);
    };

    if (needsCancel) {
      deviceSpeakDelayTimer = window.setTimeout(() => {
        deviceSpeakDelayTimer = null;
        startUtterance();
      }, 50);
    } else {
      startUtterance();
    }
  } catch {
    if (token === playbackToken) {
      emitState({ status: 'idle', activeText: '', usingFallback: false });
    }
    onEnd?.();
  }
}

export function stopSpeaking(): void {
  playbackToken += 1;

  if (deviceSpeakDelayTimer !== null) {
    window.clearTimeout(deviceSpeakDelayTimer);
    deviceSpeakDelayTimer = null;
  }

  if (activeFetchController) {
    activeFetchController.abort();
    activeFetchController = null;
  }

  if (activeBufferSource) {
    try {
      activeBufferSource.onended = null;
      activeBufferSource.stop();
    } catch {
      // ignore already stopped source
    }
    activeBufferSource = null;
  }

  cleanupHtmlAudio();

  if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
    try {
      if (window.speechSynthesis.speaking || window.speechSynthesis.pending) {
        window.speechSynthesis.cancel();
      }
    } catch {
      // ignore
    }
  }

  emitState({
    status: 'idle',
    activeText: '',
    usingFallback: false,
  });
}

function runAudioContextFallbackFlow(
  ctx: AudioContext | null,
  chunks: string[],
  startIndex: number,
  voiceId: NaturalVoiceId,
  rate: 0.75 | 1,
  token: number,
  fullText: string,
  onEnd?: () => void
): void {
  const controller = new AbortController();
  activeFetchController = controller;

  void (async () => {
    try {
      for (let i = startIndex; i < chunks.length; i++) {
        if (token !== playbackToken) return;
        const payload = await fetchNaturalTtsPayload(
          chunks[i],
          voiceId,
          rate,
          controller.signal
        );
        if (token !== playbackToken) return;

        emitState({
          status: 'playing',
          activeText: chunks[i],
          usingFallback: false,
          errorNotice: null,
        });

        await playPayloadViaAudioContext(ctx, payload, token, rate, voiceId);
        if (token !== playbackToken) return;
      }

      if (token === playbackToken) {
        activeFetchController = null;
        emitState({
          status: 'idle',
          activeText: '',
          usingFallback: false,
          errorNotice: null,
        });
        onEnd?.();
      }
    } catch {
      if (token !== playbackToken || controller.signal.aborted) return;
      activeFetchController = null;
      const offlineNotice =
        typeof navigator !== 'undefined' && navigator.onLine === false
          ? 'Internet band hai — built-in phone voice chal rahi hai.'
          : null;
      speakViaDeviceFallback(fullText, rate, token, offlineNotice, onEnd);
    }
  })();
}

export function prefetchSpeech(text: string, rate: 0.75 | 1 = 1): void {
  const cleanText = text.replace(/\s+/g, ' ').trim();
  if (!cleanText || typeof window === 'undefined') return;
  if (getSpeechEngineMode() === 'device' || isOfflineOnlyMode()) return;
  const voiceId = getSelectedVoiceId();
  const chunks = splitSpeechChunks(cleanText, 170);
  if (chunks.length > 0) {
    void fetchNaturalTtsPayload(chunks[0], voiceId, rate).catch(() => undefined);
  }
}

export function speakEnglish(text: string, rate: 0.75 | 1 = 1, onEnd?: () => void): void {
  const cleanText = text.replace(/\s+/g, ' ').trim();
  if (!cleanText || typeof window === 'undefined') {
    onEnd?.();
    return;
  }

  // Cancel any ongoing playback immediately
  stopSpeaking();
  const token = playbackToken;

  const mode = getSpeechEngineMode();

  if (mode === 'device' || isOfflineOnlyMode()) {
    speakViaDeviceFallback(
      cleanText,
      rate,
      token,
      isOfflineOnlyMode() ? 'Offline Mode ON — phone voice chal rahi hai.' : null,
      onEnd
    );
    return;
  }

  // Synchronously unlock AudioContext AND prime HTML5 audio element inside tap gesture
  const ctx = getOrCreateAudioContext();
  const el = getOrCreateSharedAudioEl();
  if (el && el.paused && !el.src) {
    try {
      el.muted = true;
      el.src = 'data:audio/wav;base64,UklGRigAAABXQVZFZm10IBIAAAABAAEARKwAAIhYAQACABAAAABkYXRhAgAAAAEA';
      void el.play().catch(() => undefined);
    } catch {
      // ignore
    }
  }

  const voiceId = getSelectedVoiceId();
  const chunks = splitSpeechChunks(cleanText, 170);
  if (chunks.length === 0) {
    onEnd?.();
    return;
  }

  emitState({
    status: 'loading',
    activeText: cleanText,
    usingFallback: false,
    errorNotice: null,
  });

  // Use reliable fetch -> Web Audio API (with Blob <audio> backup)
  runAudioContextFallbackFlow(ctx, chunks, 0, voiceId, rate, token, cleanText, onEnd);
}

/**
 * Synthesizes a subtle, crisp paper page-turn sound using Web Audio API
 * so swiping pages feels like turning a real book page without external audio files.
 */
export function playPageTurnSound(): void {
  if (typeof window === 'undefined') return;
  try {
    const ctx = getOrCreateAudioContext();
    if (!ctx) return;

    const duration = 0.14;
    const sampleRate = ctx.sampleRate;
    const bufferSize = Math.floor(sampleRate * duration);
    const buffer = ctx.createBuffer(1, bufferSize, sampleRate);
    const data = buffer.getChannelData(0);

    for (let i = 0; i < bufferSize; i++) {
      const t = i / bufferSize;
      const envelope = Math.sin(Math.PI * t) * (1 - t * 0.45);
      data[i] = (Math.random() * 2 - 1) * envelope * 0.12;
    }

    const source = ctx.createBufferSource();
    source.buffer = buffer;

    const filter = ctx.createBiquadFilter();
    filter.type = 'bandpass';
    filter.frequency.setValueAtTime(1600, ctx.currentTime);
    filter.frequency.exponentialRampToValueAtTime(2900, ctx.currentTime + duration);
    filter.Q.value = 1.4;

    const gain = ctx.createGain();
    gain.gain.setValueAtTime(0.28, ctx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.01, ctx.currentTime + duration);

    source.connect(filter);
    filter.connect(gain);
    gain.connect(ctx.destination);
    source.start();
  } catch {
    // Ignore audio context restrictions
  }
}

interface SpeechRecognitionAlternativeLike {
  transcript: string;
}

interface SpeechRecognitionResultLike {
  0: SpeechRecognitionAlternativeLike;
  isFinal: boolean;
}

interface SpeechRecognitionEventLike {
  results: ArrayLike<SpeechRecognitionResultLike>;
}

interface SpeechRecognitionInstanceLike {
  lang: string;
  interimResults: boolean;
  maxAlternatives: number;
  continuous: boolean;
  onresult: ((event: SpeechRecognitionEventLike) => void) | null;
  onerror: ((event: { error?: string }) => void) | null;
  onend: (() => void) | null;
  start: () => void;
  stop: () => void;
  abort: () => void;
}

type SpeechRecognitionCtor = new () => SpeechRecognitionInstanceLike;

function getSpeechRecognitionCtor(): SpeechRecognitionCtor | null {
  if (typeof window === 'undefined') return null;
  const win = window as unknown as {
    SpeechRecognition?: SpeechRecognitionCtor;
    webkitSpeechRecognition?: SpeechRecognitionCtor;
  };
  return win.SpeechRecognition || win.webkitSpeechRecognition || null;
}

export function isSpeechRecognitionSupported(): boolean {
  return getSpeechRecognitionCtor() !== null;
}

export function startEnglishSpeechCheck(handlers: {
  onTranscript: (transcript: string, isFinal: boolean) => void;
  onError: (reasonRoman: string) => void;
  onEnd: () => void;
}): () => void {
  const Ctor = getSpeechRecognitionCtor();
  if (!Ctor) {
    handlers.onError(
      'Is browser mein live microphone check available nahi hai. Chrome ya Edge browser use karein, ya Audio sun kar saath-saath bolein.'
    );
    handlers.onEnd();
    return () => {};
  }

  try {
    stopSpeaking();
    const recognition = new Ctor();
    recognition.lang = 'en-US';
    recognition.interimResults = true;
    recognition.maxAlternatives = 1;
    recognition.continuous = false;

    recognition.onresult = (event) => {
      let full = '';
      let isFinal = false;
      for (let i = 0; i < event.results.length; i++) {
        const res = event.results[i];
        full += res[0]?.transcript || '';
        if (res.isFinal) isFinal = true;
      }
      handlers.onTranscript(full.trim(), isFinal);
    };

    recognition.onerror = (ev) => {
      const err = ev?.error || 'unknown';
      if (err === 'not-allowed' || err === 'service-not-allowed') {
        handlers.onError(
          'Microphone ki ijazat (permission) band hai. Browser address bar mein mic allow karein.'
        );
      } else if (err === 'no-speech') {
        handlers.onError('Aawaz sunai nahi di. Mic ke qareeb thoda saaf bolein.');
      } else {
        handlers.onError('Mic check mein rukawat aayi — dobara koshish karein.');
      }
    };

    recognition.onend = () => {
      handlers.onEnd();
    };

    recognition.start();
    return () => {
      try {
        recognition.stop();
      } catch {
        // ignore
      }
    };
  } catch {
    handlers.onError('Microphone shuru nahi ho saka. Dobara try karein.');
    handlers.onEnd();
    return () => {};
  }
}

export interface SpokenComparisonResult {
  accuracy: number;
  wordMatches: Array<{ targetWord: string; matched: boolean }>;
  feedbackRoman: string;
}

function normalizeForMatch(text: string): string[] {
  return text
    .toLowerCase()
    .replace(/['’]/g, '')
    .replace(/[^a-z0-9\s]/g, ' ')
    .split(/\s+/)
    .filter(Boolean);
}

export function compareSpokenSentence(
  targetEnglish: string,
  spokenText: string
): SpokenComparisonResult {
  const targetDisplayWords = targetEnglish.trim().split(/\s+/).filter(Boolean);
  const spokenTokens = normalizeForMatch(spokenText);
  const spokenSet = new Set(spokenTokens);

  let matchedCount = 0;
  const wordMatches = targetDisplayWords.map((raw) => {
    const clean = normalizeForMatch(raw)[0] || '';
    const matched = clean ? spokenSet.has(clean) : true;
    if (matched) matchedCount++;
    return { targetWord: raw, matched };
  });

  const accuracy =
    targetDisplayWords.length > 0
      ? Math.round((matchedCount / targetDisplayWords.length) * 100)
      : 0;

  let feedbackRoman = '';
  if (accuracy >= 85) {
    feedbackRoman = 'Zabardast! Aapka talaffuz aur poora jumla bilkul saaf aur sahi raha.';
  } else if (accuracy >= 55) {
    feedbackRoman =
      'Achhi koshish! Jo lafz peele/laal mein hain unhein 0.75x slow audio mein sun kar dobara bolein.';
  } else {
    feedbackRoman =
      'Koi baat nahi — pehle "Slow 0.75x" aawaz sunein, phir aahista-aahista saath bolein.';
  }

  return { accuracy, wordMatches, feedbackRoman };
}
