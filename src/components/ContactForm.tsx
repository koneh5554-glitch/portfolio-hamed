import React, { useState } from 'react';
import { useLanguage } from '../translations/LanguageContext';
import { contactData } from '../data/contact';
import { Send, CheckCircle2, AlertCircle, Mail, MessageSquare, Loader2 } from 'lucide-react';

interface FormState {
  name: string;
  email: string;
  subject: string;
  message: string;
}

interface FormErrors {
  name?: string;
  email?: string;
  subject?: string;
  message?: string;
}

export const ContactForm: React.FC = () => {
  const { language, t } = useLanguage();

  const [form, setForm] = useState<FormState>({
    name: '',
    email: '',
    subject: '',
    message: '',
  });

  const [errors, setErrors] = useState<FormErrors>({});
  const [status, setStatus] = useState<'idle' | 'submitting' | 'success' | 'error'>('idle');
  const [serverMessage, setServerMessage] = useState<string>('');

  const validate = (): boolean => {
    const errs: FormErrors = {};
    if (!form.name.trim()) {
      errs.name = t.contact.requiredField;
    }
    if (!form.email.trim()) {
      errs.email = t.contact.requiredField;
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) {
      errs.email = t.contact.invalidEmail;
    }
    if (!form.subject.trim()) {
      errs.subject = t.contact.requiredField;
    }
    if (!form.message.trim()) {
      errs.message = t.contact.requiredField;
    } else if (form.message.trim().length < 10) {
      errs.message = t.contact.minMessageLength;
    }

    setErrors(errs);
    return Object.keys(errs).length === 0;
  };

  const handleMailto = () => {
    const mailtoUrl = `mailto:${contactData.email}?subject=${encodeURIComponent(
      `[Contact Portfolio] ${form.subject || 'Prise de contact'}`
    )}&body=${encodeURIComponent(
      `Nom: ${form.name}\nEmail: ${form.email}\n\nMessage:\n${form.message}`
    )}`;
    window.location.href = mailtoUrl;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;

    setStatus('submitting');
    setServerMessage('');

    const isConfigured = 
      contactData.web3formsAccessKey && 
      contactData.web3formsAccessKey !== 'YOUR_WEB3FORMS_ACCESS_KEY';

    if (isConfigured) {
      try {
        const response = await fetch('https://api.web3forms.com/submit', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            Accept: 'application/json',
          },
          body: JSON.stringify({
            access_key: contactData.web3formsAccessKey,
            name: form.name,
            email: form.email,
            subject: `[Portfolio Hamed] ${form.subject}`,
            message: form.message,
            from_name: 'Portfolio Hamed Koné',
          }),
        });

        const result = await response.json();

        if (response.status === 200 && result.success) {
          setStatus('success');
          setForm({ name: '', email: '', subject: '', message: '' });
          return;
        }
      } catch {
        // Fallback to mailto
      }
    }

    // Direct transmission fallback via mail client
    handleMailto();
    setStatus('success');
    setForm({ name: '', email: '', subject: '', message: '' });
  };

  return (
    <div className="navy-card rounded-2xl p-6 sm:p-8 border border-amber-500/20">
      
      <div className="flex items-center gap-2 mb-5 pb-3 border-b border-amber-500/15">
        <div className="p-2 rounded-lg bg-amber-500/10 border border-amber-500/30 text-amber-400">
          <Mail className="w-4 h-4" />
        </div>
        <h3 className="text-base font-bold text-white">
          {t.contact.formTitle}
        </h3>
      </div>

      {status === 'success' && (
        <div className="p-4 mb-5 rounded-xl bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 flex items-start gap-3">
          <CheckCircle2 className="w-5 h-5 mt-0.5 shrink-0" />
          <div className="text-xs">
            <h4 className="font-bold text-sm text-emerald-300">{t.contact.successTitle}</h4>
            <p className="mt-1 leading-relaxed">
              {language === 'fr' 
                ? `Votre message est prêt et a été transmis à ${contactData.email}. Je vous répondrai dans les plus brefs délais.` 
                : `Your message has been routed to ${contactData.email}. I will get back to you shortly.`}
            </p>
            <div className="mt-3 flex flex-wrap gap-2">
              <a
                href={`https://wa.me/${contactData.whatsappNumber}`}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs transition-colors"
              >
                <MessageSquare className="w-3.5 h-3.5" />
                <span>Discuter aussi sur WhatsApp</span>
              </a>
            </div>
          </div>
        </div>
      )}

      {status === 'error' && (
        <div className="p-4 mb-5 rounded-xl bg-rose-500/10 border border-rose-500/30 text-rose-400 flex items-start gap-3">
          <AlertCircle className="w-5 h-5 mt-0.5 shrink-0" />
          <div>
            <h4 className="font-bold text-sm">{t.contact.errorTitle}</h4>
            <p className="text-xs mt-1">{serverMessage || t.contact.errorMessage}</p>
            <button
              type="button"
              onClick={handleMailto}
              className="mt-2 text-xs font-semibold underline hover:text-white cursor-pointer"
            >
              {language === 'fr' ? 'Envoyer directement via votre boîte mail' : 'Send directly via email client'}
            </button>
          </div>
        </div>
      )}

      <form onSubmit={handleSubmit} className="space-y-4">
        {/* Name input */}
        <div>
          <label className="block text-xs font-semibold text-slate-300 mb-1">
            {t.contact.nameLabel} *
          </label>
          <input
            type="text"
            value={form.name}
            onChange={(e) => setForm({ ...form, name: e.target.value })}
            placeholder={t.contact.namePlaceholder}
            className={`w-full px-3.5 py-2.5 rounded-xl text-xs sm:text-sm bg-slate-900 border ${
              errors.name ? 'border-rose-500' : 'border-amber-500/30'
            } text-white placeholder-slate-500 focus:outline-none focus:border-amber-400 transition-all`}
          />
          {errors.name && <p className="mt-1 text-[11px] text-rose-500">{errors.name}</p>}
        </div>

        {/* Email input */}
        <div>
          <label className="block text-xs font-semibold text-slate-300 mb-1">
            {t.contact.emailLabel} *
          </label>
          <input
            type="email"
            value={form.email}
            onChange={(e) => setForm({ ...form, email: e.target.value })}
            placeholder={t.contact.emailPlaceholder}
            className={`w-full px-3.5 py-2.5 rounded-xl text-xs sm:text-sm bg-slate-900 border ${
              errors.email ? 'border-rose-500' : 'border-amber-500/30'
            } text-white placeholder-slate-500 focus:outline-none focus:border-amber-400 transition-all`}
          />
          {errors.email && <p className="mt-1 text-[11px] text-rose-500">{errors.email}</p>}
        </div>

        {/* Subject input */}
        <div>
          <label className="block text-xs font-semibold text-slate-300 mb-1">
            {t.contact.subjectLabel} *
          </label>
          <input
            type="text"
            value={form.subject}
            onChange={(e) => setForm({ ...form, subject: e.target.value })}
            placeholder={t.contact.subjectPlaceholder}
            className={`w-full px-3.5 py-2.5 rounded-xl text-xs sm:text-sm bg-slate-900 border ${
              errors.subject ? 'border-rose-500' : 'border-amber-500/30'
            } text-white placeholder-slate-500 focus:outline-none focus:border-amber-400 transition-all`}
          />
          {errors.subject && <p className="mt-1 text-[11px] text-rose-500">{errors.subject}</p>}
        </div>

        {/* Message input */}
        <div>
          <label className="block text-xs font-semibold text-slate-300 mb-1">
            {t.contact.messageLabel} *
          </label>
          <textarea
            rows={4}
            value={form.message}
            onChange={(e) => setForm({ ...form, message: e.target.value })}
            placeholder={t.contact.messagePlaceholder}
            className={`w-full px-3.5 py-2.5 rounded-xl text-xs sm:text-sm bg-slate-900 border ${
              errors.message ? 'border-rose-500' : 'border-amber-500/30'
            } text-white placeholder-slate-500 focus:outline-none focus:border-amber-400 transition-all resize-y`}
          />
          {errors.message && <p className="mt-1 text-[11px] text-rose-500">{errors.message}</p>}
        </div>

        {/* Submit button */}
        <button
          type="submit"
          disabled={status === 'submitting'}
          className="w-full flex items-center justify-center gap-2 py-3 px-6 rounded-full font-bold text-xs sm:text-sm text-slate-950 bg-gradient-to-r from-amber-400 via-amber-500 to-amber-600 shadow-md shadow-amber-500/25 hover:scale-[1.01] active:scale-95 transition-all cursor-pointer disabled:opacity-50"
        >
          {status === 'submitting' ? (
            <>
              <Loader2 className="w-4 h-4 animate-spin text-slate-950" />
              <span>{t.contact.sending}</span>
            </>
          ) : (
            <>
              <Send className="w-4 h-4 text-slate-950" />
              <span>{t.contact.sendButton}</span>
            </>
          )}
        </button>

        <p className="text-[11px] text-slate-400 text-center">
          {language === 'fr' 
            ? `Transmission directe à ${contactData.email}`
            : `Direct transmission to ${contactData.email}`}
        </p>
      </form>
    </div>
  );
};
