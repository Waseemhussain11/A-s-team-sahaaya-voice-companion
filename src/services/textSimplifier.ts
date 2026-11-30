import type {
  KeyDetailItem,
  LanguageCode,
  SimplifiedTextResult,
} from '../types/sahaaya';

function uniqueMatches(matches: string[] | null): string[] {
  if (!matches) return [];
  return Array.from(new Set(matches.map((m) => m.trim()).filter(Boolean)));
}

export function extractImportantDetails(
  text: string,
  language: LanguageCode
): KeyDetailItem[] {
  const details: KeyDetailItem[] = [];

  const labels = {
    en: {
      date: 'Date',
      time: 'Time',
      amount: 'Amount',
      phone: 'Phone number',
      name: 'Person / Doctor',
      warning: 'Important warning',
    },
    hi: {
      date: 'तारीख',
      time: 'समय',
      amount: 'राशि',
      phone: 'फ़ोन नंबर',
      name: 'नाम / डॉक्टर',
      warning: 'ज़रूरी चेतावनी',
    },
    te: {
      date: 'తేదీ',
      time: 'సమయం',
      amount: 'మొత్తం',
      phone: 'ఫోన్ నంబర్',
      name: 'పేరు / డాక్టర్',
      warning: 'ముఖ్య హెచ్చరిక',
    },
  }[language];

  // Dates (e.g., 3 December 2026, 05 Dec, 12/05/2026, tomorrow, today)
  const dateMatches = uniqueMatches(
    text.match(
      /\b(?:\d{1,2}\s+(?:Jan(?:uary)?|Feb(?:ruary)?|Mar(?:ch)?|Apr(?:il)?|May|Jun(?:e)?|Jul(?:y)?|Aug(?:ust)?|Sep(?:tember)?|Oct(?:ober)?|Nov(?:ember)?|Dec(?:ember)?)(?:\s+\d{4})?|\d{1,2}[/-]\d{1,2}[/-]\d{2,4}|today|tomorrow)\b/gi
    )
  );
  for (const d of dateMatches.slice(0, 3)) {
    details.push({ label: labels.date, value: d, kind: 'date' });
  }

  // Times (e.g., 9:30 AM, 6 PM, 14:00)
  const timeMatches = uniqueMatches(
    text.match(/\b\d{1,2}(?::\d{2})?\s*(?:AM|PM|a\.m\.|p\.m\.)\b/gi)
  );
  for (const t of timeMatches.slice(0, 3)) {
    details.push({ label: labels.time, value: t, kind: 'time' });
  }

  // Amounts (₹, Rs., $, INR)
  const amountMatches = uniqueMatches(
    text.match(/(?:₹|Rs\.?|INR|\$)\s?[\d,]+(?:\.\d{1,2})?/gi)
  );
  for (const a of amountMatches.slice(0, 3)) {
    details.push({ label: labels.amount, value: a, kind: 'amount' });
  }

  // Phone numbers
  const phoneMatches = uniqueMatches(
    text.match(/(?:\+?\d{1,3}[\s-]?)?(?:\d[\s-]?){8,12}\d/g)
  ).filter((p) => p.replace(/\D/g, '').length >= 8);
  for (const p of phoneMatches.slice(0, 2)) {
    details.push({ label: labels.phone, value: p, kind: 'phone' });
  }

  // Doctor / Mr. / Ms. names
  const nameMatches = uniqueMatches(
    text.match(/\b(?:Dr\.?|Mr\.?|Mrs\.?|Ms\.?)\s+[A-Z][a-z]+(?:\s+[A-Z][a-z]+)?/g)
  );
  for (const n of nameMatches.slice(0, 2)) {
    details.push({ label: labels.name, value: n, kind: 'name' });
  }

  // Warnings / OTP / Do not share
  const sentences = text
    .split(/(?<=[.!?।])\s+/)
    .map((s) => s.trim())
    .filter(Boolean);
  const warningKeywords =
    /warning|caution|do not|never share|otp|pin|scam|surcharge|late fee|cheque|urgent|चेतावनी|न बताएं|न भेजें|హెచ్చరిక|చెప్పవద్దు|పంపవద్దు/i;
  for (const sentence of sentences) {
    if (warningKeywords.test(sentence)) {
      details.push({
        label: labels.warning,
        value: sentence,
        kind: 'warning',
      });
    }
  }

  return details;
}

