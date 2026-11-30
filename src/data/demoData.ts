import type {
  DemoNotification,
  LanguageCode,
  Reminder,
  TaskStep,
  WebsiteShortcut,
} from '../types/sahaaya';

export const INITIAL_WEBSITE_SHORTCUTS: WebsiteShortcut[] = [
  {
    id: 'shortcut-youtube',
    name: 'YouTube',
    url: 'https://www.youtube.com',
    description: 'Watch videos, music, news, and helpful guides',
    isDefault: true,
  },
  {
    id: 'shortcut-maps',
    name: 'Google Maps',
    url: 'https://maps.google.com',
    description: 'Find places, clinics, bus stops, and directions',
    isDefault: true,
  },
];

export const INITIAL_DEMO_REMINDERS: Reminder[] = [
  {
    id: 'demo-rem-1',
    title: 'Take morning blood pressure tablet after breakfast',
    dateTime: '2026-12-01T08:30',
    completed: false,
    isDemoSample: true,
    createdAt: '2026-11-30T08:00:00Z',
  },
  {
    id: 'demo-rem-2',
    title: 'Check parcel delivery status with courier',
    dateTime: '2026-12-01T14:00',
    completed: false,
    isDemoSample: true,
    createdAt: '2026-11-30T08:05:00Z',
  },
];

