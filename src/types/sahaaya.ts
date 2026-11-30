export type LanguageCode = 'en' | 'hi' | 'te';

export type AppSection =
  | 'home'
  | 'talk'
  | 'messages'
  | 'simplify'
  | 'tasks'
  | 'contacts'
  | 'websites'
  | 'reminders'
  | 'settings';

export type TextScale = 'standard' | 'large' | 'xlarge';
export type VoiceSpeed = 'slower' | 'normal' | 'faster';

export type ThemeMode = 'dark' | 'light';

export interface AccessibilitySettings {
  language: LanguageCode;
  textScale: TextScale;
  theme: ThemeMode;
  voiceSpeed: VoiceSpeed;
  autoReadResponses: boolean;
  handsFreeWakeWord: boolean;
}

export interface Contact {
  id: string;
  name: string;
  phone: string;
  relationship?: string;
  createdAt: string;
}

export interface WebsiteShortcut {
  id: string;
  name: string;
  url: string;
  description: string;
  isDefault?: boolean;
}

export interface Reminder {
  id: string;
  title: string;
  dateTime: string; // ISO local datetime string or readable string
  completed: boolean;
  isDemoSample?: boolean;
  createdAt: string;
}

export interface DemoNotification {
  id: string;
  category: 'delivery' | 'appointment' | 'bill' | 'family';
  sender: string;
  receivedLabel: string;
  originalText: Record<LanguageCode, string>;
  simpleExplanation: Record<LanguageCode, string>;
  suggestedNextStep: Record<LanguageCode, string>;
  actionType: 'open_url' | 'prepare_call' | 'create_reminder';
  actionLabel: Record<LanguageCode, string>;
  actionUrl?: string;
  actionContactQuery?: string;
  actionReminderTitle?: Record<LanguageCode, string>;
  actionReminderTime?: string;
}

export interface KeyDetailItem {
  label: string;
  value: string;
  kind: 'date' | 'time' | 'name' | 'amount' | 'phone' | 'warning';
}

export interface SimplifiedTextResult {
  originalText: string;
  simpleSummary: string;
  importantDetails: KeyDetailItem[];
  suggestedNextStep: string;
}

export interface TaskStep {
  stepNumber: number;
  instruction: string;
}

export interface TaskGuidanceMessage {
  id: string;
  role: 'user' | 'assistant';
  question?: string;
  title?: string;
  summary?: string;
  steps?: TaskStep[];
  safetyNote?: string;
  isDemoResponse: boolean;
}

export type CommandStage =
  | 'idle'
  | 'needs_clarification'
  | 'awaiting_confirmation'
  | 'completed'
  | 'unsupported'
  | 'error';

export type CommandActionType =
  | 'open_website'
  | 'call_contact'
  | 'explain_message'
  | 'next_step'
  | 'create_reminder'
  | 'task_help'
  | 'navigate_section'
  | 'read_reminders'
  | 'read_messages'
  | 'change_language'
  | 'unsupported';

export interface CommandSession {
  id: string;
  userUtterance: string;
  actionType: CommandActionType;
  stage: CommandStage;
  understoodSummary: string;
  simpleExplanation: string;
  suggestedNextStep: string;
  permissionPrompt?: string;
  clarificationQuestion?: string;
  clarificationField?: 'contact_name' | 'reminder_details' | 'website_name' | 'general';
  // Payload fields for confirmed execution
  targetUrl?: string;
  targetSiteName?: string;
  targetSection?: AppSection;
  targetLanguage?: LanguageCode;
  matchedContacts?: Contact[];
  selectedContact?: Contact;
  missingContactName?: string;
  reminderTitle?: string;
  reminderDateTime?: string;
  taskSteps?: TaskStep[];
  resultNotice?: string;
}
