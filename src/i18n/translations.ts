import type { LanguageCode } from '../types/sahaaya';

export interface TranslationBundle {
  brandName: string;
  tagline: string;
  prototypeNotice: string;
  nav: {
    home: string;
    talk: string;
    messages: string;
    tasks: string;
    settings: string;
  };
  common: {
    backHome: string;
    talkToSahaaya: string;
    stopSpeaking: string;
    readAloud: string;
    listening: string;
    speakNow: string;
    typeInstead: string;
    send: string;
    confirm: string;
    cancel: string;
    save: string;
    delete: string;
    edit: string;
    close: string;
    loading: string;
    demoSampleLabel: string;
    demoModeLabel: string;
    yesProceed: string;
    noGoBack: string;
    stepUnderstand: string;
    stepExplain: string;
    stepNext: string;
    stepPermission: string;
    stepAct: string;
  };
  voiceStatus: {
    micSupported: string;
    micUnsupported: string;
    ttsUnsupported: string;
    micPermissionDenied: string;
    nothingHeard: string;
    readyToListen: string;
    speakingNow: string;
  };
  wakeWord: {
    title: string;
    enableButton: string;
    disableButton: string;
    standbyStatus: string;
    awakeStatus: string;
    confirmListeningStatus: string;
    offStatus: string;
    greetingPrompt: string;
    browserPermissionNote: string;
    oralConfirmHint: string;
    cancelledReply: string;
    settingsLabel: string;
    settingsDesc: string;
  };
  home: {
    greeting: string;
    subtitle: string;
    primaryVoicePrompt: string;
    actionsHeading: string;
    action1Title: string;
    action1Desc: string;
    action2Title: string;
    action2Desc: string;
    action3Title: string;
    action3Desc: string;
    action4Title: string;
    action4Desc: string;
    action5Title: string;
    action5Desc: string;
    action6Title: string;
    action6Desc: string;
    action7Title: string;
    action7Desc: string;
    action8Title: string;
    action8Desc: string;
  };
  talk: {
    title: string;
    subtitle: string;
    inputPlaceholder: string;
    trySaying: string;
    transcriptTitle: string;
    youSaid: string;
    sahaayaResponse: string;
    emptyTranscript: string;
    clarificationLabel: string;
    clarificationPlaceholder: string;
    openWebsiteBtn: string;
    openDialerBtn: string;
    addContactBtn: string;
    saveReminderBtn: string;
    multipleContactsPrompt: string;
  };
  messages: {
    title: string;
    subtitle: string;
    honestLimitBanner: string;
    sampleListTitle: string;
    pasteTabLabel: string;
    samplesTabLabel: string;
    pastePlaceholder: string;
    analyzeButton: string;
    originalLabel: string;
    simpleExplanationLabel: string;
    suggestedNextStepLabel: string;
    permissionBoxTitle: string;
    approveAction: string;
    actionCompletedNote: string;
  };
  simplify: {
    title: string;
    subtitle: string;
    inputLabel: string;
    placeholder: string;
    simplifyButton: string;
    sampleTextButton: string;
    clearButton: string;
    simplifiedTitle: string;
    preservedDetailsTitle: string;
    emptyState: string;
  };
  tasks: {
    title: string;
    subtitle: string;
    demoNote: string;
    inputPlaceholder: string;
    askButton: string;
    starterLabel: string;
    stepsHeading: string;
    followUpHint: string;
    emptyState: string;
  };
  contacts: {
    title: string;
    subtitle: string;
    addFormTitle: string;
    nameLabel: string;
    namePlaceholder: string;
    phoneLabel: string;
    phonePlaceholder: string;
    relationLabel: string;
    relationPlaceholder: string;
    addButton: string;
    savedListTitle: string;
    emptyState: string;
    callButton: string;
    confirmCallTitle: string;
    confirmCallBody: string;
    openPhoneDialer: string;
    honestCallNote: string;
    confirmDeleteContact: string;
    validationError: string;
  };
  websites: {
    title: string;
    subtitle: string;
    honestAppNote: string;
    shortcutsTitle: string;
    addFormTitle: string;
    siteNameLabel: string;
    siteNamePlaceholder: string;
    siteUrlLabel: string;
    siteUrlPlaceholder: string;
    addShortcutButton: string;
    openSiteButton: string;
    confirmOpenTitle: string;
    confirmOpenBody: string;
    proceedToWebsite: string;
    validationError: string;
  };
  reminders: {
    title: string;
    subtitle: string;
    prototypeStorageNote: string;
    addFormTitle: string;
    titleLabel: string;
    titlePlaceholder: string;
    dateTimeLabel: string;
    addButton: string;
    upcomingTitle: string;
    completedTitle: string;
    emptyUpcoming: string;
    markDone: string;
    markUndone: string;
    confirmDeleteTitle: string;
    confirmDeleteBody: string;
    validationError: string;
  };
  settings: {
    title: string;
    subtitle: string;
    languageTitle: string;
    languageHelp: string;
    futureLanguagesNote: string;
    textSizeTitle: string;
    textSizeStandard: string;
    textSizeLarge: string;
    textSizeXLarge: string;
    contrastTitle: string;
    contrastStandard: string;
    contrastHigh: string;
    voiceTitle: string;
    voiceSpeedLabel: string;
    speedSlower: string;
    speedNormal: string;
    speedFaster: string;
    autoReadLabel: string;
    autoReadDesc: string;
    architectureNoteTitle: string;
    architectureNoteBody: string;
  };
}

