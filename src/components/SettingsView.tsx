import { ArrowLeft, Info, Moon, Sun } from 'lucide-react';
import { SUPPORTED_LANGUAGES } from '../i18n/languages';
import type { TranslationBundle } from '../i18n/translations';
import type {
  AccessibilitySettings,
  AppSection,
  TextScale,
  VoiceSpeed,
} from '../types/sahaaya';

interface SettingsViewProps {
  t: TranslationBundle;
  settings: AccessibilitySettings;
  onUpdateSettings: (patch: Partial<AccessibilitySettings>) => void;
  onToggleHandsFree: () => void;
  onNavigate: (section: AppSection) => void;
}

export function SettingsView({
  t,
  settings,
  onUpdateSettings,
  onToggleHandsFree,
  onNavigate,
}: SettingsViewProps) {
  const textScales: { id: TextScale; label: string }[] = [
    { id: 'standard', label: t.settings.textSizeStandard },
    { id: 'large', label: t.settings.textSizeLarge },
    { id: 'xlarge', label: t.settings.textSizeXLarge },
  ];

  const voiceSpeeds: { id: VoiceSpeed; label: string }[] = [
    { id: 'slower', label: t.settings.speedSlower },
    { id: 'normal', label: t.settings.speedNormal },
    { id: 'faster', label: t.settings.speedFaster },
  ];

  return (
    <div className="space-y-6">
      <button
        type="button"
        onClick={() => onNavigate('home')}
        className="inline-flex items-center gap-2 min-h-[44px] px-3 py-2 rounded-xl text-sm font-semibold text-slate-700 hover:bg-slate-200/70 dark:text-slate-200 dark:hover:bg-white/10 transition-colors"
      >
        <ArrowLeft className="w-4 h-4" aria-hidden="true" />
        <span>{t.common.backHome}</span>
      </button>

      <div className="space-y-2">
        <h1 className="font-display text-2xl sm:text-3xl font-bold text-slate-950 dark:text-white">
          {t.settings.title}
        </h1>
        <p className="text-base text-slate-700 dark:text-slate-300 max-w-3xl">
          {t.settings.subtitle}
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Language Selection */}
        <section className="bg-white dark:bg-[#0B0D12] border border-slate-200 dark:border-white/10 rounded-3xl p-6 space-y-4">
          <div className="space-y-1">
            <h2 className="font-display text-xl font-bold text-slate-950 dark:text-white">
              {t.settings.languageTitle}
            </h2>
            <p className="text-sm text-slate-600 dark:text-slate-400">
              {t.settings.languageHelp}
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            {SUPPORTED_LANGUAGES.map((lang) => {
              const selected = settings.language === lang.code;
              return (
                <button
                  key={lang.code}
                  type="button"
                  onClick={() => onUpdateSettings({ language: lang.code })}
                  aria-pressed={selected}
                  className={`min-h-[56px] p-4 rounded-2xl border text-left transition-colors ${
                    selected
                      ? 'bg-blue-700 text-white border-blue-800 dark:bg-sky-400 dark:text-slate-950 dark:border-sky-300'
                      : 'bg-slate-50 text-slate-950 border-slate-200 hover:bg-slate-100 dark:bg-[#06070A] dark:text-white dark:border-white/10 dark:hover:bg-[#131722]'
                  }`}
                >
                  <p className="text-lg font-bold">{lang.nativeName}</p>
                  <p
                    className={`text-xs ${
                      selected
                        ? 'text-blue-100 dark:text-slate-900'
                        : 'text-slate-600 dark:text-slate-400'
                    }`}
                  >
                    {lang.name}
                  </p>
                </button>
              );
            })}
          </div>

          <p className="text-sm text-slate-600 dark:text-slate-400">
            {t.settings.futureLanguagesNote}
          </p>
        </section>

        {/* Text Size & Theme Mode */}
        <section className="bg-white dark:bg-[#0B0D12] border border-slate-200 dark:border-white/10 rounded-3xl p-6 space-y-6">
          <div className="space-y-3">
            <h2 className="font-display text-xl font-bold text-slate-950 dark:text-white">
              {t.settings.textSizeTitle}
            </h2>
            <div className="grid grid-cols-3 gap-2.5">
              {textScales.map((scale) => {
                const selected = settings.textScale === scale.id;
                return (
                  <button
                    key={scale.id}
                    type="button"
                    onClick={() => onUpdateSettings({ textScale: scale.id })}
                    aria-pressed={selected}
                    className={`min-h-[48px] px-3 py-2.5 rounded-xl border text-sm font-bold transition-colors ${
                      selected
                        ? 'bg-blue-700 text-white border-blue-800 dark:bg-sky-400 dark:text-slate-950 dark:border-sky-300'
                        : 'bg-slate-50 text-slate-900 border-slate-200 hover:bg-slate-100 dark:bg-[#06070A] dark:text-white dark:border-white/10 dark:hover:bg-[#131722]'
                    }`}
                  >
                    {scale.label}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="space-y-3 pt-4 border-t border-slate-200 dark:border-white/10">
            <h2 className="font-display text-xl font-bold text-slate-950 dark:text-white">
              {t.settings.contrastTitle}
            </h2>
            <div className="grid grid-cols-2 gap-3">
              <button
                type="button"
                onClick={() => onUpdateSettings({ theme: 'dark' })}
                aria-pressed={settings.theme === 'dark'}
                className={`inline-flex items-center justify-center gap-2 min-h-[52px] px-4 py-3 rounded-xl border font-bold text-sm transition-colors ${
                  settings.theme === 'dark'
                    ? 'bg-sky-400 text-slate-950 border-sky-300'
                    : 'bg-slate-50 text-slate-900 border-slate-200 hover:bg-slate-100'
                }`}
              >
                <Moon className="w-4 h-4" aria-hidden="true" />
                <span>{t.settings.contrastHigh}</span>
              </button>
              <button
                type="button"
                onClick={() => onUpdateSettings({ theme: 'light' })}
                aria-pressed={settings.theme === 'light'}
                className={`inline-flex items-center justify-center gap-2 min-h-[52px] px-4 py-3 rounded-xl border font-bold text-sm transition-colors ${
                  settings.theme === 'light'
                    ? 'bg-blue-700 text-white border-blue-800'
                    : 'bg-slate-50 text-slate-900 border-slate-200 dark:bg-[#06070A] dark:text-white dark:border-white/10 dark:hover:bg-[#131722]'
                }`}
              >
                <Sun className="w-4 h-4" aria-hidden="true" />
                <span>{t.settings.contrastStandard}</span>
              </button>
            </div>
          </div>
        </section>

        {/* Voice Speed, Auto-Read & Wake Word */}
        <section className="bg-white dark:bg-[#0B0D12] border border-slate-200 dark:border-white/10 rounded-3xl p-6 space-y-5">
          <h2 className="font-display text-xl font-bold text-slate-950 dark:text-white">
            {t.settings.voiceTitle}
          </h2>

          <div className="space-y-2.5">
            <p className="text-sm font-semibold text-slate-800 dark:text-slate-200">
              {t.settings.voiceSpeedLabel}
            </p>
            <div className="grid grid-cols-3 gap-2.5">
              {voiceSpeeds.map((speed) => {
                const selected = settings.voiceSpeed === speed.id;
                return (
                  <button
                    key={speed.id}
                    type="button"
                    onClick={() => onUpdateSettings({ voiceSpeed: speed.id })}
                    aria-pressed={selected}
                    className={`min-h-[48px] px-3 py-2.5 rounded-xl border text-sm font-bold transition-colors ${
                      selected
                        ? 'bg-blue-700 text-white border-blue-800 dark:bg-sky-400 dark:text-slate-950 dark:border-sky-300'
                        : 'bg-slate-50 text-slate-900 border-slate-200 hover:bg-slate-100 dark:bg-[#06070A] dark:text-white dark:border-white/10 dark:hover:bg-[#131722]'
                    }`}
                  >
                    {speed.label}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="pt-4 border-t border-slate-200 dark:border-white/10 flex items-center justify-between gap-4">
            <div className="space-y-1">
              <label
                htmlFor="auto-read-toggle"
                className="block text-base font-bold text-slate-950 dark:text-white"
              >
                {t.settings.autoReadLabel}
              </label>
              <p className="text-sm text-slate-600 dark:text-slate-400">
                {t.settings.autoReadDesc}
              </p>
            </div>
            <button
              id="auto-read-toggle"
              type="button"
              role="switch"
              aria-checked={settings.autoReadResponses}
              onClick={() =>
                onUpdateSettings({
                  autoReadResponses: !settings.autoReadResponses,
                })
              }
              className={`min-w-[64px] min-h-[44px] px-4 rounded-xl font-bold text-sm transition-colors shrink-0 ${
                settings.autoReadResponses
                  ? 'bg-teal-700 text-white dark:bg-emerald-400 dark:text-slate-950'
                  : 'bg-slate-200 text-slate-800 dark:bg-[#151923] dark:text-slate-200'
              }`}
            >
              {settings.autoReadResponses ? 'ON' : 'OFF'}
            </button>
          </div>

          <div className="pt-4 border-t border-slate-200 dark:border-white/10 flex items-center justify-between gap-4">
            <div className="space-y-1">
              <label
                htmlFor="wake-word-toggle"
                className="block text-base font-bold text-slate-950 dark:text-white"
              >
                {t.wakeWord.settingsLabel}
              </label>
              <p className="text-sm text-slate-600 dark:text-slate-400">
                {t.wakeWord.settingsDesc}
              </p>
            </div>
            <button
              id="wake-word-toggle"
              type="button"
              role="switch"
              aria-checked={settings.handsFreeWakeWord}
              onClick={onToggleHandsFree}
              className={`min-w-[64px] min-h-[44px] px-4 rounded-xl font-bold text-sm transition-colors shrink-0 ${
                settings.handsFreeWakeWord
                  ? 'bg-teal-700 text-white dark:bg-emerald-400 dark:text-slate-950'
                  : 'bg-slate-200 text-slate-800 dark:bg-[#151923] dark:text-slate-200'
              }`}
            >
              {settings.handsFreeWakeWord ? 'ON' : 'OFF'}
            </button>
          </div>
        </section>

        {/* Architecture Note */}
        <section className="bg-slate-100 dark:bg-[#0B0D12] border border-slate-300 dark:border-white/10 rounded-3xl p-6 flex items-start gap-3">
          <Info
            className="w-5 h-5 text-blue-700 dark:text-sky-400 shrink-0 mt-1"
            aria-hidden="true"
          />
          <div className="space-y-1.5">
            <h2 className="font-display text-lg font-bold text-slate-950 dark:text-white">
              {t.settings.architectureNoteTitle}
            </h2>
            <p className="text-sm sm:text-base text-slate-700 dark:text-slate-300 leading-relaxed">
              {t.settings.architectureNoteBody}
            </p>
          </div>
        </section>
      </div>
    </div>
  );
}
