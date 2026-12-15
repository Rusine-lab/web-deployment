import { FormEvent, useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { ArrowUpRight, Check, Copy, Send } from 'lucide-react';
import { KENNY_PROFILE } from '../data/portfolioData';
import { ScrollFlipCard } from './ScrollPrimitives';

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
      className="py-20 sm:py-28 bg-[#252821] text-[#FAF8F3] transition-colors duration-200"
    >
      <div className="mx-auto max-w-[1220px] px-4 sm:px-6 md:px-10 space-y-12">
        <ScrollFlipCard direction="up" flipDegrees={14} distance={28}>
          <div className="max-w-2xl space-y-3">
            <div className="flex items-center gap-3">
              <span className="w-7 h-[1px] bg-[#C5A46D]" aria-hidden="true" />
              <p className="text-xs sm:text-sm font-mono text-[#C5A46D]">Contact</p>
            </div>
            <h2
              id="contact-heading"
              className="font-display text-4xl sm:text-5xl md:text-6xl font-bold tracking-tight text-[#FAF8F3] leading-[0.98]"
              style={{ textWrap: 'balance' }}
            >
              Say hello or <span className="italic font-semibold text-[#C5A46D]">start a project.</span>
            </h2>
            <p className="text-sm sm:text-base text-[#DED6C8] leading-relaxed">
              Send over a web development, Figma UI/UX, or graphic design brief—or reach out
              directly on WhatsApp for collaborations.
            </p>
          </div>
        </ScrollFlipCard>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 sm:gap-10 items-start">
          {/* Left Column: Direct Channels */}
          <ScrollFlipCard
            direction="left"
            flipDegrees={18}
            distance={30}
            className="lg:col-span-5"
          >
            <div className="editorial-card-dark divide-y divide-[#DED6C8]/15">
            {contactChannels.map((channel) => (
              <div
                key={channel.key}
                className="p-4 sm:p-5 flex flex-wrap sm:flex-nowrap items-center justify-between gap-3 sm:gap-4"
              >
                <div className="min-w-0 flex-1 space-y-0.5">
                  <div className="text-xs font-mono text-[#C5A46D]">{channel.label}</div>
                  <div className="text-sm sm:text-base font-medium text-[#FAF8F3] truncate">
                    {channel.value}
                  </div>
                </div>

                <div className="flex items-center gap-2 shrink-0">
                  <button
                    type="button"
                    onClick={() => copyValue(channel.key, channel.copyText)}
                    aria-label={`Copy ${channel.label}`}
                    className="inline-flex items-center justify-center w-10 h-10 rounded-sm border border-[#DED6C8]/20 bg-[#252821] dark:bg-[#121410] hover:border-[#C5A46D] text-[#FAF8F3] transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C5A46D]"
                  >
                    {copiedKey === channel.key ? (
                      <Check className="w-4 h-4 text-[#C5A46D]" />
                    ) : (
                      <Copy className="w-4 h-4 text-[#DED6C8]" />
                    )}
                  </button>

                  <a
                    href={channel.href}
                    target={channel.key === 'email' ? undefined : '_blank'}
                    rel={channel.key === 'email' ? undefined : 'noopener noreferrer'}
                    aria-label={channel.actionLabel}
                    className="inline-flex items-center gap-1 px-3.5 py-2 min-h-[40px] text-xs font-medium text-[#FAF8F3] bg-[#252821] dark:bg-[#121410] border border-[#DED6C8]/20 hover:border-[#A65B43] hover:bg-[#A65B43] rounded-sm transition-colors whitespace-nowrap"
                  >
                    <span>Open</span>
                    <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                  </a>
                </div>
              </div>
            ))}
            </div>
          </ScrollFlipCard>

          {/* Right Column: Interactive Contact Form */}
          <ScrollFlipCard
            direction="right"
            flipDegrees={18}
            distance={30}
            className="lg:col-span-7"
          >
            <AnimatePresence mode="wait">
              {submitted ? (
                <motion.div
                  key="submitted-state"
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -8 }}
                  transition={{ duration: 0.22 }}
                  className="editorial-card-dark border-[#C5A46D]/45 p-6 sm:p-8 space-y-6"
                >
                  <div className="inline-flex items-center gap-2 text-sm font-semibold text-[#C5A46D]">
                    <Check className="w-4 h-4" aria-hidden="true" />
                    <span>Message formatted and ready to send</span>
                  </div>

                  <div className="space-y-2">
                    <h3 className="font-display text-3xl sm:text-4xl font-bold text-[#FAF8F3] leading-tight">
                      Thanks, {name}. Send it directly through WhatsApp or Email:
                    </h3>
                    <p className="text-sm text-[#DED6C8] leading-relaxed">
                      Subject: <strong className="text-[#FAF8F3]">{resolvedSubject}</strong> ·{' '}
                      <span className="text-[#C5A46D]">{service}</span>
                    </p>
                  </div>

                  <div className="flex flex-col sm:flex-row sm:flex-wrap items-stretch sm:items-center gap-3">
                    <a
                      href={whatsappBriefUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center justify-center gap-2 px-5 py-3 min-h-[44px] text-sm font-semibold text-[#FAF8F3] bg-[#A65B43] hover:bg-[#8E4B35] rounded-sm transition-colors text-center"
                    >
                      <span>Open in WhatsApp (+250 794669455)</span>
                      <ArrowUpRight className="w-4 h-4 shrink-0" aria-hidden="true" />
                    </a>

                    <a
                      href={mailtoBriefUrl}
                      className="inline-flex items-center justify-center gap-2 px-5 py-3 min-h-[44px] text-sm font-medium text-[#FAF8F3] bg-[#252821] dark:bg-[#121410] border border-[#DED6C8]/25 hover:border-[#C5A46D] rounded-sm transition-colors text-center break-all sm:break-normal"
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
                      className="px-4 py-3 min-h-[44px] text-sm font-medium text-[#DED6C8] hover:text-[#FAF8F3] cursor-pointer text-center"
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
                  className="editorial-card-dark p-5 sm:p-7 md:p-8 space-y-5"
                >
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div className="space-y-1.5">
                      <label htmlFor="contact-name" className="block text-xs font-medium text-[#F3EBDD]">
                        Name
                      </label>
                      <input
                        id="contact-name"
                        type="text"
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        placeholder="Your name"
                        className="w-full px-3.5 py-2.5 min-h-[44px] bg-[#252821] dark:bg-[#121410] border border-[#DED6C8]/20 rounded-sm text-sm text-[#FAF8F3] placeholder:text-[#DED6C8]/50 focus:outline-none focus:ring-2 focus:ring-[#C5A46D]"
                      />
                    </div>

                    <div className="space-y-1.5">
                      <label htmlFor="contact-email" className="block text-xs font-medium text-[#F3EBDD]">
                        Email
                      </label>
                      <input
                        id="contact-email"
                        type="email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="you@example.com"
                        className="w-full px-3.5 py-2.5 min-h-[44px] bg-[#252821] dark:bg-[#121410] border border-[#DED6C8]/20 rounded-sm text-sm text-[#FAF8F3] placeholder:text-[#DED6C8]/50 focus:outline-none focus:ring-2 focus:ring-[#C5A46D]"
                      />
                    </div>
                  </div>

                  <div className="space-y-1.5">
                    <label htmlFor="contact-subject" className="block text-xs font-medium text-[#F3EBDD]">
                      Subject
                    </label>
                    <input
                      id="contact-subject"
                      type="text"
                      value={subject}
                      onChange={(e) => setSubject(e.target.value)}
                      placeholder="Website build, Figma UI, poster design, or event booking"
                      className="w-full px-3.5 py-2.5 min-h-[44px] bg-[#252821] dark:bg-[#121410] border border-[#DED6C8]/20 rounded-sm text-sm text-[#FAF8F3] placeholder:text-[#DED6C8]/50 focus:outline-none focus:ring-2 focus:ring-[#C5A46D]"
                    />
                  </div>

                  <div className="space-y-2">
                    <span className="block text-xs font-medium text-[#F3EBDD]">
                      What are we working on?
                    </span>
                    <div className="flex flex-wrap gap-2">
                      {SERVICE_OPTIONS.map((option) => {
                        const active = service === option;
                        return (
                          <button
                            key={option}
                            type="button"
                            onClick={() => setService(option)}
                            className={`px-3.5 py-2 min-h-[40px] text-xs font-medium rounded-sm border transition-colors text-left sm:whitespace-nowrap cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C5A46D] ${
                              active
                                ? 'bg-[#A65B43] text-[#FAF8F3] border-[#A65B43] font-semibold'
                                : 'bg-[#252821] dark:bg-[#121410] text-[#DED6C8] border-[#DED6C8]/20 hover:text-[#FAF8F3] hover:border-[#C5A46D]/60'
                            }`}
                          >
                            {option}
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  <div className="space-y-1.5">
                    <label htmlFor="contact-brief" className="block text-xs font-medium text-[#F3EBDD]">
                      Message
                    </label>
                    <textarea
                      id="contact-brief"
                      rows={4}
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      placeholder="Tell me a bit about the project, timeline, or event..."
                      className="w-full px-3.5 py-3 bg-[#252821] dark:bg-[#121410] border border-[#DED6C8]/20 rounded-sm text-sm text-[#FAF8F3] placeholder:text-[#DED6C8]/50 focus:outline-none focus:ring-2 focus:ring-[#C5A46D] resize-y"
                    />
                  </div>

                  {formError && (
                    <p role="alert" className="text-xs font-medium text-[#C5A46D]">
                      {formError}
                    </p>
                  )}

                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pt-1">
                    <span className="text-xs font-mono text-[#DED6C8]">
                      {contacts.email} · +250 794669455
                    </span>
                    <button
                      type="submit"
                      className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3 min-h-[44px] text-sm font-semibold text-[#FAF8F3] bg-[#A65B43] hover:bg-[#8E4B35] rounded-sm transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C5A46D] focus-visible:ring-offset-2 focus-visible:ring-offset-[#252821] dark:focus-visible:ring-offset-[#121410]"
                    >
                      <Send className="w-4 h-4" aria-hidden="true" />
                      <span>Send Message</span>
                    </button>
                  </div>
                </motion.form>
              )}
            </AnimatePresence>
          </ScrollFlipCard>
        </div>
      </div>
    </section>
  );
}
