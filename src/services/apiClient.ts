import {
  DEMO_TASK_GUIDES,
  INITIAL_DEMO_REMINDERS,
  INITIAL_WEBSITE_SHORTCUTS,
} from '../data/demoData';
import type {
  AccessibilitySettings,
  CommandSession,
  Contact,
  LanguageCode,
  Reminder,
  SimplifiedTextResult,
  TaskGuidanceMessage,
  WebsiteShortcut,
} from '../types/sahaaya';
import { parseUserCommand } from './commandParser';
import { simplifyTextLocally } from './textSimplifier';

/**
 * Modular Service Layer for Sahaaya.
 * Currently backed by local browser storage & deterministic demo handlers.
 * To connect a Python Django REST API backend later:
 * 1. Set VITE_DJANGO_API_BASE_URL in environment variables.
 * 2. Implement DjangoSahaayaService calling /api/commands/, /api/simplify/, /api/contacts/, etc.
 */
export interface SahaayaBackendService {
  readonly mode: 'demo_local' | 'django_api';
  interpretCommand(
    utterance: string,
    language: LanguageCode,
    contacts: Contact[],
    shortcuts: WebsiteShortcut[],
    pendingSession?: CommandSession | null
  ): Promise<CommandSession>;
  simplifyText(
    text: string,
    language: LanguageCode
  ): Promise<SimplifiedTextResult>;
  askTaskGuidance(
    question: string,
    language: LanguageCode,
    history: TaskGuidanceMessage[]
  ): Promise<TaskGuidanceMessage>;
  loadContacts(): Contact[];
  saveContacts(contacts: Contact[]): void;
  loadShortcuts(): WebsiteShortcut[];
  saveShortcuts(shortcuts: WebsiteShortcut[]): void;
  loadReminders(): Reminder[];
  saveReminders(reminders: Reminder[]): void;
  loadSettings(): AccessibilitySettings;
  saveSettings(settings: AccessibilitySettings): void;
}

const STORAGE_KEYS = {
  contacts: 'sahaaya_proto_contacts_v1',
  shortcuts: 'sahaaya_proto_shortcuts_v1',
  reminders: 'sahaaya_proto_reminders_v1',
  settings: 'sahaaya_proto_settings_v1',
};

const DEFAULT_SETTINGS: AccessibilitySettings = {
  language: 'en',
  textScale: 'standard',
  theme: 'dark',
  voiceSpeed: 'normal',
  autoReadResponses: true,
  handsFreeWakeWord: false,
};

function safeReadJson<T>(key: string, fallback: T): T {
  if (typeof window === 'undefined') return fallback;
  try {
    const raw = window.localStorage.getItem(key);
    if (!raw) return fallback;
    return JSON.parse(raw) as T;
  } catch {
    return fallback;
  }
}

function safeWriteJson<T>(key: string, value: T): void {
  if (typeof window === 'undefined') return;
  try {
    window.localStorage.setItem(key, JSON.stringify(value));
  } catch {
    // Ignore storage quota errors in restricted browsers
  }
}

class DemoSahaayaService implements SahaayaBackendService {
  readonly mode = 'demo_local' as const;

  async interpretCommand(
    utterance: string,
    language: LanguageCode,
    contacts: Contact[],
    shortcuts: WebsiteShortcut[],
    pendingSession?: CommandSession | null
  ): Promise<CommandSession> {
    return parseUserCommand({
      utterance,
      language,
      contacts,
      shortcuts,
      pendingSession,
    });
  }

  async simplifyText(
    text: string,
    language: LanguageCode
  ): Promise<SimplifiedTextResult> {
    return simplifyTextLocally(text, language);
  }

