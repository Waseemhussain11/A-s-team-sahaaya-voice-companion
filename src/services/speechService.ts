import { getLanguageDefinition } from '../i18n/languages';
import type { LanguageCode, VoiceSpeed } from '../types/sahaaya';

interface SpeechRecognitionAlternativeLike {
  transcript: string;
  confidence: number;
}

interface SpeechRecognitionResultLike {
  0: SpeechRecognitionAlternativeLike;
  isFinal: boolean;
  length: number;
}

interface SpeechRecognitionEventLike extends Event {
  results: ArrayLike<SpeechRecognitionResultLike>;
  resultIndex?: number;
}

interface SpeechRecognitionErrorEventLike extends Event {
  error: string;
}

interface SpeechRecognitionLike extends EventTarget {
  lang: string;
  interimResults: boolean;
  maxAlternatives: number;
  continuous: boolean;
  start: () => void;
  stop: () => void;
  abort: () => void;
  onresult: ((event: SpeechRecognitionEventLike) => void) | null;
  onerror: ((event: SpeechRecognitionErrorEventLike) => void) | null;
  onend: (() => void) | null;
}

type SpeechRecognitionConstructor = new () => SpeechRecognitionLike;

function getSpeechRecognitionConstructor(): SpeechRecognitionConstructor | null {
  if (typeof window === 'undefined') return null;
  const win = window as unknown as {
    SpeechRecognition?: SpeechRecognitionConstructor;
    webkitSpeechRecognition?: SpeechRecognitionConstructor;
  };
  return win.SpeechRecognition ?? win.webkitSpeechRecognition ?? null;
}

export function isSpeechRecognitionSupported(): boolean {
  return getSpeechRecognitionConstructor() !== null;
}

export function isSpeechSynthesisSupported(): boolean {
  return typeof window !== 'undefined' && 'speechSynthesis' in window;
}

export function getRateForVoiceSpeed(speed: VoiceSpeed): number {
  switch (speed) {
    case 'slower':
      return 0.82;
    case 'faster':
      return 1.15;
    case 'normal':
    default:
      return 0.96;
  }
}

export interface WakeWordMatch {
  matched: boolean;
  trailingCommand: string;
}

/**
 * Detects natural variations of "Hey Sahaaya" across English, Hindi, and Telugu
 * including common speech-to-text phonetic spellings ("sahaya", "sahaaya", "sahay").
 */
export function detectWakeWord(transcript: string): WakeWordMatch {
  const trimmed = transcript.trim();
  if (!trimmed) return { matched: false, trailingCommand: '' };

  const wakePatterns = [
    /(?:hey|hi|hello|ok|okay|a)\s+s[ae]h[a]{1,2}y[a]?/i,
    /\bs[ae]h[a]{1,2}y[a]?\b/i,
    /(?:हे|हाय|नमस्ते|ओके)\s*सहाया/i,
    /सहाया/i,
    /(?:హే|హలో|ఓకే)\s*సహాయ/i,
    /సహాయ/i,
  ];

  for (const pattern of wakePatterns) {
    const match = trimmed.match(pattern);
    if (match && match.index !== undefined) {
      const after = trimmed
        .slice(match.index + match[0].length)
        .replace(/^[\s,.:;!?।]+/, '')
        .trim();
      return { matched: true, trailingCommand: after };
    }
  }

  return { matched: false, trailingCommand: '' };
}

export function isAffirmativeReply(transcript: string): boolean {
  const lower = transcript.trim().toLowerCase();
  return /^(yes|yeah|yep|yup|ok|okay|sure|confirm|proceed|open it|do it|go ahead|save it|please do|हाँ|हां|जी|ठीक है|आगे बढ़ो|करो|అవును|సరే|చేయండి|కొనసాగండి)\b/i.test(
    lower
  ) || /\b(yes|confirm|proceed|हाँ|ठीक है|అవును|సరే)\b/i.test(lower);
}

export function isNegativeReply(transcript: string): boolean {
  const lower = transcript.trim().toLowerCase();
  return /^(no|nope|cancel|stop|never mind|not now|don't|do not|नहीं|मत करो|रद्द|बंद|వద్దు|ఆపు|రద్దు)\b/i.test(
    lower
  ) || /\b(no|cancel|never mind|नहीं|रद्द|వద్దు)\b/i.test(lower);
}

export function playWakeChime(): void {
  if (typeof window === 'undefined') return;
  try {
    const AudioCtx =
      window.AudioContext ||
      (window as unknown as { webkitAudioContext?: typeof AudioContext })
        .webkitAudioContext;
    if (!AudioCtx) return;
    const ctx = new AudioCtx();
    const now = ctx.currentTime;

    const osc1 = ctx.createOscillator();
    const gain1 = ctx.createGain();
    osc1.type = 'sine';
    osc1.frequency.setValueAtTime(523.25, now); // C5
    osc1.frequency.exponentialRampToValueAtTime(659.25, now + 0.14); // E5
    gain1.gain.setValueAtTime(0.08, now);
    gain1.gain.exponentialRampToValueAtTime(0.001, now + 0.28);

    osc1.connect(gain1);
    gain1.connect(ctx.destination);
    osc1.start(now);
    osc1.stop(now + 0.29);
  } catch {
    // Ignore if audio context is restricted
  }
}