export const DEMO_NOTIFICATIONS: DemoNotification[] = [
  {
    id: 'notif-delivery',
    category: 'delivery',
    sender: 'SafePost Parcel Service',
    receivedLabel: 'Demo Sample · Today, 10:15 AM',
    originalText: {
      en: 'SafePost Alert: Shipment #SP-48219 containing your Pharmacy Order is out for delivery today between 2:00 PM and 5:00 PM. Ensure recipient availability or view live tracking at https://www.google.com/search?q=parcel+tracking+status.',
      hi: 'SafePost सूचना: आपका फ़ार्मेसी ऑर्डर #SP-48219 आज दोपहर 2:00 से शाम 5:00 बजे के बीच डिलीवरी के लिए निकला है। कृपया घर पर रहें या ट्रैकिंग देखें: https://www.google.com/search?q=parcel+tracking+status',
      te: 'SafePost సమాచారం: మీ ఫార్మసీ ఆర్డర్ #SP-48219 ఈరోజు మధ్యాహ్నం 2:00 నుండి సాయంత్రం 5:00 గంటల మధ్య డెలివరీకి బయలుదేరింది. దయచేసి ఇంట్లో ఉండండి లేదా ట్రాకింగ్ చూడండి: https://www.google.com/search?q=parcel+tracking+status',
    },
    simpleExplanation: {
      en: 'Your medicine parcel (#SP-48219) is coming today between 2:00 PM and 5:00 PM. Someone should be at home to receive it.',
      hi: 'आपकी दवाई का पार्सल (#SP-48219) आज दोपहर 2:00 बजे से शाम 5:00 बजे के बीच आने वाला है। घर पर किसी का रहना ज़रूरी है।',
      te: 'మీ మందుల పార్శిల్ (#SP-48219) ఈరోజు మధ్యాహ్నం 2:00 నుండి సాయంత్రం 5:00 గంటల మధ్య వస్తుంది. ఇంట్లో ఎవరైనా అందుబాటులో ఉండాలి.',
    },
    suggestedNextStep: {
      en: 'Open the parcel tracking page in your browser to check the latest update, or stay near the door around 2:00 PM.',
      hi: 'ताज़ा जानकारी देखने के लिए ब्राउज़र में ट्रैकिंग पेज खोलें, और दोपहर 2:00 बजे के आसपास तैयार रहें।',
      te: 'తాజా వివరాలు చూడటానికి బ్రౌజర్‌లో ట్రాకింగ్ పేజీని తెరవండి, మధ్యాహ్నం 2:00 గంటల సమయంలో సిద్ధంగా ఉండండి.',
    },
    actionType: 'open_url',
    actionLabel: {
      en: 'Open Tracking Page',
      hi: 'ट्रैकिंग पेज खोलें',
      te: 'ట్రాకింగ్ పేజీ తెరవండి',
    },
    actionUrl: 'https://www.google.com/search?q=parcel+tracking+status',
  },
  {
    id: 'notif-clinic',
    category: 'appointment',
    sender: 'City Eye & Health Clinic',
    receivedLabel: 'Demo Sample · Today, 9:00 AM',
    originalText: {
      en: 'REMINDER: Dr. Meera Nair appointment scheduled for tomorrow, 1 December at 11:00 AM at City Eye & Health Clinic, Room 4. Please bring your previous eye drops and arrive 15 minutes early.',
      hi: 'अनुस्मारक: डॉ. मीरा नायर के साथ आपकी जांच कल 1 दिसंबर को सुबह 11:00 बजे सिटी आई एंड हेल्थ क्लिनिक, कमरा 4 में तय है। कृपया पुरानी आई ड्रॉप साथ लाएं और 15 मिनट पहले पहुंचें।',
      te: 'గుర్తుచేయుట: డాక్టర్ మీరా నాయర్ గారితో మీ పరీక్ష రేపు డిసెంబర్ 1న ఉదయం 11:00 గంటలకు సిటీ ఐ & హెల్త్ క్లినిక్, రూమ్ 4లో ఉంది. పాత ఐ డ్రాప్స్ తీసుకొని 15 నిమిషాలు ముందుగా రండి.',
    },
    simpleExplanation: {
      en: 'You have an appointment with Dr. Meera Nair tomorrow (1 December) at 11:00 AM in Room 4. Plan to reach by 10:45 AM and bring your old eye drops.',
      hi: 'कल 1 दिसंबर को सुबह 11:00 बजे डॉ. मीरा नायर से मिलना है (कमरा 4)। कृपया 10:45 बजे पहुंचें और पुरानी आई ड्रॉप साथ ले जाएं।',
      te: 'రేపు డిసెంబర్ 1న ఉదయం 11:00 గంటలకు డాక్టర్ మీరా నాయర్‌తో మీకు అపాయింట్‌మెంట్ ఉంది (రూమ్ 4). ఉదయం 10:45 కల్లా చేరుకోండి, పాత ఐ డ్రాప్స్ తీసుకెళ్ళండి.',
    },
    suggestedNextStep: {
      en: 'Save a reminder for tomorrow morning at 10:00 AM so you have plenty of time to get ready.',
      hi: 'कल सुबह 10:00 बजे का रिमाइंडर सहेज लें ताकि आप आराम से तैयार हो सकें।',
      te: 'రేపు ఉదయం 10:00 గంటలకు రిమైండర్ సేవ్ చేసుకోండి, అప్పుడు మీరు ప్రశాంతంగా సిద్ధం కావచ్చు.',
    },
    actionType: 'create_reminder',
    actionLabel: {
      en: 'Create Reminder for Tomorrow 10:00 AM',
      hi: 'कल सुबह 10:00 बजे का रिमाइंडर जोड़ें',
      te: 'రేపు ఉదయం 10:00 గంటలకు రిమైండర్ సేవ్ చేయండి',
    },
    actionReminderTitle: {
      en: 'Doctor visit with Dr. Meera Nair (bring eye drops)',
      hi: 'डॉ. मीरा नायर के क्लिनिक जाना है (आई ड्रॉप साथ रखें)',
      te: 'డాక్టర్ మీరా నాయర్ క్లినిక్ అపాయింట్‌మెంట్ (ఐ డ్రాప్స్ తీసుకెళ్ళండి)',
    },
    actionReminderTime: '2026-12-01T10:00',
  },
  {
    id: 'notif-bill',
    category: 'bill',
    sender: 'Metro Electricity Board',
    receivedLabel: 'Demo Sample · Yesterday',
    originalText: {
      en: 'Notice: Electricity bill for Consumer #88412 is ₹1,420. Due date: 05 Dec 2026. WARNING: Late payment after 05 Dec incurs a ₹100 surcharge. Do not share OTP or bank PIN with anyone claiming to be from the board.',
      hi: 'सूचना: उपभोक्ता #88412 का बिजली बिल ₹1,420 है। अंतिम तिथि: 05 दिसंबर 2026। चेतावनी: 05 दिसंबर के बाद ₹100 अतिरिक्त शुल्क लगेगा। किसी को भी OTP या बैंक पिन न बताएं।',
      te: 'నోటీసు: వినియోగదారు #88412 కరెంటు బిల్లు ₹1,420. చివరి తేదీ: 05 డిసెంబర్ 2026. హెచ్చరిక: 05 డిసెంబర్ తర్వాత ₹100 ఆలస్య రుసుము పడుతుంది. ఎవరితోనూ OTP లేదా బ్యాంక్ PIN పంచుకోవద్దు.',
    },
    simpleExplanation: {
      en: 'Your electricity bill is ₹1,420 and must be paid by 5 December 2026 to avoid an extra ₹100 fee. Warning: Never share your OTP or PIN with callers.',
      hi: 'आपका बिजली बिल ₹1,420 है। ₹100 जुर्माने से बचने के लिए 5 दिसंबर 2026 तक भुगतान करें। चेतावनी: किसी कॉल करने वाले को OTP या पिन न दें।',
      te: 'మీ కరెంటు బిల్లు ₹1,420. అదనపు ₹100 రుసుము రాకుండా డిసెంబర్ 5, 2026 లోపు చెల్లించాలి. హెచ్చరిక: ఫోన్ చేసిన వారికి OTP లేదా PIN చెప్పవద్దు.',
    },
    suggestedNextStep: {
      en: 'Save a reminder to pay the ₹1,420 electricity bill before 5 December.',
      hi: '5 दिसंबर से पहले ₹1,420 बिजली बिल भरने का रिमाइंडर सहेज लें।',
      te: 'డిసెంబర్ 5 లోపు ₹1,420 కరెంటు బిల్లు కట్టడానికి రిమైండర్ సేవ్ చేయండి.',
    },
    actionType: 'create_reminder',
    actionLabel: {
      en: 'Remind Me About Electricity Bill',
      hi: 'बिजली बिल का रिमाइंडर जोड़ें',
      te: 'కరెంటు బిల్లు రిమైండర్ సేవ్ చేయండి',
    },
    actionReminderTitle: {
      en: 'Pay electricity bill ₹1,420 before 5 Dec',
      hi: '5 दिसंबर से पहले ₹1,420 बिजली बिल भरना है',
      te: 'డిసెంబర్ 5 లోపు ₹1,420 కరెంటు బిల్లు కట్టాలి',
    },
    actionReminderTime: '2026-12-03T10:30',
  },
  {
    id: 'notif-family',
    category: 'family',
    sender: 'Abi (Demo Message)',
    receivedLabel: 'Demo Sample · Today, 11:40 AM',
    originalText: {
      en: 'Hi! Just checking in—are you free if I call or visit around 6:00 PM today? Call me when you get a moment.',
      hi: 'नमस्ते! बस पूछ रही थी—क्या आप आज शाम 6:00 बजे बात करने या मिलने के लिए फ्री हैं? समय मिले तो मुझे कॉल करना।',
      te: 'హలో! ఈరోజు సాయంత్రం 6:00 గంటలకు ఫోన్ చేయడానికి లేదా కలవడానికి మీరు ఖాళీగా ఉన్నారా? వీలున్నప్పుడు నాకు కాల్ చేయండి.',
    },
    simpleExplanation: {
      en: 'Abi is asking if you are free around 6:00 PM today and would like you to call back when you have time.',
      hi: 'अभि पूछ रही हैं कि क्या आप आज शाम 6:00 बजे खाली हैं, और समय मिलने पर उन्हें कॉल करने के लिए कह रही हैं।',
      te: 'ఈరోజు సాయంత్రం 6:00 గంటలకు మీరు ఖాళీగా ఉన్నారా అని అభి అడుగుతున్నారు, వీలున్నప్పుడు కాల్ చేయమన్నారు.',
    },
    suggestedNextStep: {
      en: 'Check your Contacts to prepare a call to Abi, or set a reminder for 6:00 PM.',
      hi: 'अभि को कॉल तैयार करने के लिए अपने संपर्क देखें, या शाम 6:00 बजे का रिमाइंडर लगाएं।',
      te: 'అభికి కాల్ సిద్ధం చేయడానికి మీ కాంటాక్ట్స్ చూడండి, లేదా సాయంత్రం 6:00 గంటలకు రిమైండర్ పెట్టండి.',
    },
    actionType: 'prepare_call',
    actionLabel: {
      en: 'Prepare Call to Abi',
      hi: 'अभि को कॉल तैयार करें',
      te: 'అభికి కాల్ సిద్ధం చేయండి',
    },
    actionContactQuery: 'Abi',
  },
];

