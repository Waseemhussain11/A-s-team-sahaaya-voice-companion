import {
  Home,
  Mic,
  MessageSquareText,
  HelpCircle,
  Settings,
  Square,
} from 'lucide-react';
import type { TranslationBundle } from '../i18n/translations';
import type { AppSection } from '../types/sahaaya';

interface HeaderProps {
  activeSection: AppSection;
  onNavigate: (section: AppSection) => void;
  isSpeaking: boolean;
  onStopSpeaking: () => void;
  t: TranslationBundle;
}

export function Header({
  activeSection,
  onNavigate,
  isSpeaking,
  onStopSpeaking,
  t,
}: HeaderProps) {
  const navItems: { id: AppSection; label: string; icon: typeof Home }[] = [
    { id: 'home', label: t.nav.home, icon: Home },
    { id: 'talk', label: t.nav.talk, icon: Mic },
    { id: 'messages', label: t.nav.messages, icon: MessageSquareText },
    { id: 'tasks', label: t.nav.tasks, icon: HelpCircle },
    { id: 'settings', label: t.nav.settings, icon: Settings },
  ];

  return (
    <>
      {/* Top Bar (Strict 3-zone contract) */}
      <header className="sticky top-0 z-30 bg-white/95 dark:bg-[#08090C]/95 backdrop-blur-md border-b border-slate-200 dark:border-white/10">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-8">
          {/* Zone 1: Single text-element Brand Wordmark */}
          <button
            type="button"
            onClick={() => onNavigate('home')}
            className="font-display text-xl sm:text-2xl font-bold tracking-tight text-slate-950 dark:text-white whitespace-nowrap shrink-0 py-2 rounded-lg"
          >
            {t.brandName}
          </button>

          {/* Zone 2: 5 concise single-line navigation links */}
          <nav
            aria-label="Primary navigation"
            className="hidden md:flex items-center gap-6"
          >
            {navItems.map((item) => {
              const isActive = activeSection === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => onNavigate(item.id)}
                  aria-current={isActive ? 'page' : undefined}
                  className={`min-h-[44px] px-1 text-base font-medium transition-colors whitespace-nowrap shrink-0 border-b-2 ${
                    isActive
                      ? 'text-blue-700 border-blue-700 dark:text-sky-400 dark:border-sky-400 font-semibold'
                      : 'text-slate-700 border-transparent hover:text-slate-950 hover:border-slate-300 dark:text-slate-300 dark:hover:text-white dark:hover:border-white/30'
                  }`}
                >
                  {item.label}
                </button>
              );
            })}
          </nav>

          {/* Zone 3: 1 Primary Action */}
          <div className="flex items-center shrink-0">
            {isSpeaking ? (
              <button
                type="button"
                onClick={onStopSpeaking}
                className="inline-flex items-center gap-2 min-h-[44px] px-4 py-2 rounded-xl text-sm font-semibold bg-amber-700 text-white hover:bg-amber-800 dark:bg-amber-400 dark:text-slate-950 dark:hover:bg-amber-300 transition-colors whitespace-nowrap shrink-0"
              >
                <Square className="w-4 h-4 fill-current" aria-hidden="true" />
                <span>{t.common.stopSpeaking}</span>
              </button>
            ) : (
              <button
                type="button"
                onClick={() => onNavigate('talk')}
                className="inline-flex items-center gap-2 min-h-[44px] px-4 py-2 rounded-xl text-sm font-semibold bg-blue-700 text-white hover:bg-blue-800 dark:bg-sky-400 dark:text-slate-950 dark:hover:bg-sky-300 transition-colors whitespace-nowrap shrink-0"
              >
                <Mic className="w-4 h-4" aria-hidden="true" />
                <span>{t.common.talkToSahaaya}</span>
              </button>
            )}
          </div>
        </div>
      </header>

      {/* Mobile Bottom Tab Bar */}
      <nav
        aria-label="Mobile navigation"
        className="md:hidden fixed bottom-0 left-0 right-0 z-40 bg-white/95 dark:bg-[#08090C]/95 backdrop-blur-md border-t border-slate-200 dark:border-white/10"
      >
        <div className="grid grid-cols-5 h-16">
          {navItems.map((item) => {
            const Icon = item.icon;
            const isActive = activeSection === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => onNavigate(item.id)}
                aria-current={isActive ? 'page' : undefined}
                className={`flex flex-col items-center justify-center min-h-[48px] px-1 transition-colors ${
                  isActive
                    ? 'text-blue-700 dark:text-sky-400 font-semibold'
                    : 'text-slate-700 dark:text-slate-300'
                }`}
              >
                <Icon className="w-5 h-5" aria-hidden="true" />
                <span className="text-[11px] leading-tight mt-1 truncate max-w-full">
                  {item.label}
                </span>
              </button>
            );
          })}
        </div>
      </nav>
    </>
  );
}
