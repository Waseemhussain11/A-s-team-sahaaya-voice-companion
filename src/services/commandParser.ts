import { DEMO_NOTIFICATIONS, DEMO_TASK_GUIDES } from '../data/demoData';
import type {
  CommandSession,
  Contact,
  LanguageCode,
  TaskStep,
  WebsiteShortcut,
} from '../types/sahaaya';

interface ParseCommandContext {
  utterance: string;
  language: LanguageCode;
  contacts: Contact[];
  shortcuts: WebsiteShortcut[];
  pendingSession?: CommandSession | null;
}

function makeSessionId(): string {
  return `cmd-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`;
}

function normalizeUrl(url: string): string {
  const trimmed = url.trim();
  if (/^https?:\/\//i.test(trimmed)) return trimmed;
  return `https://${trimmed}`;
}

function parseTimeToTomorrowOrToday(timeStr: string): string {
  const now = new Date();
  const match = timeStr.match(/(\d{1,2})(?::(\d{2}))?\s*(am|pm)?/i);
  if (!match) {
    now.setHours(18, 0, 0, 0);
    return formatLocalDateTime(now);
  }
  let hours = parseInt(match[1], 10);
  const minutes = match[2] ? parseInt(match[2], 10) : 0;
  const meridiem = match[3]?.toLowerCase();

  if (meridiem === 'pm' && hours < 12) hours += 12;
  if (meridiem === 'am' && hours === 12) hours = 0;
  // Heuristic for Hindi/Telugu "शाम 6" / "సాయంత్రం 6"
  if (!meridiem && /(शाम|रात|evening|night|సాయంత్రం|రాత్రి)/i.test(timeStr) && hours < 12) {
    hours += 12;
  }

  const target = new Date(now);
  target.setHours(hours, minutes, 0, 0);
  if (target.getTime() < now.getTime()) {
    target.setDate(target.getDate() + 1);
  }
  return formatLocalDateTime(target);
}

function formatLocalDateTime(d: Date): string {
  const pad = (n: number) => String(n).padStart(2, '0');
  return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}T${pad(d.getHours())}:${pad(d.getMinutes())}`;
}

function findMatchingTaskGuide(utterance: string, language: LanguageCode): {
  title: string;
  summary: string;
  steps: TaskStep[];
} | null {
  const lower = utterance.toLowerCase();
  for (const guide of DEMO_TASK_GUIDES) {
    if (guide.keywords.some((kw) => lower.includes(kw.toLowerCase()))) {
      return {
        title: guide.title[language],
        summary: guide.summary[language],
        steps: guide.steps[language],
      };
    }
  }
  return null;
}

export function parseUserCommand(ctx: ParseCommandContext): CommandSession {
  const raw = ctx.utterance.trim();
  const lower = raw.toLowerCase();
  const lang = ctx.language;

  // Handle clarification follow-up if waiting for missing details
  if (ctx.pendingSession && ctx.pendingSession.stage === 'needs_clarification') {
    if (ctx.pendingSession.clarificationField === 'contact_name') {
      return buildCallCommandSession(`Call ${raw}`, raw, ctx.contacts, lang);
    }
    if (ctx.pendingSession.clarificationField === 'website_name') {
      return buildWebsiteCommandSession(`Open ${raw}`, raw, ctx.shortcuts, lang);
    }
    if (ctx.pendingSession.clarificationField === 'reminder_details') {
      return buildReminderCommandSession(`Remind me to ${raw}`, lang);
    }
  }

  // 0a. Oral language switching ("Switch to Hindi", "Speak in Telugu", "अंग्रेज़ी में बोलो")
  if (
    /\b(hindi|telugu|english)\b|हिन्दी|हिंदी|अंग्रेजी|अंग्रेज़ी|తెలుగు|హిందీ|ఇంగ్లీష్/i.test(
      lower
    ) &&
    /\b(speak|switch|change|use|language)\b|बोलो|बदल|भाषा|మాట్లాడు|మార్చు|భాష/i.test(
      lower
    )
  ) {
    const targetLang: LanguageCode =
      /hindi|हिन्दी|हिंदी|హిందీ/i.test(lower)
        ? 'hi'
        : /telugu|తెలుగు|तेलुगु/i.test(lower)
          ? 'te'
          : 'en';
    const langNames: Record<LanguageCode, string> = {
      en: 'English',
      hi: 'हिन्दी (Hindi)',
      te: 'తెలుగు (Telugu)',
    };
    return {
      id: makeSessionId(),
      userUtterance: raw,
      actionType: 'change_language',
      stage: 'completed',
      targetLanguage: targetLang,
      understoodSummary: {
        en: `You asked to switch to ${langNames[targetLang]}.`,
        hi: `आपने भाषा बदलकर ${langNames[targetLang]} करने को कहा।`,
        te: `మీరు భాషను ${langNames[targetLang]} కు మార్చమని అడిగారు.`,
      }[targetLang],
      simpleExplanation: {
        en: `I have switched to ${langNames[targetLang]}. Everything will now be spoken and shown in ${langNames[targetLang]}.`,
        hi: `मैंने भाषा ${langNames[targetLang]} में बदल दी है। अब सब कुछ इसी भाषा में बोला और दिखाया जाएगा।`,
        te: `నేను భాషను ${langNames[targetLang]} కు మార్చాను. ఇకపై అన్నీ ఈ భాషలోనే వినిపిస్తాయి మరియు కనిపిస్తాయి.`,
      }[targetLang],
      suggestedNextStep: {
        en: 'Ask me anything or say "Hey Sahaaya" anytime.',
        hi: 'अब आप कोई भी काम पूछ सकते हैं।',
        te: 'ఇప్పుడు మీరు ఏ పనైనా అడగవచ్చు.',
      }[targetLang],
    };
  }

  // 0b. Oral read reminders / read messages
  if (
    /\b(read|list|show|what are)\b.*\b(reminder|reminders)\b|रिमाइंडर सुनाओ|रिमाइंडर पढ़ो|రిమైండర్లు చదువు|రిమైండర్ చెప్పు/i.test(
      lower
    )
  ) {
    return {
      id: makeSessionId(),
      userUtterance: raw,
      actionType: 'read_reminders',
      stage: 'completed',
      targetSection: 'reminders',
      understoodSummary: {
        en: 'You asked to hear your reminders.',
        hi: 'आपने अपने रिमाइंडर सुनने को कहा।',
        te: 'మీరు మీ రిమైండర్లను వినాలనుకుంటున్నారు.',
      }[lang],
      simpleExplanation: {
        en: 'Opening your reminders and reading them aloud now.',
        hi: 'आपके रिमाइंडर खोलकर पढ़ रही हूँ।',
        te: 'మీ రిమైండర్లను తెరిచి పైకి చదువుతున్నాను.',
      }[lang],
      suggestedNextStep: {
        en: 'You can say "Remind me to..." anytime to add a new reminder.',
        hi: 'नया जोड़ने के लिए बोलें "मुझे याद दिलाओ..."।',
        te: 'కొత్తది జోడించడానికి "...అని గుర్తు చేయి" అని చెప్పండి.',
      }[lang],
    };
  }

  if (
    /\b(read|check|list)\b.*\b(message|messages|notification|notifications)\b|संदेश पढ़ो|संदेश सुनाओ|సందేశాలు చదువు/i.test(
      lower
    )
  ) {
    return {
      id: makeSessionId(),
      userUtterance: raw,
      actionType: 'read_messages',
      stage: 'completed',
      targetSection: 'messages',
      understoodSummary: {
        en: 'You asked to hear your messages.',
        hi: 'आपने अपने संदेश सुनने को कहा।',
        te: 'మీరు మీ సందేశాలను వినాలనుకుంటున్నారు.',
      }[lang],
      simpleExplanation: {
        en: 'Opening the Messages screen and reading your latest demo notification aloud.',
        hi: 'संदेश स्क्रीन खोलकर नवीनतम डेमो सूचना पढ़कर सुना रही हूँ।',
        te: 'సందేశాల స్క్రీన్ తెరిచి తాజా డెమో సందేశాన్ని పైకి చదువుతున్నాను.',
      }[lang],
      suggestedNextStep: {
        en: 'Say "Yes" if you would like to act on the message.',
        hi: 'सुझाए गए कदम के लिए "हाँ" बोलें।',
        te: 'సూచించిన దశ కోసం "అవును" అని చెప్పండి.',
      }[lang],
    };
  }

  // 0c. Oral screen navigation ("Go home", "Open contacts", "Open settings", "Open simplify")
  const navMatch = lower.match(
    /\b(?:open|go to|show)\s+(home|messages|simplify|text|task help|tasks|contacts|websites|reminders|settings)\b|होम जाओ|संपर्क खोलो|सेटिंग्स खोलो|రిమైండర్లు తెరువు|సెట్టింగ్స్ తెరువు|కాంటాక్ట్స్ తెరువు/i
  );
  if (navMatch) {
    const word = (navMatch[1] ?? navMatch[0]).toLowerCase();
    const targetSection =
      word.includes('home') || word.includes('होम')
        ? 'home'
        : word.includes('message')
          ? 'messages'
          : word.includes('simplify') || word.includes('text')
            ? 'simplify'
            : word.includes('task')
              ? 'tasks'
              : word.includes('contact') || word.includes('संपर्क') || word.includes('కాంటాక్ట్స్')
                ? 'contacts'
                : word.includes('website')
                  ? 'websites'
                  : word.includes('reminder') || word.includes('రిమైండర్')
                    ? 'reminders'
                    : 'settings';
    return {
      id: makeSessionId(),
      userUtterance: raw,
      actionType: 'navigate_section',
      stage: 'completed',
      targetSection,
      understoodSummary: {
        en: `Opening ${targetSection} for you.`,
        hi: `आपके लिए ${targetSection} खोल रही हूँ।`,
        te: `మీ కోసం ${targetSection} తెరుస్తున్నాను.`,
      }[lang],
      simpleExplanation: {
        en: `You are now on the ${targetSection} screen.`,
        hi: `अब आप ${targetSection} स्क्रीन पर हैं।`,
        te: `ఇప్పుడు మీరు ${targetSection} స్క్రీన్‌లో ఉన్నారు.`,
      }[lang],
      suggestedNextStep: {
        en: 'Say "Hey Sahaaya" anytime if you need anything else.',
        hi: 'किसी भी मदद के लिए फिर से "हे सहाया" बोलें।',
        te: 'ఇంకేదైనా సహాయం కావాలంటే "హే సహాయ" అని చెప్పండి.',
      }[lang],
    };
  }

  // 1. Check unsupported device hardware settings & private OS/payment actions honestly
  const unsupportedPattern =
    /\b(wifi|wi-fi|bluetooth|flashlight|torch|brightness|volume|airplane mode|bank transfer|send money|transfer money|read my sms|read notifications|turn off my phone|unlock phone)\b|वाईफ़ाई|ब्लूटूथ|पैसे भेज|వైఫై|బ్లూటూత్|డబ్బు పంప/i;
  if (unsupportedPattern.test(lower)) {
    return {
      id: makeSessionId(),
      userUtterance: raw,
      actionType: 'unsupported',
      stage: 'unsupported',
      understoodSummary: {
        en: `You asked Sahaaya to change a device setting or access private phone data ("${raw}").`,
        hi: `आपने सहाया से फ़ोन की सेटिंग बदलने या निजी जानकारी पढ़ने को कहा ("${raw}")।`,
        te: `మీరు సహాయను ఫోన్ సెట్టింగ్ మార్చమని లేదా వ్యక్తిగత వివరాలు చూడమని అడిగారు ("${raw}").`,
      }[lang],
      simpleExplanation: {
        en: 'Sahaaya runs inside your web browser. It cannot change phone settings like Wi-Fi or Bluetooth, transfer money, or read private SMS notifications from other apps.',
        hi: 'सहाया आपके ब्राउज़र में चलती है। यह फ़ोन का Wi-Fi या ब्लूटूथ नहीं बदल सकती, पैसे नहीं भेज सकती, और दूसरे ऐप्स के निजी संदेश नहीं पढ़ सकती।',
        te: 'సహాయ మీ బ్రౌజర్‌లో పనిచేస్తుంది. ఇది ఫోన్ Wi-Fi లేదా బ్లూటూత్ మార్చలేదు, డబ్బు పంపలేదు, మరియు ఇతర యాప్‌ల సందేశాలను చదవలేదు.',
      }[lang],
      suggestedNextStep: {
        en: 'You can ask me to open websites (like YouTube, Instagram, Gmail, or WhatsApp Web), search Google, prepare a call, or save reminders.',
        hi: 'आप मुझसे वेबसाइट खोलने (जैसे YouTube, Instagram, Gmail), Google पर खोजने, कॉल तैयार करने, या रिमाइंडर लगाने को कह सकते हैं।',
        te: 'మీరు నన్ను వెబ్‌సైట్‌లు తెరవమని (YouTube, Instagram, Gmail), Googleలో వెతకమని, కాల్ సిద్ధం చేయమని లేదా రిమైండర్లు సేవ్ చేయమని అడగవచ్చు.',
      }[lang],
    };
  }

  // 1b. Search YouTube / Play video or music on YouTube
  const ytSearchMatch = raw.match(
    /^(?:please\s+)?(?:search|find|play|watch|look for)\s+(.+?)\s+(?:on|in)\s+youtube[.?!]*$/i
  );
  if (ytSearchMatch?.[1]) {
    const query = ytSearchMatch[1].trim();
    const url = `https://www.youtube.com/results?search_query=${encodeURIComponent(query)}`;
    return {
      id: makeSessionId(),
      userUtterance: raw,
      actionType: 'open_website',
      stage: 'awaiting_confirmation',
      targetUrl: url,
      targetSiteName: `YouTube: ${query}`,
      understoodSummary: {
        en: `You want to search YouTube for "${query}".`,
        hi: `आप YouTube पर "${query}" खोजना चाहते हैं।`,
        te: `మీరు YouTubeలో "${query}" వెతకాలనుకుంటున్నారు.`,
      }[lang],
      simpleExplanation: {
        en: `I can open YouTube search results for "${query}" in your browser.`,
        hi: `मैं आपके ब्राउज़र में "${query}" के YouTube परिणाम खोल सकती हूँ।`,
        te: `నేను మీ బ్రౌజర్‌లో "${query}" కోసం YouTube ఫలితాలను తెరవగలను.`,
      }[lang],
      suggestedNextStep: {
        en: 'Confirm to open YouTube search.',
        hi: 'YouTube खोज खोलने के लिए पुष्टि करें।',
        te: 'YouTube శోధన తెరవడానికి నిర్ధారించండి.',
      }[lang],
      permissionPrompt: {
        en: `Open YouTube search for "${query}"?`,
        hi: `क्या "${query}" के लिए YouTube खोज खोलूं?`,
        te: `"${query}" కోసం YouTube శోధన తెరవాలా?`,
      }[lang],
    };
  }

  // 1c. Directions / Places near me on Google Maps
  const mapsMatch = raw.match(
    /^(?:please\s+)?(?:directions to|navigate to|find|show)\s+(.+?)(?:\s+on\s+maps|\s+near me)?[.?!]*$/i
  );
  if (
    mapsMatch?.[1] &&
    /\b(directions|navigate|near me|on maps|hospital|clinic|pharmacy|station|atm|bank|temple|bus stop)\b/i.test(
      lower
    )
  ) {
    const place = mapsMatch[1].trim();
    const url = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(place)}`;
    return {
      id: makeSessionId(),
      userUtterance: raw,
      actionType: 'open_website',
      stage: 'awaiting_confirmation',
      targetUrl: url,
      targetSiteName: `Google Maps: ${place}`,
      understoodSummary: {
        en: `You want directions or places for "${place}".`,
        hi: `आप "${place}" का रास्ता या स्थान देखना चाहते हैं।`,
        te: `మీరు "${place}" దారి లేదా స్థలం చూడాలనుకుంటున్నారు.`,
      }[lang],
      simpleExplanation: {
        en: `I can open Google Maps to show "${place}".`,
        hi: `मैं "${place}" दिखाने के लिए Google Maps खोल सकती हूँ।`,
        te: `నేను "${place}" చూపించడానికి Google Maps తెరవగలను.`,
      }[lang],
      suggestedNextStep: {
        en: 'Confirm to open Google Maps.',
        hi: 'Google Maps खोलने की पुष्टि करें।',
        te: 'Google Maps తెరవడానికి నిర్ధారించండి.',
      }[lang],
      permissionPrompt: {
        en: `Open Google Maps for "${place}"?`,
        hi: `क्या "${place}" के लिए Google Maps खोलूं?`,
        te: `"${place}" కోసం Google Maps తెరవాలా?`,
      }[lang],
    };
  }

  // 1d. Web Search ("Search Google for...", "Search for...", "Look up...", "Check weather")
  const searchMatch = raw.match(
    /^(?:please\s+)?(?:search(?:\s+google)?(?:\s+for)?|google|look up)\s+(.+)[.?!]*$/i
  );
  if (searchMatch?.[1] || /\b(weather|forecast|मौसम|వాతావరణం)\b/i.test(lower)) {
    const query = searchMatch?.[1]?.trim() || raw.trim();
    const url = `https://www.google.com/search?q=${encodeURIComponent(query)}`;
    return {
      id: makeSessionId(),
      userUtterance: raw,
      actionType: 'open_website',
      stage: 'awaiting_confirmation',
      targetUrl: url,
      targetSiteName: `Google Search: ${query}`,
      understoodSummary: {
        en: `You want to search Google for "${query}".`,
        hi: `आप Google पर "${query}" खोजना चाहते हैं।`,
        te: `మీరు Googleలో "${query}" వెతకాలనుకుంటున్నారు.`,
      }[lang],
      simpleExplanation: {
        en: `I can open a Google search for "${query}" in a new browser tab.`,
        hi: `मैं नई ब्राउज़र टैब में "${query}" के लिए Google खोज खोल सकती हूँ।`,
        te: `నేను కొత్త బ్రౌజర్ ట్యాబ్‌లో "${query}" కోసం Google శోధన తెరవగలను.`,
      }[lang],
      suggestedNextStep: {
        en: 'Confirm to open Google search.',
        hi: 'Google खोज खोलने की पुष्टि करें।',
        te: 'Google శోధన తెరవడానికి నిర్ధారించండి.',
      }[lang],
      permissionPrompt: {
        en: `Search Google for "${query}"?`,
        hi: `क्या "${query}" के लिए Google पर खोजें?`,
        te: `"${query}" కోసం Googleలో వెతకమంటారా?`,
      }[lang],
    };
  }

  // 2. Reminder intent ("Remind me to call Abi at 6 PM", "याद दिलाओ", "గుర్తు చేయి")
  if (
    /\b(remind|reminder|remember to)\b|याद दिला|रिमाइंडर|గుర్తు చే|రిమైండర్/i.test(
      lower
    )
  ) {
    return buildReminderCommandSession(raw, lang);
  }

  // 3. Call intent ("Call Abi", "कॉल करो", "కాల్ చేయి")
  if (/\b(call|phone|dial|ring)\b|कॉल|फ़ोन लगा|కాల్|ఫోన్ చే/i.test(lower)) {
    const cleanedName = raw
      .replace(/\b(please|can you|sahaaya|call|phone|dial|ring|to)\b/gi, '')
      .replace(/(सहाया|कृपया|को|कॉल करो|कॉल करें|फ़ोन लगाओ|।)/g, '')
      .replace(/(సహాయ|దయచేసి|కి|కు|కాల్ చేయి|ఫోన్ చేయి|\.)/g, '')
      .trim();

    if (!cleanedName) {
      return {
        id: makeSessionId(),
        userUtterance: raw,
        actionType: 'call_contact',
        stage: 'needs_clarification',
        clarificationField: 'contact_name',
        understoodSummary: {
          en: 'You want to prepare a phone call.',
          hi: 'आप किसी को फ़ोन कॉल करना चाहते हैं।',
          te: 'మీరు ఎవరికైనా ఫోన్ కాల్ చేయాలనుకుంటున్నారు.',
        }[lang],
        simpleExplanation: {
          en: 'I need the person’s name so I can look up their saved number.',
          hi: 'सहेजा गया नंबर खोजने के लिए मुझे उनका नाम चाहिए।',
          te: 'సేవ్ చేసిన నంబర్ వెతకడానికి నాకు వారి పేరు కావాలి.',
        }[lang],
        suggestedNextStep: {
          en: 'Tell me the contact name.',
          hi: 'मुझे संपर्क का नाम बताएं।',
          te: 'నాకు కాంటాక్ట్ పేరు చెప్పండి.',
        }[lang],
        clarificationQuestion: {
          en: 'Who would you like to call?',
          hi: 'आप किसे कॉल करना चाहते हैं?',
          te: 'మీరు ఎవరికి కాల్ చేయాలనుకుంటున్నారు?',
        }[lang],
      };
    }

    return buildCallCommandSession(raw, cleanedName, ctx.contacts, lang);
  }

  // 4. Open website/service intent ("Open Insta", "Check my Gmail", "Google Maps खोलो")
  if (
    /\b(open|launch|visit|go to|check|show|start)\b|खोलो|खोलें|दिखाओ|తెరువు|తెరవండి|చూపించు/i.test(
      lower
    )
  ) {
    const targetQuery = raw
      .replace(
        /\b(please|can you|sahaaya|open|launch|visit|go to|check|show|start|website)\b/gi,
        ''
      )
      .replace(/(सहाया|कृपया|खोलो|खोलें|दिखाओ|वेबसाइट|।)/g, '')
      .replace(/(సహాయ|దయచేసి|తెరువు|తెరవండి|చూపించు|వెబ్‌సైట్|\.)/g, '')
      .trim();

    if (!targetQuery) {
      return {
        id: makeSessionId(),
        userUtterance: raw,
        actionType: 'open_website',
        stage: 'needs_clarification',
        clarificationField: 'website_name',
        understoodSummary: {
          en: 'You want to open a website.',
          hi: 'आप एक वेबसाइट खोलना चाहते हैं।',
          te: 'మీరు ఒక వెబ్‌సైట్ తెరవాలనుకుంటున్నారు.',
        }[lang],
        simpleExplanation: {
          en: 'Please tell me which website shortcut you want to open (for example, YouTube or Google Maps).',
          hi: 'कृपया बताएं कौन-सी वेबसाइट खोलनी है (जैसे YouTube या Google Maps)।',
          te: 'ఏ వెబ్‌సైట్ తెరవాలో చెప్పండి (ఉదాహరణకు YouTube లేదా Google Maps).',
        }[lang],
        suggestedNextStep: {
          en: 'Say the name of the website.',
          hi: 'वेबसाइट का नाम बताएं।',
          te: 'వెబ్‌సైట్ పేరు చెప్పండి.',
        }[lang],
        clarificationQuestion: {
          en: 'Which website would you like me to open?',
          hi: 'आप कौन-सी वेबसाइट खोलना चाहते हैं?',
          te: 'మీరు ఏ వెబ్‌సైట్ తెరవాలనుకుంటున్నారు?',
        }[lang],
      };
    }

    return buildWebsiteCommandSession(raw, targetQuery, ctx.shortcuts, lang);
  }

  // 5. Explain this message
  if (
    /\b(explain|understand|message|notification|sms)\b|संदेश|समझाओ|सूचना|సందేశం|వివరించు|అర్థం/i.test(
      lower
    )
  ) {
    const sample = DEMO_NOTIFICATIONS[0];
    return {
      id: makeSessionId(),
      userUtterance: raw,
      actionType: 'explain_message',
      stage: 'awaiting_confirmation',
      understoodSummary: {
        en: 'You asked Sahaaya to explain a message.',
        hi: 'आपने सहाया से एक संदेश समझाने को कहा।',
        te: 'మీరు ఒక సందేశాన్ని వివరించమని అడిగారు.',
      }[lang],
      simpleExplanation: `${sample.simpleExplanation[lang]} (${sample.receivedLabel})`,
      suggestedNextStep: sample.suggestedNextStep[lang],
      permissionPrompt: {
        en: 'Would you like to open the Messages screen to inspect all demo notifications or paste your own message?',
        hi: 'क्या आप सभी डेमो सूचनाएं देखने या अपना संदेश पेस्ट करने के लिए संदेश स्क्रीन खोलना चाहते हैं?',
        te: 'అన్ని డెమో సందేశాలు చూడటానికి లేదా మీ సందేశాన్ని పేస్ట్ చేయడానికి సందేశాల పేజీని తెరవమంటారా?',
      }[lang],
    };
  }

  // 6. "What should I do next?"
  if (
    /\b(what should i do next|next step|what next|what do i do)\b|क्या करना चाहिए|अगला कदम|తర్వాత ఏమి చేయాలి|తదుపరి దశ/i.test(
      lower
    )
  ) {
    const sample = DEMO_NOTIFICATIONS[0];
    return {
      id: makeSessionId(),
      userUtterance: raw,
      actionType: 'next_step',
      stage: 'awaiting_confirmation',
      understoodSummary: {
        en: 'You asked what you should do next.',
        hi: 'आपने पूछा कि अब अगला कदम क्या होना चाहिए।',
        te: 'తర్వాత ఏమి చేయాలో మీరు అడిగారు.',
      }[lang],
      simpleExplanation: {
        en: `Looking at your latest demo delivery message (${sample.sender}): your parcel arrives today between 2:00 PM and 5:00 PM.`,
        hi: `आपके नवीनतम डेमो डिलीवरी संदेश (${sample.sender}) के अनुसार: आपका पार्सल आज दोपहर 2:00 से शाम 5:00 बजे के बीच आएगा।`,
        te: `మీ తాజా డెమో డెలివరీ సందేశం (${sample.sender}) ప్రకారం: మీ పార్శిల్ ఈరోజు మధ్యాహ్నం 2:00 నుండి 5:00 గంటల మధ్య వస్తుంది.`,
      }[lang],
      suggestedNextStep: sample.suggestedNextStep[lang],
      permissionPrompt: {
        en: 'May I open the parcel tracking page in a new tab so you can check the live status?',
        hi: 'क्या मैं नई टैब में पार्सल ट्रैकिंग पेज खोल दूं ताकि आप स्थिति देख सकें?',
        te: 'ట్రాకింగ్ వివరాలు చూడటానికి కొత్త ట్యాబ్‌లో పార్శిల్ ట్రాకింగ్ పేజీని తెరవమంటారా?',
      }[lang],
      targetUrl: sample.actionUrl,
      targetSiteName: 'Parcel Tracking Page',
    };
  }

  // 7. Everyday task guidance fallback
  const matchedGuide = findMatchingTaskGuide(raw, lang);
  if (matchedGuide) {
    return {
      id: makeSessionId(),
      userUtterance: raw,
      actionType: 'task_help',
      stage: 'completed',
      understoodSummary: {
        en: `You asked for help with: ${matchedGuide.title}`,
        hi: `आपने मदद मांगी: ${matchedGuide.title}`,
        te: `మీరు సహాయం అడిగారు: ${matchedGuide.title}`,
      }[lang],
      simpleExplanation: matchedGuide.summary,
      suggestedNextStep: {
        en: 'Follow the numbered steps below at your own pace.',
        hi: 'नीचे दिए गए आसान कदमों का पालन करें।',
        te: 'క్రింది దశలను ప్రశాంతంగా అనుసరించండి.',
      }[lang],
      taskSteps: matchedGuide.steps,
    };
  }

  // General question / voice agent fallback: offer Google Search with permission
  const searchFallbackUrl = `https://www.google.com/search?q=${encodeURIComponent(raw)}`;
  return {
    id: makeSessionId(),
    userUtterance: raw,
    actionType: 'open_website',
    stage: 'awaiting_confirmation',
    targetUrl: searchFallbackUrl,
    targetSiteName: `Google Search`,
    understoodSummary: {
      en: `You asked: "${raw}"`,
      hi: `आपने कहा: "${raw}"`,
      te: `మీరు అన్నది: "${raw}"`,
    }[lang],
    simpleExplanation: {
      en: 'This offline prototype does not have a live AI server connected yet, so I cannot answer open-ended questions directly—but I can search Google for this in your browser.',
      hi: 'यह ऑफ़लाइन प्रोटोटाइप अभी लाइव AI सर्वर से जुड़ा नहीं है, इसलिए मैं इसका सीधा उत्तर नहीं दे सकती—लेकिन मैं आपके लिए Google पर यह खोज सकती हूँ।',
      te: 'ఈ ఆఫ్‌లైన్ ప్రోటోటైప్ ఇంకా లైవ్ AI సర్వర్‌కు కనెక్ట్ కాలేదు, కాబట్టి నేను దీనికి నేరుగా సమాధానం చెప్పలేను—కానీ మీ కోసం Googleలో వెతకగలను.',
    }[lang],
    suggestedNextStep: {
      en: 'Say Yes to search Google for this, or ask me to open a site, call a contact, or set a reminder.',
      hi: 'Google पर खोजने के लिए हाँ बोलें, या कोई वेबसाइट खोलने, कॉल करने या रिमाइंडर लगाने को कहें।',
      te: 'Googleలో వెతకడానికి అవును అని చెప్పండి, లేదా వెబ్‌సైట్ తెరవడం, కాల్ చేయడం లేదా రిమైండర్ పెట్టమని అడగండి.',
    }[lang],
    permissionPrompt: {
      en: `Search Google for "${raw}"?`,
      hi: `क्या "${raw}" के लिए Google पर खोजें?`,
      te: `"${raw}" కోసం Googleలో వెతకమంటారా?`,
    }[lang],
  };
}

