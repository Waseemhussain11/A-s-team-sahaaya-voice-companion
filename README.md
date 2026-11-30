# Sahaaya

**Sahaaya** is an accessible, voice-first AI companion web application designed for people who are blind or have low vision, older adults, people with limited literacy or digital confidence, and people who prefer speaking in their local language.

Rather than just answering prompts, Sahaaya guides every interaction through a clear, respectful five-step loop:

> **UNDERSTAND → EXPLAIN SIMPLY → SUGGEST A NEXT STEP → ASK PERMISSION → HELP THE USER ACT**

---

## Key Features

### 1. Hands-Free Wake Word & Voice Interaction
- **Continuous Wake-Word Mode (`"Hey Sahaaya"`)**: Enable hands-free listening to wake Sahaaya orally in **English**, **Hindi (`"हे सहाया"`)**, or **Telugu (`"హే సహాయ"`)**, issue commands, answer clarifications, and confirm or cancel actions by saying `"Yes"` / `"No"` (`"हाँ"` / `"नहीं"`, `"అవును"` / `"వద్దు"`).
- **Single-Tap Voice & Text Fallback**: Dedicated **Talk to Sahaaya** microphone button plus a full keyboard/text input fallback when microphone permissions or browser speech recognition are unavailable.
- **Spoken Read-Aloud & Stop Controls**: Automatic read-aloud of responses with adjustable speaking speed (`Slower`, `Normal`, `Faster`), per-card **Read Aloud** buttons, and an instant **Stop Speaking** control.
- **Live Transcript**: Displays what the user said alongside structured step-by-step responses.

### 2. Multilingual Support (`en` | `hi` | `te`)
- Full UI copy, voice recognition locales (`en-IN`, `hi-IN`, `te-IN`), text-to-speech voices, and sample commands in **English**, **हिन्दी (Hindi)**, and **తెలుగు (Telugu)**.
- Extensible language registry in `src/i18n/languages.ts` and `src/i18n/translations.ts` so additional languages can be added cleanly.
- Supports oral language switching (e.g., *"Speak in Hindi"*, *"Switch to Telugu"*).

### 3. General Voice-Agent Web Routing & Shortcuts
- **Smart Intent & Service Matching**: Understands natural commands like *"Open YouTube"*, *"Open Insta my account"*, *"Check my Gmail"*, *"Search YouTube for bhajans"*, *"Directions to Apollo Hospital"*, or *"Check weather"*.
- **20+ Built-In Web Service Aliases**: Routes to YouTube, Instagram, WhatsApp Web, Facebook, Gmail, Google Account, Google Maps, Google Translate, Google News, Google, X (Twitter), LinkedIn, Spotify Web, Netflix, Amazon, Flipkart, Wikipedia, Reddit, Telegram Web, IRCTC, Swiggy, Zomato, and Uber.
- **Google Search Fallback**: Prepares a Google Search for unlisted services or general queries rather than failing silently.
- **Editable Website Shortcuts**: Manage custom website shortcuts (initialized with YouTube and Google Maps) with explicit confirmation before opening external tabs.

### 4. Contacts & Safe Calling
- Manually add, view, and delete contacts with name, phone number, and optional relationship.
- **Zero Invented Data**: Starts empty and never fabricates a phone number (for example, calling *"Abi"* only works if you save a real number for Abi).
- **Disambiguation & Confirmation**: If multiple contacts match, asks which one you mean; always confirms the contact name and number before launching the device phone dialer via `tel:`.

### 5. Understand a Message or Notification
- Includes realistic **demo sample notifications** (delivery updates, clinic appointments, utility bills, family messages) clearly labeled as demo content.
- Lets users paste their own messages to extract a plain-language explanation, important details, and suggested next step, with permission-gated actions (open detected URLs, prepare a call, or create a reminder).

### 6. Read & Simplify Text
- Paste complex notices, letters, or instructions to generate a simpler summary.
- Automatically preserves and highlights critical details such as **dates**, **times**, **amounts**, **phone numbers**, and **warnings**, with read-aloud support.

