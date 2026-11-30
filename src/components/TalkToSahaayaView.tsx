import { useState, type FormEvent } from 'react';
import {
  Mic,
  MicOff,
  Send,
  ArrowLeft,
  ExternalLink,
  Phone,
  Bell,
  UserPlus,
  AlertCircle,
  CheckCircle2,
  HelpCircle,
} from 'lucide-react';
import { getLanguageDefinition } from '../i18n/languages';
import type { TranslationBundle } from '../i18n/translations';
import {
  isSpeechRecognitionSupported,
  startListening,
  stopListening,
} from '../services/speechService';
import type {
  AppSection,
  CommandSession,
  Contact,
  LanguageCode,
} from '../types/sahaaya';
import type { OralListenerPhase } from './HandsFreeBanner';
import { SpeakButton } from './SpeakButton';

interface TalkToSahaayaViewProps {
  t: TranslationBundle;
  language: LanguageCode;
  isSpeaking: boolean;
  ttsSupported: boolean;
  oralPhase: OralListenerPhase;
  isProcessing: boolean;
  activeSession: CommandSession | null;
  sessions: CommandSession[];
  onRunCommand: (utterance: string, pending?: CommandSession | null) => Promise<void>;
  onSelectContactChoice: (contact: Contact) => void;
  onConfirmReminder: () => void;
  onCancelConfirmation: () => void;
  onMarkSessionCompleted: (notice: string) => void;
  onSpeak: (text: string) => void;
  onStopSpeaking: () => void;
  onNavigate: (section: AppSection) => void;
}

