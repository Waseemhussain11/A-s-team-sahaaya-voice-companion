import {
  Mic,
  MessageSquareText,
  FileText,
  HelpCircle,
  Phone,
  Globe,
  Bell,
  SlidersHorizontal,
  ArrowRight,
} from 'lucide-react';
import type { TranslationBundle } from '../i18n/translations';
import type { AppSection } from '../types/sahaaya';
import { SpeakButton } from './SpeakButton';

interface HomeDashboardProps {
  t: TranslationBundle;
  onNavigate: (section: AppSection) => void;
  isSpeaking: boolean;
  ttsSupported: boolean;
  onSpeak: (text: string) => void;
  onStopSpeaking: () => void;
}

export function HomeDashboard({
  t,
  onNavigate,
  isSpeaking,
  ttsSupported,
  onSpeak,
  onStopSpeaking,
}: HomeDashboardProps) {
  const actions: {
    id: AppSection;
    number: string;
    title: string;
    description: string;
    icon: typeof Mic;
    isPrimary?: boolean;
  }[] = [
    {
      id: 'talk',
      number: '01',
      title: t.home.action1Title,
      description: t.home.action1Desc,
      icon: Mic,
      isPrimary: true,
    },
    {
      id: 'messages',
      number: '02',
      title: t.home.action2Title,
      description: t.home.action2Desc,
      icon: MessageSquareText,
    },
    {
      id: 'simplify',
      number: '03',
      title: t.home.action3Title,
      description: t.home.action3Desc,
      icon: FileText,
    },
    {
      id: 'tasks',
      number: '04',
      title: t.home.action4Title,
      description: t.home.action4Desc,
      icon: HelpCircle,
    },
    {
      id: 'contacts',
      number: '05',
      title: t.home.action5Title,
      description: t.home.action5Desc,
      icon: Phone,
    },
    {
      id: 'websites',
      number: '06',
      title: t.home.action6Title,
      description: t.home.action6Desc,
      icon: Globe,
    },
    {
      id: 'reminders',
      number: '07',
      title: t.home.action7Title,
      description: t.home.action7Desc,
      icon: Bell,
    },
    {
      id: 'settings',
      number: '08',
      title: t.home.action8Title,
      description: t.home.action8Desc,
      icon: SlidersHorizontal,
    },
  ];

  const greetingSpeech = `${t.home.greeting} ${t.home.subtitle} ${t.home.primaryVoicePrompt}`;

  return (
    <div className="space-y-8">
      {/* Spotlight Productive Hero Stage */}
      <section
        aria-labelledby="home-greeting-heading"
        className="bg-white dark:bg-[#0B0D12] spotlight-surface border border-slate-200 dark:border-white/10 rounded-3xl p-6 sm:p-8 lg:p-10"
      >
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          <div className="lg:col-span-7 flex flex-col justify-between space-y-5">
            <div className="space-y-3">
              <p className="text-sm font-semibold text-blue-700 dark:text-sky-400">
                {t.tagline}
              </p>
              <h1
                id="home-greeting-heading"
                className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-slate-950 dark:text-white leading-tight"
              >
                {t.home.greeting}
              </h1>
              <p className="text-base sm:text-lg text-slate-700 dark:text-slate-300 leading-relaxed max-w-2xl">
                {t.home.subtitle}
              </p>
            </div>

            <div className="pt-1 flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={() => onNavigate('talk')}
                className="inline-flex items-center justify-center gap-3 min-h-[54px] px-6 py-3.5 rounded-2xl text-base sm:text-lg font-bold bg-blue-700 text-white hover:bg-blue-800 dark:bg-sky-400 dark:text-slate-950 dark:hover:bg-sky-300 transition-colors"
              >
                <Mic className="w-5 h-5" aria-hidden="true" />
                <span>{t.common.talkToSahaaya}</span>
              </button>

              <SpeakButton
                text={greetingSpeech}
                isSpeaking={isSpeaking}
                ttsSupported={ttsSupported}
                onSpeak={onSpeak}
                onStop={onStopSpeaking}
                t={t}
              />
            </div>
          </div>

          {/* Signature 5-Step Flow Overview */}
          <div className="lg:col-span-5 bg-slate-50 dark:bg-[#06070A] border border-slate-200 dark:border-white/10 rounded-2xl p-5 sm:p-6 flex flex-col justify-center space-y-3.5">
            <h2 className="font-display text-base font-bold text-slate-900 dark:text-white">
              {t.home.primaryVoicePrompt}
            </h2>
            <ol className="space-y-2.5 text-sm sm:text-base text-slate-800 dark:text-slate-200">
              <li className="flex items-center gap-3">
                <span className="w-7 h-7 rounded-lg bg-blue-100 text-blue-800 dark:bg-[#131926] dark:text-sky-400 font-bold text-sm flex items-center justify-center shrink-0 tabular-nums">
                  1
                </span>
                <span>{t.common.stepUnderstand.replace(/^\d+\.\s*/, '')}</span>
              </li>
              <li className="flex items-center gap-3">
                <span className="w-7 h-7 rounded-lg bg-blue-100 text-blue-800 dark:bg-[#131926] dark:text-sky-400 font-bold text-sm flex items-center justify-center shrink-0 tabular-nums">
                  2
                </span>
                <span>{t.common.stepExplain.replace(/^\d+\.\s*/, '')}</span>
              </li>
              <li className="flex items-center gap-3">
                <span className="w-7 h-7 rounded-lg bg-blue-100 text-blue-800 dark:bg-[#131926] dark:text-sky-400 font-bold text-sm flex items-center justify-center shrink-0 tabular-nums">
                  3
                </span>
                <span>{t.common.stepNext.replace(/^\d+\.\s*/, '')}</span>
              </li>
              <li className="flex items-center gap-3">
                <span className="w-7 h-7 rounded-lg bg-blue-100 text-blue-800 dark:bg-[#131926] dark:text-sky-400 font-bold text-sm flex items-center justify-center shrink-0 tabular-nums">
                  4
                </span>
                <span>{t.common.stepPermission.replace(/^\d+\.\s*/, '')}</span>
              </li>
              <li className="flex items-center gap-3">
                <span className="w-7 h-7 rounded-lg bg-teal-100 text-teal-900 dark:bg-[#0D211F] dark:text-emerald-300 font-bold text-sm flex items-center justify-center shrink-0 tabular-nums">
                  5
                </span>
                <span>{t.common.stepAct.replace(/^\d+\.\s*/, '')}</span>
              </li>
            </ol>
          </div>
        </div>
      </section>

      {/* 8 Large Productive Action Cards */}
      <section aria-labelledby="home-actions-heading" className="space-y-4">
        <h2
          id="home-actions-heading"
          className="font-display text-xl sm:text-2xl font-bold text-slate-950 dark:text-white"
        >
          {t.home.actionsHeading}
        </h2>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {actions.map((action) => {
            const Icon = action.icon;
            return (
              <button
                key={action.id}
                type="button"
                onClick={() => onNavigate(action.id)}
                className={`group text-left rounded-2xl p-5 sm:p-6 min-h-[156px] flex flex-col justify-between transition-colors border ${
                  action.isPrimary
                    ? 'bg-blue-700 text-white border-blue-800 hover:bg-blue-800 dark:bg-sky-400 dark:text-slate-950 dark:border-sky-300 dark:hover:bg-sky-300'
                    : 'bg-white text-slate-950 border-slate-200 hover:border-blue-600 hover:bg-slate-50 dark:bg-[#0B0D12] dark:text-slate-100 dark:border-white/10 dark:hover:border-sky-400/70 dark:hover:bg-[#121621]'
                }`}
              >
                <div className="flex items-start justify-between gap-3 w-full">
                  <span
                    className={`w-11 h-11 rounded-xl flex items-center justify-center shrink-0 ${
                      action.isPrimary
                        ? 'bg-white/15 text-white dark:bg-slate-950/15 dark:text-slate-950'
                        : 'bg-slate-100 text-blue-700 dark:bg-[#141923] dark:text-sky-400'
                    }`}
                  >
                    <Icon className="w-6 h-6" aria-hidden="true" />
                  </span>
                  <span
                    className={`text-xs font-semibold tabular-nums ${
                      action.isPrimary
                        ? 'text-blue-100 dark:text-slate-900'
                        : 'text-slate-500 dark:text-slate-400'
                    }`}
                  >
                    {action.number}
                  </span>
                </div>

                <div className="mt-4 space-y-1.5">
                  <div className="flex items-center justify-between gap-2">
                    <h3 className="font-display text-lg font-bold leading-snug">
                      {action.title}
                    </h3>
                    <ArrowRight
                      className={`w-4 h-4 shrink-0 transition-transform group-hover:translate-x-0.5 ${
                        action.isPrimary
                          ? 'text-white dark:text-slate-950'
                          : 'text-slate-500 dark:text-slate-400'
                      }`}
                      aria-hidden="true"
                    />
                  </div>
                  <p
                    className={`text-sm leading-relaxed ${
                      action.isPrimary
                        ? 'text-blue-50 dark:text-slate-900'
                        : 'text-slate-600 dark:text-slate-400'
                    }`}
                  >
                    {action.description}
                  </p>
                </div>
              </button>
            );
          })}
        </div>
      </section>
    </div>
  );
}