function buildWebsiteCommandSession(
  rawUtterance: string,
  targetQuery: string,
  shortcuts: WebsiteShortcut[],
  lang: LanguageCode
): CommandSession {
  const mentionsAccount = /\b(account|profile|login|sign in)\b|अकाउंट|खाता|ఖాతా/i.test(
    rawUtterance
  );

  // Strip common filler words like "my", "account", "app", "website" to isolate the service name
  const cleanQuery = targetQuery
    .replace(/[.।?!]/g, '')
    .replace(/\b(my|the|account|profile|page|app|web|portal|site)\b/gi, '')
    .replace(/(मेरा|मेरी|अकाउंट|खाता|ऐप|నా|ఖాతా|యాప్)/g, '')
    .replace(/\s+/g, ' ')
    .trim()
    .toLowerCase();

  const effectiveQuery =
    cleanQuery ||
    targetQuery.replace(/[.।?!]/g, '').trim().toLowerCase();

  const matchedShortcut = shortcuts.find(
    (s) =>
      s.name.toLowerCase().includes(effectiveQuery) ||
      effectiveQuery.includes(s.name.toLowerCase())
  );

  // Common everyday web services & aliases for a general voice agent
  const knownAliases: { keys: string[]; name: string; url: string }[] = [
    {
      keys: ['youtube', 'yt', 'यूट्यूब', 'యూట్యూబ్'],
      name: 'YouTube',
      url: 'https://www.youtube.com',
    },
    {
      keys: ['instagram', 'insta', 'ig', 'इंस्टाग्राम', 'इंस्टा', 'ఇన్‌స్టాగ్రామ్', 'ఇన్స్టా'],
      name: 'Instagram',
      url: 'https://www.instagram.com',
    },
    {
      keys: ['whatsapp', 'whats app', 'wa', 'व्हाट्सएप', 'వాట్సాప్'],
      name: 'WhatsApp Web',
      url: 'https://web.whatsapp.com',
    },
    {
      keys: ['facebook', 'fb', 'फेसबुक', 'ఫేస్‌బుక్'],
      name: 'Facebook',
      url: 'https://www.facebook.com',
    },
    {
      keys: ['gmail', 'email', 'mail', 'ईमेल', 'जीमेल', 'మెయిల్', 'జీమెయిల్'],
      name: 'Gmail',
      url: 'https://mail.google.com',
    },
    {
      keys: ['google account', 'my account', 'account', 'अकाउंट', 'ఖాతా'],
      name: 'Google Account',
      url: 'https://myaccount.google.com',
    },
    {
      keys: ['google maps', 'maps', 'मैप्स', 'మ్యాప్స్'],
      name: 'Google Maps',
      url: 'https://maps.google.com',
    },
    {
      keys: ['google translate', 'translate', 'अनुवाद', 'అనువాదం'],
      name: 'Google Translate',
      url: 'https://translate.google.com',
    },
    {
      keys: ['google news', 'news', 'खबरें', 'समाचार', 'వార్తలు'],
      name: 'Google News',
      url: 'https://news.google.com',
    },
    {
      keys: ['google', 'गूगल', 'గూగుల్'],
      name: 'Google',
      url: 'https://www.google.com',
    },
    {
      keys: ['twitter', 'x'],
      name: 'X (Twitter)',
      url: 'https://x.com',
    },
    {
      keys: ['linkedin'],
      name: 'LinkedIn',
      url: 'https://www.linkedin.com',
    },
    {
      keys: ['spotify', 'music', 'गाने', 'పాటలు'],
      name: 'Spotify Web',
      url: 'https://open.spotify.com',
    },
    {
      keys: ['netflix'],
      name: 'Netflix',
      url: 'https://www.netflix.com',
    },
    {
      keys: ['amazon', 'shopping'],
      name: 'Amazon',
      url: 'https://www.amazon.com',
    },
    {
      keys: ['flipkart'],
      name: 'Flipkart',
      url: 'https://www.flipkart.com',
    },
    {
      keys: ['wikipedia', 'wiki'],
      name: 'Wikipedia',
      url: 'https://www.wikipedia.org',
    },
    {
      keys: ['reddit'],
      name: 'Reddit',
      url: 'https://www.reddit.com',
    },
    {
      keys: ['telegram'],
      name: 'Telegram Web',
      url: 'https://web.telegram.org',
    },
    {
      keys: ['irctc', 'train', 'railway'],
      name: 'IRCTC',
      url: 'https://www.irctc.co.in',
    },
    {
      keys: ['swiggy'],
      name: 'Swiggy',
      url: 'https://www.swiggy.com',
    },
    {
      keys: ['zomato'],
      name: 'Zomato',
      url: 'https://www.zomato.com',
    },
    {
      keys: ['uber'],
      name: 'Uber',
      url: 'https://m.uber.com',
    },
  ];

  // Check exact or token-level match first so "x" doesn't match unrelated words
  const aliasMatch =
    knownAliases.find((entry) =>
      entry.keys.some((k) => effectiveQuery === k)
    ) ??
    knownAliases.find((entry) =>
      entry.keys.some(
        (k) =>
          k.length > 2 &&
          (effectiveQuery.includes(k) || k.includes(effectiveQuery))
      )
    );

  const resolved = matchedShortcut
    ? { name: matchedShortcut.name, url: matchedShortcut.url, isSearchFallback: false }
    : aliasMatch
      ? { name: aliasMatch.name, url: aliasMatch.url, isSearchFallback: false }
      : /\.[a-z]{2,}$/i.test(effectiveQuery)
        ? {
            name: effectiveQuery,
            url: normalizeUrl(effectiveQuery),
            isSearchFallback: false,
          }
        : {
            name: `${targetQuery.trim()} (Google Search)`,
            url: `https://www.google.com/search?q=${encodeURIComponent(targetQuery.trim())}`,
            isSearchFallback: true,
          };

  const accountHonestyNote = mentionsAccount
    ? {
        en: ` Opening ${resolved.name} in your browser. If you are already signed in on this browser, your account will appear; Sahaaya cannot store passwords or open separate phone apps directly.`,
        hi: ` आपके ब्राउज़र में ${resolved.name} खोला जाएगा। यदि आप इस ब्राउज़र में पहले से लॉग-इन हैं तो आपका अकाउंट दिखेगा; सहाया पासवर्ड नहीं रखती और अलग फ़ोन ऐप सीधे नहीं खोल सकती।`,
        te: ` మీ బ్రౌజర్‌లో ${resolved.name} తెరవబడుతుంది. మీరు ఈ బ్రౌజర్‌లో ఇప్పటికే లాగిన్ అయి ఉంటే మీ ఖాతా కనిపిస్తుంది; సహాయ పాస్‌వర్డ్‌లను ఉంచదు మరియు వేరే ఫోన్ యాప్‌లను నేరుగా తెరవలేదు.`,
      }[lang]
    : '';

  const fallbackNote = resolved.isSearchFallback
    ? {
        en: `I don't have a direct shortcut for "${targetQuery.trim()}" and cannot open installed phone apps directly, so I prepared a Google search for its official website.`,
        hi: `मेरे पास "${targetQuery.trim()}" का सीधा शॉर्टकट नहीं है और मैं फ़ोन के इंस्टॉल ऐप सीधे नहीं खोल सकती, इसलिए मैंने इसकी आधिकारिक वेबसाइट खोजने के लिए Google खोज तैयार की है।`,
        te: `నా దగ్గర "${targetQuery.trim()}" కోసం నేరుగా షార్ట్‌కట్ లేదు మరియు ఇన్‌స్టాల్ చేసిన ఫోన్ యాప్‌లను నేరుగా తెరవలేను, కాబట్టి అధికారిక వెబ్‌సైట్ కోసం Google శోధన సిద్ధం చేశాను.`,
      }[lang]
    : {
        en: `${resolved.name} will open in a new browser tab.${accountHonestyNote}`,
        hi: `${resolved.name} नई ब्राउज़र टैब में खुलेगा।${accountHonestyNote}`,
        te: `${resolved.name} కొత్త బ్రౌజర్ ట్యాబ్‌లో తెరుచుకుంటుంది.${accountHonestyNote}`,
      }[lang];

  return {
    id: makeSessionId(),
    userUtterance: rawUtterance,
    actionType: 'open_website',
    stage: 'awaiting_confirmation',
    targetUrl: resolved.url,
    targetSiteName: resolved.name,
    understoodSummary: {
      en: `You want to open ${resolved.name}.`,
      hi: `आप ${resolved.name} खोलना चाहते हैं।`,
      te: `మీరు ${resolved.name} తెరవాలనుకుంటున్నారు.`,
    }[lang],
    simpleExplanation: fallbackNote,
    suggestedNextStep: {
      en: `Confirm if you want me to open ${resolved.name} for you.`,
      hi: `पुष्टि करें कि क्या मैं आपके लिए ${resolved.name} खोलूं।`,
      te: `నేను మీ కోసం ${resolved.name} తెరవాలా అని నిర్ధారించండి.`,
    }[lang],
    permissionPrompt: {
      en: `Open ${resolved.name} in a new tab?`,
      hi: `क्या नई टैब में ${resolved.name} खोल दूं?`,
      te: `కొత్త ట్యాబ్‌లో ${resolved.name} తెరవమంటారా?`,
    }[lang],
  };
}

