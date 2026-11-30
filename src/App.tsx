import { useCallback, useEffect, useRef, useState } from 'react';
import { Moon, Sun } from 'lucide-react';
import { ContactsCallingView } from './components/ContactsCallingView';
import {
  HandsFreeBanner,
  type OralListenerPhase,
} from './components/HandsFreeBanner';
import { Header } from './components/Header';
import { HomeDashboard } from './components/HomeDashboard';
import { OpenWebsitesView } from './components/OpenWebsitesView';
import { ReadSimplifyView } from './components/ReadSimplifyView';
import { RemindersView } from './components/RemindersView';
import { SettingsView } from './components/SettingsView';
import { TalkToSahaayaView } from './components/TalkToSahaayaView';
import { TaskGuidanceView } from './components/TaskGuidanceView';
import { UnderstandMessageView } from './components/UnderstandMessageView';
import { DEMO_NOTIFICATIONS } from './data/demoData';
import { SUPPORTED_LANGUAGES } from './i18n/languages';
import { TRANSLATIONS } from './i18n/translations';
import { sahaayaService } from './services/apiClient';
import {
  detectWakeWord,
  isAffirmativeReply,
  isNegativeReply,
  isSpeechRecognitionSupported,
  isSpeechSynthesisSupported,
  playWakeChime,
  speakText,
  startContinuousWakeWordListening,
  stopListening,
  stopSpeaking,
  triggerAnchorNavigation,
  updateContinuousLanguage,
} from './services/speechService';
import type {
  AccessibilitySettings,
  AppSection,
  CommandSession,
  Contact,
  LanguageCode,
  Reminder,
  WebsiteShortcut,
} from './types/sahaaya';

function stripUrlsForSpeech(text: string): string {
  return text
    .replace(/\(https?:\/\/[^\s)]+\)/gi, '')
    .replace(/https?:\/\/[^\s]+/gi, '')
    .replace(/\s{2,}/g, ' ')
    .trim();
}

