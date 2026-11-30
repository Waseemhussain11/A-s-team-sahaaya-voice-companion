import type { LanguageCode } from '../types/sahaaya';

export interface LanguageDefinition {
  code: LanguageCode;
  name: string;
  nativeName: string;
  speechLocale: string;
  direction: 'ltr' | 'rtl';
  sampleCommands: string[];
}

/**
 * Extensible language registry.
 * To add a new language later (e.g., Tamil, Kannada, Marathi):
 * 1. Add the code to LanguageCode in src/types/sahaaya.ts
 * 2. Register its metadata and speechLocale here
 * 3. Add its translation bundle in src/i18n/translations.ts
 */
export const SUPPORTED_LANGUAGES: LanguageDefinition[] = [
  {
    code: 'en',
    name: 'English',
    nativeName: 'English',
    speechLocale: 'en-IN',
    direction: 'ltr',
    sampleCommands: [
      'Open YouTube.',
      'Call Abi.',
      'Explain this message.',
      'What should I do next?',
      'Remind me to call Abi at 6 PM.',
    ],
  },
  {
    code: 'hi',
    name: 'Hindi',
    nativeName: 'हिन्दी',
    speechLocale: 'hi-IN',
    direction: 'ltr',
    sampleCommands: [
      'YouTube खोलो।',
      'अभि को कॉल करो।',
      'इस संदेश को समझाओ।',
      'अब मुझे क्या करना चाहिए?',
      'शाम 6 बजे अभि को कॉल करने की याद दिलाओ।',
    ],
  },
  {
    code: 'te',
    name: 'Telugu',
    nativeName: 'తెలుగు',
    speechLocale: 'te-IN',
    direction: 'ltr',
    sampleCommands: [
      'యూట్యూబ్ తెరువు.',
      'అభికి కాల్ చేయి.',
      'ఈ సందేశాన్ని సులభంగా వివరించు.',
      'తర్వాత నేను ఏమి చేయాలి?',
      'సాయంత్రం 6 గంటలకు అభికి కాల్ చేయమని గుర్తు చేయి.',
    ],
  },
];

export function getLanguageDefinition(code: LanguageCode): LanguageDefinition {
  return (
    SUPPORTED_LANGUAGES.find((lang) => lang.code === code) ??
    SUPPORTED_LANGUAGES[0]
  );
}