### 7. Step-by-Step Task Guidance
- Ask everyday questions by voice or text and receive clear, numbered instructions with safety notes and follow-up support (currently powered by local demo task guides).

### 8. Local Reminders
- Create reminders by form or voice (e.g., *"Remind me to call Abi at 6 PM"*), mark them complete/incomplete, and delete with confirmation.

### 9. Dark Spotlight UI & Accessibility Controls
- **Dark Spotlight Default + Light Mode Toggle**: Deep obsidian/black surfaces (`#050507`, `#0B0D12`) with subtle radial spotlight lighting, high-contrast sky-blue/emerald accents, and an instant **Light / Dark** toggle right in the workspace toolbar and Settings.
- **Accessible Typography & Sizing**: Uses `Atkinson Hyperlegible`, `Plus Jakarta Sans`, `Noto Sans Devanagari`, and `Noto Sans Telugu` with dynamic `Standard (16px)`, `Large (18px)`, and `Extra Large (20px)` root scaling.
- **Keyboard & Touch Ergonomics**: Prominent `:focus-visible` outlines, skip-to-content link, `44px–64px` touch targets, and `prefers-reduced-motion` support.

---

## Tech Stack

| Layer | Technology | Purpose |
| :--- | :--- | :--- |
| **UI Framework** | React 19 (`react`, `react-dom`) | Component-based interactive SPA |
| **Language** | TypeScript 7 (`typescript`) | Strict static typing across state, i18n, and services |
| **Build Tool** | Vite 8 (`vite`, `@vitejs/plugin-react`) | Fast local dev server & production bundling |
| **Styling** | Tailwind CSS v4 (`tailwindcss`, `@tailwindcss/vite`, `autoprefixer`) | Utility-first styling with class-based `.dark` theme variant |
| **Icons** | Lucide React (`lucide-react`) | Crisp, accessible vector icons |
| **Typography** | Google Fonts (`Atkinson Hyperlegible`, `Plus Jakarta Sans`, `Noto Sans Devanagari`, `Noto Sans Telugu`) | High-legibility Latin, Devanagari, and Telugu scripts |
| **Voice Input (STT)** | Web Speech API (`SpeechRecognition` / `webkitSpeechRecognition`) | Push-to-talk and continuous `"Hey Sahaaya"` wake-word recognition |
| **Voice Output (TTS)** | Web Speech API (`window.speechSynthesis`) | Multilingual spoken responses with configurable rate |
| **Audio Feedback** | Web Audio API (`AudioContext`) | Gentle chime when wake word is detected |
| **Persistence & Service Layer** | `localStorage` + `SahaayaBackendService` (`src/services/apiClient.ts`) | Client-side prototype persistence designed for future REST API integration |
| **Analytics** | Vercel Web Analytics (`@vercel/analytics/react`) | Privacy-friendly page view analytics when deployed on Vercel |
| **Containerization** | Docker & Docker Compose (`node:22-alpine`, `nginx:1.27-alpine`) | One-command reproducible production build and static serving |

> **Note on Template Packages:** `package.json` also includes starter dependencies (`@google/genai`, `express`, `dotenv`, `motion`, `tsx`). In the current prototype, command parsing, text simplification, task guidance, and data storage run locally in the browser without external API calls or database servers.

---

## Project Structure