function buildCallCommandSession(
  rawUtterance: string,
  nameQuery: string,
  contacts: Contact[],
  lang: LanguageCode
): CommandSession {
  const cleanQuery = nameQuery.replace(/[.।?!]/g, '').trim().toLowerCase();
  const matches = contacts.filter((c) => {
    const cname = c.name.toLowerCase();
    // Also allow matching Hindi/Telugu transliteration of "Abi" ("अभि" / "అభి")
    if (
      (cleanQuery === 'अभि' || cleanQuery === 'అభి') &&
      cname.includes('abi')
    ) {
      return true;
    }
    return cname.includes(cleanQuery) || cleanQuery.includes(cname);
  });

  if (matches.length === 0) {
    return {
      id: makeSessionId(),
      userUtterance: rawUtterance,
      actionType: 'call_contact',
      stage: 'error',
      missingContactName: nameQuery.replace(/[.।?!]/g, '').trim(),
      understoodSummary: {
        en: `You want to call "${nameQuery}".`,
        hi: `आप "${nameQuery}" को कॉल करना चाहते हैं।`,
        te: `మీరు "${nameQuery}" కు కాల్ చేయాలనుకుంటున్నారు.`,
      }[lang],
      simpleExplanation: {
        en: `I looked in your saved contacts, and there is no contact named "${nameQuery}" yet. Sahaaya never guesses or invents phone numbers.`,
        hi: `मैंने आपके सहेजे गए संपर्कों में देखा, अभी "${nameQuery}" नाम का कोई संपर्क नहीं है। सहाया कभी भी खुद से नकली फ़ोन नंबर नहीं बनाती।`,
        te: `మీరు సేవ్ చేసిన కాంటాక్ట్స్‌లో "${nameQuery}" అనే పేరు లేదు. సహాయ ఎప్పుడూ ఊహించి ఫోన్ నంబర్లను సృష్టించదు.`,
      }[lang],
      suggestedNextStep: {
        en: `Open the Contacts area, add "${nameQuery}" with their real phone number, and then try calling again.`,
        hi: `संपर्क सेक्शन में जाकर "${nameQuery}" और उनका सही फ़ोन नंबर जोड़ें, फिर दोबारा कॉल करें।`,
        te: `కాంటాక్ట్స్ విభాగానికి వెళ్ళి "${nameQuery}" పేరు మరియు అసలు ఫోన్ నంబర్ సేవ్ చేసి, ఆపై మళ్ళీ ప్రయత్నించండి.`,
      }[lang],
    };
  }

  if (matches.length > 1) {
    return {
      id: makeSessionId(),
      userUtterance: rawUtterance,
      actionType: 'call_contact',
      stage: 'awaiting_confirmation',
      matchedContacts: matches,
      understoodSummary: {
        en: `You want to call "${nameQuery}", and I found ${matches.length} matching contacts.`,
        hi: `आप "${nameQuery}" को कॉल करना चाहते हैं, और मुझे ${matches.length} मिलते-जुलते संपर्क मिले।`,
        te: `మీరు "${nameQuery}" కు కాల్ చేయాలనుకుంటున్నారు, నాకు ${matches.length} సరిపోలే కాంటాక్ట్స్ కనిపించాయి.`,
      }[lang],
      simpleExplanation: {
        en: 'Before opening the phone dialer, please pick the exact person you meant.',
        hi: 'फ़ोन डायलर खोलने से पहले कृपया सही व्यक्ति चुनें।',
        te: 'ఫోన్ డయలర్ తెరిచే ముందు, దయచేసి సరైన వ్యక్తిని ఎంచుకోండి.',
      }[lang],
      suggestedNextStep: {
        en: 'Choose one contact below to review their number and confirm.',
        hi: 'नंबर देखने और पुष्टि करने के लिए नीचे से एक संपर्क चुनें।',
        te: 'వారి నంబర్ చూసి నిర్ధారించడానికి క్రింద ఒక కాంటాక్ట్ ఎంచుకోండి.',
      }[lang],
    };
  }

  const contact = matches[0];
  return {
    id: makeSessionId(),
    userUtterance: rawUtterance,
    actionType: 'call_contact',
    stage: 'awaiting_confirmation',
    selectedContact: contact,
    understoodSummary: {
      en: `You want to call ${contact.name}.`,
      hi: `आप ${contact.name} को कॉल करना चाहते हैं।`,
      te: `మీరు ${contact.name} కు కాల్ చేయాలనుకుంటున్నారు.`,
    }[lang],
    simpleExplanation: {
      en: `I found ${contact.name} in your Contacts. Phone number: ${contact.phone}.`,
      hi: `मुझे आपके संपर्कों में ${contact.name} मिले। फ़ोन नंबर: ${contact.phone}।`,
      te: `మీ కాంటాక్ట్స్‌లో ${contact.name} కనిపించారు. ఫోన్ నంబర్: ${contact.phone}.`,
    }[lang],
    suggestedNextStep: {
      en: 'Confirm below to open your phone dialer with this number. No call will be placed until you tap dial on your phone.',
      hi: 'इस नंबर के साथ फ़ोन डायलर खोलने के लिए नीचे पुष्टि करें। जब तक आप खुद कॉल बटन न दबाएं, कॉल नहीं लगेगी।',
      te: 'ఈ నంబర్‌తో మీ ఫోన్ డయలర్ తెరవడానికి క్రింద నిర్ధారించండి. మీరు ఫోన్‌లో కాల్ నొక్కే వరకు కాల్ వెళ్ళదు.',
    }[lang],
    permissionPrompt: {
      en: `Open your phone dialer to call ${contact.name} (${contact.phone})?`,
      hi: `क्या ${contact.name} (${contact.phone}) को कॉल करने के लिए फ़ोन डायलर खोलें?`,
      te: `${contact.name} (${contact.phone}) కు కాల్ చేయడానికి ఫోన్ డయలర్ తెరవాలా?`,
    }[lang],
  };
}

