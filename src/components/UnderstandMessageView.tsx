import { useState } from 'react';
import {
  ArrowLeft,
  Bell,
  CheckCircle2,
  ExternalLink,
  Info,
  Phone,
} from 'lucide-react';
import { DEMO_NOTIFICATIONS } from '../data/demoData';
import type { TranslationBundle } from '../i18n/translations';
import { analyzeCustomMessage } from '../services/textSimplifier';
import type {
  AppSection,
  Contact,
  DemoNotification,
  KeyDetailItem,
  LanguageCode,
} from '../types/sahaaya';
import { SpeakButton } from './SpeakButton';

interface UnderstandMessageViewProps {
  t: TranslationBundle;
  language: LanguageCode;
  contacts: Contact[];
  isSpeaking: boolean;
  ttsSupported: boolean;
  autoReadResponses: boolean;
  onSpeak: (text: string) => void;
  onStopSpeaking: () => void;
  onNavigate: (section: AppSection) => void;
  onCreateReminder: (title: string, dateTime: string) => void;
}

export function UnderstandMessageView({
  t,
  language,
  contacts,
  isSpeaking,
  ttsSupported,
  autoReadResponses,
  onSpeak,
  onStopSpeaking,
  onNavigate,
  onCreateReminder,
}: UnderstandMessageViewProps) {
  const [mode, setMode] = useState<'samples' | 'paste'>('samples');
  const [selectedSample, setSelectedSample] = useState<DemoNotification>(
    DEMO_NOTIFICATIONS[0]
  );
  const [pastedText, setPastedText] = useState('');
  const [customResult, setCustomResult] = useState<{
    original: string;
    simpleExplanation: string;
    suggestedNextStep: string;
    detectedUrl?: string;
    detectedPhone?: string;
    importantDetails: KeyDetailItem[];
  } | null>(null);
  const [approvedMessageId, setApprovedMessageId] = useState<string | null>(
    null
  );

  const handleAnalyzeCustom = () => {
    if (!pastedText.trim()) return;
    const result = analyzeCustomMessage(pastedText, language);
    setCustomResult({
      original: pastedText.trim(),
      ...result,
    });
    setApprovedMessageId(null);
    if (autoReadResponses && ttsSupported) {
      onSpeak(`${result.simpleExplanation}. ${result.suggestedNextStep}`);
    }
  };

  const activeOriginal =
    mode === 'samples'
      ? selectedSample.originalText[language]
      : customResult?.original ?? '';
  const activeExplanation =
    mode === 'samples'
      ? selectedSample.simpleExplanation[language]
      : customResult?.simpleExplanation ?? '';
  const activeNextStep =
    mode === 'samples'
      ? selectedSample.suggestedNextStep[language]
      : customResult?.suggestedNextStep ?? '';

  const matchingAbi =
    mode === 'samples' && selectedSample.actionContactQuery
      ? contacts.find((c) =>
          c.name
            .toLowerCase()
            .includes(selectedSample.actionContactQuery!.toLowerCase())
        )
      : undefined;

  const speechText = activeExplanation
    ? `${t.messages.simpleExplanationLabel}: ${activeExplanation}. ${t.messages.suggestedNextStepLabel}: ${activeNextStep}`
    : '';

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
          {t.messages.title}
        </h1>
        <p className="text-base text-slate-700 dark:text-slate-300 max-w-3xl">
          {t.messages.subtitle}
        </p>
      </div>

      {/* Honest limitation banner */}
      <div className="p-4 rounded-2xl bg-slate-100 dark:bg-[#0B0D12] border border-slate-300 dark:border-white/10 flex items-start gap-3">
        <Info
          className="w-5 h-5 text-blue-700 dark:text-sky-400 shrink-0 mt-0.5"
          aria-hidden="true"
        />
        <p className="text-sm sm:text-base text-slate-800 dark:text-slate-200">
          {t.messages.honestLimitBanner}
        </p>
      </div>

      {/* Mode Switcher */}
      <div
        role="tablist"
        aria-label="Message source"
        className="inline-flex items-center gap-1 p-1 bg-slate-100 dark:bg-[#0B0D12] border border-slate-200 dark:border-white/10 rounded-xl"
      >
        <button
          type="button"
          role="tab"
          aria-selected={mode === 'samples'}
          onClick={() => {
            setMode('samples');
            setApprovedMessageId(null);
          }}
          className={`min-h-[44px] px-4 py-2 rounded-lg text-sm font-semibold transition-colors whitespace-nowrap ${
            mode === 'samples'
              ? 'bg-white text-slate-950 shadow-sm dark:bg-sky-400 dark:text-slate-950'
              : 'text-slate-700 dark:text-slate-300 dark:hover:text-white'
          }`}
        >
          {t.messages.samplesTabLabel}
        </button>
        <button
          type="button"
          role="tab"
          aria-selected={mode === 'paste'}
          onClick={() => {
            setMode('paste');
            setApprovedMessageId(null);
          }}
          className={`min-h-[44px] px-4 py-2 rounded-lg text-sm font-semibold transition-colors whitespace-nowrap ${
            mode === 'paste'
              ? 'bg-white text-slate-950 shadow-sm dark:bg-sky-400 dark:text-slate-950'
              : 'text-slate-700 dark:text-slate-300 dark:hover:text-white'
          }`}
        >
          {t.messages.pasteTabLabel}
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Left: Sample list or Paste input */}
        <div className="lg:col-span-5 space-y-3">
          {mode === 'samples' ? (
            <div className="bg-white dark:bg-[#0B0D12] border border-slate-200 dark:border-white/10 rounded-3xl p-5 space-y-3">
              <h2 className="font-display text-lg font-bold text-slate-950 dark:text-white">
                {t.messages.sampleListTitle}
              </h2>
              <div className="space-y-2.5">
                {DEMO_NOTIFICATIONS.map((item) => {
                  const selected = selectedSample.id === item.id;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => {
                        setSelectedSample(item);
                        setApprovedMessageId(null);
                        if (autoReadResponses && ttsSupported) {
                          onSpeak(
                            `${item.simpleExplanation[language]} ${item.suggestedNextStep[language]}`
                          );
                        }
                      }}
                      className={`w-full text-left p-4 rounded-2xl border transition-colors min-h-[76px] ${
                        selected
                          ? 'bg-blue-50 border-blue-700 dark:bg-[#0E1420] dark:border-sky-400'
                          : 'bg-slate-50 border-slate-200 hover:bg-slate-100 dark:bg-[#06070A] dark:border-white/10 dark:hover:bg-[#131722]'
                      }`}
                    >
                      <div className="flex items-center justify-between gap-2 text-xs text-slate-600 dark:text-slate-400 mb-1">
                        <span className="font-semibold">{item.sender}</span>
                        <span>{item.receivedLabel}</span>
                      </div>
                      <p className="text-sm font-medium text-slate-900 dark:text-white line-clamp-2">
                        {item.originalText[language]}
                      </p>
                    </button>
                  );
                })}
              </div>
            </div>
          ) : (
            <div className="bg-white dark:bg-[#0B0D12] border border-slate-200 dark:border-white/10 rounded-3xl p-5 space-y-4">
              <label
                htmlFor="paste-message-box"
                className="block font-display text-lg font-bold text-slate-950 dark:text-white"
              >
                {t.messages.pasteTabLabel}
              </label>
              <textarea
                id="paste-message-box"
                rows={6}
                value={pastedText}
                onChange={(e) => setPastedText(e.target.value)}
                placeholder={t.messages.pastePlaceholder}
                className="w-full p-4 rounded-2xl border border-slate-300 dark:border-white/15 bg-white dark:bg-[#06070A] text-slate-950 dark:text-white text-base leading-relaxed"
              />
              <button
                type="button"
                onClick={handleAnalyzeCustom}
                disabled={!pastedText.trim()}
                className="w-full min-h-[48px] px-5 py-3 rounded-xl font-bold bg-blue-700 text-white hover:bg-blue-800 disabled:opacity-40 dark:bg-sky-400 dark:text-slate-950 dark:hover:bg-sky-300 transition-colors"
              >
                {t.messages.analyzeButton}
              </button>
            </div>
          )}
        </div>

        {/* Right: Understand -> Explain Simply -> Suggested Next Step -> Permission */}
        <div className="lg:col-span-7">
          {activeOriginal ? (
            <div className="bg-white dark:bg-[#0B0D12] spotlight-surface border border-slate-200 dark:border-white/10 rounded-3xl p-6 sm:p-8 space-y-5">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <p className="text-xs font-semibold text-slate-600 dark:text-slate-400">
                  {mode === 'samples'
                    ? `${t.common.demoSampleLabel} · ${selectedSample.sender}`
                    : t.messages.originalLabel}
                </p>
                <SpeakButton
                  text={speechText}
                  isSpeaking={isSpeaking}
                  ttsSupported={ttsSupported}
                  onSpeak={onSpeak}
                  onStop={onStopSpeaking}
                  t={t}
                />
              </div>

              {/* Original Text */}
              <div className="p-4 rounded-2xl bg-slate-50 dark:bg-[#06070A] border border-slate-200 dark:border-white/10 space-y-1">
                <p className="text-xs font-bold text-slate-600 dark:text-slate-400">
                  {t.messages.originalLabel}
                </p>
                <p className="text-sm sm:text-base text-slate-800 dark:text-slate-200 leading-relaxed break-words">
                  {activeOriginal}
                </p>
              </div>

              {/* Simple Explanation */}
              <div className="p-4 rounded-2xl bg-blue-50/70 dark:bg-[#0E1420] border border-blue-200 dark:border-sky-400/30 space-y-1.5">
                <p className="text-xs font-bold text-blue-800 dark:text-sky-400">
                  {t.messages.simpleExplanationLabel}
                </p>
                <p className="text-base sm:text-lg font-medium text-slate-950 dark:text-white leading-relaxed">
                  {activeExplanation}
                </p>
              </div>

              {/* Suggested Next Step */}
              <div className="p-4 rounded-2xl bg-slate-50 dark:bg-[#06070A] border border-slate-200 dark:border-white/10 space-y-1.5">
                <p className="text-xs font-bold text-slate-700 dark:text-emerald-300">
                  {t.messages.suggestedNextStepLabel}
                </p>
                <p className="text-base text-slate-900 dark:text-slate-100 leading-relaxed">
                  {activeNextStep}
                </p>
              </div>

              {/* Permission & Action Controls */}
              <div className="p-5 rounded-2xl bg-teal-50 dark:bg-[#0A1817] border border-teal-300 dark:border-emerald-400/50 space-y-3">
                <p className="text-sm font-bold text-teal-950 dark:text-emerald-300">
                  {t.messages.permissionBoxTitle}
                </p>

                {mode === 'samples' &&
                  selectedSample.actionType === 'open_url' &&
                  selectedSample.actionUrl && (
                    <a
                      href={selectedSample.actionUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      onClick={() => setApprovedMessageId(selectedSample.id)}
                      className="inline-flex items-center justify-center gap-2 min-h-[48px] px-5 py-3 rounded-xl font-bold bg-teal-700 text-white hover:bg-teal-800 dark:bg-emerald-400 dark:text-slate-950 transition-colors"
                    >
                      <ExternalLink className="w-5 h-5" aria-hidden="true" />
                      <span>{selectedSample.actionLabel[language]}</span>
                    </a>
                  )}

                {mode === 'samples' &&
                  selectedSample.actionType === 'create_reminder' &&
                  selectedSample.actionReminderTitle &&
                  selectedSample.actionReminderTime && (
                    <button
                      type="button"
                      onClick={() => {
                        onCreateReminder(
                          selectedSample.actionReminderTitle![language],
                          selectedSample.actionReminderTime!
                        );
                        setApprovedMessageId(selectedSample.id);
                      }}
                      className="inline-flex items-center justify-center gap-2 min-h-[48px] px-5 py-3 rounded-xl font-bold bg-teal-700 text-white hover:bg-teal-800 dark:bg-emerald-400 dark:text-slate-950 transition-colors"
                    >
                      <Bell className="w-5 h-5" aria-hidden="true" />
                      <span>{selectedSample.actionLabel[language]}</span>
                    </button>
                  )}

                {mode === 'samples' &&
                  selectedSample.actionType === 'prepare_call' && (
                    <div className="space-y-3">
                      {matchingAbi ? (
                        <a
                          href={`tel:${matchingAbi.phone.replace(/\s+/g, '')}`}
                          onClick={() =>
                            setApprovedMessageId(selectedSample.id)
                          }
                          className="inline-flex items-center justify-center gap-2 min-h-[48px] px-5 py-3 rounded-xl font-bold bg-teal-700 text-white hover:bg-teal-800 dark:bg-emerald-400 dark:text-slate-950 transition-colors"
                        >
                          <Phone className="w-5 h-5" aria-hidden="true" />
                          <span>
                            {t.contacts.openPhoneDialer}: {matchingAbi.name} (
                            {matchingAbi.phone})
                          </span>
                        </a>
                      ) : (
                        <button
                          type="button"
                          onClick={() => onNavigate('contacts')}
                          className="inline-flex items-center justify-center gap-2 min-h-[48px] px-5 py-3 rounded-xl font-bold bg-blue-700 text-white hover:bg-blue-800 dark:bg-sky-400 dark:text-slate-950 transition-colors"
                        >
                          <Phone className="w-5 h-5" aria-hidden="true" />
                          <span>{t.talk.addContactBtn}</span>
                        </button>
                      )}
                    </div>
                  )}

                {mode === 'paste' && customResult && (
                  <div className="flex flex-wrap gap-3">
                    {customResult.detectedUrl && (
                      <a
                        href={customResult.detectedUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        onClick={() => setApprovedMessageId('custom')}
                        className="inline-flex items-center gap-2 min-h-[48px] px-5 py-3 rounded-xl font-bold bg-teal-700 text-white hover:bg-teal-800 dark:bg-emerald-400 dark:text-slate-950"
                      >
                        <ExternalLink className="w-5 h-5" aria-hidden="true" />
                        <span>{t.websites.proceedToWebsite}</span>
                      </a>
                    )}

                    {customResult.detectedPhone && (
                      <a
                        href={`tel:${customResult.detectedPhone.replace(/\s+/g, '')}`}
                        onClick={() => setApprovedMessageId('custom')}
                        className="inline-flex items-center gap-2 min-h-[48px] px-5 py-3 rounded-xl font-bold bg-teal-700 text-white hover:bg-teal-800 dark:bg-emerald-400 dark:text-slate-950"
                      >
                        <Phone className="w-5 h-5" aria-hidden="true" />
                        <span>
                          {t.contacts.openPhoneDialer} (
                          {customResult.detectedPhone})
                        </span>
                      </a>
                    )}

                    <button
                      type="button"
                      onClick={() => {
                        onCreateReminder(
                          customResult.simpleExplanation.slice(0, 80),
                          '2026-12-01T10:00'
                        );
                        setApprovedMessageId('custom');
                      }}
                      className="inline-flex items-center gap-2 min-h-[48px] px-5 py-3 rounded-xl font-bold bg-blue-700 text-white hover:bg-blue-800 dark:bg-sky-400 dark:text-slate-950"
                    >
                      <Bell className="w-5 h-5" aria-hidden="true" />
                      <span>{t.reminders.addButton}</span>
                    </button>
                  </div>
                )}

                {approvedMessageId && (
                  <div className="flex items-center gap-2 text-sm font-semibold text-teal-900 dark:text-emerald-300 pt-1">
                    <CheckCircle2 className="w-4 h-4" aria-hidden="true" />
                    <span>{t.messages.actionCompletedNote}</span>
                  </div>
                )}
              </div>
            </div>
          ) : (
            <div className="bg-white dark:bg-[#0B0D12] border border-slate-200 dark:border-white/10 rounded-3xl p-8 text-center">
              <p className="text-base text-slate-600 dark:text-slate-400">
                {t.messages.pastePlaceholder}
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
