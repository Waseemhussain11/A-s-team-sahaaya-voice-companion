import { useState, type FormEvent } from 'react';
import { ArrowLeft, ExternalLink, Globe, Info, Plus, Trash2 } from 'lucide-react';
import type { TranslationBundle } from '../i18n/translations';
import type { AppSection, WebsiteShortcut } from '../types/sahaaya';

interface OpenWebsitesViewProps {
  t: TranslationBundle;
  shortcuts: WebsiteShortcut[];
  onAddShortcut: (name: string, url: string) => void;
  onDeleteShortcut: (id: string) => void;
  onNavigate: (section: AppSection) => void;
}

export function OpenWebsitesView({
  t,
  shortcuts,
  onAddShortcut,
  onDeleteShortcut,
  onNavigate,
}: OpenWebsitesViewProps) {
  const [siteName, setSiteName] = useState('');
  const [siteUrl, setSiteUrl] = useState('');
  const [formError, setFormError] = useState<string | null>(null);
  const [confirmOpenSite, setConfirmOpenSite] =
    useState<WebsiteShortcut | null>(null);
  const [confirmDeleteId, setConfirmDeleteId] = useState<string | null>(null);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const cleanName = siteName.trim();
    let cleanUrl = siteUrl.trim();

    if (!cleanName || !cleanUrl) {
      setFormError(t.websites.validationError);
      return;
    }

    if (!/^https?:\/\//i.test(cleanUrl)) {
      cleanUrl = `https://${cleanUrl}`;
    }

    try {
      const parsed = new URL(cleanUrl);
      if (!parsed.hostname.includes('.')) {
        setFormError(t.websites.validationError);
        return;
      }
      setFormError(null);
      onAddShortcut(cleanName, parsed.toString());
      setSiteName('');
      setSiteUrl('');
    } catch {
      setFormError(t.websites.validationError);
    }
  };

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
          {t.websites.title}
        </h1>
        <p className="text-base text-slate-700 dark:text-slate-300 max-w-3xl">
          {t.websites.subtitle}
        </p>
      </div>

      {/* Honest limitation note */}
      <div className="p-4 rounded-2xl bg-slate-100 dark:bg-[#0B0D12] border border-slate-300 dark:border-white/10 flex items-start gap-3">
        <Info
          className="w-5 h-5 text-blue-700 dark:text-sky-400 shrink-0 mt-0.5"
          aria-hidden="true"
        />
        <p className="text-sm sm:text-base text-slate-800 dark:text-slate-200">
          {t.websites.honestAppNote}
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Add Shortcut Form */}
        <form
          onSubmit={handleSubmit}
          className="lg:col-span-5 bg-white dark:bg-[#0B0D12] spotlight-surface border border-slate-200 dark:border-white/10 rounded-3xl p-6 space-y-4"
        >
          <h2 className="font-display text-xl font-bold text-slate-950 dark:text-white">
            {t.websites.addFormTitle}
          </h2>

          <div className="space-y-1.5">
            <label
              htmlFor="site-name-input"
              className="block text-sm font-semibold text-slate-800 dark:text-slate-200"
            >
              {t.websites.siteNameLabel}
            </label>
            <input
              id="site-name-input"
              type="text"
              value={siteName}
              onChange={(e) => setSiteName(e.target.value)}
              placeholder={t.websites.siteNamePlaceholder}
              className="w-full min-h-[48px] px-4 py-3 rounded-xl border border-slate-300 dark:border-white/15 bg-white dark:bg-[#06070A] text-slate-950 dark:text-white text-base"
            />
          </div>

          <div className="space-y-1.5">
            <label
              htmlFor="site-url-input"
              className="block text-sm font-semibold text-slate-800 dark:text-slate-200"
            >
              {t.websites.siteUrlLabel}
            </label>
            <input
              id="site-url-input"
              type="text"
              value={siteUrl}
              onChange={(e) => setSiteUrl(e.target.value)}
              placeholder={t.websites.siteUrlPlaceholder}
              className="w-full min-h-[48px] px-4 py-3 rounded-xl border border-slate-300 dark:border-white/15 bg-white dark:bg-[#06070A] text-slate-950 dark:text-white text-base"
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
            <Plus className="w-5 h-5" aria-hidden="true" />
            <span>{t.websites.addShortcutButton}</span>
          </button>
        </form>

        {/* Shortcuts List + Permission Gate */}
        <div className="lg:col-span-7 space-y-4">
          {confirmOpenSite && (
            <div
              role="region"
              aria-labelledby="confirm-open-site-title"
              className="p-6 rounded-3xl bg-teal-50 dark:bg-[#0A1817] border-2 border-teal-600 dark:border-emerald-400/60 space-y-4"
            >
              <div className="space-y-1">
                <h2
                  id="confirm-open-site-title"
                  className="font-display text-xl font-bold text-slate-950 dark:text-white"
                >
                  {t.websites.confirmOpenTitle}
                </h2>
                <p className="text-base text-slate-800 dark:text-slate-200">
                  {t.websites.confirmOpenBody}{' '}
                  <strong className="text-slate-950 dark:text-white">
                    {confirmOpenSite.name}
                  </strong>{' '}
                  <span className="text-sm text-slate-700 dark:text-slate-300 break-all">
                    ({confirmOpenSite.url})
                  </span>
                </p>
              </div>

              <div className="flex flex-wrap gap-3">
                <a
                  href={confirmOpenSite.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => setConfirmOpenSite(null)}
                  className="inline-flex items-center justify-center gap-2 min-h-[48px] px-5 py-3 rounded-xl font-bold bg-teal-700 text-white hover:bg-teal-800 dark:bg-emerald-400 dark:text-slate-950 dark:hover:bg-emerald-300"
                >
                  <ExternalLink className="w-5 h-5" aria-hidden="true" />
                  <span>{t.websites.proceedToWebsite}</span>
                </a>
                <button
                  type="button"
                  onClick={() => setConfirmOpenSite(null)}
                  className="min-h-[48px] px-5 py-3 rounded-xl font-semibold bg-white text-slate-900 border border-slate-300 hover:bg-slate-100 dark:bg-[#06070A] dark:text-slate-100 dark:border-white/15 dark:hover:bg-[#131722]"
                >
                  {t.common.cancel}
                </button>
              </div>
            </div>
          )}

          <div className="bg-white dark:bg-[#0B0D12] border border-slate-200 dark:border-white/10 rounded-3xl p-6 space-y-4">
            <h2 className="font-display text-xl font-bold text-slate-950 dark:text-white">
              {t.websites.shortcutsTitle}
            </h2>

            <div className="divide-y divide-slate-200 dark:divide-white/10">
              {shortcuts.map((site) => (
                <div
                  key={site.id}
                  className="py-4 first:pt-0 last:pb-0 flex flex-col sm:flex-row sm:items-center justify-between gap-3"
                >
                  <div className="flex items-start gap-3 min-w-0">
                    <span className="w-10 h-10 rounded-xl bg-slate-100 dark:bg-[#131722] text-blue-700 dark:text-sky-400 flex items-center justify-center shrink-0">
                      <Globe className="w-5 h-5" aria-hidden="true" />
                    </span>
                    <div className="min-w-0">
                      <p className="text-lg font-bold text-slate-950 dark:text-white">
                        {site.name}
                      </p>
                      <p className="text-sm text-slate-600 dark:text-slate-400 truncate">
                        {site.url}
                      </p>
                    </div>
                  </div>

                  <div className="flex flex-wrap items-center gap-2 shrink-0">
                    <button
                      type="button"
                      onClick={() => {
                        setConfirmOpenSite(site);
                        setConfirmDeleteId(null);
                      }}
                      className="inline-flex items-center justify-center gap-2 min-h-[44px] px-4 py-2 rounded-xl font-bold bg-blue-700 text-white hover:bg-blue-800 dark:bg-sky-400 dark:text-slate-950 dark:hover:bg-sky-300 transition-colors"
                    >
                      <ExternalLink className="w-4 h-4" aria-hidden="true" />
                      <span>{t.websites.openSiteButton}</span>
                    </button>

                    {confirmDeleteId === site.id ? (
                      <div className="flex items-center gap-2">
                        <button
                          type="button"
                          onClick={() => {
                            onDeleteShortcut(site.id);
                            setConfirmDeleteId(null);
                          }}
                          className="min-h-[44px] px-3.5 py-2 rounded-xl text-sm font-bold bg-red-700 text-white hover:bg-red-800"
                        >
                          {t.common.confirm}
                        </button>
                        <button
                          type="button"
                          onClick={() => setConfirmDeleteId(null)}
                          className="min-h-[44px] px-3.5 py-2 rounded-xl text-sm font-semibold bg-slate-100 text-slate-800 dark:bg-[#131722] dark:text-slate-200"
                        >
                          {t.common.cancel}
                        </button>
                      </div>
                    ) : (
                      <button
                        type="button"
                        onClick={() => setConfirmDeleteId(site.id)}
                        aria-label={`${t.common.delete} ${site.name}`}
                        className="inline-flex items-center justify-center gap-1.5 min-h-[44px] px-3.5 py-2 rounded-xl text-sm font-semibold text-slate-700 bg-slate-100 hover:bg-slate-200 dark:text-slate-200 dark:bg-[#131722] dark:hover:bg-[#1A2030] transition-colors"
                      >
                        <Trash2 className="w-4 h-4" aria-hidden="true" />
                        <span>{t.common.delete}</span>
                      </button>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