export const SAMPLE_COMPLEX_TEXT: Record<LanguageCode, string> = {
  en: 'IMPORTANT BANK & CLINIC NOTICE: Please note that Dr. Ramesh Kulkarni’s morning clinic on 3 December 2026 at 9:30 AM has shifted to Ground Floor, Room 12. Registration fee is ₹350 (cash or UPI). WARNING: Do not pay any deposit in advance over phone calls or share your 6-digit OTP with unknown callers. For verification call +91 80 2233 4455.',
  hi: 'ज़रूरी सूचना: कृपया ध्यान दें कि डॉ. रमेश कुलकर्णी का 3 दिसंबर 2026 को सुबह 9:30 बजे का क्लिनिक अब ग्राउंड फ्लोर, कमरा 12 में होगा। पंजीकरण शुल्क ₹350 है (नकद या UPI)। चेतावनी: फ़ोन पर किसी अनजान व्यक्ति को पहले से पैसे न भेजें और अपना 6 अंकों का OTP किसी को न बताएं। जानकारी के लिए +91 80 2233 4455 पर कॉल करें।',
  te: 'ముఖ్య గమనిక: డిసెంబర్ 3, 2026 ఉదయం 9:30 గంటలకు డాక్టర్ రమేష్ కులకర్ణి గారి క్లినిక్ గ్రౌండ్ ఫ్లోర్, రూమ్ 12కు మార్చబడింది. రిజిస్ట్రేషన్ ఫీజు ₹350 (నగదు లేదా UPI). హెచ్చరిక: ఫోన్ కాల్స్‌లో ఎవరికీ ముందుగా డబ్బు పంపవద్దు మరియు మీ 6-అంకెల OTP చెప్పవద్దు. వివరాలకు +91 80 2233 4455 కు కాల్ చేయండి.',
};