export default function App() {
  const [activeSection, setActiveSection] = useState<AppSection>('home');
  const [settings, setSettings] = useState<AccessibilitySettings>(() => {
    const loaded = sahaayaService.loadSettings();
    return {
      ...loaded,
      theme: loaded.theme === 'light' ? 'light' : 'dark',
    };
  });
  const [contacts, setContacts] = useState<Contact[]>(() =>
    sahaayaService.loadContacts()
  );
  const [shortcuts, setShortcuts] = useState<WebsiteShortcut[]>(() =>
    sahaayaService.loadShortcuts()
  );
  const [reminders, setReminders] = useState<Reminder[]>(() =>
    sahaayaService.loadReminders()
  );
  const [isSpeaking, setIsSpeaking] = useState(false);

  // Unified command session & hands-free oral wake-word state
  const [activeSession, setActiveSession] = useState<CommandSession | null>(
    null
  );
  const [sessions, setSessions] = useState<CommandSession[]>([]);
  const [isProcessingCommand, setIsProcessingCommand] = useState(false);
  const [oralPhase, setOralPhase] = useState<OralListenerPhase>('off');
  const [oralInterim, setOralInterim] = useState('');
  const [oralError, setOralError] = useState<string | null>(null);

  const ttsSupported = isSpeechSynthesisSupported();
  const micSupported = isSpeechRecognitionSupported();
  const t = TRANSLATIONS[settings.language];

  // Apply text size & dark/light theme classes cleanly to <html>
  useEffect(() => {
    const root = document.documentElement;
    root.classList.remove(
      'text-scale-standard',
      'text-scale-large',
      'text-scale-xlarge'
    );
    root.classList.add(`text-scale-${settings.textScale}`);

    if (settings.theme === 'dark') {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
    root.lang = settings.language;
  }, [settings]);

  // Persist changes locally through the modular service layer
  useEffect(() => {
    sahaayaService.saveSettings(settings);
  }, [settings]);

  useEffect(() => {
    sahaayaService.saveContacts(contacts);
  }, [contacts]);

  useEffect(() => {
    sahaayaService.saveShortcuts(shortcuts);
  }, [shortcuts]);

  useEffect(() => {
    sahaayaService.saveReminders(reminders);
  }, [reminders]);

  const handleUpdateSettings = (patch: Partial<AccessibilitySettings>) => {
    setSettings((prev) => ({ ...prev, ...patch }));
  };

  const handleToggleTheme = () => {
    setSettings((prev) => ({
      ...prev,
      theme: prev.theme === 'dark' ? 'light' : 'dark',
    }));
  };

  const handleSpeak = useCallback(
    (
      text: string,
      overrideLang?: LanguageCode,
      onComplete?: () => void
    ) => {
      const cleanSpeech = stripUrlsForSpeech(text);
      if (!ttsSupported || !cleanSpeech) {
        onComplete?.();
        return;
      }
      speakText({
        text: cleanSpeech,
        language: overrideLang ?? settings.language,
        speed: settings.voiceSpeed,
        onStart: () => setIsSpeaking(true),
        onEnd: () => {
          setIsSpeaking(false);
          onComplete?.();
        },
        onError: () => {
          setIsSpeaking(false);
          onComplete?.();
        },
      });
    },
    [ttsSupported, settings.language, settings.voiceSpeed]
  );

  const handleStopSpeaking = useCallback(() => {
    stopSpeaking();
    setIsSpeaking(false);
  }, []);

  const handleChangeLanguage = (language: LanguageCode) => {
    stopSpeaking();
    setIsSpeaking(false);
    handleUpdateSettings({ language });
    updateContinuousLanguage(language);
  };

  const handleNavigate = (section: AppSection) => {
    setActiveSection(section);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleAddContact = (
    name: string,
    phone: string,
    relationship?: string
  ) => {
    const newContact: Contact = {
      id: `contact-${Date.now()}`,
      name,
      phone,
      relationship,
      createdAt: new Date().toISOString(),
    };
    setContacts((prev) => [newContact, ...prev]);
  };

  const handleDeleteContact = (id: string) => {
    setContacts((prev) => prev.filter((c) => c.id !== id));
  };

  const handleAddShortcut = (name: string, url: string) => {
    const newShortcut: WebsiteShortcut = {
      id: `shortcut-${Date.now()}`,
      name,
      url,
      description: url,
      isDefault: false,
    };
    setShortcuts((prev) => [...prev, newShortcut]);
  };

  const handleDeleteShortcut = (id: string) => {
    setShortcuts((prev) => prev.filter((s) => s.id !== id));
  };

  const handleAddReminder = useCallback((title: string, dateTime: string) => {
    const newReminder: Reminder = {
      id: `rem-${Date.now()}`,
      title,
      dateTime,
      completed: false,
      isDemoSample: false,
      createdAt: new Date().toISOString(),
    };
    setReminders((prev) => [newReminder, ...prev]);
  }, []);

  const handleToggleReminder = (id: string) => {
    setReminders((prev) =>
      prev.map((r) => (r.id === id ? { ...r, completed: !r.completed } : r))
    );
  };

  const handleDeleteReminder = (id: string) => {
    setReminders((prev) => prev.filter((r) => r.id !== id));
  };

  const returnPhaseAfterAction = useCallback(
    (sectionAfter: AppSection): OralListenerPhase => {
      if (oralPhase === 'off') return 'off';
      return sectionAfter === 'talk' ? 'awake' : 'standby';
    },
    [oralPhase]
  );

  const handleSelectContactChoice = useCallback(
    (contact: Contact) => {
      if (!activeSession) return;
      const updated: CommandSession = {
        ...activeSession,
        selectedContact: contact,
        matchedContacts: undefined,
        simpleExplanation: `${contact.name} — ${contact.phone}`,
        permissionPrompt: `${t.contacts.confirmCallBody} ${contact.name} (${contact.phone})?`,
      };
      setActiveSession(updated);
      if (oralPhase !== 'off') {
        setOralPhase('awaiting_reply');
      }
      if (settings.autoReadResponses || oralPhase !== 'off') {
        handleSpeak(
          `${updated.permissionPrompt} ${t.wakeWord.oralConfirmHint}`
        );
      }
    },
    [activeSession, oralPhase, settings.autoReadResponses, t, handleSpeak]
  );

  const handleConfirmReminder = useCallback(() => {
    if (!activeSession?.reminderTitle || !activeSession.reminderDateTime) {
      return;
    }
    handleAddReminder(
      activeSession.reminderTitle,
      activeSession.reminderDateTime
    );
    const completed: CommandSession = {
      ...activeSession,
      stage: 'completed',
      resultNotice: activeSession.reminderTitle,
    };
    setActiveSession(completed);
    setSessions((prev) =>
      prev.map((s) => (s.id === completed.id ? completed : s))
    );
    if (oralPhase !== 'off') {
      setOralPhase(returnPhaseAfterAction(activeSection));
    }
    if (settings.autoReadResponses || oralPhase !== 'off') {
      handleSpeak(`${t.reminders.addButton}: ${activeSession.reminderTitle}`);
    }
  }, [
    activeSession,
    activeSection,
    handleAddReminder,
    oralPhase,
    returnPhaseAfterAction,
    settings.autoReadResponses,
    t.reminders.addButton,
    handleSpeak,
  ]);

  const handleCancelConfirmation = useCallback(() => {
    if (!activeSession) return;
    const cancelled: CommandSession = {
      ...activeSession,
      stage: 'completed',
      permissionPrompt: undefined,
      targetUrl: undefined,
      selectedContact: undefined,
      resultNotice: t.wakeWord.cancelledReply,
    };
    setActiveSession(cancelled);
    if (oralPhase !== 'off') {
      setOralPhase(returnPhaseAfterAction(activeSection));
    }
    if (settings.autoReadResponses || oralPhase !== 'off') {
      handleSpeak(t.wakeWord.cancelledReply);
    }
  }, [
    activeSession,
    activeSection,
    oralPhase,
    returnPhaseAfterAction,
    settings.autoReadResponses,
    t.wakeWord.cancelledReply,
    handleSpeak,
  ]);

  const handleMarkSessionCompleted = useCallback(
    (notice: string) => {
      if (!activeSession) return;
      const done: CommandSession = {
        ...activeSession,
        stage: 'completed',
        resultNotice: notice,
      };
      setActiveSession(done);
      setSessions((prev) => prev.map((s) => (s.id === done.id ? done : s)));
      if (oralPhase !== 'off') {
        setOralPhase(returnPhaseAfterAction(activeSection));
      }
    },
    [activeSession, activeSection, oralPhase, returnPhaseAfterAction]
  );

  const runCommand = useCallback(
    async (
      utterance: string,
      pending?: CommandSession | null,
      fromOralWake = false
    ) => {
      const clean = utterance.trim();
      if (!clean) return;

      setIsProcessingCommand(true);

      try {
        const result = await sahaayaService.interpretCommand(
          clean,
          settings.language,
          contacts,
          shortcuts,
          pending
        );

        const inHandsFree = fromOralWake || oralPhase !== 'off';

        if (result.actionType === 'change_language' && result.targetLanguage) {
          const newLang = result.targetLanguage;
          handleUpdateSettings({ language: newLang });
          updateContinuousLanguage(newLang);
          setActiveSession(result);
          setSessions((prev) => [result, ...prev]);
          if (inHandsFree) {
            setOralPhase(activeSection === 'talk' ? 'awake' : 'standby');
          }
          if (settings.autoReadResponses || inHandsFree) {
            handleSpeak(
              `${result.simpleExplanation} ${result.suggestedNextStep}`,
              newLang
            );
          }
          return;
        }

        if (result.actionType === 'read_reminders') {
          setActiveSection('reminders');
          setActiveSession(result);
          setSessions((prev) => [result, ...prev]);
          const upcoming = reminders.filter((r) => !r.completed);
          const spokenReminders =
            upcoming.length === 0
              ? t.reminders.emptyUpcoming
              : `${t.reminders.upcomingTitle}: ${upcoming
                  .map((r, i) => `${i + 1}. ${r.title}`)
                  .join('. ')}`;
          if (inHandsFree) {
            setOralPhase('standby');
          }
          if (settings.autoReadResponses || inHandsFree) {
            handleSpeak(spokenReminders);
          }
          return;
        }

        if (result.actionType === 'read_messages') {
          setActiveSection('messages');
          setActiveSession(result);
          setSessions((prev) => [result, ...prev]);
          const sample = DEMO_NOTIFICATIONS[0];
          const spokenMsg = `${sample.sender}. ${sample.simpleExplanation[settings.language]}. ${sample.suggestedNextStep[settings.language]}`;
          if (inHandsFree) {
            setOralPhase('standby');
          }
          if (settings.autoReadResponses || inHandsFree) {
            handleSpeak(spokenMsg);
          }
          return;
        }

        if (result.actionType === 'navigate_section' && result.targetSection) {
          setActiveSection(result.targetSection);
          setActiveSession(result);
          setSessions((prev) => [result, ...prev]);
          if (inHandsFree) {
            setOralPhase(result.targetSection === 'talk' ? 'awake' : 'standby');
          }
          if (settings.autoReadResponses || inHandsFree) {
            handleSpeak(
              `${result.understoodSummary} ${result.suggestedNextStep}`
            );
          }
          return;
        }

        setActiveSection('talk');
        setActiveSession(result);
        setSessions((prev) => [result, ...prev]);

        if (inHandsFree) {
          if (
            result.stage === 'needs_clarification' ||
            result.stage === 'awaiting_confirmation'
          ) {
            setOralPhase('awaiting_reply');
          } else {
            setOralPhase('awake');
          }
        }

        if (settings.autoReadResponses || inHandsFree) {
          const parts: string[] = [];
          if (result.stage === 'awaiting_confirmation') {
            parts.push(result.understoodSummary);
            if (result.matchedContacts && result.matchedContacts.length > 1) {
              parts.push(
                `${t.talk.multipleContactsPrompt} ${result.matchedContacts
                  .map((c, i) => `${i + 1}: ${c.name}`)
                  .join(', ')}`
              );
            } else if (result.permissionPrompt) {
              parts.push(result.permissionPrompt);
              if (inHandsFree) {
                parts.push(t.wakeWord.oralConfirmHint);
              }
            }
          } else if (result.stage === 'needs_clarification') {
            parts.push(result.clarificationQuestion ?? result.simpleExplanation);
          } else {
            parts.push(result.understoodSummary);
            parts.push(result.simpleExplanation);
            if (result.taskSteps && result.taskSteps.length > 0) {
              parts.push(
                result.taskSteps
                  .map((s) => `${s.stepNumber}. ${s.instruction}`)
                  .join(' ')
              );
            } else {
              parts.push(result.suggestedNextStep);
            }
          }
          handleSpeak(parts.join(' '));
        }
      } finally {
        setIsProcessingCommand(false);
      }
    },
    [
      settings.language,
      settings.autoReadResponses,
      activeSection,
      contacts,
      shortcuts,
      reminders,
      oralPhase,
      t,
      handleSpeak,
    ]
  );

  const processOralTranscriptRef = useRef<(transcript: string) => void>(
    () => {}
  );

  processOralTranscriptRef.current = (transcript: string) => {
    setOralInterim('');
    const clean = transcript.trim();
    if (!clean) return;
    const wake = detectWakeWord(clean);

    if (/^(stop speaking|stop talking|quiet|चुप|बोलना बंद|ఆపు)$/i.test(clean)) {
      handleStopSpeaking();
      return;
    }

    if (wake.matched) {
      playWakeChime();
      handleStopSpeaking();
      if (wake.trailingCommand) {
        setOralPhase('awake');
        void runCommand(wake.trailingCommand, null, true);
      } else {
        setOralPhase('awake');
        handleSpeak(t.wakeWord.greetingPrompt);
      }
      return;
    }

    if (oralPhase === 'awaiting_reply' && activeSession) {
      if (
        activeSession.matchedContacts &&
        activeSession.matchedContacts.length > 1
      ) {
        const lower = clean.toLowerCase();
        const byIndex =
          /\b(1|one|first|पहला|ఒకటి)\b/.test(lower)
            ? activeSession.matchedContacts[0]
            : /\b(2|two|second|दूसरा|రెండు)\b/.test(lower)
              ? activeSession.matchedContacts[1]
              : activeSession.matchedContacts.find((c) =>
                  lower.includes(c.name.toLowerCase())
                );
        if (byIndex) {
          handleSelectContactChoice(byIndex);
          return;
        }
      }

      if (activeSession.stage === 'needs_clarification') {
        void runCommand(clean, activeSession, true);
        return;
      }

      if (activeSession.stage === 'awaiting_confirmation') {
        if (isAffirmativeReply(clean)) {
          if (activeSession.actionType === 'create_reminder') {
            handleConfirmReminder();
            return;
          }
          if (activeSession.targetUrl) {
            const siteLabel =
              activeSession.targetSiteName ?? activeSession.targetUrl;
            const { hasUserActivation } = triggerAnchorNavigation(
              activeSession.targetUrl,
              true
            );

            const noticeMsg = hasUserActivation
              ? siteLabel
              : {
                  en: `${siteLabel} — Tap Open if your browser blocked the new tab from voice`,
                  hi: `${siteLabel} — यदि ब्राउज़र ने टैब रोका हो तो "खोलें" दबाएं`,
                  te: `${siteLabel} — బ్రౌజర్ ట్యాబ్‌ను ఆపితే "తెరవండి" నొక్కండి`,
                }[settings.language];

            handleMarkSessionCompleted(noticeMsg);
            const spokenStatus = hasUserActivation
              ? {
                  en: `Opening ${siteLabel} now.`,
                  hi: `${siteLabel} खोल रही हूँ।`,
                  te: `${siteLabel} తెరుస్తున్నాను.`,
                }[settings.language]
              : {
                  en: `I tried to open ${siteLabel}. If your browser blocked the automatic pop-up tab, allow pop-ups for Sahaaya or tap Open on screen.`,
                  hi: `मैंने ${siteLabel} खोलने की कोशिश की। यदि ब्राउज़र ने आवाज़ से नई टैब रोकी हो, तो पॉप-अप की अनुमति दें या स्क्रीन पर खोलें दबाएं।`,
                  te: `నేను ${siteLabel} తెరవడానికి ప్రయత్నించాను. మీ బ్రౌజర్ పాప్-అప్‌ను ఆపితే, పాప్-అప్ అనుమతి ఇవ్వండి లేదా స్క్రీన్‌పై తెరవండి నొక్కండి.`,
                }[settings.language];
            handleSpeak(spokenStatus);
            return;
          }
          if (activeSession.selectedContact) {
            const contact = activeSession.selectedContact;
            triggerAnchorNavigation(
              `tel:${contact.phone.replace(/\s+/g, '')}`,
              false
            );
            handleMarkSessionCompleted(`${contact.name} (${contact.phone})`);
            handleSpeak(`${t.contacts.openPhoneDialer}: ${contact.name}`);
            return;
          }
          if (activeSession.actionType === 'explain_message') {
            setActiveSection('messages');
            setOralPhase('standby');
            const sample = DEMO_NOTIFICATIONS[0];
            handleSpeak(
              `${sample.simpleExplanation[settings.language]}. ${sample.suggestedNextStep[settings.language]}`
            );
            return;
          }
        }

        if (isNegativeReply(clean)) {
          handleCancelConfirmation();
          return;
        }
      }
    }

    if (oralPhase === 'awake' || activeSection === 'talk') {
      void runCommand(clean, null, true);
    }
  };

  const startHandsFree = useCallback(() => {
    setOralError(null);
    setOralInterim('');
    const ok = startContinuousWakeWordListening({
      language: settings.language,
      onInterim: (partial) => setOralInterim(partial),
      onResult: (finalText) => {
        processOralTranscriptRef.current(finalText);
      },
      onError: (reason) => {
        setOralPhase('off');
        handleUpdateSettings({ handsFreeWakeWord: false });
        setOralError(
          reason === 'permission_denied'
            ? t.voiceStatus.micPermissionDenied
            : t.voiceStatus.micUnsupported
        );
      },
    });

    if (ok) {
      setOralPhase('standby');
      handleUpdateSettings({
        handsFreeWakeWord: true,
        autoReadResponses: true,
      });
      handleSpeak(t.wakeWord.standbyStatus);
    }
  }, [settings.language, t, handleSpeak]);

  const stopHandsFree = useCallback(() => {
    stopListening();
    setOralPhase('off');
    setOralInterim('');
    handleUpdateSettings({ handsFreeWakeWord: false });
  }, []);

  const handleToggleHandsFree = () => {
    if (oralPhase === 'off') {
      startHandsFree();
    } else {
      stopHandsFree();
    }
  };

  useEffect(() => {
    return () => {
      stopListening();
      stopSpeaking();
    };
  }, []);

  const upcomingCount = reminders.filter((r) => !r.completed).length;

  return (
    <div className="min-h-screen bg-[#F7F8FA] text-slate-950 dark:bg-[#050507] dark:text-slate-100 flex flex-col transition-colors">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-2 focus:left-2 focus:z-50 focus:px-4 focus:py-2 focus:rounded-xl focus:bg-blue-700 focus:text-white focus:font-bold"
      >
        Skip to main content
      </a>

      <Header
        activeSection={activeSection}
        onNavigate={handleNavigate}
        isSpeaking={isSpeaking}
        onStopSpeaking={handleStopSpeaking}
        t={t}
      />

      <main
        id="main-content"
        className="flex-1 max-w-6xl w-full mx-auto px-4 sm:px-6 pt-5 pb-24 md:pb-12"
      >
        {/* Productive Workspace Toolbar: Status + Light/Dark Toggle + Language Switcher */}
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 pb-4 mb-5 border-b border-slate-200 dark:border-white/10">
          <p className="text-sm text-slate-600 dark:text-slate-400">
            {t.prototypeNotice}
            <span aria-hidden="true"> · </span>
            <span className="tabular-nums">{upcomingCount}</span>{' '}
            {settings.language === 'hi'
              ? 'रिमाइंडर'
              : settings.language === 'te'
                ? 'రిమైండర్లు'
                : 'reminders'}
            <span aria-hidden="true"> · </span>
            <span className="tabular-nums">{contacts.length}</span>{' '}
            {settings.language === 'hi'
              ? 'संपर्क'
              : settings.language === 'te'
                ? 'కాంటాక్ట్స్'
                : 'contacts'}
          </p>

          <div className="flex flex-wrap items-center gap-2.5 self-start sm:self-auto">
            {/* Light / Dark Toggle Button */}
            <button
              type="button"
              onClick={handleToggleTheme}
              aria-pressed={settings.theme === 'light'}
              className="inline-flex items-center justify-center gap-2 min-h-[44px] px-4 py-2 rounded-xl text-sm font-semibold border transition-colors whitespace-nowrap shrink-0 bg-white text-slate-900 border-slate-300 hover:bg-slate-100 dark:bg-[#0B0D12] dark:text-slate-100 dark:border-white/15 dark:hover:bg-[#141923]"
            >
              {settings.theme === 'dark' ? (
                <>
                  <Sun className="w-4 h-4 text-amber-300" aria-hidden="true" />
                  <span>{t.settings.contrastStandard}</span>
                </>
              ) : (
                <>
                  <Moon className="w-4 h-4 text-blue-700" aria-hidden="true" />
                  <span>{t.settings.contrastHigh}</span>
                </>
              )}
            </button>

            {/* Quick Language Switcher */}
            <div
              role="group"
              aria-label={t.settings.languageTitle}
              className="inline-flex items-center gap-1 p-1 bg-slate-100 dark:bg-[#0B0D12] border border-slate-200 dark:border-white/10 rounded-xl"
            >
              {SUPPORTED_LANGUAGES.map((lang) => {
                const active = settings.language === lang.code;
                return (
                  <button
                    key={lang.code}
                    type="button"
                    onClick={() => handleChangeLanguage(lang.code)}
                    aria-pressed={active}
                    className={`min-h-[38px] px-3 py-1 rounded-lg text-sm font-semibold transition-colors whitespace-nowrap shrink-0 ${
                      active
                        ? 'bg-white text-slate-950 shadow-sm dark:bg-sky-400 dark:text-slate-950'
                        : 'text-slate-700 hover:text-slate-950 dark:text-slate-300 dark:hover:text-white'
                    }`}
                  >
                    {lang.nativeName}
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        {/* Global Hands-Free "Hey Sahaaya" Wake-Word & Oral Mode Dock */}
        <HandsFreeBanner
          t={t}
          micSupported={micSupported}
          phase={oralPhase}
          isSpeaking={isSpeaking}
          interimTranscript={oralInterim}
          lastError={oralError}
          activeSession={activeSession}
          onToggleHandsFree={handleToggleHandsFree}
          onStopSpeaking={handleStopSpeaking}
        />

        {activeSection === 'home' && (
          <HomeDashboard
            t={t}
            onNavigate={handleNavigate}
            isSpeaking={isSpeaking}
            ttsSupported={ttsSupported}
            onSpeak={handleSpeak}
            onStopSpeaking={handleStopSpeaking}
          />
        )}

        {activeSection === 'talk' && (
          <TalkToSahaayaView
            t={t}
            language={settings.language}
            isSpeaking={isSpeaking}
            ttsSupported={ttsSupported}
            oralPhase={oralPhase}
            isProcessing={isProcessingCommand}
            activeSession={activeSession}
            sessions={sessions}
            onRunCommand={(utterance, pending) =>
              runCommand(utterance, pending, false)
            }
            onSelectContactChoice={handleSelectContactChoice}
            onConfirmReminder={handleConfirmReminder}
            onCancelConfirmation={handleCancelConfirmation}
            onMarkSessionCompleted={handleMarkSessionCompleted}
            onSpeak={handleSpeak}
            onStopSpeaking={handleStopSpeaking}
            onNavigate={handleNavigate}
          />
        )}

        {activeSection === 'messages' && (
          <UnderstandMessageView
            t={t}
            language={settings.language}
            contacts={contacts}
            isSpeaking={isSpeaking}
            ttsSupported={ttsSupported}
            autoReadResponses={settings.autoReadResponses}
            onSpeak={handleSpeak}
            onStopSpeaking={handleStopSpeaking}
            onNavigate={handleNavigate}
            onCreateReminder={handleAddReminder}
          />
        )}

        {activeSection === 'simplify' && (
          <ReadSimplifyView
            t={t}
            language={settings.language}
            isSpeaking={isSpeaking}
            ttsSupported={ttsSupported}
            autoReadResponses={settings.autoReadResponses}
            onSpeak={handleSpeak}
            onStopSpeaking={handleStopSpeaking}
            onNavigate={handleNavigate}
          />
        )}

        {activeSection === 'tasks' && (
          <TaskGuidanceView
            t={t}
            language={settings.language}
            isSpeaking={isSpeaking}
            ttsSupported={ttsSupported}
            autoReadResponses={settings.autoReadResponses}
            onSpeak={handleSpeak}
            onStopSpeaking={handleStopSpeaking}
            onNavigate={handleNavigate}
          />
        )}

        {activeSection === 'contacts' && (
          <ContactsCallingView
            t={t}
            contacts={contacts}
            onAddContact={handleAddContact}
            onDeleteContact={handleDeleteContact}
            onNavigate={handleNavigate}
          />
        )}

        {activeSection === 'websites' && (
          <OpenWebsitesView
            t={t}
            shortcuts={shortcuts}
            onAddShortcut={handleAddShortcut}
            onDeleteShortcut={handleDeleteShortcut}
            onNavigate={handleNavigate}
          />
        )}

        {activeSection === 'reminders' && (
          <RemindersView
            t={t}
            reminders={reminders}
            onAddReminder={handleAddReminder}
            onToggleComplete={handleToggleReminder}
            onDeleteReminder={handleDeleteReminder}
            onNavigate={handleNavigate}
          />
        )}

        {activeSection === 'settings' && (
          <SettingsView
            t={t}
            settings={settings}
            onUpdateSettings={handleUpdateSettings}
            onToggleHandsFree={handleToggleHandsFree}
            onNavigate={handleNavigate}
          />
        )}
      </main>

      <footer className="hidden md:block border-t border-slate-200 dark:border-white/10 bg-white dark:bg-[#08090C] py-5">
        <div className="max-w-6xl mx-auto px-6 flex flex-wrap items-center justify-between gap-4 text-sm text-slate-600 dark:text-slate-400">
          <span>
            {t.brandName} · {t.tagline}
          </span>
          <span>{t.prototypeNotice}</span>
        </div>
      </footer>
    </div>
  );
}