```text
├── .dockerignore                     # Excludes node_modules, dist, .git, and .env files from Docker builds
├── docker-compose.yml                # Docker Compose configuration (maps port 3000 -> 80)
├── Dockerfile                        # Multi-stage build (Node 22 Vite build + Nginx 1.27 static server)
├── nginx.conf                        # Nginx SPA routing and asset caching configuration
├── index.html                        # HTML entry point, metadata, and Google Fonts
├── metadata.json                     # App manifest and microphone permission metadata
├── package.json                      # Dependencies and npm scripts
├── package-lock.json                 # Locked npm dependency tree
├── vite.config.ts                    # Vite + Tailwind v4 configuration
└── src/
    ├── App.tsx                       # Root state, theme/language toolbar, oral wake-word loop
    ├── index.css                     # Tailwind v4 setup, dark variant, font scaling, focus rings
    ├── main.tsx                      # React DOM mount + Vercel Web Analytics
    ├── types/
    │   └── sahaaya.ts                # Core TypeScript interfaces and command stage types
    ├── i18n/
    │   ├── languages.ts              # Supported languages registry (en, hi, te)
    │   └── translations.ts           # Full UI translations for English, Hindi, and Telugu
    ├── data/
    │   └── demoData.ts               # Clearly labeled demo notifications, task guides, shortcuts, reminders
    ├── services/
    │   ├── apiClient.ts              # Modular service layer (DemoSahaayaService + localStorage)
    │   ├── commandParser.ts          # Natural-language intent parser & web/action router
    │   ├── speechService.ts          # Web Speech STT/TTS, wake-word detection, anchor navigation
    │   └── textSimplifier.ts         # Local text simplification & key detail extraction
    └── components/
        ├── Header.tsx                # Top navigation bar & mobile bottom navigation
        ├── HandsFreeBanner.tsx       # "Hey Sahaaya" continuous listening banner & controls
        ├── HomeDashboard.tsx         # 8-card accessible home dashboard & 5-step overview
        ├── TalkToSahaayaView.tsx     # Voice/text companion view, clarifications, confirmations & transcript
        ├── UnderstandMessageView.tsx # Demo & pasted message explainer with approved next actions
        ├── ReadSimplifyView.tsx      # Plain-language text simplifier with preserved key details
        ├── TaskGuidanceView.tsx      # Numbered step-by-step everyday task guidance
        ├── ContactsCallingView.tsx   # Contact manager & confirmation-gated tel: dialer
        ├── OpenWebsitesView.tsx      # Editable website shortcuts & permission-gated launcher
        ├── RemindersView.tsx         # Upcoming/completed reminders with delete confirmation
        ├── SettingsView.tsx          # Language, text scale, Dark/Light theme, voice & wake-word settings
        └── SpeakButton.tsx           # Reusable Read Aloud / Stop Speaking button
```

---

## Getting Started

### Prerequisites
- **Option A (Docker):** Docker & Docker Compose
- **Option B (Local Node.js):** **Node.js** (v22+ recommended) and **npm**
- A Chromium-based browser (such as Google Chrome or Microsoft Edge) for full **Web Speech API** (`SpeechRecognition` + `speechSynthesis`) support. Text input and all UI features work across modern browsers.

### Run with Docker (One Command)

```bash
git clone <your-repository-url>
cd <repository-folder>
docker compose up --build
```

Open **`http://localhost:3000`** in your browser (`localhost` is treated as a secure context, so microphone and `"Hey Sahaaya"` wake-word mode work).

### Installation & Local Development (Without Docker)

1. **Clone the repository**
   ```bash
   git clone <your-repository-url>
   cd <repository-folder>
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Start the development server**
   ```bash
   npm run dev
   ```
   The app runs on `http://localhost:3000`.

4. **Type-check & Build for production**
   ```bash
   npm run lint
   npm run build
   ```

---

## Honest Prototype Boundaries

Sahaaya is built to be transparent about what a browser-based prototype can and cannot do:
- **Contacts**: Contacts start empty; Sahaaya never invents phone numbers and only opens the device dialer (`tel:`) after confirmation.
- **External Apps & OS Settings**: Browser security prevents websites from directly controlling device hardware (like Wi-Fi/Bluetooth) or launching native installed phone apps directly; Sahaaya opens web equivalents in a new browser tab instead.
- **Browser Pop-Up Restrictions**: When triggering a website purely via async voice recognition (`"Yes"`), some browsers block automatic new-tab pop-ups without a direct click. If blocked, Sahaaya informs you verbally and keeps the clickable **Open Website** button visible on screen.
- **Notifications & Reminders**: Sample notifications are demo data (Sahaaya cannot read private notifications from other apps), and reminders are stored in browser `localStorage` so they are not guaranteed to trigger if the website is closed.

---

## Future Backend Integration

`src/services/apiClient.ts` defines the `SahaayaBackendService` interface so the local demo implementation (`DemoSahaayaService`) can be replaced with a live backend (such as a Python Django REST API + LLM service) without rewriting the UI components.