export function TalkToSahaayaView({
  t,
  language,
  isSpeaking,
  ttsSupported,
  oralPhase,
  isProcessing,
  activeSession,
  sessions,
  onRunCommand,
  onSelectContactChoice,
  onConfirmReminder,
  onCancelConfirmation,
  onMarkSessionCompleted,
  onSpeak,
  onStopSpeaking,
  onNavigate,
}: TalkToSahaayaViewProps) {
  const [inputText, setInputText] = useState('');
  const [clarificationText, setClarificationText] = useState('');
  const [isSingleListening, setIsSingleListening] = useState(false);
  const [interimTranscript, setInterimTranscript] = useState('');
  const [voiceMessage, setVoiceMessage] = useState<string | null>(null);

  const micSupported = isSpeechRecognitionSupported();
  const langDef = getLanguageDefinition(language);
  const handsFreeActive = oralPhase !== 'off';

  const handleToggleMic = () => {
    if (handsFreeActive) {
      return;
    }

    if (isSingleListening) {
      stopListening();
      setIsSingleListening(false);
      setInterimTranscript('');
      return;
    }

    onStopSpeaking();
    setVoiceMessage(null);
    setInterimTranscript('');

    const started = startListening({
      language,
      onInterim: (partial) => setInterimTranscript(partial),
      onFinal: (finalText) => {
        setIsSingleListening(false);
        setInterimTranscript('');
        setInputText(finalText);
        void onRunCommand(finalText, activeSession);
      },
      onError: (reason) => {
        setIsSingleListening(false);
        setInterimTranscript('');
        if (reason === 'unsupported') {
          setVoiceMessage(t.voiceStatus.micUnsupported);
        } else if (reason === 'permission_denied') {
          setVoiceMessage(t.voiceStatus.micPermissionDenied);
        } else if (reason === 'no_speech') {
          setVoiceMessage(t.voiceStatus.nothingHeard);
        } else {
          setVoiceMessage(t.voiceStatus.micUnsupported);
        }
      },
      onEnd: () => {
        setIsSingleListening(false);
      },
    });

    if (started) {
      setIsSingleListening(true);
    }
  };

  const handleSubmitText = (e: FormEvent) => {
    e.preventDefault();
    if (!inputText.trim()) return;
    const text = inputText;
    setInputText('');
    void onRunCommand(text, null);
  };

  const handleSubmitClarification = (e: FormEvent) => {
    e.preventDefault();
    if (!clarificationText.trim() || !activeSession) return;
    const reply = clarificationText;
    setClarificationText('');
    void onRunCommand(reply, activeSession);
  };

  const activeSpeechSummary = activeSession
    ? [
        activeSession.understoodSummary,
        activeSession.simpleExplanation,
        activeSession.suggestedNextStep,
        activeSession.clarificationQuestion ?? activeSession.permissionPrompt,
      ]
        .filter(Boolean)
        .join(' ')
    : '';

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <button
          type="button"
          onClick={() => onNavigate('home')}
          className="inline-flex items-center gap-2 min-h-[44px] px-3 py-2 rounded-xl text-sm font-semibold text-slate-700 hover:bg-slate-200/70 dark:text-slate-200 dark:hover:bg-white/10 transition-colors"
        >
          <ArrowLeft className="w-4 h-4" aria-hidden="true" />
          <span>{t.common.backHome}</span>
        </button>

        {isSpeaking && (
          <SpeakButton
            text=""
            isSpeaking={isSpeaking}
            ttsSupported={ttsSupported}
            onSpeak={onSpeak}
            onStop={onStopSpeaking}
            t={t}
          />
        )}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Left Column: Voice & Text Input Controls */}
        <section
          aria-labelledby="talk-heading"
          className="lg:col-span-5 bg-white dark:bg-[#0B0D12] spotlight-surface border border-slate-200 dark:border-white/10 rounded-3xl p-6 space-y-6"
        >
          <div className="space-y-2">
            <h1
              id="talk-heading"
              className="font-display text-2xl sm:text-3xl font-bold text-slate-950 dark:text-white"
            >
              {t.talk.title}
            </h1>
            <p className="text-base text-slate-700 dark:text-slate-300 leading-relaxed">
              {t.talk.subtitle}
            </p>
          </div>

          {/* Single-tap Voice Button (disabled when global Hey Sahaaya continuous mode is already listening) */}
          <div className="space-y-3">
            {handsFreeActive ? (
              <div className="p-4 rounded-2xl bg-blue-50 dark:bg-[#0E1420] border border-blue-200 dark:border-sky-400/50 space-y-1">
                <p className="text-base font-bold text-blue-950 dark:text-sky-300">
                  {oralPhase === 'awake'
                    ? t.wakeWord.awakeStatus
                    : oralPhase === 'awaiting_reply'
                      ? t.wakeWord.confirmListeningStatus
                      : t.wakeWord.standbyStatus}
                </p>
              </div>
            ) : (
              <button
                type="button"
                onClick={handleToggleMic}
                disabled={!micSupported || isProcessing}
                aria-pressed={isSingleListening}
                className={`w-full min-h-[64px] px-6 py-4 rounded-2xl font-display text-lg font-bold flex items-center justify-center gap-3 transition-colors ${
                  isSingleListening
                    ? 'bg-red-700 text-white hover:bg-red-800 dark:bg-red-500 dark:text-white'
                    : 'bg-blue-700 text-white hover:bg-blue-800 disabled:bg-slate-300 disabled:text-slate-600 dark:bg-sky-400 dark:text-slate-950 dark:hover:bg-sky-300 dark:disabled:bg-slate-800 dark:disabled:text-slate-400'
                }`}
              >
                {isSingleListening ? (
                  <>
                    <MicOff className="w-6 h-6" aria-hidden="true" />
                    <span>{t.common.listening}</span>
                  </>
                ) : (
                  <>
                    <Mic className="w-6 h-6" aria-hidden="true" />
                    <span>{t.common.speakNow}</span>
                  </>
                )}
              </button>
            )}

            {interimTranscript && (
              <p
                aria-live="polite"
                className="text-base font-medium text-blue-800 dark:text-sky-300 bg-blue-50 dark:bg-[#0E1420] rounded-xl px-4 py-3 border border-blue-200 dark:border-sky-400/30"
              >
                “{interimTranscript}”
              </p>
            )}

            <div
              role="status"
              aria-live="polite"
              className="text-sm text-slate-700 dark:text-slate-300 space-y-1"
            >
              <p>
                {micSupported
                  ? voiceMessage ?? t.voiceStatus.micSupported
                  : t.voiceStatus.micUnsupported}
              </p>
              {!ttsSupported && <p>{t.voiceStatus.ttsUnsupported}</p>}
            </div>
          </div>

          {/* Text Fallback Form */}
          <form onSubmit={handleSubmitText} className="space-y-3">
            <label
              htmlFor="sahaaya-text-command"
              className="block text-sm font-semibold text-slate-800 dark:text-slate-200"
            >
              {t.common.typeInstead}
            </label>
            <div className="flex flex-col sm:flex-row gap-2.5">
              <input
                id="sahaaya-text-command"
                type="text"
                value={inputText}
                onChange={(e) => setInputText(e.target.value)}
                placeholder={t.talk.inputPlaceholder}
                className="flex-1 min-h-[48px] px-4 py-3 rounded-xl border border-slate-300 dark:border-white/15 bg-white dark:bg-[#06070A] text-slate-950 dark:text-white text-base"
              />
              <button
                type="submit"
                disabled={!inputText.trim() || isProcessing}
                className="inline-flex items-center justify-center gap-2 min-h-[48px] px-5 py-3 rounded-xl text-base font-semibold bg-slate-900 text-white hover:bg-slate-800 disabled:opacity-40 dark:bg-sky-400 dark:text-slate-950 dark:hover:bg-sky-300 transition-colors whitespace-nowrap shrink-0"
              >
                <Send className="w-4 h-4" aria-hidden="true" />
                <span>{t.common.send}</span>
              </button>
            </div>
          </form>

          {/* Try Saying Examples */}
          <div className="space-y-2.5 pt-2 border-t border-slate-200 dark:border-white/10">
            <p className="text-sm font-semibold text-slate-700 dark:text-slate-300">
              {t.talk.trySaying}
            </p>
            <div className="flex flex-wrap gap-2">
              {langDef.sampleCommands.map((cmd) => (
                <button
                  key={cmd}
                  type="button"
                  onClick={() => void onRunCommand(cmd, null)}
                  className="min-h-[44px] px-3.5 py-2 rounded-xl text-sm font-medium text-left bg-slate-100 text-slate-900 border border-slate-200 hover:bg-slate-200 dark:bg-[#131722] dark:text-slate-100 dark:border-white/10 dark:hover:bg-[#1A2030] transition-colors"
                >
                  “{cmd}”
                </button>
              ))}
            </div>
          </div>
        </section>

        {/* Right Column: Signature 5-Stage Guided Companion Response + Transcript */}
        <section
          aria-labelledby="transcript-heading"
          className="lg:col-span-7 space-y-6"
        >
          {isProcessing ? (
            <div
              role="status"
              className="bg-white dark:bg-[#0B0D12] border border-slate-200 dark:border-white/10 rounded-3xl p-8 text-center"
            >
              <p className="text-lg font-semibold text-slate-800 dark:text-slate-100">
                {t.common.loading}
              </p>
            </div>
          ) : activeSession ? (
            <div className="bg-white dark:bg-[#0B0D12] spotlight-surface border border-slate-200 dark:border-white/10 rounded-3xl p-6 sm:p-8 space-y-6">
              <div className="flex flex-wrap items-center justify-between gap-3 pb-4 border-b border-slate-200 dark:border-white/10">
                <div>
                  <p className="text-xs font-semibold text-slate-500 dark:text-slate-400">
                    {t.talk.youSaid}
                  </p>
                  <p className="text-lg font-bold text-slate-950 dark:text-white">
                    “{activeSession.userUtterance}”
                  </p>
                </div>

                <SpeakButton
                  text={activeSpeechSummary}
                  isSpeaking={isSpeaking}
                  ttsSupported={ttsSupported}
                  onSpeak={onSpeak}
                  onStop={onStopSpeaking}
                  t={t}
                />
              </div>

              <div className="space-y-4">
                <div className="p-4 rounded-2xl bg-slate-50 dark:bg-[#06070A] border border-slate-200 dark:border-white/10 space-y-1">
                  <p className="text-xs font-bold text-blue-700 dark:text-sky-400">
                    {t.common.stepUnderstand}
                  </p>
                  <p className="text-base font-semibold text-slate-900 dark:text-white">
                    {activeSession.understoodSummary}
                  </p>
                </div>

                <div className="p-4 rounded-2xl bg-slate-50 dark:bg-[#06070A] border border-slate-200 dark:border-white/10 space-y-1">
                  <p className="text-xs font-bold text-blue-700 dark:text-sky-400">
                    {t.common.stepExplain}
                  </p>
                  <p className="text-base text-slate-800 dark:text-slate-100 leading-relaxed">
                    {activeSession.simpleExplanation}
                  </p>
                </div>

                <div className="p-4 rounded-2xl bg-slate-50 dark:bg-[#06070A] border border-slate-200 dark:border-white/10 space-y-1">
                  <p className="text-xs font-bold text-blue-700 dark:text-sky-400">
                    {t.common.stepNext}
                  </p>
                  <p className="text-base text-slate-800 dark:text-slate-100 leading-relaxed">
                    {activeSession.suggestedNextStep}
                  </p>
                </div>

                {activeSession.taskSteps &&
                  activeSession.taskSteps.length > 0 && (
                    <ol className="space-y-2.5 p-4 rounded-2xl bg-blue-50/60 dark:bg-[#0E1420] border border-blue-200 dark:border-sky-400/30">
                      {activeSession.taskSteps.map((step) => (
                        <li
                          key={step.stepNumber}
                          className="flex items-start gap-3 text-base text-slate-900 dark:text-white"
                        >
                          <span className="w-7 h-7 rounded-lg bg-blue-700 text-white dark:bg-sky-400 dark:text-slate-950 font-bold text-sm flex items-center justify-center shrink-0 tabular-nums">
                            {step.stepNumber}
                          </span>
                          <span className="leading-relaxed">
                            {step.instruction}
                          </span>
                        </li>
                      ))}
                    </ol>
                  )}

                {activeSession.stage === 'needs_clarification' &&
                  activeSession.clarificationQuestion && (
                    <form
                      onSubmit={handleSubmitClarification}
                      className="p-5 rounded-2xl bg-amber-50 dark:bg-[#161208] border border-amber-300 dark:border-amber-400/50 space-y-3"
                    >
                      <div className="flex items-center gap-2 text-amber-900 dark:text-amber-300 font-bold text-sm">
                        <HelpCircle className="w-4 h-4" aria-hidden="true" />
                        <span>{t.talk.clarificationLabel}</span>
                      </div>
                      <p className="text-lg font-bold text-slate-950 dark:text-white">
                        {activeSession.clarificationQuestion}
                      </p>
                      <div className="flex flex-col sm:flex-row gap-2">
                        <input
                          type="text"
                          value={clarificationText}
                          onChange={(e) => setClarificationText(e.target.value)}
                          placeholder={t.talk.clarificationPlaceholder}
                          className="flex-1 min-h-[48px] px-4 py-2.5 rounded-xl border border-amber-300 dark:border-white/15 bg-white dark:bg-[#06070A] text-slate-950 dark:text-white text-base"
                        />
                        <button
                          type="submit"
                          disabled={!clarificationText.trim()}
                          className="min-h-[48px] px-5 py-2.5 rounded-xl font-semibold bg-blue-700 text-white hover:bg-blue-800 disabled:opacity-40 dark:bg-sky-400 dark:text-slate-950 dark:hover:bg-sky-300"
                        >
                          {t.common.send}
                        </button>
                      </div>
                    </form>
                  )}

                {activeSession.matchedContacts &&
                  activeSession.matchedContacts.length > 1 && (
                    <div className="p-5 rounded-2xl bg-amber-50 dark:bg-[#161208] border border-amber-300 dark:border-amber-400/50 space-y-3">
                      <p className="text-base font-bold text-slate-950 dark:text-white">
                        {t.talk.multipleContactsPrompt}
                      </p>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                        {activeSession.matchedContacts.map((contact, idx) => (
                          <button
                            key={contact.id}
                            type="button"
                            onClick={() => onSelectContactChoice(contact)}
                            className="min-h-[52px] p-3.5 rounded-xl text-left bg-white dark:bg-[#06070A] border border-slate-300 dark:border-white/15 hover:border-blue-600 dark:hover:border-sky-400 transition-colors"
                          >
                            <p className="font-bold text-slate-950 dark:text-white">
                              {idx + 1}. {contact.name}
                            </p>
                            <p className="text-sm text-slate-700 dark:text-slate-300 tabular-nums">
                              {contact.phone}
                            </p>
                          </button>
                        ))}
                      </div>
                    </div>
                  )}

                {activeSession.stage === 'error' &&
                  activeSession.actionType === 'call_contact' && (
                    <div className="p-5 rounded-2xl bg-amber-50 dark:bg-[#161208] border border-amber-300 dark:border-amber-400/50 space-y-3">
                      <div className="flex items-start gap-2.5 text-amber-950 dark:text-amber-300">
                        <AlertCircle
                          className="w-5 h-5 shrink-0 mt-0.5"
                          aria-hidden="true"
                        />
                        <p className="text-base font-semibold">
                          {activeSession.suggestedNextStep}
                        </p>
                      </div>
                      <button
                        type="button"
                        onClick={() => onNavigate('contacts')}
                        className="inline-flex items-center gap-2 min-h-[48px] px-5 py-3 rounded-xl font-bold bg-blue-700 text-white hover:bg-blue-800 dark:bg-sky-400 dark:text-slate-950 dark:hover:bg-sky-300"
                      >
                        <UserPlus className="w-5 h-5" aria-hidden="true" />
                        <span>{t.talk.addContactBtn}</span>
                      </button>
                    </div>
                  )}

                {activeSession.stage === 'awaiting_confirmation' &&
                  activeSession.permissionPrompt && (
                    <div className="p-5 rounded-2xl bg-teal-50 dark:bg-[#0A1817] border border-teal-300 dark:border-emerald-400/50 space-y-4">
                      <div className="space-y-1">
                        <p className="text-xs font-bold text-teal-900 dark:text-emerald-300">
                          {t.common.stepPermission} · {t.common.stepAct}
                        </p>
                        <p className="text-lg font-bold text-slate-950 dark:text-white">
                          {activeSession.permissionPrompt}
                        </p>
                        {handsFreeActive && (
                          <p className="text-sm font-semibold text-teal-900 dark:text-emerald-300">
                            {t.wakeWord.oralConfirmHint}
                          </p>
                        )}
                      </div>

                      <div className="flex flex-wrap items-center gap-3">
                        {activeSession.targetUrl && (
                          <a
                            href={activeSession.targetUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            onClick={() =>
                              onMarkSessionCompleted(
                                activeSession.targetSiteName ??
                                  activeSession.targetUrl!
                              )
                            }
                            className="inline-flex items-center justify-center gap-2 min-h-[48px] px-5 py-3 rounded-xl font-bold bg-teal-700 text-white hover:bg-teal-800 dark:bg-emerald-400 dark:text-slate-950 dark:hover:bg-emerald-300 transition-colors"
                          >
                            <ExternalLink
                              className="w-5 h-5"
                              aria-hidden="true"
                            />
                            <span>{t.talk.openWebsiteBtn}</span>
                          </a>
                        )}

                        {activeSession.selectedContact && (
                          <a
                            href={`tel:${activeSession.selectedContact.phone.replace(/\s+/g, '')}`}
                            onClick={() =>
                              onMarkSessionCompleted(
                                `${activeSession.selectedContact?.name} (${activeSession.selectedContact?.phone})`
                              )
                            }
                            className="inline-flex items-center justify-center gap-2 min-h-[48px] px-5 py-3 rounded-xl font-bold bg-teal-700 text-white hover:bg-teal-800 dark:bg-emerald-400 dark:text-slate-950 dark:hover:bg-emerald-300 transition-colors"
                          >
                            <Phone className="w-5 h-5" aria-hidden="true" />
                            <span>{t.talk.openDialerBtn}</span>
                          </a>
                        )}

                        {activeSession.actionType === 'create_reminder' && (
                          <button
                            type="button"
                            onClick={onConfirmReminder}
                            className="inline-flex items-center justify-center gap-2 min-h-[48px] px-5 py-3 rounded-xl font-bold bg-teal-700 text-white hover:bg-teal-800 dark:bg-emerald-400 dark:text-slate-950 dark:hover:bg-emerald-300 transition-colors"
                          >
                            <Bell className="w-5 h-5" aria-hidden="true" />
                            <span>{t.talk.saveReminderBtn}</span>
                          </button>
                        )}

                        {activeSession.actionType === 'explain_message' && (
                          <button
                            type="button"
                            onClick={() => onNavigate('messages')}
                            className="inline-flex items-center justify-center gap-2 min-h-[48px] px-5 py-3 rounded-xl font-bold bg-teal-700 text-white hover:bg-teal-800 dark:bg-emerald-400 dark:text-slate-950"
                          >
                            <span>{t.common.yesProceed}</span>
                          </button>
                        )}

                        <button
                          type="button"
                          onClick={onCancelConfirmation}
                          className="min-h-[48px] px-5 py-3 rounded-xl font-semibold bg-white text-slate-900 border border-slate-300 hover:bg-slate-100 dark:bg-[#06070A] dark:text-slate-100 dark:border-white/15 dark:hover:bg-[#131722]"
                        >
                          {t.common.noGoBack}
                        </button>
                      </div>
                    </div>
                  )}

                {activeSession.stage === 'unsupported' && (
                  <div className="p-4 rounded-2xl bg-amber-50 dark:bg-[#161208] border border-amber-300 dark:border-amber-400/50 flex items-start gap-3">
                    <AlertCircle
                      className="w-5 h-5 text-amber-800 dark:text-amber-300 shrink-0 mt-0.5"
                      aria-hidden="true"
                    />
                    <p className="text-sm sm:text-base font-medium text-amber-950 dark:text-slate-100">
                      {activeSession.simpleExplanation}
                    </p>
                  </div>
                )}

                {activeSession.stage === 'completed' &&
                  activeSession.resultNotice && (
                    <div className="p-4 rounded-2xl bg-teal-50 dark:bg-[#0A1817] border border-teal-300 dark:border-emerald-400/50 flex flex-wrap items-center justify-between gap-3">
                      <div className="flex items-center gap-3">
                        <CheckCircle2
                          className="w-5 h-5 text-teal-800 dark:text-emerald-300 shrink-0"
                          aria-hidden="true"
                        />
                        <p className="text-base font-semibold text-teal-950 dark:text-white">
                          {activeSession.resultNotice}
                        </p>
                      </div>

                      {activeSession.targetUrl && (
                        <a
                          href={activeSession.targetUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-2 min-h-[44px] px-4 py-2 rounded-xl text-sm font-bold bg-teal-700 text-white hover:bg-teal-800 dark:bg-emerald-400 dark:text-slate-950 transition-colors"
                        >
                          <ExternalLink className="w-4 h-4" aria-hidden="true" />
                          <span>{t.websites.openSiteButton}</span>
                        </a>
                      )}

                      {activeSession.selectedContact && (
                        <a
                          href={`tel:${activeSession.selectedContact.phone.replace(/\s+/g, '')}`}
                          className="inline-flex items-center gap-2 min-h-[44px] px-4 py-2 rounded-xl text-sm font-bold bg-teal-700 text-white hover:bg-teal-800 dark:bg-emerald-400 dark:text-slate-950 transition-colors"
                        >
                          <Phone className="w-4 h-4" aria-hidden="true" />
                          <span>{t.contacts.openPhoneDialer}</span>
                        </a>
                      )}
                    </div>
                  )}
              </div>
            </div>
          ) : (
            <div className="bg-white dark:bg-[#0B0D12] spotlight-surface border border-slate-200 dark:border-white/10 rounded-3xl p-8 text-center space-y-2">
              <h2
                id="transcript-heading"
                className="font-display text-xl font-bold text-slate-900 dark:text-white"
              >
                {t.talk.transcriptTitle}
              </h2>
              <p className="text-base text-slate-600 dark:text-slate-300 max-w-md mx-auto">
                {t.talk.emptyTranscript}
              </p>
            </div>
          )}

          {sessions.length > 1 && (
            <div className="bg-white dark:bg-[#0B0D12] border border-slate-200 dark:border-white/10 rounded-3xl p-6 space-y-4">
              <h2 className="font-display text-lg font-bold text-slate-900 dark:text-white">
                {t.talk.transcriptTitle}
              </h2>
              <div className="divide-y divide-slate-200 dark:divide-white/10">
                {sessions.slice(1, 5).map((entry) => (
                  <div key={entry.id} className="py-3 space-y-1">
                    <p className="text-sm font-semibold text-slate-900 dark:text-white">
                      {t.talk.youSaid}: “{entry.userUtterance}”
                    </p>
                    <p className="text-sm text-slate-700 dark:text-slate-300">
                      {t.talk.sahaayaResponse}: {entry.simpleExplanation}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          )}
        </section>
      </div>
    </div>
  );
}
