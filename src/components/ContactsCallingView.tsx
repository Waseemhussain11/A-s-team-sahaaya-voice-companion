import { useState, type FormEvent } from 'react';
import { ArrowLeft, Info, Phone, Trash2, UserPlus } from 'lucide-react';
import type { TranslationBundle } from '../i18n/translations';
import type { AppSection, Contact } from '../types/sahaaya';

interface ContactsCallingViewProps {
  t: TranslationBundle;
  contacts: Contact[];
  onAddContact: (name: string, phone: string, relationship?: string) => void;
  onDeleteContact: (id: string) => void;
  onNavigate: (section: AppSection) => void;
}

export function ContactsCallingView({
  t,
  contacts,
  onAddContact,
  onDeleteContact,
  onNavigate,
}: ContactsCallingViewProps) {
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [relationship, setRelationship] = useState('');
  const [formError, setFormError] = useState<string | null>(null);
  const [confirmCallContact, setConfirmCallContact] = useState<Contact | null>(
    null
  );
  const [confirmDeleteId, setConfirmDeleteId] = useState<string | null>(null);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const trimmedName = name.trim();
    const trimmedPhone = phone.trim();
    const digits = trimmedPhone.replace(/\D/g, '');

    if (!trimmedName || digits.length < 5) {
      setFormError(t.contacts.validationError);
      return;
    }

    setFormError(null);
    onAddContact(trimmedName, trimmedPhone, relationship.trim() || undefined);
    setName('');
    setPhone('');
    setRelationship('');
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
          {t.contacts.title}
        </h1>
        <p className="text-base text-slate-700 dark:text-slate-300 max-w-3xl">
          {t.contacts.subtitle}
        </p>
      </div>

      {/* Honest calling explanation */}
      <div className="p-4 rounded-2xl bg-slate-100 dark:bg-[#0B0D12] border border-slate-300 dark:border-white/10 flex items-start gap-3">
        <Info
          className="w-5 h-5 text-blue-700 dark:text-sky-400 shrink-0 mt-0.5"
          aria-hidden="true"
        />
        <p className="text-sm sm:text-base text-slate-800 dark:text-slate-200">
          {t.contacts.honestCallNote}
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Add Contact Form */}
        <form
          onSubmit={handleSubmit}
          className="lg:col-span-5 bg-white dark:bg-[#0B0D12] spotlight-surface border border-slate-200 dark:border-white/10 rounded-3xl p-6 space-y-4"
        >
          <h2 className="font-display text-xl font-bold text-slate-950 dark:text-white">
            {t.contacts.addFormTitle}
          </h2>

          <div className="space-y-1.5">
            <label
              htmlFor="contact-name"
              className="block text-sm font-semibold text-slate-800 dark:text-slate-200"
            >
              {t.contacts.nameLabel}
            </label>
            <input
              id="contact-name"
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder={t.contacts.namePlaceholder}
              className="w-full min-h-[48px] px-4 py-3 rounded-xl border border-slate-300 dark:border-white/15 bg-white dark:bg-[#06070A] text-slate-950 dark:text-white text-base"
            />
          </div>

          <div className="space-y-1.5">
            <label
              htmlFor="contact-phone"
              className="block text-sm font-semibold text-slate-800 dark:text-slate-200"
            >
              {t.contacts.phoneLabel}
            </label>
            <input
              id="contact-phone"
              type="tel"
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              placeholder={t.contacts.phonePlaceholder}
              className="w-full min-h-[48px] px-4 py-3 rounded-xl border border-slate-300 dark:border-white/15 bg-white dark:bg-[#06070A] text-slate-950 dark:text-white text-base tabular-nums"
            />
          </div>

          <div className="space-y-1.5">
            <label
              htmlFor="contact-relation"
              className="block text-sm font-semibold text-slate-800 dark:text-slate-200"
            >
              {t.contacts.relationLabel}
            </label>
            <input
              id="contact-relation"
              type="text"
              value={relationship}
              onChange={(e) => setRelationship(e.target.value)}
              placeholder={t.contacts.relationPlaceholder}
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
            <UserPlus className="w-5 h-5" aria-hidden="true" />
            <span>{t.contacts.addButton}</span>
          </button>
        </form>

        {/* Saved Contacts + Call Confirmation */}
        <div className="lg:col-span-7 space-y-4">
          {/* Explicit Confirmation Box before opening tel: dialer */}
          {confirmCallContact && (
            <div
              role="region"
              aria-labelledby="confirm-call-title"
              className="p-6 rounded-3xl bg-teal-50 dark:bg-[#0A1817] border-2 border-teal-600 dark:border-emerald-400/60 space-y-4"
            >
              <div className="space-y-1">
                <h2
                  id="confirm-call-title"
                  className="font-display text-xl font-bold text-slate-950 dark:text-white"
                >
                  {t.contacts.confirmCallTitle}
                </h2>
                <p className="text-base text-slate-800 dark:text-slate-200">
                  {t.contacts.confirmCallBody}{' '}
                  <strong className="text-slate-950 dark:text-white">
                    {confirmCallContact.name}
                  </strong>{' '}
                  <span className="tabular-nums font-bold">
                    ({confirmCallContact.phone})
                  </span>
                </p>
              </div>

              <div className="flex flex-wrap gap-3">
                <a
                  href={`tel:${confirmCallContact.phone.replace(/\s+/g, '')}`}
                  onClick={() => setConfirmCallContact(null)}
                  className="inline-flex items-center justify-center gap-2 min-h-[48px] px-5 py-3 rounded-xl font-bold bg-teal-700 text-white hover:bg-teal-800 dark:bg-emerald-400 dark:text-slate-950 dark:hover:bg-emerald-300"
                >
                  <Phone className="w-5 h-5" aria-hidden="true" />
                  <span>{t.contacts.openPhoneDialer}</span>
                </a>
                <button
                  type="button"
                  onClick={() => setConfirmCallContact(null)}
                  className="min-h-[48px] px-5 py-3 rounded-xl font-semibold bg-white text-slate-900 border border-slate-300 hover:bg-slate-100 dark:bg-[#06070A] dark:text-slate-100 dark:border-white/15 dark:hover:bg-[#131722]"
                >
                  {t.common.cancel}
                </button>
              </div>
            </div>
          )}

          <div className="bg-white dark:bg-[#0B0D12] border border-slate-200 dark:border-white/10 rounded-3xl p-6 space-y-4">
            <h2 className="font-display text-xl font-bold text-slate-950 dark:text-white">
              {t.contacts.savedListTitle}
            </h2>

            {contacts.length === 0 ? (
              <div className="p-6 rounded-2xl bg-slate-50 dark:bg-[#06070A] border border-slate-200 dark:border-white/10 text-slate-700 dark:text-slate-300 text-base leading-relaxed">
                {t.contacts.emptyState}
              </div>
            ) : (
              <div className="divide-y divide-slate-200 dark:divide-white/10">
                {contacts.map((contact) => (
                  <div
                    key={contact.id}
                    className="py-4 first:pt-0 last:pb-0 flex flex-col sm:flex-row sm:items-center justify-between gap-3"
                  >
                    <div className="space-y-0.5">
                      <p className="text-lg font-bold text-slate-950 dark:text-white">
                        {contact.name}
                        {contact.relationship && (
                          <span className="text-sm font-normal text-slate-600 dark:text-slate-400">
                            {' '}
                            · {contact.relationship}
                          </span>
                        )}
                      </p>
                      <p className="text-base text-slate-700 dark:text-slate-300 tabular-nums">
                        {contact.phone}
                      </p>
                    </div>

                    <div className="flex flex-wrap items-center gap-2">
                      <button
                        type="button"
                        onClick={() => {
                          setConfirmCallContact(contact);
                          setConfirmDeleteId(null);
                        }}
                        className="inline-flex items-center justify-center gap-2 min-h-[44px] px-4 py-2 rounded-xl font-bold bg-blue-700 text-white hover:bg-blue-800 dark:bg-sky-400 dark:text-slate-950 dark:hover:bg-sky-300 transition-colors"
                      >
                        <Phone className="w-4 h-4" aria-hidden="true" />
                        <span>{t.contacts.callButton}</span>
                      </button>

                      {confirmDeleteId === contact.id ? (
                        <div className="flex items-center gap-2">
                          <button
                            type="button"
                            onClick={() => {
                              onDeleteContact(contact.id);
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
                          onClick={() => setConfirmDeleteId(contact.id)}
                          aria-label={`${t.common.delete} ${contact.name}`}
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
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
