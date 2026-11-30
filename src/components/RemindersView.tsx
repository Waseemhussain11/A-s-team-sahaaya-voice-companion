import { useState, type FormEvent } from 'react';
import {
  ArrowLeft,
  Bell,
  Check,
  Info,
  RotateCcw,
  Trash2,
} from 'lucide-react';
import type { TranslationBundle } from '../i18n/translations';
import type { AppSection, Reminder } from '../types/sahaaya';

interface RemindersViewProps {
  t: TranslationBundle;
  reminders: Reminder[];
  onAddReminder: (title: string, dateTime: string) => void;
  onToggleComplete: (id: string) => void;
  onDeleteReminder: (id: string) => void;
  onNavigate: (section: AppSection) => void;
}

function formatReadableDateTime(isoLocal: string): string {
  if (!isoLocal) return '';
  const date = new Date(isoLocal);
  if (Number.isNaN(date.getTime())) return isoLocal;
  return date.toLocaleString(undefined, {
    dateStyle: 'medium',
    timeStyle: 'short',
  });
}

export function RemindersView({
  t,
  reminders,
  onAddReminder,
  onToggleComplete,
  onDeleteReminder,
  onNavigate,
}: RemindersViewProps) {
  const [title, setTitle] = useState('');
  const [dateTime, setDateTime] = useState('2026-12-01T18:00');
  const [formError, setFormError] = useState<string | null>(null);
  const [confirmDeleteId, setConfirmDeleteId] = useState<string | null>(null);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!title.trim() || !dateTime) {
      setFormError(t.reminders.validationError);
      return;
    }
    setFormError(null);
    onAddReminder(title.trim(), dateTime);
    setTitle('');
  };

  const upcoming = reminders.filter((r) => !r.completed);
  const completed = reminders.filter((r) => r.completed);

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
          {t.reminders.title}
        </h1>
        <p className="text-base text-slate-700 dark:text-slate-300 max-w-3xl">
          {t.reminders.subtitle}
        </p>
      </div>

      {/* Honest local prototype storage notice */}
      <div className="p-4 rounded-2xl bg-amber-50 dark:bg-[#161208] border border-amber-300 dark:border-amber-400/50 flex items-start gap-3">
        <Info
          className="w-5 h-5 text-amber-800 dark:text-amber-300 shrink-0 mt-0.5"
          aria-hidden="true"
        />
        <p className="text-sm sm:text-base text-amber-950 dark:text-slate-100">
          {t.reminders.prototypeStorageNote}
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Create Reminder Form */}
        <form
          onSubmit={handleSubmit}
          className="lg:col-span-5 bg-white dark:bg-[#0B0D12] spotlight-surface border border-slate-200 dark:border-white/10 rounded-3xl p-6 space-y-4"
        >
          <h2 className="font-display text-xl font-bold text-slate-950 dark:text-white">
            {t.reminders.addFormTitle}
          </h2>

          <div className="space-y-1.5">
            <label
              htmlFor="reminder-title"
              className="block text-sm font-semibold text-slate-800 dark:text-slate-200"
            >
              {t.reminders.titleLabel}
            </label>
            <input
              id="reminder-title"
              type="text"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder={t.reminders.titlePlaceholder}
              className="w-full min-h-[48px] px-4 py-3 rounded-xl border border-slate-300 dark:border-white/15 bg-white dark:bg-[#06070A] text-slate-950 dark:text-white text-base"
            />
          </div>

          <div className="space-y-1.5">
            <label
              htmlFor="reminder-datetime"
              className="block text-sm font-semibold text-slate-800 dark:text-slate-200"
            >
              {t.reminders.dateTimeLabel}
            </label>
            <input
              id="reminder-datetime"
              type="datetime-local"
              value={dateTime}
              onChange={(e) => setDateTime(e.target.value)}
              className="w-full min-h-[48px] px-4 py-3 rounded-xl border border-slate-300 dark:border-white/15 bg-white dark:bg-[#06070A] text-slate-950 dark:text-white text-base tabular-nums"
            />
          </div>

          {formError && (
            <p
              role="alert"
              className="text-sm font-semibold text-red-700 dark:text-red-300"
            >
              {formError}
            </p>
          )}

          <button
            type="submit"
            className="w-full inline-flex items-center justify-center gap-2 min-h-[48px] px-5 py-3 rounded-xl font-bold bg-blue-700 text-white hover:bg-blue-800 dark:bg-sky-400 dark:text-slate-950 dark:hover:bg-sky-300 transition-colors"
          >
            <Bell className="w-5 h-5" aria-hidden="true" />
            <span>{t.reminders.addButton}</span>
          </button>
        </form>

        {/* Upcoming & Completed Lists */}
        <div className="lg:col-span-7 space-y-6">
          {/* Upcoming */}
          <div className="bg-white dark:bg-[#0B0D12] border border-slate-200 dark:border-white/10 rounded-3xl p-6 space-y-4">
            <h2 className="font-display text-xl font-bold text-slate-950 dark:text-white">
              {t.reminders.upcomingTitle}
            </h2>

            {upcoming.length === 0 ? (
              <p className="p-5 rounded-2xl bg-slate-50 dark:bg-[#06070A] border border-slate-200 dark:border-white/10 text-slate-700 dark:text-slate-300 text-base">
                {t.reminders.emptyUpcoming}
              </p>
            ) : (
              <div className="divide-y divide-slate-200 dark:divide-white/10">
                {upcoming.map((item) => (
                  <div
                    key={item.id}
                    className="py-4 first:pt-0 last:pb-0 space-y-3"
                  >
                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                      <div className="space-y-1">
                        <p className="text-lg font-bold text-slate-950 dark:text-white">
                          {item.title}
                        </p>
                        <p className="text-sm text-slate-600 dark:text-slate-400 tabular-nums">
                          {formatReadableDateTime(item.dateTime)}
                          {item.isDemoSample && (
                            <>
                              <span aria-hidden="true"> · </span>
                              <span>{t.common.demoSampleLabel}</span>
                            </>
                          )}
                        </p>
                      </div>

                      <div className="flex flex-wrap items-center gap-2">
                        <button
                          type="button"
                          onClick={() => onToggleComplete(item.id)}
                          className="inline-flex items-center gap-1.5 min-h-[44px] px-4 py-2 rounded-xl font-semibold bg-teal-700 text-white hover:bg-teal-800 dark:bg-emerald-400 dark:text-slate-950 dark:hover:bg-emerald-300 transition-colors"
                        >
                          <Check className="w-4 h-4" aria-hidden="true" />
                          <span>{t.reminders.markDone}</span>
                        </button>

                        <button
                          type="button"
                          onClick={() => setConfirmDeleteId(item.id)}
                          className="inline-flex items-center gap-1.5 min-h-[44px] px-3.5 py-2 rounded-xl text-sm font-semibold text-slate-700 bg-slate-100 hover:bg-slate-200 dark:text-slate-200 dark:bg-[#131722] dark:hover:bg-[#1A2030] transition-colors"
                        >
                          <Trash2 className="w-4 h-4" aria-hidden="true" />
                          <span>{t.common.delete}</span>
                        </button>
                      </div>
                    </div>

                    {confirmDeleteId === item.id && (
                      <div className="p-4 rounded-2xl bg-red-50 dark:bg-[#1A0B0E] border border-red-300 dark:border-red-400/50 flex flex-wrap items-center justify-between gap-3">
                        <p className="text-sm font-bold text-red-950 dark:text-white">
                          {t.reminders.confirmDeleteBody}
                        </p>
                        <div className="flex items-center gap-2">
                          <button
                            type="button"
                            onClick={() => {
                              onDeleteReminder(item.id);
                              setConfirmDeleteId(null);
                            }}
                            className="min-h-[44px] px-4 py-2 rounded-xl text-sm font-bold bg-red-700 text-white hover:bg-red-800"
                          >
                            {t.common.confirm}
                          </button>
                          <button
                            type="button"
                            onClick={() => setConfirmDeleteId(null)}
                            className="min-h-[44px] px-4 py-2 rounded-xl text-sm font-semibold bg-white text-slate-900 border border-slate-300 dark:bg-[#06070A] dark:text-slate-100 dark:border-white/15"
                          >
                            {t.common.cancel}
                          </button>
                        </div>
                      </div>
                    )}
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Completed */}
          {completed.length > 0 && (
            <div className="bg-white dark:bg-[#0B0D12] border border-slate-200 dark:border-white/10 rounded-3xl p-6 space-y-4">
              <h2 className="font-display text-lg font-bold text-slate-800 dark:text-slate-200">
                {t.reminders.completedTitle}
              </h2>
              <div className="divide-y divide-slate-200 dark:divide-white/10">
                {completed.map((item) => (
                  <div
                    key={item.id}
                    className="py-3 first:pt-0 last:pb-0 space-y-3"
                  >
                    <div className="flex flex-wrap items-center justify-between gap-3">
                      <div>
                        <p className="text-base font-medium text-slate-500 dark:text-slate-400 line-through">
                          {item.title}
                        </p>
                        <p className="text-xs text-slate-500 dark:text-slate-400 tabular-nums">
                          {formatReadableDateTime(item.dateTime)}
                        </p>
                      </div>
                      <div className="flex items-center gap-2">
                        <button
                          type="button"
                          onClick={() => onToggleComplete(item.id)}
                          className="inline-flex items-center gap-1.5 min-h-[44px] px-3.5 py-2 rounded-xl text-sm font-semibold bg-slate-100 text-slate-800 hover:bg-slate-200 dark:bg-[#131722] dark:text-slate-200 dark:hover:bg-[#1A2030]"
                        >
                          <RotateCcw className="w-4 h-4" aria-hidden="true" />
                          <span>{t.reminders.markUndone}</span>
                        </button>
                        <button
                          type="button"
                          onClick={() => setConfirmDeleteId(item.id)}
                          className="inline-flex items-center gap-1.5 min-h-[44px] px-3.5 py-2 rounded-xl text-sm font-semibold text-red-700 bg-red-50 hover:bg-red-100 dark:text-red-300 dark:bg-[#1A0B0E] dark:hover:bg-[#261116]"
                        >
                          <Trash2 className="w-4 h-4" aria-hidden="true" />
                          <span>{t.common.delete}</span>
                        </button>
                      </div>
                    </div>

                    {confirmDeleteId === item.id && (
                      <div className="p-4 rounded-2xl bg-red-50 dark:bg-[#1A0B0E] border border-red-300 dark:border-red-400/50 flex flex-wrap items-center justify-between gap-3">
                        <p className="text-sm font-bold text-red-950 dark:text-white">
                          {t.reminders.confirmDeleteBody}
                        </p>
                        <div className="flex items-center gap-2">
                          <button
                            type="button"
                            onClick={() => {
                              onDeleteReminder(item.id);
                              setConfirmDeleteId(null);
                            }}
                            className="min-h-[44px] px-4 py-2 rounded-xl text-sm font-bold bg-red-700 text-white hover:bg-red-800"
                          >
                            {t.common.confirm}
                          </button>
                          <button
                            type="button"
                            onClick={() => setConfirmDeleteId(null)}
                            className="min-h-[44px] px-4 py-2 rounded-xl text-sm font-semibold bg-white text-slate-900 border border-slate-300 dark:bg-[#06070A] dark:text-slate-100 dark:border-white/15"
                          >
                            {t.common.cancel}
                          </button>
                        </div>
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