export interface DemoTaskGuide {
  id: string;
  keywords: string[];
  question: Record<LanguageCode, string>;
  title: Record<LanguageCode, string>;
  summary: Record<LanguageCode, string>;
  steps: Record<LanguageCode, TaskStep[]>;
  safetyNote: Record<LanguageCode, string>;
}

export const DEMO_TASK_GUIDES: DemoTaskGuide[] = [
  {
    id: 'task-scam-safety',
    keywords: ['scam', 'fraud', 'otp', 'bank', 'fake', 'धोखा', 'ठगी', 'మోసం', 'ఓటీపీ'],
    question: {
      en: 'How do I stay safe from phone and message scams?',
      hi: 'फ़ोन और संदेश धोखाधड़ी से कैसे सुरक्षित रहें?',
      te: 'ఫోన్ మరియు మెసేజ్ మోసాల నుండి ఎలా సురక్షితంగా ఉండాలి?',
    },
    title: {
      en: 'Staying Safe from Phone & Message Scams',
      hi: 'फ़ोन और संदेश धोखाधड़ी से सुरक्षा',
      te: 'ఫోన్ & మెసేజ్ మోసాల నుండి రక్షణ',
    },
    summary: {
      en: 'Scammers often rush you or ask for secret codes. Taking a slow pause keeps you safe.',
      hi: 'धोखेबाज़ अक्सर जल्दबाज़ी करते हैं या गुप्त कोड मांगते हैं। थोड़ा रुककर जांचना आपको सुरक्षित रखता है।',
      te: 'మోసగాళ్ళు తరచుగా తొందరపెడతారు లేదా రహస్య కోడ్‌లు అడుగుతారు. కొంచెం ఆగి ఆలోచించడం మిమ్మల్ని కాపాడుతుంది.',
    },
    steps: {
      en: [
        { stepNumber: 1, instruction: 'Never share your OTP, ATM PIN, or password with anyone on a phone call—even if they say they are from a bank or electricity office.' },
        { stepNumber: 2, instruction: 'Do not tap unfamiliar links promising prizes, refunds, or urgent account blocks.' },
        { stepNumber: 3, instruction: 'If someone sounds urgent or scary, hang up calmly and call a trusted family member or your bank’s official printed number.' },
        { stepNumber: 4, instruction: 'You can paste any confusing message into Sahaaya’s "Understand a message" screen first to check it calmly.' },
      ],
      hi: [
        { stepNumber: 1, instruction: 'फ़ोन पर किसी को भी अपना OTP, ATM पिन या पासवर्ड न बताएं—भले ही वे खुद को बैंक या बिजली विभाग से बताएं।' },
        { stepNumber: 2, instruction: 'इनाम, रिफंड या खाता बंद होने की धमकी वाले अनजान लिंक पर न दबाएं।' },
        { stepNumber: 3, instruction: 'अगर कोई डराए या जल्दबाज़ी करे, तो शांति से फ़ोन काट दें और परिवार के किसी भरोसेमंद सदस्य से पूछें।' },
        { stepNumber: 4, instruction: 'किसी भी संदिग्ध संदेश को पहले सहाया के "संदेश समझें" में डालकर सरल अर्थ देख लें।' },
      ],
      te: [
        { stepNumber: 1, instruction: 'ఫోన్‌లో ఎవరితోనూ మీ OTP, ATM PIN లేదా పాస్‌వర్డ్ చెప్పకండి—వారు బ్యాంకు నుండి మాట్లాడుతున్నామని చెప్పినా సరే.' },
        { stepNumber: 2, instruction: 'బహుమతులు, రిఫండ్‌లు లేదా ఖాతా బ్లాక్ అవుతుందని భయపెట్టే తెలియని లింక్‌లను నొక్కకండి.' },
        { stepNumber: 3, instruction: 'ఎవరైనా తొందరపెడితే ప్రశాంతంగా ఫోన్ కట్ చేసి, కుటుంబ సభ్యులను లేదా బ్యాంక్ అసలు నంబర్‌ను సంప్రదించండి.' },
        { stepNumber: 4, instruction: 'ఏదైనా అనుమానాస్పద సందేశాన్ని ముందుగా సహాయలోని "సందేశాన్ని అర్థం చేసుకోండి"లో చూసి నిర్ధారించుకోండి.' },
      ],
    },
    safetyNote: {
      en: 'Real banks and government offices never ask for your PIN or OTP over a phone call.',
      hi: 'असली बैंक या सरकारी दफ्तर कभी फ़ोन पर आपका पिन या OTP नहीं मांगते।',
      te: 'నిజమైన బ్యాంకులు లేదా ప్రభుత్వ కార్యాలయాలు ఎప్పుడూ ఫోన్‌లో PIN లేదా OTP అడగవు.',
    },
  },
  {
    id: 'task-doctor-visit',
    keywords: ['doctor', 'clinic', 'hospital', 'appointment', 'checkup', 'डॉक्टर', 'अस्पताल', 'డాక్టర్', 'ఆసుపత్రి'],
    question: {
      en: 'How should I prepare for a doctor appointment?',
      hi: 'डॉक्टर के पास जाने की तैयारी कैसे करूं?',
      te: 'డాక్టర్ అపాయింట్‌మెంట్ కోసం ఎలా సిద్ధం కావాలి?',
    },
    title: {
      en: 'Preparing for a Doctor Visit',
      hi: 'डॉक्टर से मिलने की तैयारी',
      te: 'డాక్టర్ పరీక్షకు సిద్ధమయ్యే విధానం',
    },
    summary: {
      en: 'Bringing your medicines and writing down 2 or 3 questions makes the visit much easier.',
      hi: 'अपनी दवाइयाँ साथ ले जाना और 2-3 मुख्य सवाल लिखकर रखना मुलाकात को आसान बनाता है।',
      te: 'మీ మందులు తీసుకెళ్ళడం మరియు 2-3 ముఖ్య ప్రశ్నలు రాసుకోవడం పరీక్షను సులభతరం చేస్తుంది.',
    },
    steps: {
      en: [
        { stepNumber: 1, instruction: 'Keep your current medicine strips, eye drops, and previous prescription paper in one small bag.' },
        { stepNumber: 2, instruction: 'Note down any new pain, dizziness, or changes you felt this week.' },
        { stepNumber: 3, instruction: 'Plan to arrive 15 minutes before your appointment time so you do not have to hurry.' },
        { stepNumber: 4, instruction: 'Set a reminder in Sahaaya for the morning of your visit and save the clinic number in Contacts.' },
      ],
      hi: [
        { stepNumber: 1, instruction: 'अपनी वर्तमान दवाइयों के पत्ते, आई ड्रॉप और पुराना पर्चा एक छोटे बैग में रख लें।' },
        { stepNumber: 2, instruction: 'इस सप्ताह कोई नया दर्द, चक्कर या परेशानी हुई हो तो उसे लिख लें।' },
        { stepNumber: 3, instruction: 'तय समय से 15 मिनट पहले पहुंचने की योजना बनाएं ताकि भागदौड़ न हो।' },
        { stepNumber: 4, instruction: 'सहाया में सुबह का रिमाइंडर लगाएं और क्लिनिक का नंबर संपर्क में सहेज लें।' },
      ],
      te: [
        { stepNumber: 1, instruction: 'మీరు ప్రస్తుతం వాడుతున్న మందులు, ఐ డ్రాప్స్ మరియు పాత ప్రిస్క్రిప్షన్‌ను ఒక చిన్న బ్యాగ్‌లో పెట్టుకోండి.' },
        { stepNumber: 2, instruction: 'ఈ వారంలో ఏదైనా కొత్త నొప్పి, తలతిరగడం లేదా మార్పు అనిపిస్తే రాసి ఉంచండి.' },
        { stepNumber: 3, instruction: 'హడావిడి లేకుండా అపాయింట్‌మెంట్ సమయానికి 15 నిమిషాలు ముందుగా చేరుకోండి.' },
        { stepNumber: 4, instruction: 'సహాయలో ఉదయానికి రిమైండర్ సేవ్ చేసి, క్లినిక్ నంబర్‌ను కాంటాక్ట్స్‌లో చేర్చండి.' },
      ],
    },
    safetyNote: {
      en: 'Always ask the doctor or pharmacist to write down medicine timings clearly (morning, afternoon, night).',
      hi: 'डॉक्टर या फार्मासिस्ट से दवा लेने का समय (सुबह, दोपहर, रात) साफ़ लिखने को ज़रूर कहें।',
      te: 'మందులు వేసుకునే సమయం (ఉదయం, మధ్యాహ్నం, రాత్రి) స్పష్టంగా రాయమని డాక్టర్‌ను అడగండి.',
    },
  },
  {
    id: 'task-youtube-help',
    keywords: ['youtube', 'video', 'music', 'bhajan', 'news', 'वीडियो', 'यूट्यूब', 'యూట్యూబ్', 'వీడియో'],
    question: {
      en: 'How can I listen to music, news, or videos using Sahaaya?',
      hi: 'मैं सहाया से वीडियो, भजन या खबरें कैसे देख सकता हूँ?',
      te: 'సహాయతో పాటలు, వార్తలు లేదా వీడియోలు ఎలా చూడాలి?',
    },
    title: {
      en: 'Opening Videos and Music Safely',
      hi: 'सुरक्षित रूप से वीडियो और संगीत खोलना',
      te: 'వీడియోలు మరియు పాటలు సురక్షితంగా తెరవడం',
    },
    summary: {
      en: 'You can ask Sahaaya to open YouTube, confirm when asked, and then search or listen.',
      hi: 'आप सहाया से YouTube खोलने को कह सकते हैं, अनुमति दे सकते हैं, और फिर सुन या देख सकते हैं।',
      te: 'మీరు సహాయను YouTube తెరవమని అడిగి, అనుమతి ఇచ్చాక సులభంగా చూడవచ్చు.',
    },
    steps: {
      en: [
        { stepNumber: 1, instruction: 'Go to "Talk to Sahaaya" and say or type "Open YouTube".' },
        { stepNumber: 2, instruction: 'Sahaaya will ask for your permission first so nothing opens by surprise.' },
        { stepNumber: 3, instruction: 'Tap "Yes, Open Website in New Tab" to open YouTube.' },
        { stepNumber: 4, instruction: 'You can also save your favorite radio, news, or health websites in "Open a website".' },
      ],
      hi: [
        { stepNumber: 1, instruction: '"सहाया से बात करें" में जाकर बोलें या लिखें "YouTube खोलो"।' },
        { stepNumber: 2, instruction: 'अचानक कुछ न खुले, इसलिए सहाया पहले आपकी अनुमति मांगेगी।' },
        { stepNumber: 3, instruction: 'YouTube खोलने के लिए "हाँ, नई टैब में वेबसाइट खोलें" पर दबाएं।' },
        { stepNumber: 4, instruction: 'आप अपनी पसंदीदा खबरें या भजन वेबसाइट "वेबसाइट खोलें" में भी जोड़ सकते हैं।' },
      ],
      te: [
        { stepNumber: 1, instruction: '"సహాయతో మాట్లాడండి"లోకి వెళ్ళి "YouTube తెరువు" అని మాట్లాడండి లేదా టైప్ చేయండి.' },
        { stepNumber: 2, instruction: 'అనుకోకుండా ఏదీ తెరుచుకోకుండా సహాయ ముందుగా మీ అనుమతి అడుగుతుంది.' },
        { stepNumber: 3, instruction: 'YouTube తెరవడానికి "అవును, కొత్త ట్యాబ్‌లో వెబ్‌సైట్ తెరవండి" నొక్కండి.' },
        { stepNumber: 4, instruction: 'మీకు నచ్చిన వార్తలు లేదా భక్తి వెబ్‌సైట్లను "వెబ్‌సైట్ తెరవండి"లో సేవ్ చేసుకోవచ్చు.' },
      ],
    },
    safetyNote: {
      en: 'Close any pop-up ads on websites without tapping "Download" unless you expect it.',
      hi: 'किसी भी वेबसाइट पर अचानक दिखने वाले विज्ञापन को बंद कर दें।',
      te: 'వెబ్‌సైట్‌లో కనిపించే అనవసరపు ప్రకటనలను నొక్కకుండా మూసివేయండి.',
    },
  },
];