function buildReminderCommandSession(
  rawUtterance: string,
  lang: LanguageCode
): CommandSession {
  // Try extracting task & time from phrases like "Remind me to call Abi at 6 PM"
  const timeMatch = rawUtterance.match(
    /(?:at|@|बजे|గంటలకు)\s*([\d:apmAPM\s]+)|(\d{1,2}(?::\d{2})?\s*(?:am|pm))/i
  );
  const extractedTimeText = timeMatch ? (timeMatch[1] || timeMatch[2] || '').trim() : '';

  let cleanedTitle = rawUtterance
    .replace(/\b(please|can you|sahaaya|remind me to|remind me|set a reminder to|set reminder)\b/gi, '')
    .replace(/(सहाया|कृपया|की याद दिलाओ|याद दिलाओ|रिमाइंडर लगाओ|।)/g, '')
    .replace(/(సహాయ|దయచేసి|అని గుర్తు చేయి|గుర్తు చేయి|రిమైండర్ పెట్టు|\.)/g, '')
    .trim();

  if (timeMatch) {
    cleanedTitle = cleanedTitle
      .replace(timeMatch[0], '')
      .replace(/\b(at|on)\s*$/i, '')
      .trim();
  }

  if (!cleanedTitle || cleanedTitle.length < 2) {
    return {
      id: makeSessionId(),
      userUtterance: rawUtterance,
      actionType: 'create_reminder',
      stage: 'needs_clarification',
      clarificationField: 'reminder_details',
      understoodSummary: {
        en: 'You want to create a reminder.',
        hi: 'आप एक रिमाइंडर बनाना चाहते हैं।',
        te: 'మీరు ఒక రిమైండర్ సృష్టించాలనుకుంటున్నారు.',
      }[lang],
      simpleExplanation: {
        en: 'I need to know what you want to remember and what time.',
        hi: 'मुझे यह जानना ज़रूरी है कि क्या याद रखना है और किस समय।',
        te: 'మీరు ఏమి గుర్తుంచుకోవాలి మరియు ఏ సమయానికి కావాలో నాకు తెలియాలి.',
      }[lang],
      suggestedNextStep: {
        en: 'Tell me the task and time, like "Call Abi at 6 PM".',
        hi: 'काम और समय बताएं, जैसे "शाम 6 बजे अभि को कॉल करें"।',
        te: 'పని మరియు సమయం చెప్పండి, ఉదా: "సాయంత్రం 6 గంటలకు అభికి కాల్ చేయండి".',
      }[lang],
      clarificationQuestion: {
        en: 'What should I remind you about, and at what time?',
        hi: 'मुझे किस बात की याद दिलानी है और किस समय?',
        te: 'నేను మీకు ఏమి గుర్తు చేయాలి మరియు ఏ సమయానికి?',
      }[lang],
    };
  }

  const formattedDateTime = parseTimeToTomorrowOrToday(
    extractedTimeText || rawUtterance
  );
  const displayTime = extractedTimeText
    ? extractedTimeText
    : formattedDateTime.replace('T', ' ');

  const finalTitle =
    cleanedTitle.charAt(0).toUpperCase() + cleanedTitle.slice(1);

  return {
    id: makeSessionId(),
    userUtterance: rawUtterance,
    actionType: 'create_reminder',
    stage: 'awaiting_confirmation',
    reminderTitle: finalTitle,
    reminderDateTime: formattedDateTime,
    understoodSummary: {
      en: `You want a reminder: "${finalTitle}" (${displayTime}).`,
      hi: `आप यह रिमाइंडर जोड़ना चाहते हैं: "${finalTitle}" (${displayTime})।`,
      te: `మీరు ఈ రిమైండర్ సేవ్ చేయాలనుకుంటున్నారు: "${finalTitle}" (${displayTime}).`,
    }[lang],
    simpleExplanation: {
      en: `I will save "${finalTitle}" in your Reminders list for ${formattedDateTime.replace('T', ' at ')}. Remember, this prototype stores reminders only in this browser.`,
      hi: `मैं "${finalTitle}" को आपके रिमाइंडर में सहेज दूँगी। ध्यान रखें, यह प्रोटोटाइप केवल इसी ब्राउज़र में रिमाइंडर रखता है।`,
      te: `నేను "${finalTitle}" ను మీ రిమైండర్లలో సేవ్ చేస్తాను. గుర్తుంచుకోండి, ఈ ప్రోటోటైప్ బ్రౌజర్‌లో మాత్రమే సేవ్ చేస్తుంది.`,
    }[lang],
    suggestedNextStep: {
      en: 'Confirm below to save this reminder.',
      hi: 'इस रिमाइंडर को सहेजने के लिए नीचे पुष्टि करें।',
      te: 'ఈ రిమైండర్‌ను సేవ్ చేయడానికి క్రింద నిర్ధారించండి.',
    }[lang],
    permissionPrompt: {
      en: `Save reminder "${finalTitle}"?`,
      hi: `क्या "${finalTitle}" रिमाइंडर सहेजें?`,
      te: `"${finalTitle}" రిమైండర్‌ను సేవ్ చేయమంటారా?`,
    }[lang],
  };
}