  async askTaskGuidance(
    question: string,
    language: LanguageCode,
    history: TaskGuidanceMessage[]
  ): Promise<TaskGuidanceMessage> {
    const lower = question.toLowerCase();

    // Check if follow-up refers to previous topic
    const lastAssistant = [...history]
      .reverse()
      .find((m) => m.role === 'assistant');

    const matchedGuide = DEMO_TASK_GUIDES.find((g) =>
      g.keywords.some((kw) => lower.includes(kw.toLowerCase()))
    );

    if (matchedGuide) {
      return {
        id: `task-msg-${Date.now()}`,
        role: 'assistant',
        title: matchedGuide.title[language],
        summary: matchedGuide.summary[language],
        steps: matchedGuide.steps[language],
        safetyNote: matchedGuide.safetyNote[language],
        isDemoResponse: true,
      };
    }

    // Follow-up contextual explanation if user asks "what about step 2" or "explain more"
    if (
      lastAssistant &&
      /\b(step|more|why|how|explain|clarify|दूसरा|आगे|कदम|ఎలా|దశ|మరింత)\b/i.test(
        lower
      )
    ) {
      return {
        id: `task-msg-${Date.now()}`,
        role: 'assistant',
        title: {
          en: `Follow-up on: ${lastAssistant.title ?? 'Your question'}`,
          hi: `आगे की जानकारी: ${lastAssistant.title ?? 'आपका सवाल'}`,
          te: `తదుపరి వివరణ: ${lastAssistant.title ?? 'మీ ప్రశ్న'}`,
        }[language],
        summary: {
          en: 'Here is a simple extra tip to help with your previous steps (demo response).',
          hi: 'पिछले कदमों को आसान बनाने के लिए एक अतिरिक्त सुझाव (डेमो उत्तर)।',
          te: 'మునుపటి దశలను మరింత సులభంగా చేయడానికి అదనపు సూచన (డెమో సమాధానం).',
        }[language],
        steps: [
          {
            stepNumber: 1,
            instruction: {
              en: 'Take one step at a time and do not rush if a screen asks for payment or personal details.',
              hi: 'एक समय में एक ही कदम उठाएं और यदि स्क्रीन पर पैसे या निजी जानकारी मांगी जाए तो जल्दबाज़ी न करें।',
              te: 'ఒక్కో దశను నిదానంగా చేయండి; డబ్బు లేదా వ్యక్తిగత వివరాలు అడిగితే తొందరపడకండి.',
            }[language],
          },
          {
            stepNumber: 2,
            instruction: {
              en: 'If you are unsure, you can call a trusted family member using Contacts or paste the text into Sahaaya to simplify it.',
              hi: 'यदि कोई संदेह हो, तो परिवार के किसी सदस्य को कॉल करें या लिखा हुआ पाठ सहाया में डालकर सरल करें।',
              te: 'సందేహం ఉంటే కుటుంబ సభ్యులకు కాల్ చేయండి లేదా ఆ సమాచారాన్ని సహాయలో పేస్ట్ చేసి సులభంగా చదవండి.',
            }[language],
          },
        ],
        safetyNote: {
          en: 'Simulated response: Connect a Python Django + AI backend later for live personalized answers.',
          hi: 'यह डेमो उत्तर है: लाइव उत्तरों के लिए बाद में Python Django बैकएंड जोड़ा जा सकता है।',
          te: 'ఇది డెమో సమాధానం: లైవ్ సమాధానాల కోసం భవిష్యత్తులో Python Django బ్యాకెండ్ కనెక్ట్ చేయవచ్చు.',
        }[language],
        isDemoResponse: true,
      };
    }

    // Generic everyday structured demo response
    return {
      id: `task-msg-${Date.now()}`,
      role: 'assistant',
      title: {
        en: `Step-by-step guidance for: "${question}"`,
        hi: `"${question}" के लिए आसान कदम`,
        te: `"${question}" కోసం సులభమైన దశలు`,
      }[language],
      summary: {
        en: 'This is a simulated prototype guide because no live AI service is connected yet. Here is a safe general approach:',
        hi: 'यह एक प्रोटोटाइप डेमो जवाब है क्योंकि अभी कोई लाइव AI सेवा जुड़ी नहीं है। यहाँ एक सुरक्षित सामान्य तरीका है:',
        te: 'లైవ్ AI సేవ కనెక్ట్ కానందున ఇది ప్రోటోటైప్ డెమో సమాధానం. సురక్షితమైన సాధారణ దశలు ఇవి:',
      }[language],
      steps: [
        {
          stepNumber: 1,
          instruction: {
            en: 'Write down or keep handy any names, dates, or reference numbers related to your task.',
            hi: 'अपने काम से जुड़े नाम, तारीख या नंबर पास लिखकर रख लें।',
            te: 'మీ పనికి సంబంధించిన పేర్లు, తేదీలు లేదా నంబర్లను దగ్గర రాసి పెట్టుకోండి.',
          }[language],
        },
        {
          stepNumber: 2,
          instruction: {
            en: 'If you received a message or letter about this task, use "Understand a message" to check what it asks you to do.',
            hi: 'यदि इस काम से जुड़ा कोई संदेश या पत्र आया है, तो "संदेश समझें" में जाकर उसका मतलब देख लें।',
            te: 'ఈ పనికి సంబంధించి మీకు సందేశం లేదా లేఖ వస్తే, "సందేశాన్ని అర్థం చేసుకోండి"లో దాని అర్థాన్ని చూడండి.',
          }[language],
        },
        {
          stepNumber: 3,
          instruction: {
            en: 'Set a reminder in Sahaaya so you do not miss the date or time, and call a trusted contact if you want company.',
            hi: 'समय न छूटे इसके लिए सहाया में रिमाइंडर लगाएं, और ज़रूरत हो तो किसी भरोसेमंद व्यक्ति को कॉल करें।',
            te: 'సమయం మర్చిపోకుండా సహాయలో రిమైండర్ సేవ్ చేయండి, అవసరమైతే నమ్మకమైన వారికి కాల్ చేయండి.',
          }[language],
        },
      ],
      safetyNote: {
        en: 'Demo guidance only — never share passwords, PINs, or OTPs when completing tasks.',
        hi: 'केवल डेमो मार्गदर्शन — किसी भी काम में पासवर्ड, पिन या OTP साझा न करें।',
        te: 'డెమో మార్గదర్శకం మాత్రమే — ఏ పనిలోనైనా పాస్‌వర్డ్, PIN లేదా OTP చెప్పవద్దు.',
      }[language],
      isDemoResponse: true,
    };
  }

