import { useState } from 'react';
import { ArrowLeft, AlertTriangle, FileText, Trash2 } from 'lucide-react';
import { SAMPLE_COMPLEX_TEXT } from '../data/demoData';
import type { TranslationBundle } from '../i18n/translations';
import { sahaayaService } from '../services/apiClient';
import type {
  AppSection,
  LanguageCode,
  SimplifiedTextResult,
} from '../types/sahaaya';
import { SpeakButton } from './SpeakButton';

interface ReadSimplifyViewProps {
  t: TranslationBundle;
  language: LanguageCode;
  isSpeaking: boolean;
  ttsSupported: boolean;
  autoReadResponses: boolean;
  onSpeak: (text: string) => void;
  onStopSpeaking: () => void;
  onNavigate: (section: AppSection) => void;
}

export function ReadSimplifyView({
  t,
  language,
  isSpeaking,
  ttsSupported,
  autoReadResponses,
  onSpeak,
  onStopSpeaking,
  onNavigate,
}: ReadSimplifyViewProps) {
  const [text, setText] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [result, setResult] = useState<SimplifiedTextResult | null>(null);

  const handleSimplify = async () => {
    if (!text.trim()) return;
    setIsLoading(true);
    try {
      const simplified = await sahaayaService.simplifyText(text, language);
      setResult(simplified);
      if (autoReadResponses && ttsSupported) {
        const spoken = `${simplified.simpleSummary}. ${simplified.importantDetails
          .map((d) => `${d.label}: ${d.value}`)
          .join('. ')}. ${simplified.suggestedNextStep}`;
        onSpeak(spoken);
      }
    } finally {
      setIsLoading(false);
    }
  };

  const handleLoadSample = () => {
    setText(SAMPLE_COMPLEX_TEXT[language]);
    setResult(null);
  };

  const handleClear = () => {
    setText('');
    setResult(null);
    onStopSpeaking();
  };

  const speechContent = result
    ? `${result.simpleSummary}. ${result.importantDetails
        .map((d) => `${d.label}: ${d.value}`)
        .join('. ')}. ${result.suggestedNextStep}`
    : text;

  return (
    <div className="space-y-6">
      <button
        type="button"
        onClick={() => onNavigate('home')}
        className="inline-flex items-center gap-2 min-h-[44px] px-3 py-2 rounded-xl text-sm font-semibold text-slate-700 hover:bg-slate-200/70 dark:text-slate-200 dark:hover:bg-white/10 transition-colors"
      >
        <ArrowLeft className="w-4 h-4" aria-hidden="true" />
        <span>{t.common.backHome}</span>
      </button>

      <div className="space-y-2">
        <h1 className="font-display text-2xl sm:text-3xl font-bold text-slate-950 dark:text-white">
          {t.simplify.title}
        </h1>
        <p className="text-base text-slate-700 dark:text-slate-300 max-w-3xl">
          {t.simplify.subtitle}
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Input Side */}
        <div className="lg:col-span-6 bg-white dark:bg-[#0B0D12] spotlight-surface border border-slate-200 dark:border-white/10 rounded-3xl p-6 space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <label
              htmlFor="simplify-input"
              className="font-display text-lg font-bold text-slate-950 dark:text-white"
            >
              {t.simplify.inputLabel}
            </label>
            <button
              type="button"
              onClick={handleLoadSample}
              className="min-h-[40px] px-3 py-1.5 rounded-xl text-sm font-semibold text-blue-700 bg-blue-50 hover:bg-blue-100 dark:text-sky-400 dark:bg-[#131722] dark:hover:bg-[#1A2030] transition-colors"
            >
              {t.simplify.sampleTextButton}
            </button>
          </div>

          <textarea
            id="simplify-input"
            rows={7}
            value={text}
            onChange={(e) => setText(e.target.value)}
            placeholder={t.simplify.placeholder}
            className="w-full p-4 rounded-2xl border border-slate-300 dark:border-white/15 bg-white dark:bg-[#06070A] text-slate-950 dark:text-white text-base leading-relaxed"
          />

          <div className="flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={() => void handleSimplify()}
              disabled={!text.trim() || isLoading}
              className="inline-flex items-center justify-center gap-2 min-h-[48px] px-5 py-3 rounded-xl font-bold bg-blue-700 text-white hover:bg-blue-800 disabled:opacity-40 dark:bg-sky-400 dark:text-slate-950 transition-colors"
            >
              <FileText className="w-5 h-5" aria-hidden="true" />
              <span>
                {isLoading ? t.common.loading : t.simplify.simplifyButton}
              </span>
            </button>

            <SpeakButton
              text={speechContent}
              isSpeaking={isSpeaking}
              ttsSupported={ttsSupported}
              onSpeak={onSpeak}
              onStop={onStopSpeaking}
              t={t}
            />

            {text && (
              <button
                type="button"
                onClick={handleClear}
                className="inline-flex items-center justify-center gap-2 min-h-[44px] px-4 py-2 rounded-xl text-sm font-semibold text-slate-700 bg-slate-100 hover:bg-slate-200 dark:text-slate-200 dark:bg-[#131722] dark:hover:bg-[#1A2030] transition-colors"
              >
                <Trash2 className="w-4 h-4" aria-hidden="true" />
                <span>{t.simplify.clearButton}</span>
              </button>
            )}
          </div>
        </div>

        {/* Simplified Output & Preserved Details */}
        <div className="lg:col-span-6">
          {result ? (
            <div className="bg-white dark:bg-[#0B0D12] spotlight-surface border border-slate-200 dark:border-white/10 rounded-3xl p-6 space-y-5">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <h2 className="font-display text-xl font-bold text-slate-950 dark:text-white">
                  {t.simplify.simplifiedTitle}
                </h2>
                <SpeakButton
                  text={speechContent}
                  isSpeaking={isSpeaking}
                  ttsSupported={ttsSupported}
                  onSpeak={onSpeak}
                  onStop={onStopSpeaking}
                  t={t}
                />
              </div>

              <p className="text-lg text-slate-900 dark:text-white leading-relaxed bg-blue-50/60 dark:bg-[#0E1420] p-4 rounded-2xl border border-blue-200 dark:border-sky-400/30">
                {result.simpleSummary}
              </p>

              {/* Preserved Key Details */}
              <div className="space-y-3">
                <h3 className="font-display text-base font-bold text-slate-900 dark:text-white">
                  {t.simplify.preservedDetailsTitle}
                </h3>

                {result.importantDetails.length > 0 ? (
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    {result.importantDetails.map((detail, idx) => (
                      <div
                        key={`${detail.kind}-${idx}`}
                        className={`p-3.5 rounded-2xl border ${
                          detail.kind === 'warning'
                            ? 'sm:col-span-2 bg-amber-50 border-amber-300 dark:bg-[#161208] dark:border-amber-400/50'
                            : 'bg-slate-50 border-slate-200 dark:bg-[#06070A] dark:border-white/10'
                        }`}
                      >
                        <div className="flex items-center gap-1.5 text-xs font-bold text-slate-600 dark:text-slate-300 mb-1">
                          {detail.kind === 'warning' && (
                            <AlertTriangle
                              className="w-4 h-4 text-amber-700 dark:text-amber-300"
                              aria-hidden="true"
                            />
                          )}
                          <span>{detail.label}</span>
                        </div>
                        <p className="text-base font-bold text-slate-950 dark:text-white tabular-nums">
                          {detail.value}
                        </p>
                      </div>
                    ))}
                  </div>
                ) : (
                  <p className="text-sm text-slate-600 dark:text-slate-400">
                    {result.suggestedNextStep}
                  </p>
                )}
              </div>

              <div className="p-4 rounded-2xl bg-slate-50 dark:bg-[#06070A] border border-slate-200 dark:border-white/10">
                <p className="text-xs font-bold text-slate-600 dark:text-emerald-300 mb-1">
                  {t.messages.suggestedNextStepLabel}
                </p>
                <p className="text-base text-slate-900 dark:text-white">
                  {result.suggestedNextStep}
                </p>
              </div>
            </div>
          ) : (
            <div className="bg-white dark:bg-[#0B0D12] border border-slate-200 dark:border-white/10 rounded-3xl p-8 text-center">
              <p className="text-base text-slate-600 dark:text-slate-400">
                {t.simplify.emptyState}
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
