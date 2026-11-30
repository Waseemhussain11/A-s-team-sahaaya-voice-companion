import { useState, type FormEvent } from 'react';
import { ArrowLeft, Info, Send, ShieldCheck } from 'lucide-react';
import { DEMO_TASK_GUIDES } from '../data/demoData';
import type { TranslationBundle } from '../i18n/translations';
import { sahaayaService } from '../services/apiClient';
import type {
  AppSection,
  LanguageCode,
  TaskGuidanceMessage,
} from '../types/sahaaya';
import { SpeakButton } from './SpeakButton';

interface TaskGuidanceViewProps {
  t: TranslationBundle;
  language: LanguageCode;
  isSpeaking: boolean;
  ttsSupported: boolean;
  autoReadResponses: boolean;
  onSpeak: (text: string) => void;
  onStopSpeaking: () => void;
  onNavigate: (section: AppSection) => void;
}

export function TaskGuidanceView({
  t,
  language,
  isSpeaking,
  ttsSupported,
  autoReadResponses,
  onSpeak,
  onStopSpeaking,
  onNavigate,
}: TaskGuidanceViewProps) {
  const [question, setQuestion] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [thread, setThread] = useState<TaskGuidanceMessage[]>([]);

  const handleAsk = async (queryText: string) => {
    const clean = queryText.trim();
    if (!clean) return;

    const userMsg: TaskGuidanceMessage = {
      id: `user-${Date.now()}`,
      role: 'user',
      question: clean,
      isDemoResponse: false,
    };

    const nextHistory = [...thread, userMsg];
    setThread(nextHistory);
    setQuestion('');
    setIsLoading(true);

    try {
      const reply = await sahaayaService.askTaskGuidance(
        clean,
        language,
        nextHistory
      );
      setThread((prev) => [...prev, reply]);
      if (autoReadResponses && ttsSupported) {
        const spoken = `${reply.title ?? ''}. ${reply.summary ?? ''} ${
          reply.steps
            ?.map((s) => `${s.stepNumber}. ${s.instruction}`)
            .join(' ') ?? ''
        } ${reply.safetyNote ?? ''}`;
        onSpeak(spoken);
      }
    } finally {
      setIsLoading(false);
    }
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    void handleAsk(question);
  };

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
          {t.tasks.title}
        </h1>
        <p className="text-base text-slate-700 dark:text-slate-300 max-w-3xl">
          {t.tasks.subtitle}
        </p>
      </div>

      {/* Honest Demo AI Notice */}
      <div className="p-4 rounded-2xl bg-slate-100 dark:bg-[#0B0D12] border border-slate-300 dark:border-white/10 flex items-start gap-3">
        <Info
          className="w-5 h-5 text-blue-700 dark:text-sky-400 shrink-0 mt-0.5"
          aria-hidden="true"
        />
        <p className="text-sm sm:text-base text-slate-800 dark:text-slate-200">
          {t.tasks.demoNote}
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Question & Starters */}
        <div className="lg:col-span-5 bg-white dark:bg-[#0B0D12] spotlight-surface border border-slate-200 dark:border-white/10 rounded-3xl p-6 space-y-5">
          <form onSubmit={handleSubmit} className="space-y-3">
            <label
              htmlFor="task-question-input"
              className="block font-display text-lg font-bold text-slate-950 dark:text-white"
            >
              {t.tasks.title}
            </label>
            <input
              id="task-question-input"
              type="text"
              value={question}
              onChange={(e) => setQuestion(e.target.value)}
              placeholder={t.tasks.inputPlaceholder}
              className="w-full min-h-[48px] px-4 py-3 rounded-xl border border-slate-300 dark:border-white/15 bg-white dark:bg-[#06070A] text-slate-950 dark:text-white text-base"
            />
            <button
              type="submit"
              disabled={!question.trim() || isLoading}
              className="w-full inline-flex items-center justify-center gap-2 min-h-[48px] px-5 py-3 rounded-xl font-bold bg-blue-700 text-white hover:bg-blue-800 disabled:opacity-40 dark:bg-sky-400 dark:text-slate-950 dark:hover:bg-sky-300 transition-colors"
            >
              <Send className="w-4 h-4" aria-hidden="true" />
              <span>{t.tasks.askButton}</span>
            </button>
          </form>

          <div className="space-y-2.5 pt-2 border-t border-slate-200 dark:border-white/10">
            <p className="text-sm font-semibold text-slate-700 dark:text-slate-300">
              {t.tasks.starterLabel}
            </p>
            <div className="space-y-2">
              {DEMO_TASK_GUIDES.map((guide) => (
                <button
                  key={guide.id}
                  type="button"
                  onClick={() => void handleAsk(guide.question[language])}
                  className="w-full text-left min-h-[48px] px-4 py-3 rounded-xl text-sm sm:text-base font-medium bg-slate-50 text-slate-900 border border-slate-200 hover:bg-slate-100 dark:bg-[#06070A] dark:text-slate-100 dark:border-white/10 dark:hover:bg-[#131722] transition-colors"
                >
                  {guide.question[language]}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Thread & Numbered Steps */}
        <div className="lg:col-span-7 space-y-4">
          {thread.length === 0 ? (
            <div className="bg-white dark:bg-[#0B0D12] border border-slate-200 dark:border-white/10 rounded-3xl p-8 text-center">
              <p className="text-base text-slate-600 dark:text-slate-400">
                {t.tasks.emptyState}
              </p>
            </div>
          ) : (
            <>
              {thread.map((item) =>
                item.role === 'user' ? (
                  <div
                    key={item.id}
                    className="bg-slate-100 dark:bg-[#0E1420] border border-slate-200 dark:border-sky-400/25 rounded-2xl p-4"
                  >
                    <p className="text-xs font-bold text-slate-600 dark:text-sky-400 mb-1">
                      {t.talk.youSaid}
                    </p>
                    <p className="text-base font-bold text-slate-950 dark:text-white">
                      {item.question}
                    </p>
                  </div>
                ) : (
                  <div
                    key={item.id}
                    className="bg-white dark:bg-[#0B0D12] spotlight-surface border border-slate-200 dark:border-white/10 rounded-3xl p-6 space-y-4"
                  >
                    <div className="flex flex-wrap items-start justify-between gap-3">
                      <div className="space-y-1">
                        <p className="text-xs font-semibold text-slate-500 dark:text-slate-400">
                          {t.common.demoModeLabel} · {t.tasks.stepsHeading}
                        </p>
                        <h2 className="font-display text-xl font-bold text-slate-950 dark:text-white">
                          {item.title}
                        </h2>
                      </div>
                      <SpeakButton
                        text={`${item.title}. ${item.summary}. ${item.steps?.map((s) => `${s.stepNumber}. ${s.instruction}`).join(' ')}. ${item.safetyNote ?? ''}`}
                        isSpeaking={isSpeaking}
                        ttsSupported={ttsSupported}
                        onSpeak={onSpeak}
                        onStop={onStopSpeaking}
                        t={t}
                      />
                    </div>

                    {item.summary && (
                      <p className="text-base text-slate-800 dark:text-slate-200 leading-relaxed">
                        {item.summary}
                      </p>
                    )}

                    {item.steps && (
                      <ol className="space-y-3">
                        {item.steps.map((step) => (
                          <li
                            key={step.stepNumber}
                            className="flex items-start gap-3.5 p-3.5 rounded-2xl bg-slate-50 dark:bg-[#06070A] border border-slate-200 dark:border-white/10"
                          >
                            <span className="w-8 h-8 rounded-xl bg-blue-700 text-white dark:bg-sky-400 dark:text-slate-950 font-bold text-sm flex items-center justify-center shrink-0 tabular-nums">
                              {step.stepNumber}
                            </span>
                            <span className="text-base text-slate-950 dark:text-white leading-relaxed">
                              {step.instruction}
                            </span>
                          </li>
                        ))}
                      </ol>
                    )}

                    {item.safetyNote && (
                      <div className="p-4 rounded-2xl bg-teal-50 dark:bg-[#0A1817] border border-teal-200 dark:border-emerald-400/50 flex items-start gap-2.5">
                        <ShieldCheck
                          className="w-5 h-5 text-teal-800 dark:text-emerald-300 shrink-0 mt-0.5"
                          aria-hidden="true"
                        />
                        <p className="text-sm sm:text-base font-medium text-teal-950 dark:text-slate-100">
                          {item.safetyNote}
                        </p>
                      </div>
                    )}
                  </div>
                )
              )}

              {isLoading && (
                <div
                  role="status"
                  className="bg-white dark:bg-[#0B0D12] border border-slate-200 dark:border-white/10 rounded-2xl p-5 text-center"
                >
                  <p className="font-semibold text-slate-800 dark:text-slate-100">
                    {t.common.loading}
                  </p>
                </div>
              )}

              <p className="text-sm text-slate-600 dark:text-slate-400">
                {t.tasks.followUpHint}
              </p>
            </>
          )}
        </div>
      </div>
    </div>
  );
}