let activeRecognition: SpeechRecognitionLike | null = null;
let continuousActive = false;
let continuousPausedForSpeech = false;
let continuousConfig: ContinuousListenOptions | null = null;
let restartTimer: number | null = null;

export function stopListening(): void {
  continuousActive = false;
  continuousConfig = null;
  if (restartTimer !== null) {
    window.clearTimeout(restartTimer);
    restartTimer = null;
  }
  if (activeRecognition) {
    try {
      activeRecognition.abort();
    } catch {
      try {
        activeRecognition.stop();
      } catch {
        // Ignore already-stopped errors
      }
    }
    activeRecognition = null;
  }
}

export interface ListenCallbacks {
  language: LanguageCode;
  onInterim?: (transcript: string) => void;
  onFinal: (transcript: string) => void;
  onError: (reason: 'unsupported' | 'permission_denied' | 'no_speech' | 'unknown') => void;
  onEnd: () => void;
}

export function startListening(callbacks: ListenCallbacks): boolean {
  const RecognitionCtor = getSpeechRecognitionConstructor();
  if (!RecognitionCtor) {
    callbacks.onError('unsupported');
    return false;
  }

  stopListening();

  const recognition = new RecognitionCtor();
  const langDef = getLanguageDefinition(callbacks.language);
  recognition.lang = langDef.speechLocale;
  recognition.interimResults = true;
  recognition.maxAlternatives = 1;
  recognition.continuous = false;

  recognition.onresult = (event: SpeechRecognitionEventLike) => {
    const lastIndex = event.results.length - 1;
    if (lastIndex < 0) return;
    const result = event.results[lastIndex];
    const transcript = result[0]?.transcript?.trim() ?? '';
    if (!transcript) return;

    if (result.isFinal) {
      callbacks.onFinal(transcript);
    } else if (callbacks.onInterim) {
      callbacks.onInterim(transcript);
    }
  };

  recognition.onerror = (event: SpeechRecognitionErrorEventLike) => {
    if (event.error === 'not-allowed' || event.error === 'service-not-allowed') {
      callbacks.onError('permission_denied');
    } else if (event.error === 'no-speech') {
      callbacks.onError('no_speech');
    } else if (event.error !== 'aborted') {
      callbacks.onError('unknown');
    }
  };

  recognition.onend = () => {
    if (activeRecognition === recognition) {
      activeRecognition = null;
    }
    callbacks.onEnd();
  };

  try {
    activeRecognition = recognition;
    recognition.start();
    return true;
  } catch {
    activeRecognition = null;
    callbacks.onError('unknown');
    return false;
  }
}

export interface ContinuousListenOptions {
  language: LanguageCode;
  onInterim?: (transcript: string) => void;
  onResult: (transcript: string) => void;
  onError: (reason: 'unsupported' | 'permission_denied') => void;
}

function spawnContinuousInstance(): void {
  if (!continuousActive || continuousPausedForSpeech || !continuousConfig) {
    return;
  }

  const RecognitionCtor = getSpeechRecognitionConstructor();
  if (!RecognitionCtor) {
    continuousActive = false;
    continuousConfig.onError('unsupported');
    return;
  }

  if (activeRecognition) {
    try {
      activeRecognition.abort();
    } catch {
      // Ignore
    }
    activeRecognition = null;
  }

  const recognition = new RecognitionCtor();
  const langDef = getLanguageDefinition(continuousConfig.language);
  recognition.lang = langDef.speechLocale;
  recognition.interimResults = true;
  recognition.maxAlternatives = 1;
  recognition.continuous = true;

  recognition.onresult = (event: SpeechRecognitionEventLike) => {
    if (continuousPausedForSpeech) return;
    const startIdx = event.resultIndex ?? event.results.length - 1;
    for (let i = startIdx; i < event.results.length; i++) {
      const res = event.results[i];
      const text = res[0]?.transcript?.trim() ?? '';
      if (!text) continue;
      if (res.isFinal) {
        continuousConfig?.onResult(text);
      } else {
        continuousConfig?.onInterim?.(text);
      }
    }
  };

  recognition.onerror = (event: SpeechRecognitionErrorEventLike) => {
    if (event.error === 'not-allowed' || event.error === 'service-not-allowed') {
      continuousActive = false;
      continuousConfig?.onError('permission_denied');
    }
  };

  recognition.onend = () => {
    if (activeRecognition === recognition) {
      activeRecognition = null;
    }
    if (continuousActive && !continuousPausedForSpeech) {
      if (restartTimer !== null) window.clearTimeout(restartTimer);
      restartTimer = window.setTimeout(() => {
        spawnContinuousInstance();
      }, 80);
    }
  };

  try {
    activeRecognition = recognition;
    recognition.start();
  } catch {
    activeRecognition = null;
    if (continuousActive && !continuousPausedForSpeech) {
      restartTimer = window.setTimeout(() => {
        spawnContinuousInstance();
      }, 180);
    }
  }
}

