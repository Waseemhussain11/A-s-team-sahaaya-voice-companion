import { Volume2, Square } from 'lucide-react';
import type { TranslationBundle } from '../i18n/translations';

interface SpeakButtonProps {
  text: string;
  isSpeaking: boolean;
  ttsSupported: boolean;
  onSpeak: (text: string) => void;
  onStop: () => void;
  t: TranslationBundle;
  label?: string;
  variant?: 'secondary' | 'primary';
}

export function SpeakButton({
  text,
  isSpeaking,
  ttsSupported,
  onSpeak,
  onStop,
  t,
  label,
  variant = 'secondary',
}: SpeakButtonProps) {
  if (!ttsSupported) {
    return null;
  }

  if (isSpeaking) {
    return (
      <button
        type="button"
        onClick={onStop}
        className="inline-flex items-center justify-center gap-2 min-h-[44px] px-4 py-2 rounded-xl text-sm font-semibold bg-amber-700 text-white hover:bg-amber-800 dark:bg-amber-400 dark:text-slate-950 dark:hover:bg-amber-300 transition-colors whitespace-nowrap shrink-0"
      >
        <Square className="w-4 h-4 fill-current" aria-hidden="true" />
        <span>{t.common.stopSpeaking}</span>
      </button>
    );
  }

  return (
    <button
      type="button"
      onClick={() => onSpeak(text)}
      disabled={!text.trim()}
      className={
        variant === 'primary'
          ? 'inline-flex items-center justify-center gap-2 min-h-[44px] px-4 py-2 rounded-xl text-sm font-semibold bg-blue-700 text-white hover:bg-blue-800 disabled:opacity-50 dark:bg-sky-400 dark:text-slate-950 dark:hover:bg-sky-300 transition-colors whitespace-nowrap shrink-0'
          : 'inline-flex items-center justify-center gap-2 min-h-[44px] px-4 py-2 rounded-xl text-sm font-semibold bg-slate-100 text-slate-900 border border-slate-300 hover:bg-slate-200 disabled:opacity-50 dark:bg-[#151923] dark:text-slate-100 dark:border-white/15 dark:hover:bg-[#1C2230] transition-colors whitespace-nowrap shrink-0'
      }
    >
      <Volume2 className="w-4 h-4" aria-hidden="true" />
      <span>{label ?? t.common.readAloud}</span>
    </button>
  );
}
