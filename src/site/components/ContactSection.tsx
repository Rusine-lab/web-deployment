import { FormEvent, useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { ArrowUpRight, Check, Copy, Send } from 'lucide-react';
import { KENNY_PROFILE } from '../data/portfolioData';

interface ContactSectionProps {
  preselectedService?: string;
}

const SERVICE_OPTIONS = [
  'Frontend Web Development',
  'Figma UI/UX & Design Systems',
  'Graphic & Brand Design',
  'Complete Brand & Web Launch',
];

export function ContactSection({ preselectedService }: ContactSectionProps) {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [subject, setSubject] = useState('');
  const [service, setService] = useState(preselectedService || SERVICE_OPTIONS[0]);
  const [message, setMessage] = useState('');
  const [formError, setFormError] = useState('');
  const [submitted, setSubmitted] = useState(false);
  const [copiedKey, setCopiedKey] = useState<string | null>(null);

  useEffect(() => {
    if (preselectedService && SERVICE_OPTIONS.includes(preselectedService)) {
      setService(preselectedService);
      setSubject((prev) => prev || `Inquiry: ${preselectedService}`);
    }
  }, [preselectedService]);

  const copyValue = async (key: string, value: string) => {
    try {
      await navigator.clipboard.writeText(value);
      setCopiedKey(key);
      setTimeout(() => setCopiedKey(null), 2200);
    } catch {
      setCopiedKey(null);
    }
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !email.trim() || !subject.trim() || !message.trim()) {
      setFormError('Please add your name, email, subject, and message.');
      return;
    }
    setFormError('');
    setSubmitted(true);
  };

  const { contacts } = KENNY_PROFILE;

  const contactChannels = [
    {
      key: 'email',
      label: 'Email',
      value: contacts.email,
      href: `mailto:${contacts.email}`,
      actionLabel: 'Send email',
      copyText: contacts.email,
    },
    {
      key: 'whatsapp',
      label: 'WhatsApp',
      value: '+250 794669455',
      href: `https://wa.me/${contacts.whatsappRaw}`,
      actionLabel: 'Chat on WhatsApp',
      copyText: '+250 794669455',
    },
    {
      key: 'instagram',
      label: 'Instagram',
      value: contacts.instagramHandle,
      href: contacts.instagramUrl,
      actionLabel: 'Open Instagram profile',
      copyText: contacts.instagramHandle,
    },
    {
      key: 'x',
      label: 'X (Twitter)',
      value: contacts.xHandle,
      href: contacts.xUrl,
      actionLabel: 'Find on X',
      copyText: contacts.xHandle,
    },
    {
      key: 'facebook',
      label: 'Facebook',
      value: contacts.facebookName,
      href: contacts.facebookUrl,
      actionLabel: 'Find on Facebook',
      copyText: contacts.facebookName,
    },
  ];

  const resolvedSubject = subject.trim() || `${service} — ${name}`;

  const whatsappBriefUrl = `https://wa.me/${contacts.whatsappRaw}?text=${encodeURIComponent(
    `Hello IRIHO Kennedy Kenny (Sir Kenny), I am ${name} (${email}).\nSubject: ${resolvedSubject}\nFocus: ${service}\n\n${message}`
  )}`;

  const mailtoBriefUrl = `mailto:${contacts.email}?subject=${encodeURIComponent(
    resolvedSubject
  )}&body=${encodeURIComponent(
    `Name: ${name}\nEmail: ${email}\nFocus Area: ${service}\n\n${message}`
  )}`;

  return (
    <section
      id="contact"
      aria-labelledby="contact-heading"
      className="py-14 sm:py-20 bg-[#121311] text-[#F4F4F0] transition-colors duration-200"
    >
      <div className="mx-auto max-w-[1220px] px-4 sm:px-6 md:px-10 space-y-10">
        <div className="max-w-2xl space-y-3">
          <p className="text-xs font-mono text-[#EE4B2F]">06 / Contact</p>
          <h2
            id="contact-heading"
            className="font-display text-3xl sm:text-5xl font-bold tracking-tight text-[#F4F4F0] leading-[1.0]"
            style={{ textWrap: 'balance' }}
          >
            Say hello or start a project.
          </h2>
          <p className="text-sm sm:text-base text-[#A6A69E] leading-relaxed">
            Available for frontend engineering, Figma systems, and brand design commissions.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 sm:gap-10 items-start">
          {/* Left Column: Direct Channels */}
          <div className="lg:col-span-5 studio-surface-dark divide-y divide-[#2C2F2A]">
            {contactChannels.map((channel) => (
              <div
                key={channel.key}
                className="p-4 sm:p-5 flex flex-wrap sm:flex-nowrap items-center justify-between gap-3 sm:gap-4"
              >
                <div className="min-w-0 flex-1 space-y-0.5">
                  <div className="text-xs font-mono text-[#EE4B2F]">{channel.label}</div>
                  <div className="text-sm sm:text-base font-medium text-[#F4F4F0] truncate">
                    {channel.value}
                  </div>
                </div>

                <div className="flex items-center gap-2 shrink-0">
                  <button
                    type="button"
                    onClick={() => copyValue(channel.key, channel.copyText)}
                    aria-label={`Copy ${channel.label}`}
                    className="inline-flex items-center justify-center w-10 h-10 rounded-[2px] border border-[#2C2F2A] bg-[#0D0E0D] hover:border-[#EE4B2F] text-[#F4F4F0] transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#EE4B2F]"
                  >
                    {copiedKey === channel.key ? (
                      <Check className="w-4 h-4 text-[#EE4B2F]" />
                    ) : (
                      <Copy className="w-4 h-4 text-[#A6A69E]" />
                    )}
                  </button>

                  <a
                    href={channel.href}
                    target={channel.key === 'email' ? undefined : '_blank'}
                    rel={channel.key === 'email' ? undefined : 'noopener noreferrer'}
                    aria-label={channel.actionLabel}
                    className="inline-flex items-center gap-1 px-3.5 py-2 min-h-[40px] text-xs font-medium text-[#F4F4F0] bg-[#0D0E0D] border border-[#2C2F2A] hover:border-[#EE4B2F] hover:bg-[#EE4B2F] hover:text-white rounded-[2px] transition-colors whitespace-nowrap"
                  >
                    <span>Open</span>
                    <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                  </a>
                </div>
              </div>
            ))}
          </div>

          {/* Right Column: Interactive Contact Form */}
          <div className="lg:col-span-7">
            <AnimatePresence mode="wait">
              {submitted ? (
                <motion.div
                  key="submitted-state"
                  initial={{ opacity: 0, y: 6 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -6 }}
                  transition={{ duration: 0.2 }}
                  className="studio-surface-dark border-[#EE4B2F]/50 p-6 sm:p-8 space-y-6"
                >
                  <div className="inline-flex items-center gap-2 text-sm font-semibold text-[#EE4B2F]">
                    <Check className="w-4 h-4" aria-hidden="true" />
                    <span>Message formatted and ready to send</span>
                  </div>

                  <div className="space-y-2">
                    <h3 className="font-display text-2xl sm:text-3xl font-bold text-[#F4F4F0] leading-tight">
                      Thanks, {name}. Send it directly through WhatsApp or Email:
                    </h3>
                    <p className="text-sm text-[#A6A69E] leading-relaxed">
                      Subject: <strong className="text-[#F4F4F0]">{resolvedSubject}</strong> ·{' '}
                      <span className="text-[#EE4B2F]">{service}</span>
                    </p>
                  </div>

                  <div className="flex flex-col sm:flex-row sm:flex-wrap items-stretch sm:items-center gap-3">
                    <a
                      href={whatsappBriefUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center justify-center gap-2 px-5 py-3 min-h-[44px] text-sm font-semibold text-white bg-[#EE4B2F] hover:bg-[#D9381E] rounded-[2px] transition-colors text-center"
                    >
                      <span>Open in WhatsApp (+250 794669455)</span>
                      <ArrowUpRight className="w-4 h-4 shrink-0" aria-hidden="true" />
                    </a>

                    <a
                      href={mailtoBriefUrl}
                      className="inline-flex items-center justify-center gap-2 px-5 py-3 min-h-[44px] text-sm font-medium text-[#F4F4F0] bg-[#0D0E0D] border border-[#2C2F2A] hover:border-[#EE4B2F] rounded-[2px] transition-colors text-center break-all sm:break-normal"
                    >
                      <span>Open Email ({contacts.email})</span>
                    </a>

                    <button
                      type="button"
                      onClick={() => {
                        setSubmitted(false);
                        setName('');
                        setEmail('');
                        setSubject('');
                        setMessage('');
                      }}
                      className="px-4 py-3 min-h-[44px] text-sm font-medium text-[#A6A69E] hover:text-[#F4F4F0] cursor-pointer text-center"
                    >
                      Edit note
                    </button>
                  </div>
                </motion.div>
              ) : (
                <motion.form
                  key="form-state"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.18 }}
                  onSubmit={handleSubmit}
                  noValidate
                  className="studio-surface-dark p-5 sm:p-7 md:p-8 space-y-5"
                >
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div className="space-y-1.5">
                      <label htmlFor="contact-name" className="block text-xs font-medium text-[#F4F4F0]">
                        Name
                      </label>
                      <input
                        id="contact-name"
                        type="text"
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        placeholder="Your name"
                        className="w-full px-3.5 py-2.5 min-h-[44px] bg-[#0D0E0D] border border-[#2C2F2A] rounded-[2px] text-sm text-[#F4F4F0] placeholder:text-[#75756E] focus:outline-none focus:ring-2 focus:ring-[#EE4B2F]"
                      />
                    </div>

                    <div className="space-y-1.5">
                      <label htmlFor="contact-email" className="block text-xs font-medium text-[#F4F4F0]">
                        Email
                      </label>
                      <input
                        id="contact-email"
                        type="email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="you@example.com"
                        className="w-full px-3.5 py-2.5 min-h-[44px] bg-[#0D0E0D] border border-[#2C2F2A] rounded-[2px] text-sm text-[#F4F4F0] placeholder:text-[#75756E] focus:outline-none focus:ring-2 focus:ring-[#EE4B2F]"
                      />
                    </div>
                  </div>

                  <div className="space-y-1.5">
                    <label htmlFor="contact-subject" className="block text-xs font-medium text-[#F4F4F0]">
                      Subject
                    </label>
                    <input
                      id="contact-subject"
                      type="text"
                      value={subject}
                      onChange={(e) => setSubject(e.target.value)}
                      placeholder="Website build, Figma UI, poster design, or event booking"
                      className="w-full px-3.5 py-2.5 min-h-[44px] bg-[#0D0E0D] border border-[#2C2F2A] rounded-[2px] text-sm text-[#F4F4F0] placeholder:text-[#75756E] focus:outline-none focus:ring-2 focus:ring-[#EE4B2F]"
                    />
                  </div>

                  <div className="space-y-2">
                    <span className="block text-xs font-medium text-[#F4F4F0]">
                      Scope
                    </span>
                    <div className="flex flex-wrap gap-2">
                      {SERVICE_OPTIONS.map((option) => {
                        const active = service === option;
                        return (
                          <button
                            key={option}
                            type="button"
                            onClick={() => setService(option)}
                            className={`px-3.5 py-2 min-h-[40px] text-xs font-medium rounded-[2px] border transition-colors text-left sm:whitespace-nowrap cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#EE4B2F] ${
                              active
                                ? 'bg-[#EE4B2F] text-white border-[#EE4B2F] font-semibold'
                                : 'bg-[#0D0E0D] text-[#A6A69E] border-[#2C2F2A] hover:text-[#F4F4F0] hover:border-[#EE4B2F]/60'
                            }`}
                          >
                            {option}
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  <div className="space-y-1.5">
                    <label htmlFor="contact-brief" className="block text-xs font-medium text-[#F4F4F0]">
                      Message
                    </label>
                    <textarea
                      id="contact-brief"
                      rows={4}
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      placeholder="Tell me a bit about the project, timeline, or event..."
                      className="w-full px-3.5 py-3 bg-[#0D0E0D] border border-[#2C2F2A] rounded-[2px] text-sm text-[#F4F4F0] placeholder:text-[#75756E] focus:outline-none focus:ring-2 focus:ring-[#EE4B2F] resize-y"
                    />
                  </div>

                  {formError && (
                    <p role="alert" className="text-xs font-medium text-[#EE4B2F]">
                      {formError}
                    </p>
                  )}

                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pt-1">
                    <span className="text-xs font-mono text-[#A6A69E]">
                      {contacts.email} · +250 794669455
                    </span>
                    <button
                      type="submit"
                      className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3 min-h-[44px] text-sm font-semibold text-white bg-[#EE4B2F] hover:bg-[#D9381E] rounded-[2px] transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#EE4B2F]"
                    >
                      <Send className="w-4 h-4" aria-hidden="true" />
                      <span>Send Message</span>
                    </button>
                  </div>
                </motion.form>
              )}
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
}