export function startContinuousWakeWordListening(
  options: ContinuousListenOptions
): boolean {
  if (!isSpeechRecognitionSupported()) {
    options.onError('unsupported');
    return false;
  }
  stopListening();
  continuousActive = true;
  continuousPausedForSpeech = false;
  continuousConfig = options;
  spawnContinuousInstance();
  return true;
}

export function updateContinuousLanguage(language: LanguageCode): void {
  if (!continuousConfig || continuousConfig.language === language) return;
  continuousConfig = { ...continuousConfig, language };
  if (continuousActive && !continuousPausedForSpeech) {
    if (activeRecognition) {
      try {
        activeRecognition.abort();
      } catch {
        // onend will respawn with new language
      }
    } else {
      spawnContinuousInstance();
    }
  }
}

let speechWatchdogTimer: number | null = null;

function clearSpeechWatchdog(): void {
  if (speechWatchdogTimer !== null) {
    window.clearTimeout(speechWatchdogTimer);
    speechWatchdogTimer = null;
  }
}

export function stopSpeaking(): void {
  clearSpeechWatchdog();
  if (!isSpeechSynthesisSupported()) return;
  try {
    window.speechSynthesis.cancel();
  } catch {
    // Ignore cancel errors
  }
  if (continuousPausedForSpeech) {
    continuousPausedForSpeech = false;
    if (continuousActive) {
      if (restartTimer !== null) window.clearTimeout(restartTimer);
      restartTimer = window.setTimeout(() => {
        spawnContinuousInstance();
      }, 80);
    }
  }
}

export interface SpeakOptions {
  text: string;
  language: LanguageCode;
  speed: VoiceSpeed;
  onStart?: () => void;
  onEnd?: () => void;
  onError?: () => void;
}

export function speakText(options: SpeakOptions): boolean {
  clearSpeechWatchdog();
  if (!isSpeechSynthesisSupported() || !options.text.trim()) {
    options.onError?.();
    return false;
  }

  // Pause continuous mic so Sahaaya does not listen to its own spoken output
  if (continuousActive) {
    continuousPausedForSpeech = true;
    if (activeRecognition) {
      try {
        activeRecognition.abort();
      } catch {
        // Ignore
      }
      activeRecognition = null;
    }
  }

  try {
    window.speechSynthesis.cancel();
  } catch {
    // Ignore
  }

  const utterance = new SpeechSynthesisUtterance(options.text);
  const langDef = getLanguageDefinition(options.language);
  utterance.lang = langDef.speechLocale;
  utterance.rate = getRateForVoiceSpeed(options.speed);
  utterance.pitch = 1;

  const voices = window.speechSynthesis.getVoices();
  if (voices.length > 0) {
    const exactMatch = voices.find(
      (v) => v.lang.toLowerCase() === langDef.speechLocale.toLowerCase()
    );
    const prefixMatch = voices.find((v) =>
      v.lang.toLowerCase().startsWith(options.language.toLowerCase())
    );
    if (exactMatch || prefixMatch) {
      utterance.voice = exactMatch ?? prefixMatch ?? null;
    }
  }

  let finished = false;
  const finishOnce = (isError: boolean) => {
    if (finished) return;
    finished = true;
    clearSpeechWatchdog();
    if (continuousPausedForSpeech) {
      continuousPausedForSpeech = false;
      if (continuousActive) {
        if (restartTimer !== null) window.clearTimeout(restartTimer);
        restartTimer = window.setTimeout(() => {
          spawnContinuousInstance();
        }, 80);
      }
    }
    if (isError) {
      options.onError?.();
    } else {
      options.onEnd?.();
    }
  };

  utterance.onstart = () => options.onStart?.();
  utterance.onend = () => finishOnce(false);
  utterance.onerror = () => finishOnce(true);

  // Safety watchdog in case browser speechSynthesis drops onend
  const maxWaitMs = Math.max(4500, options.text.length * 110);
  speechWatchdogTimer = window.setTimeout(() => {
    finishOnce(false);
  }, maxWaitMs);

  try {
    window.speechSynthesis.speak(utterance);
    return true;
  } catch {
    finishOnce(true);
    return false;
  }
}

export function triggerAnchorNavigation(
  href: string,
  openInNewTab: boolean
): { hasUserActivation: boolean } {
  const navWithActivation = navigator as Navigator & {
    userActivation?: { isActive: boolean };
  };
  const hasUserActivation = navWithActivation.userActivation?.isActive ?? false;

  const anchor = document.createElement('a');
  anchor.href = href;
  if (openInNewTab) {
    anchor.target = '_blank';
    anchor.rel = 'noopener noreferrer';
  }
  anchor.style.display = 'none';
  document.body.appendChild(anchor);
  anchor.click();
  document.body.removeChild(anchor);

  return { hasUserActivation };
}