  loadContacts(): Contact[] {
    // Starts intentionally empty — never invent a phone number for Abi
    return safeReadJson<Contact[]>(STORAGE_KEYS.contacts, []);
  }

  saveContacts(contacts: Contact[]): void {
    safeWriteJson(STORAGE_KEYS.contacts, contacts);
  }

  loadShortcuts(): WebsiteShortcut[] {
    return safeReadJson<WebsiteShortcut[]>(
      STORAGE_KEYS.shortcuts,
      INITIAL_WEBSITE_SHORTCUTS
    );
  }

  saveShortcuts(shortcuts: WebsiteShortcut[]): void {
    safeWriteJson(STORAGE_KEYS.shortcuts, shortcuts);
  }

  loadReminders(): Reminder[] {
    return safeReadJson<Reminder[]>(
      STORAGE_KEYS.reminders,
      INITIAL_DEMO_REMINDERS
    );
  }

  saveReminders(reminders: Reminder[]): void {
    safeWriteJson(STORAGE_KEYS.reminders, reminders);
  }

  loadSettings(): AccessibilitySettings {
    return {
      ...DEFAULT_SETTINGS,
      ...safeReadJson<Partial<AccessibilitySettings>>(
        STORAGE_KEYS.settings,
        DEFAULT_SETTINGS
      ),
    };
  }

  saveSettings(settings: AccessibilitySettings): void {
    safeWriteJson(STORAGE_KEYS.settings, settings);
  }
}

export const sahaayaService: SahaayaBackendService = new DemoSahaayaService();