export function simplifyTextLocally(
  inputText: string,
  language: LanguageCode
): SimplifiedTextResult {
  const cleaned = inputText.trim().replace(/\s+/g, ' ');
  const importantDetails = extractImportantDetails(cleaned, language);

  // Rewrite common formal phrases into plain everyday language
  const plainRewrite = cleaned
    .replace(/\bscheduled for\b/gi, 'is set for')
    .replace(/\bincurs a\b/gi, 'adds an extra')
    .replace(/\bsurcharge\b/gi, 'extra fee')
    .replace(/\brecipient availability\b/gi, 'someone at home')
    .replace(/\bregistration fee\b/gi, 'visit fee')
    .replace(/\bensure\b/gi, 'make sure')
    .replace(/\bprior to\b/gi, 'before')
    .replace(/\bin advance\b/gi, 'early')
    .replace(/\bverify\b/gi, 'check');

  const sentences = plainRewrite
    .split(/(?<=[.!?।])\s+/)
    .map((s) => s.trim())
    .filter(Boolean);

  let simpleSummary = sentences.slice(0, 3).join(' ');
  if (sentences.length > 3) {
    simpleSummary += ' ' + sentences[sentences.length - 1];
  }

  const hasWarning = importantDetails.some((d) => d.kind === 'warning');
  const hasPhone = importantDetails.some((d) => d.kind === 'phone');
  const hasAmount = importantDetails.some((d) => d.kind === 'amount');

  const nextSteps = {
    en: hasWarning
      ? 'Read the warning carefully before paying money or replying. Never share any OTP or PIN.'
      : hasAmount
        ? 'Check the due date and amount shown above, and save a reminder if you need to pay later.'
        : hasPhone
          ? 'Save the phone number if you need to call later, or set a reminder for the date shown.'
          : 'Review the key details above and save a reminder if there is a date or appointment.',
    hi: hasWarning
      ? 'पैसे देने या जवाब देने से पहले चेतावनी ध्यान से पढ़ें। कभी भी अपना OTP या पिन न बताएं।'
      : hasAmount
        ? 'ऊपर दी गई राशि और तारीख जांचें, और ज़रूरत हो तो बाद के लिए रिमाइंडर सहेजें।'
        : hasPhone
          ? 'ज़रूरत हो तो फ़ोन नंबर सहेज लें, या दी गई तारीख का रिमाइंडर लगाएं।'
          : 'ऊपर दी गई मुख्य जानकारी देखें और ज़रूरत हो तो रिमाइंडर जोड़ें।',
    te: hasWarning
      ? 'డబ్బు పంపే లేదా సమాధానం ఇచ్చే ముందు హెచ్చరికను జాగ్రత్తగా చదవండి. ఎప్పుడూ OTP లేదా PIN చెప్పవద్దు.'
      : hasAmount
        ? 'పైనున్న మొత్తం మరియు తేదీని చూసి, అవసరమైతే రిమైండర్ సేవ్ చేసుకోండి.'
        : hasPhone
          ? 'అవసరమైతే ఫోన్ నంబర్ సేవ్ చేసుకోండి లేదా ఆ తేదీకి రిమైండర్ పెట్టండి.'
          : 'పైనున్న ముఖ్య వివరాలను చూసి, అవసరమైతే రిమైండర్ సేవ్ చేయండి.',
  }[language];

  return {
    originalText: cleaned,
    simpleSummary: simpleSummary || cleaned,
    importantDetails,
    suggestedNextStep: nextSteps,
  };
}

export function analyzeCustomMessage(
  rawText: string,
  language: LanguageCode
): {
  simpleExplanation: string;
  suggestedNextStep: string;
  detectedUrl?: string;
  detectedPhone?: string;
  importantDetails: KeyDetailItem[];
} {
  const simplified = simplifyTextLocally(rawText, language);
  const urlMatch = rawText.match(/https?:\/\/[^\s]+/i);
  const phoneDetail = simplified.importantDetails.find(
    (d) => d.kind === 'phone'
  );

  const prefix = {
    en: 'In simple words: ',
    hi: 'सरल शब्दों में: ',
    te: 'సులభమైన మాటలలో: ',
  }[language];

  return {
    simpleExplanation: `${prefix}${simplified.simpleSummary}`,
    suggestedNextStep: urlMatch
      ? {
          en: 'This message contains a web link. Only open it if you trust the sender.',
          hi: 'इस संदेश में एक वेब लिंक है। यदि आप भेजने वाले पर भरोसा करते हैं तभी इसे खोलें।',
          te: 'ఈ సందేశంలో ఒక వెబ్ లింక్ ఉంది. పంపినవారిపై మీకు నమ్మకం ఉంటేనే దాన్ని తెరవండి.',
        }[language]
      : simplified.suggestedNextStep,
    detectedUrl: urlMatch ? urlMatch[0] : undefined,
    detectedPhone: phoneDetail?.value,
    importantDetails: simplified.importantDetails,
  };
}
