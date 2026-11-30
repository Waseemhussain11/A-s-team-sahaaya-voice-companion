import { Mic, MicOff, Volume2, Square } from 'lucide-react';
import type { TranslationBundle } from '../i18n/translations';
import type { CommandSession } from '../types/sahaaya';

export type OralListenerPhase = 'off' | 'standby' | 'awake' | 'awaiting_reply';

interface HandsFreeBannerProps {
  t: TranslationBundle;
  micSupported: boolean;
  phase: OralListenerPhase;
  isSpeaking: boolean;
  interimTranscript: string;
  lastError: string | null;
  activeSession: CommandSession | null;
  onToggleHandsFree: () => void;
  onStopSpeaking: () => void;
}

export function HandsFreeBanner({
  t,
  micSupported,
  phase,
  isSpeaking,
  interimTranscript,
  lastError,
  activeSession,
  onToggleHandsFree,
  onStopSpeaking,
}: HandsFreeBannerProps) {
  const isActive = phase !== 'off';

  const statusText = !micSupported
    ? t.voiceStatus.micUnsupported
    : lastError
      ? lastError
      : isSpeaking
        ? t.voiceStatus.speakingNow
        : phase === 'awake'
          ? t.wakeWord.awakeStatus
          : phase === 'awaiting_reply'
            ? t.wakeWord.confirmListeningStatus
            : phase === 'standby'
              ? t.wakeWord.standbyStatus
              : t.wakeWord.offStatus;

  return (
    <section
      aria-label={t.wakeWord.title}
      className={`mb-6 rounded-2xl border p-4 sm:p-5 transition-colors ${
        isActive
          ? 'bg-blue-50 border-blue-300 dark:bg-[#0E1420] dark:border-sky-400/50'
          : 'bg-white border-slate-200 dark:bg-[#0B0D12] dark:border-white/10'
      }`}
    >
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div className="flex items-start gap-3.5 min-w-0">
          <span
            className={`w-11 h-11 rounded-xl flex items-center justify-center shrink-0 ${
              isSpeaking
                ? 'bg-amber-700 text-white dark:bg-amber-400 dark:text-slate-950'
                : isActive
                  ? 'bg-blue-700 text-white dark:bg-sky-400 dark:text-slate-950'
                  : 'bg-slate-100 text-slate-700 dark:bg-[#151923] dark:text-slate-200'
            }`}
          >
            {isSpeaking ? (
              <Volume2 className="w-5 h-5" aria-hidden="true" />
            ) : isActive ? (
              <Mic className="w-5 h-5" aria-hidden="true" />
            ) : (
              <MicOff className="w-5 h-5" aria-hidden="true" />
            )}
          </span>

          <div className="space-y-1 min-w-0">
            <p className="font-display text-base font-bold text-slate-950 dark:text-white">
              {t.wakeWord.title}
            </p>
            <p
              aria-live="polite"
              className="text-sm sm:text-base text-slate-800 dark:text-slate-200"
            >
              {statusText}
            </p>

            {interimTranscript && (
              <p className="text-sm font-semibold text-blue-800 dark:text-sky-300">
                “{interimTranscript}”
              </p>
            )}

            {isActive &&
              activeSession?.stage === 'awaiting_confirmation' &&
              !isSpeaking && (
                <p className="text-sm font-bold text-teal-900 dark:text-emerald-300">
                  {t.wakeWord.oralConfirmHint}
                </p>
              )}

            {!isActive && micSupported && (
              <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400">
                {t.wakeWord.browserPermissionNote}
              </p>
            )}
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-2.5 shrink-0">
          {isSpeaking && (
            <button
              type="button"
              onClick={onStopSpeaking}
              className="inline-flex items-center justify-center gap-2 min-h-[44px] px-4 py-2 rounded-xl text-sm font-bold bg-amber-700 text-white hover:bg-amber-800 dark:bg-amber-400 dark:text-slate-950 transition-colors whitespace-nowrap"
            >
              <Square className="w-4 h-4 fill-current" aria-hidden="true" />
              <span>{t.common.stopSpeaking}</span>
            </button>
          )}

          {micSupported && (
            <button
              type="button"
              onClick={onToggleHandsFree}
              aria-pressed={isActive}
              className={`inline-flex items-center justify-center gap-2 min-h-[48px] px-5 py-2.5 rounded-xl text-sm sm:text-base font-bold transition-colors whitespace-nowrap ${
                isActive
                  ? 'bg-white text-slate-900 border border-slate-300 hover:bg-slate-100 dark:bg-[#151923] dark:text-white dark:border-white/15 dark:hover:bg-[#1C2230]'
                  : 'bg-blue-700 text-white hover:bg-blue-800 dark:bg-sky-400 dark:text-slate-950 dark:hover:bg-sky-300'
              }`}
            >
              {isActive ? (
                <>
                  <MicOff className="w-4 h-4" aria-hidden="true" />
                  <span>{t.wakeWord.disableButton}</span>
                </>
              ) : (
                <>
                  <Mic className="w-4 h-4" aria-hidden="true" />
                  <span>{t.wakeWord.enableButton}</span>
                </>
              )}
            </button>
          )}
        </div>
      </div>
    </section>
  );
}
