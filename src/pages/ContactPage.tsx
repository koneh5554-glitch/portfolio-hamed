import React, { useState } from 'react';
import { useLanguage } from '../translations/LanguageContext';
import { ContactForm } from '../components/ContactForm';
import { contactData } from '../data/contact';
import { profileData } from '../data/profile';
import { 
  Mail, 
  Phone, 
  MapPin, 
  MessageSquare, 
  Copy, 
  Check, 
  Send
} from 'lucide-react';
import { GithubIcon, LinkedinIcon } from '../components/SocialIcons';

export const ContactPage: React.FC = () => {
  const { t } = useLanguage();
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = () => {
    navigator.clipboard.writeText(contactData.email);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const whatsappLink = `https://wa.me/${contactData.whatsappNumber}`;
  const phoneClean = contactData.phone.replace(/\s+/g, '');

  return (
    <div className="space-y-6">
      {/* Header Banner */}
      <div className="navy-card rounded-2xl p-6 sm:p-8 relative overflow-hidden">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-bold bg-amber-500/10 text-amber-400 border border-amber-500/30 mb-2">
          <Send className="w-4 h-4" />
          <span>Échange & Opportunités</span>
        </div>
        <h1 className="text-2xl sm:text-3xl font-black text-white tracking-tight">
          {t.contact.title}
        </h1>
        <p className="text-xs sm:text-sm text-slate-300 mt-1 max-w-2xl leading-relaxed">
          {t.contact.subtitle}
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Left Column: Direct Info Cards & Channels */}
        <div className="lg:col-span-5 space-y-4">
          <div className="navy-card rounded-2xl p-6 border border-amber-500/20">
            <h2 className="text-base font-bold text-white mb-4 pb-2 border-b border-amber-500/15">
              {t.contact.directContactTitle}
            </h2>

            <div className="space-y-3">
              {/* Email item */}
              <div className="flex items-start justify-between gap-3 p-3 rounded-xl bg-slate-900 border border-amber-500/20">
                <div className="flex items-center gap-3">
                  <div className="p-2 rounded-lg bg-amber-500/10 border border-amber-500/30 text-amber-400">
                    <Mail className="w-4 h-4" />
                  </div>
                  <div>
                    <span className="block text-[10px] text-slate-400">Email</span>
                    <a
                      href={`mailto:${contactData.email}`}
                      className="text-xs font-bold text-white hover:text-amber-300 transition-colors"
                    >
                      {contactData.email}
                    </a>
                  </div>
                </div>
                <button
                  onClick={handleCopyEmail}
                  className="p-1.5 rounded-lg text-slate-400 hover:text-amber-400 hover:bg-slate-800 transition-colors"
                  title="Copier l'email"
                >
                  {copied ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
                </button>
              </div>

              {/* Phone item */}
              <div className="flex items-center gap-3 p-3 rounded-xl bg-slate-900 border border-amber-500/20">
                <div className="p-2 rounded-lg bg-amber-500/10 border border-amber-500/30 text-amber-400">
                  <Phone className="w-4 h-4" />
                </div>
                <div>
                  <span className="block text-[10px] text-slate-400">Téléphone</span>
                  <a
                    href={`tel:${phoneClean}`}
                    className="text-xs font-bold text-white hover:text-amber-300 transition-colors"
                  >
                    {contactData.phone}
                  </a>
                </div>
              </div>

              {/* Location */}
              <div className="flex items-center gap-3 p-3 rounded-xl bg-slate-900 border border-amber-500/20">
                <div className="p-2 rounded-lg bg-amber-500/10 border border-amber-500/30 text-amber-400">
                  <MapPin className="w-4 h-4" />
                </div>
                <div>
                  <span className="block text-[10px] text-slate-400">Localisation</span>
                  <span className="text-xs font-bold text-white">
                    {profileData.academic.institutionShort}, Yamoussoukro, Côte d&apos;Ivoire
                  </span>
                </div>
              </div>
            </div>

            {/* Instant messaging / WhatsApp */}
            <div className="mt-5 pt-4 border-t border-amber-500/15">
              <span className="block text-[11px] font-semibold text-slate-400 mb-2">
                Échange instantané
              </span>
              <a
                href={whatsappLink}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center gap-2 w-full py-2.5 px-4 rounded-xl bg-emerald-600/20 hover:bg-emerald-600/30 text-emerald-400 border border-emerald-500/30 font-bold text-xs transition-all shadow-sm"
              >
                <MessageSquare className="w-4 h-4" />
                <span>Discuter directement sur WhatsApp</span>
              </a>
            </div>

            {/* Social profiles */}
            <div className="mt-5 pt-4 border-t border-amber-500/15">
              <span className="block text-[11px] font-semibold text-slate-400 mb-2">
                Réseaux professionnels
              </span>
              <div className="flex gap-2">
                <a
                  href="https://linkedin.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 px-3 py-2 rounded-xl bg-slate-900 border border-amber-500/20 text-slate-300 hover:text-white hover:border-amber-400 text-xs font-medium transition-all"
                >
                  <LinkedinIcon className="w-4 h-4 text-amber-400" />
                  <span>LinkedIn</span>
                </a>
                <a
                  href={contactData.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 px-3 py-2 rounded-xl bg-slate-900 border border-amber-500/20 text-slate-300 hover:text-white hover:border-amber-400 text-xs font-medium transition-all"
                >
                  <GithubIcon className="w-4 h-4 text-amber-400" />
                  <span>GitHub</span>
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* Right Column: Contact Form */}
        <div className="lg:col-span-7">
          <ContactForm />
        </div>
      </div>
    </div>
  );
};