export const TRANSLATIONS: Record<LanguageCode, TranslationBundle> = {
  en: {
    brandName: 'Sahaaya',
    tagline: 'Calm voice companion for everyday tasks',
    prototypeNotice: 'Prototype mode · Demo data stored locally in your browser',
    nav: {
      home: 'Home',
      talk: 'Talk',
      messages: 'Messages',
      tasks: 'Task Help',
      settings: 'Settings',
    },
    common: {
      backHome: 'Back to Home',
      talkToSahaaya: 'Talk to Sahaaya',
      stopSpeaking: 'Stop Speaking',
      readAloud: 'Read Aloud',
      listening: 'Listening… Speak calmly',
      speakNow: 'Press and Speak',
      typeInstead: 'Or type your request',
      send: 'Send',
      confirm: 'Yes, Proceed',
      cancel: 'Cancel',
      save: 'Save',
      delete: 'Delete',
      edit: 'Edit',
      close: 'Close',
      loading: 'Thinking carefully…',
      demoSampleLabel: 'Demo Sample',
      demoModeLabel: 'Simulated Prototype',
      yesProceed: 'Yes, Do This',
      noGoBack: 'No, Not Now',
      stepUnderstand: '1. Understand',
      stepExplain: '2. Explain Simply',
      stepNext: '3. Next Step',
      stepPermission: '4. Ask Permission',
      stepAct: '5. Help Act',
    },
    voiceStatus: {
      micSupported: 'Voice input is ready in this browser.',
      micUnsupported: 'Voice input is not supported in this browser. You can type any request below.',
      ttsUnsupported: 'Spoken voice output is not supported in this browser. Everything will appear clearly on screen.',
      micPermissionDenied: 'Microphone access was blocked. You can allow the microphone in your browser settings or type below.',
      nothingHeard: 'I did not catch any words. Please try speaking again or type your message.',
      readyToListen: 'Tap "Talk to Sahaaya" and speak naturally.',
      speakingNow: 'Sahaaya is speaking…',
    },
    wakeWord: {
      title: 'Hands-Free Oral Mode ("Hey Sahaaya")',
      enableButton: 'Turn On "Hey Sahaaya"',
      disableButton: 'Turn Off Hands-Free',
      standbyStatus: 'Listening for "Hey Sahaaya" — just speak to wake me up.',
      awakeStatus: 'I am listening. Speak your request now…',
      confirmListeningStatus: 'Listening for your spoken answer ("Yes" or "No")…',
      offStatus: 'Hands-free wake word is off. Turn it on once to control everything by voice without tapping buttons.',
      greetingPrompt: 'Yes, I am listening. How can I help you?',
      browserPermissionNote: 'Browsers require one tap to allow your microphone. After that, say "Hey Sahaaya" anytime—responses are read aloud automatically.',
      oralConfirmHint: 'Say "Yes" to proceed, or "No" to cancel.',
      cancelledReply: 'Okay, I cancelled that action.',
      settingsLabel: 'Wake word ("Hey Sahaaya")',
      settingsDesc: 'Keep listening for "Hey Sahaaya" so you can wake Sahaaya and navigate entirely by voice.',
    },
    home: {
      greeting: 'Hello. How can Sahaaya help you today?',
      subtitle: 'Sahaaya understands what you need, explains things in plain language, suggests a safe next step, and always asks your permission before acting.',
      primaryVoicePrompt: 'Ask by voice or type a request like "Open YouTube" or "Call Abi".',
      actionsHeading: 'Choose what you would like to do',
      action1Title: 'Talk to Sahaaya',
      action1Desc: 'Speak or type a request and follow calm step-by-step guidance.',
      action2Title: 'Understand a message',
      action2Desc: 'See what a delivery, bank, or clinic notice means and what to do next.',
      action3Title: 'Read or simplify text',
      action3Desc: 'Turn long or confusing writing into clear language while keeping key details.',
      action4Title: 'Get help with a task',
      action4Desc: 'Ask everyday questions and get easy numbered steps.',
      action5Title: 'Call a contact',
      action5Desc: 'Save family or clinic numbers and confirm before opening your phone dialer.',
      action6Title: 'Open a website',
      action6Desc: 'Open trusted websites like YouTube or Google Maps after you say yes.',
      action7Title: 'Create & manage reminders',
      action7Desc: 'Note down things to remember with a date and time.',
      action8Title: 'Language & accessibility',
      action8Desc: 'Switch between English, Hindi, or Telugu, larger text, and high contrast.',
    },
    talk: {
      title: 'Talk to Sahaaya',
      subtitle: 'Speak or type naturally. Sahaaya will explain clearly and ask before taking action.',
      inputPlaceholder: 'Type a request, e.g. "Remind me to call Abi at 6 PM"',
      trySaying: 'Examples you can tap or say',
      transcriptTitle: 'Your conversation',
      youSaid: 'You said',
      sahaayaResponse: 'Sahaaya',
      emptyTranscript: 'Tap the microphone button or choose an example below to begin.',
      clarificationLabel: 'One quick question to be sure:',
      clarificationPlaceholder: 'Type or speak your answer…',
      openWebsiteBtn: 'Yes, Open Website in New Tab',
      openDialerBtn: 'Yes, Open Phone Dialer',
      addContactBtn: 'Go to Contacts to Add Number',
      saveReminderBtn: 'Yes, Save This Reminder',
      multipleContactsPrompt: 'I found more than one contact. Which person did you mean?',
    },
    messages: {
      title: 'Understand a Message or Notification',
      subtitle: 'Select a sample notification or paste text you received. Sahaaya will explain it simply and suggest a safe next step.',
      honestLimitBanner: 'Important: Sample messages below are demo examples. This website cannot read private messages or notifications from other apps on your phone.',
      sampleListTitle: 'Demo sample notifications',
      pasteTabLabel: 'Paste your own text',
      samplesTabLabel: 'Try demo samples',
      pastePlaceholder: 'Paste an SMS, clinic note, or delivery update here…',
      analyzeButton: 'Understand This Message',
      originalLabel: 'Original message',
      simpleExplanationLabel: 'Simple explanation',
      suggestedNextStepLabel: 'Suggested next step',
      permissionBoxTitle: 'Ask Permission Before Acting',
      approveAction: 'Yes, Proceed with Suggested Step',
      actionCompletedNote: 'Action prepared safely with your permission.',
    },
    simplify: {
      title: 'Read or Simplify Text',
      subtitle: 'Paste any letter, instruction, or notice. Sahaaya keeps every date, time, name, amount, and warning accurate.',
      inputLabel: 'Text you want simplified or read aloud',
      placeholder: 'Paste a long notice, bill, prescription note, or instruction here…',
      simplifyButton: 'Simplify Text',
      sampleTextButton: 'Load Sample Notice',
      clearButton: 'Clear',
      simplifiedTitle: 'Plain-language summary',
      preservedDetailsTitle: 'Important details kept safe',
      emptyState: 'Paste text above and choose "Simplify Text" or "Read Aloud".',
    },
    tasks: {
      title: 'Get Help With a Task',
      subtitle: 'Ask any everyday question. Sahaaya breaks it into clear numbered steps you can hear or read.',
      demoNote: 'Offline Prototype: Responses use built-in demo guides. No external AI service is connected yet.',
      inputPlaceholder: 'Ask a question, e.g. "How do I avoid phone scams?"',
      askButton: 'Get Steps',
      starterLabel: 'Common questions',
      stepsHeading: 'Step-by-step guide',
      followUpHint: 'You can ask a follow-up question below to clarify any step.',
      emptyState: 'Choose a common question or type your own question above.',
    },
    contacts: {
      title: 'Contacts & Calling',
      subtitle: 'Save contacts manually. Sahaaya always shows the number and asks your permission before opening the phone dialer.',
      addFormTitle: 'Add a Contact',
      nameLabel: 'Person or place name',
      namePlaceholder: 'e.g. Abi',
      phoneLabel: 'Phone number',
      phonePlaceholder: 'e.g. +91 98765 43210',
      relationLabel: 'Note (optional)',
      relationPlaceholder: 'e.g. Daughter, Clinic, Neighbour',
      addButton: 'Save Contact',
      savedListTitle: 'Saved Contacts',
      emptyState: 'No contacts saved yet. Add a contact above (for example, add "Abi" with your own test number) so you can try saying "Call Abi".',
      callButton: 'Prepare Call',
      confirmCallTitle: 'Confirm Phone Call',
      confirmCallBody: 'Are you sure you want to open your phone dialer to call:',
      openPhoneDialer: 'Yes, Open Phone Dialer',
      honestCallNote: 'Sahaaya opens your device phone dialer. It never dials silently and cannot confirm whether the call connected.',
      confirmDeleteContact: 'Are you sure you want to remove this contact?',
      validationError: 'Please enter both a name and a valid phone number.',
    },
    websites: {
      title: 'Open a Website',
      subtitle: 'Manage your trusted website shortcuts. Sahaaya always asks permission before opening a link.',
      honestAppNote: 'Sahaaya can open websites in your browser. It cannot open or control every installed app on your phone.',
      shortcutsTitle: 'Your Website Shortcuts',
      addFormTitle: 'Add a Website Shortcut',
      siteNameLabel: 'Website name',
      siteNamePlaceholder: 'e.g. Wikipedia',
      siteUrlLabel: 'Website address (URL)',
      siteUrlPlaceholder: 'e.g. https://www.wikipedia.org',
      addShortcutButton: 'Add Shortcut',
      openSiteButton: 'Open',
      confirmOpenTitle: 'Confirm Opening Website',
      confirmOpenBody: 'Would you like Sahaaya to open this website in a new browser tab?',
      proceedToWebsite: 'Yes, Open Website',
      validationError: 'Please enter a website name and a valid web address.',
    },
    reminders: {
      title: 'Create & Manage Reminders',
      subtitle: 'Keep track of calls, medicines, and appointments.',
      prototypeStorageNote: 'Prototype Notice: Reminders are saved locally in this browser only. They are not guaranteed to ring or alert you after this website is closed.',
      addFormTitle: 'Create a New Reminder',
      titleLabel: 'What would you like to remember?',
      titlePlaceholder: 'e.g. Call Abi at 6 PM',
      dateTimeLabel: 'Date and time',
      addButton: 'Save Reminder',
      upcomingTitle: 'Upcoming Reminders',
      completedTitle: 'Completed',
      emptyUpcoming: 'You have no upcoming reminders. Add one above or say "Remind me to call Abi at 6 PM."',
      markDone: 'Mark Complete',
      markUndone: 'Move Back',
      confirmDeleteTitle: 'Confirm Delete Reminder',
      confirmDeleteBody: 'Are you sure you want to delete this reminder?',
      validationError: 'Please enter a reminder title and pick a date and time.',
    },
    settings: {
      title: 'Language & Accessibility Settings',
      subtitle: 'Adjust Sahaaya so it feels comfortable to read, hear, and use.',
      languageTitle: 'Choose Language',
      languageHelp: 'Changes buttons, explanations, voice listening, and spoken replies.',
      futureLanguagesNote: 'More Indian and regional languages can be added easily to the Sahaaya language registry.',
      textSizeTitle: 'Text Size',
      textSizeStandard: 'Standard',
      textSizeLarge: 'Large',
      textSizeXLarge: 'Extra Large',
      contrastTitle: 'Theme Mode',
      contrastStandard: 'Light Mode',
      contrastHigh: 'Dark Spotlight',
      voiceTitle: 'Voice & Reading',
      voiceSpeedLabel: 'Speaking speed',
      speedSlower: 'Slower (Clear)',
      speedNormal: 'Normal',
      speedFaster: 'Faster',
      autoReadLabel: 'Speak answers automatically',
      autoReadDesc: 'When on, Sahaaya reads new responses aloud when your browser supports speech.',
      architectureNoteTitle: 'Prototype Architecture Note',
      architectureNoteBody: 'All data and responses run through a clean service interface ready to connect to a Python Django backend later.',
    },
  },
  hi: {
    brandName: 'सहाया',
    tagline: 'रोज़मर्रा के कामों के लिए शांत आवाज़ साथी',
    prototypeNotice: 'प्रोटोटाइप मोड · डेमो डेटा केवल आपके ब्राउज़र में सहेजा गया है',
    nav: {
      home: 'होम',
      talk: 'बात करें',
      messages: 'संदेश',
      tasks: 'मदद',
      settings: 'सेटिंग्स',
    },
    common: {
      backHome: 'होम पर वापस जाएं',
      talkToSahaaya: 'सहाया से बात करें',
      stopSpeaking: 'बोलना रोकें',
      readAloud: 'पढ़कर सुनाएं',
      listening: 'सुन रही हूँ… आराम से बोलें',
      speakNow: 'दबाएं और बोलें',
      typeInstead: 'या अपना अनुरोध लिखें',
      send: 'भेजें',
      confirm: 'हाँ, आगे बढ़ें',
      cancel: 'रद्द करें',
      save: 'सहेजें',
      delete: 'हटाएं',
      edit: 'बदलें',
      close: 'बंद करें',
      loading: 'ध्यान से समझ रही हूँ…',
      demoSampleLabel: 'डेमो उदाहरण',
      demoModeLabel: 'प्रोटोटाइप मोड',
      yesProceed: 'हाँ, यह करें',
      noGoBack: 'नहीं, अभी नहीं',
      stepUnderstand: '1. समझना',
      stepExplain: '2. सरल अर्थ',
      stepNext: '3. अगला कदम',
      stepPermission: '4. अनुमति मांगना',
      stepAct: '5. मदद करना',
    },
    voiceStatus: {
      micSupported: 'इस ब्राउज़र में बोलकर लिखने की सुविधा उपलब्ध है।',
      micUnsupported: 'यह ब्राउज़र बोलकर लिखने का समर्थन नहीं करता। आप नीचे टाइप कर सकते हैं।',
      ttsUnsupported: 'यह ब्राउज़र बोलकर सुनाने का समर्थन नहीं करता। सब कुछ स्क्रीन पर साफ़ दिखेगा।',
      micPermissionDenied: 'माइक्रोफ़ोन की अनुमति नहीं मिली। आप ब्राउज़र सेटिंग से अनुमति दें या नीचे टाइप करें।',
      nothingHeard: 'कुछ सुनाई नहीं दिया। कृपया फिर से बोलें या टाइप करें।',
      readyToListen: '"सहाया से बात करें" दबाएं और सामान्य रूप से बोलें।',
      speakingNow: 'सहाया बोल रही है…',
    },
    wakeWord: {
      title: 'बिना हाथ लगाए बोलकर चलाएं ("हे सहाया")',
      enableButton: '"हे सहाया" चालू करें',
      disableButton: 'हैंड्स-फ़्री बंद करें',
      standbyStatus: '"हे सहाया" सुन रही हूँ — बस बोलकर मुझे जगाएं।',
      awakeStatus: 'मैं सुन रही हूँ। अब अपनी बात बोलें…',
      confirmListeningStatus: 'आपके बोले गए जवाब ("हाँ" या "नहीं") की प्रतीक्षा है…',
      offStatus: 'हैंड्स-फ़्री मोड बंद है। एक बार चालू करें और बिना बटन दबाए सब कुछ बोलकर करें।',
      greetingPrompt: 'जी, मैं सुन रही हूँ। बताइए क्या मदद करूं?',
      browserPermissionNote: 'ब्राउज़र में माइक्रोफ़ोन की अनुमति के लिए एक बार टैप ज़रूरी है। उसके बाद कभी भी "हे सहाया" बोलें—सभी जवाब पढ़कर सुनाए जाएंगे।',
      oralConfirmHint: 'आगे बढ़ने के लिए "हाँ" बोलें, या रद्द करने के लिए "नहीं" बोलें।',
      cancelledReply: 'ठीक है, मैंने वह काम रद्द कर दिया है।',
      settingsLabel: 'वेक वर्ड ("हे सहाया")',
      settingsDesc: 'बिना बटन दबाए "हे सहाया" बोलकर जगाने और पूरी तरह आवाज़ से चलाने के लिए सुनते रहें।',
    },
    home: {
      greeting: 'नमस्ते। आज सहाया आपकी क्या मदद कर सकती है?',
      subtitle: 'सहाया आपकी बात समझती है, सरल भाषा में समझाती है, सुरक्षित अगला कदम बताती है, और कोई भी काम करने से पहले आपकी अनुमति लेती है।',
      primaryVoicePrompt: 'बोलकर या लिखकर कहें जैसे "YouTube खोलो" या "अभि को कॉल करो"।',
      actionsHeading: 'आप क्या करना चाहते हैं, चुनें',
      action1Title: 'सहाया से बात करें',
      action1Desc: 'बोलें या लिखें और आसान चरणों में सहायता पाएं।',
      action2Title: 'संदेश या सूचना समझें',
      action2Desc: 'डिलीवरी, बैंक या क्लिनिक का संदेश सरल भाषा में समझें।',
      action3Title: 'लिखा हुआ पढ़ें या सरल करें',
      action3Desc: 'लंबे या कठिन लेख को ज़रूरी जानकारी रखे बिना खोए आसान बनाएं।',
      action4Title: 'किसी काम में मदद पाएं',
      action4Desc: 'रोज़मर्रा के सवाल पूछें और गिनती के आसान कदम पाएं।',
      action5Title: 'संपर्क को कॉल करें',
      action5Desc: 'परिवार या डॉक्टर का नंबर सहेजें और पुष्टि के बाद डायलर खोलें।',
      action6Title: 'वेबसाइट खोलें',
      action6Desc: 'आपकी अनुमति के बाद YouTube या Google Maps जैसी वेबसाइट खोलें।',
      action7Title: 'रिमाइंडर बनाएं और देखें',
      action7Desc: 'तारीख और समय के साथ याद रखने वाले काम लिखें।',
      action8Title: 'भाषा और सुविधा सेटिंग्स',
      action8Desc: 'English, हिन्दी या తెలుగు, बड़ा टेक्स्ट और हाई कॉन्ट्रास्ट चुनें।',
    },
    talk: {
      title: 'सहाया से बात करें',
      subtitle: 'आराम से बोलें या लिखें। कोई भी कदम उठाने से पहले सहाया आपसे पूछेगी।',
      inputPlaceholder: 'अपनी बात लिखें, जैसे "शाम 6 बजे अभि को कॉल करने की याद दिलाओ"',
      trySaying: 'इन्हें दबाकर या बोलकर आज़माएं',
      transcriptTitle: 'आपकी बातचीत',
      youSaid: 'आपने कहा',
      sahaayaResponse: 'सहाया',
      emptyTranscript: 'शुरू करने के लिए माइक बटन दबाएं या नीचे कोई उदाहरण चुनें।',
      clarificationLabel: 'पक्का करने के लिए एक छोटा सवाल:',
      clarificationPlaceholder: 'अपना जवाब लिखें या बोलें…',
      openWebsiteBtn: 'हाँ, नई टैब में वेबसाइट खोलें',
      openDialerBtn: 'हाँ, फ़ोन डायलर खोलें',
      addContactBtn: 'नंबर जोड़ने के लिए संपर्क पर जाएं',
      saveReminderBtn: 'हाँ, यह रिमाइंडर सहेजें',
      multipleContactsPrompt: 'एक से ज़्यादा संपर्क मिले। आप किसे कॉल करना चाहते हैं?',
    },
    messages: {
      title: 'संदेश या सूचना समझें',
      subtitle: 'कोई डेमो सूचना चुनें या अपना संदेश पेस्ट करें। सहाया सरल अर्थ और अगला कदम बताएगी।',
      honestLimitBanner: 'ध्यान दें: नीचे दिए गए संदेश केवल डेमो उदाहरण हैं। यह वेबसाइट आपके फ़ोन के दूसरे ऐप्स के निजी संदेश नहीं पढ़ सकती।',
      sampleListTitle: 'डेमो सूचना उदाहरण',
      pasteTabLabel: 'अपना संदेश पेस्ट करें',
      samplesTabLabel: 'डेमो उदाहरण देखें',
      pastePlaceholder: 'कोई SMS, अस्पताल संदेश या डिलीवरी सूचना यहाँ पेस्ट करें…',
      analyzeButton: 'इस संदेश को समझें',
      originalLabel: 'असली संदेश',
      simpleExplanationLabel: 'सरल भाषा में अर्थ',
      suggestedNextStepLabel: 'सुझाया गया अगला कदम',
      permissionBoxTitle: 'आगे बढ़ने से पहले आपकी अनुमति',
      approveAction: 'हाँ, सुझाए गए कदम पर आगे बढ़ें',
      actionCompletedNote: 'आपकी अनुमति से यह कदम तैयार किया गया।',
    },
    simplify: {
      title: 'लिखा हुआ पढ़ें या सरल करें',
      subtitle: 'कोई पत्र, बिल या निर्देश पेस्ट करें। तारीख, समय, नाम, राशि और चेतावनी सुरक्षित रखे जाते हैं।',
      inputLabel: 'जिसे सरल करना या सुनना है वह लिखें या पेस्ट करें',
      placeholder: 'यहाँ कोई लंबा नोटिस, बिल या निर्देश पेस्ट करें…',
      simplifyButton: 'सरल भाषा में बदलें',
      sampleTextButton: 'उदाहरण नोटिस डालें',
      clearButton: 'साफ़ करें',
      simplifiedTitle: 'आसान शब्दों में सारांश',
      preservedDetailsTitle: 'सुरक्षित रखी गई ज़रूरी जानकारी',
      emptyState: 'ऊपर टेक्स्ट डालें और "सरल भाषा में बदलें" या "पढ़कर सुनाएं" चुनें।',
    },
    tasks: {
      title: 'किसी काम में मदद पाएं',
      subtitle: 'कोई भी रोज़मर्रा का सवाल पूछें। सहाया गिनती के स्पष्ट कदम बताएगी।',
      demoNote: 'ऑफ़लाइन प्रोटोटाइप: जवाब डेमो गाइड पर आधारित हैं। अभी कोई लाइव AI सेवा जुड़ी नहीं है।',
      inputPlaceholder: 'अपना सवाल लिखें, जैसे "फ़ोन धोखाधड़ी से कैसे बचें?"',
      askButton: 'कदम देखें',
      starterLabel: 'आम सवाल',
      stepsHeading: 'कदम-दर-कदम तरीका',
      followUpHint: 'किसी भी कदम को समझने के लिए आप नीचे अगला सवाल पूछ सकते हैं।',
      emptyState: 'ऊपर से कोई आम सवाल चुनें या अपना सवाल लिखें।',
    },
    contacts: {
      title: 'संपर्क और कॉल करना',
      subtitle: 'संपर्क खुद जोड़ें। डायलर खोलने से पहले सहाया हमेशा नाम, नंबर दिखाती है और अनुमति मांगती है।',
      addFormTitle: 'नया संपर्क जोड़ें',
      nameLabel: 'व्यक्ति या जगह का नाम',
      namePlaceholder: 'जैसे अभि',
      phoneLabel: 'फ़ोन नंबर',
      phonePlaceholder: 'जैसे +91 98765 43210',
      relationLabel: 'टिप्पणी (वैकल्पिक)',
      relationPlaceholder: 'जैसे बेटी, डॉक्टर, पड़ोसी',
      addButton: 'संपर्क सहेजें',
      savedListTitle: 'सहेजे गए संपर्क',
      emptyState: 'अभी कोई संपर्क नहीं है। ऊपर से एक संपर्क जोड़ें (उदाहरण के लिए, अपना कोई टेस्ट नंबर डालकर "अभि" जोड़ें) ताकि "अभि को कॉल करो" आज़मा सकें।',
      callButton: 'कॉल तैयार करें',
      confirmCallTitle: 'फ़ोन कॉल की पुष्टि करें',
      confirmCallBody: 'क्या आप इस संपर्क को कॉल करने के लिए फ़ोन डायलर खोलना चाहते हैं:',
      openPhoneDialer: 'हाँ, फ़ोन डायलर खोलें',
      honestCallNote: 'सहाया केवल आपके फ़ोन का डायलर खोलती है। यह चुपचाप कॉल नहीं लगाती और कॉल जुड़ी या नहीं यह नहीं बता सकती।',
      confirmDeleteContact: 'क्या आप वाकई यह संपर्क हटाना चाहते हैं?',
      validationError: 'कृपया नाम और सही फ़ोन नंबर दोनों लिखें।',
    },
    websites: {
      title: 'वेबसाइट खोलें',
      subtitle: 'अपनी भरोसेमंद वेबसाइट शॉर्टकट प्रबंधित करें। लिंक खोलने से पहले सहाया हमेशा अनुमति मांगती है।',
      honestAppNote: 'सहाया ब्राउज़र में वेबसाइट खोल सकती है। यह आपके फ़ोन में इंस्टॉल सभी ऐप्स को खोल या नियंत्रित नहीं कर सकती।',
      shortcutsTitle: 'आपके वेबसाइट शॉर्टकट',
      addFormTitle: 'नया वेबसाइट शॉर्टकट जोड़ें',
      siteNameLabel: 'वेबसाइट का नाम',
      siteNamePlaceholder: 'जैसे Wikipedia',
      siteUrlLabel: 'वेबसाइट पता (URL)',
      siteUrlPlaceholder: 'जैसे https://www.wikipedia.org',
      addShortcutButton: 'शॉर्टकट जोड़ें',
      openSiteButton: 'खोलें',
      confirmOpenTitle: 'वेबसाइट खोलने की पुष्टि',
      confirmOpenBody: 'क्या आप चाहते हैं कि सहाया यह वेबसाइट नई ब्राउज़र टैब में खोले?',
      proceedToWebsite: 'हाँ, वेबसाइट खोलें',
      validationError: 'कृपया वेबसाइट का नाम और सही वेब पता लिखें।',
    },
    reminders: {
      title: 'रिमाइंडर बनाएं और देखें',
      subtitle: 'कॉल, दवाई और अपॉइंटमेंट समय पर याद रखें।',
      prototypeStorageNote: 'प्रोटोटाइप सूचना: रिमाइंडर केवल इस ब्राउज़र में स्थानीय रूप से सहेजे जाते हैं। वेबसाइट बंद होने के बाद अलार्म बजने की गारंटी नहीं है।',
      addFormTitle: 'नया रिमाइंडर जोड़ें',
      titleLabel: 'क्या याद रखना है?',
      titlePlaceholder: 'जैसे शाम 6 बजे अभि को कॉल करें',
      dateTimeLabel: 'तारीख और समय',
      addButton: 'रिमाइंडर सहेजें',
      upcomingTitle: 'आने वाले रिमाइंडर',
      completedTitle: 'पूरे हो चुके',
      emptyUpcoming: 'कोई आने वाला रिमाइंडर नहीं है। ऊपर जोड़ें या बोलें "शाम 6 बजे अभि को कॉल करने की याद दिलाओ।"',
      markDone: 'पूरा हुआ',
      markUndone: 'वापस लाएं',
      confirmDeleteTitle: 'रिमाइंडर हटाने की पुष्टि',
      confirmDeleteBody: 'क्या आप वाकई यह रिमाइंडर हटाना चाहते हैं?',
      validationError: 'कृपया रिमाइंडर का नाम लिखें और तारीख व समय चुनें।',
    },
    settings: {
      title: 'भाषा और सुविधा सेटिंग्स',
      subtitle: 'पढ़ने, सुनने और उपयोग करने में आसानी के लिए सहाया को अपने अनुसार बदलें।',
      languageTitle: 'भाषा चुनें',
      languageHelp: 'इससे बटन, सरल व्याख्या, बोलकर सुनना और आवाज़ की भाषा बदलती है।',
      futureLanguagesNote: 'सहाया की भाषा प्रणाली में आगे और क्षेत्रीय भाषाएं आसानी से जोड़ी जा सकती हैं।',
      textSizeTitle: 'अक्षरों का आकार',
      textSizeStandard: 'सामान्य',
      textSizeLarge: 'बड़ा',
      textSizeXLarge: 'बहुत बड़ा',
      contrastTitle: 'थीम मोड',
      contrastStandard: 'लाइट मोड',
      contrastHigh: 'डार्क स्पॉटलाइट',
      voiceTitle: 'आवाज़ और पढ़ना',
      voiceSpeedLabel: 'बोलने की गति',
      speedSlower: 'धीमा (साफ़)',
      speedNormal: 'सामान्य',
      speedFaster: 'तेज़',
      autoReadLabel: 'जवाब अपने आप पढ़कर सुनाएं',
      autoReadDesc: 'चालू होने पर, जब ब्राउज़र समर्थन करे तो सहाया नया जवाब पढ़कर सुनाती है।',
      architectureNoteTitle: 'प्रोटोटाइप तकनीकी जानकारी',
      architectureNoteBody: 'डेटा और जवाब एक अलग सर्विस लेयर से चलते हैं ताकि आगे Python Django बैकएंड आसानी से जोड़ा जा सके।',
    },
  },
  te: {
    brandName: 'సహాయ',
    tagline: 'రోజువారీ పనులకు ప్రశాంతమైన వాయిస్ సహాయకుడు',
    prototypeNotice: 'ప్రోటోటైప్ మోడ్ · డెమో డేటా మీ బ్రౌజర్‌లో మాత్రమే సేవ్ అవుతుంది',
    nav: {
      home: 'హోమ్',
      talk: 'మాట్లాడండి',
      messages: 'సందేశాలు',
      tasks: 'సహాయం',
      settings: 'సెట్టింగ్స్',
    },
    common: {
      backHome: 'హోమ్‌కు వెళ్ళండి',
      talkToSahaaya: 'సహాయతో మాట్లాడండి',
      stopSpeaking: 'మాట్లాడటం ఆపండి',
      readAloud: 'పైకి చదవండి',
      listening: 'వింటున్నాను… నిదానంగా మాట్లాడండి',
      speakNow: 'నొక్కి మాట్లాడండి',
      typeInstead: 'లేదా మీ అభ్యర్థన టైప్ చేయండి',
      send: 'పంపండి',
      confirm: 'అవును, కొనసాగండి',
      cancel: 'రద్దు చేయండి',
      save: 'సేవ్ చేయండి',
      delete: 'తొలగించండి',
      edit: 'మార్చండి',
      close: 'మూసివేయండి',
      loading: 'జాగ్రత్తగా అర్థం చేసుకుంటున్నాను…',
      demoSampleLabel: 'డెమో నమూనా',
      demoModeLabel: 'ప్రోటోటైప్',
      yesProceed: 'అవును, చేయండి',
      noGoBack: 'వద్దు, ఇప్పుడు కాదు',
      stepUnderstand: '1. అర్థం చేసుకోవడం',
      stepExplain: '2. సులభంగా చెప్పడం',
      stepNext: '3. తదుపరి దశ',
      stepPermission: '4. అనుమతి అడగడం',
      stepAct: '5. సహాయం చేయడం',
    },
    voiceStatus: {
      micSupported: 'ఈ బ్రౌజర్‌లో వాయిస్ ఇన్‌పుట్ సిద్ధంగా ఉంది.',
      micUnsupported: 'ఈ బ్రౌజర్‌లో వాయిస్ ఇన్‌పుట్ సపోర్ట్ లేదు. మీరు క్రింద టైప్ చేయవచ్చు.',
      ttsUnsupported: 'ఈ బ్రౌజర్‌లో వాయిస్ అవుట్‌పుట్ సపోర్ట్ లేదు. వివరాలు స్క్రీన్‌పై స్పష్టంగా కనిపిస్తాయి.',
      micPermissionDenied: 'మైక్రోఫోన్ అనుమతి నిలిపివేయబడింది. బ్రౌజర్ సెట్టింగ్స్‌లో అనుమతి ఇవ్వండి లేదా క్రింద టైప్ చేయండి.',
      nothingHeard: 'మాటలు స్పష్టంగా వినిపించలేదు. దయచేసి మళ్ళీ మాట్లాడండి లేదా టైప్ చేయండి.',
      readyToListen: '"సహాయతో మాట్లాడండి" నొక్కి సహజంగా మాట్లాడండి.',
      speakingNow: 'సహాయ మాట్లాడుతోంది…',
    },
    wakeWord: {
      title: 'బటన్లు నొక్కకుండా వాయిస్ మోడ్ ("హే సహాయ")',
      enableButton: '"హే సహాయ" ఆన్ చేయండి',
      disableButton: 'హ్యాండ్స్-ఫ్రీ ఆఫ్ చేయండి',
      standbyStatus: '"హే సహాయ" కోసం వింటున్నాను — మాట్లాడి నన్ను పిలవండి.',
      awakeStatus: 'నేను వింటున్నాను. ఇప్పుడు మీ అభ్యర్థన చెప్పండి…',
      confirmListeningStatus: 'మీ మాట సమాధానం ("అవును" లేదా "వద్దు") కోసం వింటున్నాను…',
      offStatus: 'హ్యాండ్స్-ఫ్రీ మోడ్ ఆఫ్‌లో ఉంది. ఒక్కసారి ఆన్ చేసి బటన్లు నొక్కకుండా అంతా మాటలతోనే చేయండి.',
      greetingPrompt: 'అవును, నేను వింటున్నాను. మీకు ఎలా సహాయం చేయాలి?',
      browserPermissionNote: 'బ్రౌజర్‌లో మైక్రోఫోన్ అనుమతి కోసం ఒక్కసారి నొక్కాలి. ఆ తర్వాత ఎప్పుడైనా "హే సహాయ" అని చెప్పండి—అన్ని సమాధానాలు పైకి చదివి వినిపించబడతాయి.',
      oralConfirmHint: 'కొనసాగించడానికి "అవును" అని, రద్దు చేయడానికి "వద్దు" అని చెప్పండి.',
      cancelledReply: 'సరే, నేను ఆ పనిని రద్దు చేశాను.',
      settingsLabel: 'వేక్ వర్డ్ ("హే సహాయ")',
      settingsDesc: 'బటన్లు నొక్కకుండా "హే సహాయ" అని పిలిచి పూర్తిగా మాటలతో నడిపించడానికి వింటూ ఉండండి.',
    },
    home: {
      greeting: 'నమస్కారం. ఈరోజు సహాయ మీకు ఎలా సహాయం చేయగలదు?',
      subtitle: 'సహాయ మీ అవసరాన్ని అర్థం చేసుకుంటుంది, సులభమైన భాషలో వివరిస్తుంది, సురక్షితమైన తదుపరి దశను సూచిస్తుంది మరియు మీ అనుమతి తర్వాత మాత్రమే పని చేస్తుంది.',
      primaryVoicePrompt: '"YouTube తెరువు" లేదా "అభికి కాల్ చేయి" అని మాట్లాడండి లేదా టైప్ చేయండి.',
      actionsHeading: 'మీరు ఏమి చేయాలనుకుంటున్నారో ఎంచుకోండి',
      action1Title: 'సహాయతో మాట్లాడండి',
      action1Desc: 'మాట్లాడండి లేదా టైప్ చేసి దశలవారీ సహాయం పొందండి.',
      action2Title: 'సందేశాన్ని అర్థం చేసుకోండి',
      action2Desc: 'డెలివరీ, బ్యాంక్ లేదా ఆసుపత్రి సందేశం అర్థం మరియు తదుపరి దశ చూడండి.',
      action3Title: 'వచనాన్ని చదవండి లేదా సులభం చేయండి',
      action3Desc: 'పొడవైన సమాచారాన్ని తేదీలు, మొత్తాలు కోల్పోకుండా సులభంగా చదవండి.',
      action4Title: 'పనిలో సహాయం పొందండి',
      action4Desc: 'రోజువారీ ప్రశ్నలు అడిగి సులభమైన నంబర్ల దశలను పొందండి.',
      action5Title: 'కాంటాక్ట్‌కు కాల్ చేయండి',
      action5Desc: 'నంబర్ సేవ్ చేసి, మీ అనుమతి తర్వాత ఫోన్ డయలర్ తెరవండి.',
      action6Title: 'వెబ్‌సైట్ తెరవండి',
      action6Desc: 'మీరు సరే అన్న తర్వాత YouTube లేదా Google Maps తెరవండి.',
      action7Title: 'రిమైండర్లు సృష్టించండి',
      action7Desc: 'తేదీ మరియు సమయంతో గుర్తుంచుకోవాల్సిన పనులను సేవ్ చేయండి.',
      action8Title: 'భాష & సౌలభ్య సెట్టింగ్స్',
      action8Desc: 'English, हिन्दी లేదా తెలుగు, పెద్ద అక్షరాలు మరియు హై కాంట్రాస్ట్ మార్చండి.',
    },
    talk: {
      title: 'సహాయతో మాట్లాడండి',
      subtitle: 'సహజంగా మాట్లాడండి లేదా టైప్ చేయండి. ఏ పని చేసే ముందైనా సహాయ మిమ్మల్ని అడుగుతుంది.',
      inputPlaceholder: 'టైప్ చేయండి, ఉదా: "సాయంత్రం 6 గంటలకు అభికి కాల్ చేయమని గుర్తు చేయి"',
      trySaying: 'వీటిని నొక్కి లేదా మాట్లాడి ప్రయత్నించండి',
      transcriptTitle: 'మీ సంభాషణ',
      youSaid: 'మీరు అన్నది',
      sahaayaResponse: 'సహాయ',
      emptyTranscript: 'ప్రారంభించడానికి మైక్ బటన్ నొక్కండి లేదా క్రింది ఉదాహరణ ఎంచుకోండి.',
      clarificationLabel: 'నిర్ధారించుకోవడానికి ఒక చిన్న ప్రశ్న:',
      clarificationPlaceholder: 'మీ సమాధానం టైప్ చేయండి లేదా మాట్లాడండి…',
      openWebsiteBtn: 'అవును, కొత్త ట్యాబ్‌లో వెబ్‌సైట్ తెరవండి',
      openDialerBtn: 'అవును, ఫోన్ డయలర్ తెరవండి',
      addContactBtn: 'నంబర్ జోడించడానికి కాంటాక్ట్స్‌కు వెళ్ళండి',
      saveReminderBtn: 'అవును, ఈ రిమైండర్ సేవ్ చేయండి',
      multipleContactsPrompt: 'ఒకటి కంటే ఎక్కువ కాంటాక్ట్స్ కనిపించాయి. మీరు ఎవరికి కాల్ చేయాలనుకుంటున్నారు?',
    },
    messages: {
      title: 'సందేశం లేదా నోటిఫికేషన్ అర్థం చేసుకోండి',
      subtitle: 'డెమో సందేశాన్ని ఎంచుకోండి లేదా మీకు వచ్చిన సందేశాన్ని పేస్ట్ చేయండి.',
      honestLimitBanner: 'గమనిక: క్రింది నమూనా సందేశాలు డెమో ఉదాహరణలు మాత్రమే. ఈ వెబ్‌సైట్ మీ ఫోన్‌లోని ఇతర యాప్‌ల సందేశాలను చదవలేదు.',
      sampleListTitle: 'డెమో నమూనా సందేశాలు',
      pasteTabLabel: 'మీ సందేశం పేస్ట్ చేయండి',
      samplesTabLabel: 'డెమో నమూనాలు చూడండి',
      pastePlaceholder: 'SMS, క్లినిక్ నోట్ లేదా డెలివరీ సందేశాన్ని ఇక్కడ పేస్ట్ చేయండి…',
      analyzeButton: 'ఈ సందేశాన్ని అర్థం చేసుకోండి',
      originalLabel: 'అసలు సందేశం',
      simpleExplanationLabel: 'సులభమైన వివరణ',
      suggestedNextStepLabel: 'సూచించిన తదుపరి దశ',
      permissionBoxTitle: 'ముందుకు వెళ్ళే ముందు మీ అనుమతి',
      approveAction: 'అవును, సూచించిన దశతో ముందుకు వెళ్ళండి',
      actionCompletedNote: 'మీ అనుమతితో ఈ దశ సురక్షితంగా సిద్ధం చేయబడింది.',
    },
    simplify: {
      title: 'వచనాన్ని చదవండి లేదా సులభం చేయండి',
      subtitle: 'లేఖ, బిల్లు లేదా సూచనను పేస్ట్ చేయండి. తేదీలు, సమయం, పేర్లు, మొత్తాలు మరియు హెచ్చరికలు సురక్షితంగా ఉంటాయి.',
      inputLabel: 'సులభం చేయాలనుకుంటున్న లేదా వినాలనుకుంటున్న వచనం',
      placeholder: 'పొడవైన నోటీసు, బిల్లు లేదా సూచనను ఇక్కడ పేస్ట్ చేయండి…',
      simplifyButton: 'వచనాన్ని సులభం చేయండి',
      sampleTextButton: 'నమూనా నోటీసు లోడ్ చేయండి',
      clearButton: 'క్లియర్ చేయండి',
      simplifiedTitle: 'సులభమైన భాషలో సారాంశం',
      preservedDetailsTitle: 'భద్రంగా ఉంచిన ముఖ్య వివరాలు',
      emptyState: 'పైభాగంలో వచనం పేస్ట్ చేసి "వచనాన్ని సులభం చేయండి" లేదా "పైకి చదవండి" ఎంచుకోండి.',
    },
    tasks: {
      title: 'పనిలో సహాయం పొందండి',
      subtitle: 'రోజువారీ ప్రశ్నలు అడగండి. సహాయ స్పష్టమైన నంబర్ల దశలలో వివరిస్తుంది.',
      demoNote: 'ఆఫ్‌లైన్ ప్రోటోటైప్: సమాధానాలు అంతర్నిర్మిత డెమో మార్గదర్శకాలను ఉపయోగిస్తాయి. లైవ్ AI ఇంకా కనెక్ట్ కాలేదు.',
      inputPlaceholder: 'ప్రశ్న అడగండి, ఉదా: "ఫోన్ మోసాల నుండి ఎలా సురక్షితంగా ఉండాలి?"',
      askButton: 'దశలు చూడండి',
      starterLabel: 'సాధారణ ప్రశ్నలు',
      stepsHeading: 'దశలవారీ మార్గదర్శకం',
      followUpHint: 'ఏ దశనైనా స్పష్టంగా తెలుసుకోవడానికి క్రింద తదుపరి ప్రశ్న అడగవచ్చు.',
      emptyState: 'పై నుండి ఒక ప్రశ్న ఎంచుకోండి లేదా మీ ప్రశ్న టైప్ చేయండి.',
    },
    contacts: {
      title: 'కాంటాక్ట్స్ & కాలింగ్',
      subtitle: 'కాంటాక్ట్‌లను మీరే జోడించండి. ఫోన్ డయలర్ తెరిచే ముందు సహాయ ఎల్లప్పుడూ నంబర్ చూపి అనుమతి అడుగుతుంది.',
      addFormTitle: 'కొత్త కాంటాక్ట్ జోడించండి',
      nameLabel: 'వ్యక్తి లేదా స్థలం పేరు',
      namePlaceholder: 'ఉదా: అభి',
      phoneLabel: 'ఫోన్ నంబర్',
      phonePlaceholder: 'ఉదా: +91 98765 43210',
      relationLabel: 'గమనిక (ఐచ్ఛికం)',
      relationPlaceholder: 'ఉదా: కుమార్తె, క్లినిక్, పొరుగువారు',
      addButton: 'కాంటాక్ట్ సేవ్ చేయండి',
      savedListTitle: 'సేవ్ చేసిన కాంటాక్ట్స్',
      emptyState: 'ఇంకా కాంటాక్ట్స్ సేవ్ చేయలేదు. పై నుండి ఒక కాంటాక్ట్ జోడించండి (ఉదాహరణకు మీ టెస్ట్ నంబర్‌తో "అభి" అని జోడించి "అభికి కాల్ చేయి" అని ప్రయత్నించండి).',
      callButton: 'కాల్ సిద్ధం చేయండి',
      confirmCallTitle: 'ఫోన్ కాల్ నిర్ధారించండి',
      confirmCallBody: 'ఈ నంబర్‌కు కాల్ చేయడానికి ఫోన్ డయలర్ తెరవాలా:',
      openPhoneDialer: 'అవును, ఫోన్ డయలర్ తెరవండి',
      honestCallNote: 'సహాయ మీ ఫోన్ డయలర్‌ను మాత్రమే తెరుస్తుంది. ఇది రహస్యంగా కాల్ చేయదు మరియు కాల్ కలిసినట్లు చెప్పదు.',
      confirmDeleteContact: 'మీరు ఖచ్చితంగా ఈ కాంటాక్ట్‌ను తొలగించాలనుకుంటున్నారా?',
      validationError: 'దయచేసి పేరు మరియు సరైన ఫోన్ నంబర్ రెండూ నమోదు చేయండి.',
    },
    websites: {
      title: 'వెబ్‌సైట్ తెరవండి',
      subtitle: 'మీ నమ్మకమైన వెబ్‌సైట్ షార్ట్‌కట్‌లను నిర్వహించండి. లింక్ తెరిచే ముందు సహాయ ఎల్లప్పుడూ అనుమతి అడుగుతుంది.',
      honestAppNote: 'సహాయ బ్రౌజర్‌లో వెబ్‌సైట్‌లను తెరవగలదు. మీ ఫోన్‌లో ఇన్‌స్టాల్ చేసిన అన్ని యాప్‌లను తెరవలేదు లేదా నియంత్రించలేదు.',
      shortcutsTitle: 'మీ వెబ్‌సైట్ షార్ట్‌కట్‌లు',
      addFormTitle: 'కొత్త వెబ్‌సైట్ షార్ట్‌కట్ జోడించండి',
      siteNameLabel: 'వెబ్‌సైట్ పేరు',
      siteNamePlaceholder: 'ఉదా: Wikipedia',
      siteUrlLabel: 'వెబ్‌సైట్ చిరునామా (URL)',
      siteUrlPlaceholder: 'ఉదా: https://www.wikipedia.org',
      addShortcutButton: 'షార్ట్‌కట్ జోడించండి',
      openSiteButton: 'తెరవండి',
      confirmOpenTitle: 'వెబ్‌సైట్ తెరవడాన్ని నిర్ధారించండి',
      confirmOpenBody: 'సహాయ ఈ వెబ్‌సైట్‌ను కొత్త బ్రౌజర్ ట్యాబ్‌లో తెరవాలా?',
      proceedToWebsite: 'అవును, వెబ్‌సైట్ తెరవండి',
      validationError: 'దయచేసి వెబ్‌సైట్ పేరు మరియు సరైన వెబ్ చిరునామా ఇవ్వండి.',
    },
    reminders: {
      title: 'రిమైండర్లు సృష్టించండి & నిర్వహించండి',
      subtitle: 'కాల్స్, మందులు మరియు అపాయింట్‌మెంట్‌లను గుర్తుంచుకోండి.',
      prototypeStorageNote: 'ప్రోటోటైప్ గమనిక: రిమైండర్లు ఈ బ్రౌజర్‌లో మాత్రమే సేవ్ అవుతాయి. వెబ్‌సైట్ మూసివేసిన తర్వాత అలారం మోగుతుందని హామీ లేదు.',
      addFormTitle: 'కొత్త రిమైండర్ జోడించండి',
      titleLabel: 'ఏమి గుర్తుంచుకోవాలి?',
      titlePlaceholder: 'ఉదా: సాయంత్రం 6 గంటలకు అభికి కాల్ చేయండి',
      dateTimeLabel: 'తేదీ మరియు సమయం',
      addButton: 'రిమైండర్ సేవ్ చేయండి',
      upcomingTitle: 'రాబోయే రిమైండర్లు',
      completedTitle: 'పూర్తయినవి',
      emptyUpcoming: 'రాబోయే రిమైండర్లు లేవు. పైన జోడించండి లేదా "సాయంత్రం 6 గంటలకు అభికి కాల్ చేయమని గుర్తు చేయి" అని చెప్పండి.',
      markDone: 'పూర్తయింది',
      markUndone: 'వెనక్కి తీసుకురండి',
      confirmDeleteTitle: 'రిమైండర్ తొలగింపు నిర్ధారణ',
      confirmDeleteBody: 'మీరు ఖచ్చితంగా ఈ రిమైండర్‌ను తొలగించాలనుకుంటున్నారా?',
      validationError: 'దయచేసి రిమైండర్ పేరు మరియు తేదీ సమయాన్ని నమోదు చేయండి.',
    },
    settings: {
      title: 'భాష & సౌలభ్య సెట్టింగ్స్',
      subtitle: 'చదవడానికి, వినడానికి మరియు ఉపయోగించడానికి సులభంగా ఉండేలా సహాయను మార్చుకోండి.',
      languageTitle: 'భాష ఎంచుకోండి',
      languageHelp: 'బటన్లు, వివరణలు, వాయిస్ వినడం మరియు మాట్లాడే భాష మారుతాయి.',
      futureLanguagesNote: 'భవిష్యత్తులో మరిన్ని ప్రాంతీయ భాషలను సులభంగా జోడించవచ్చు.',
      textSizeTitle: 'అక్షరాల పరిమాణం',
      textSizeStandard: 'సాధారణం',
      textSizeLarge: 'పెద్దది',
      textSizeXLarge: 'చాలా పెద్దది',
      contrastTitle: 'థీమ్ మోడ్',
      contrastStandard: 'లైట్ మోడ్',
      contrastHigh: 'డార్క్ స్పాట్‌లైట్',
      voiceTitle: 'వాయిస్ & చదవడం',
      voiceSpeedLabel: 'మాట్లాడే వేగం',
      speedSlower: 'నెమ్మదిగా (స్పష్టంగా)',
      speedNormal: 'సాధారణం',
      speedFaster: 'వేగంగా',
      autoReadLabel: 'సమాధానాలను స్వయంచాలకంగా చదవండి',
      autoReadDesc: 'ఆన్‌లో ఉంటే, బ్రౌజర్ సపోర్ట్ చేసినప్పుడు సహాయ కొత్త సమాధానాలను పైకి చదువుతుంది.',
      architectureNoteTitle: 'ప్రోటోటైప్ నిర్మాణ గమనిక',
      architectureNoteBody: 'భవిష్యత్తులో Python Django బ్యాకెండ్‌ను సులభంగా కనెక్ట్ చేయడానికి వీలుగా డేటా మరియు సేవలు వేరుగా రూపొందించబడ్డాయి.',
    },
  },
};
