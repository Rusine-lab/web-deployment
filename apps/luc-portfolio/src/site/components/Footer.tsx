import { ArrowUpRight, Moon, Sun } from 'lucide-react';
import { KENNY_PROFILE, SectionId } from '../data/portfolioData';
import { BrandLogo } from './BrandLogo';

interface FooterProps {
  theme: 'light' | 'dark';
  onToggleTheme: () => void;
  onNavigate: (target: SectionId) => void;
  onOpenPhotoUpload: () => void;
}

const FOOTER_LINKS: Array<{ id: SectionId; label: string }> = [
  { id: 'hero', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'skills', label: 'Skills' },
  { id: 'projects', label: 'Projects' },
  { id: 'experience', label: 'Experience' },
  { id: 'hobbies', label: 'Hobbies' },
  { id: 'contact', label: 'Contact' },
];

export function Footer({
  theme,
  onToggleTheme,
  onNavigate,
  onOpenPhotoUpload,
}: FooterProps) {
  const { contacts } = KENNY_PROFILE;
  const isDark = theme === 'dark';

  return (
    <footer className="relative z-10 border-t border-[#DED6C8]/15 bg-[#252821] text-[#FAF8F3] pt-12 pb-20 sm:pt-16 sm:pb-20 transition-colors duration-200">
      <div className="mx-auto max-w-[1220px] px-4 sm:px-6 md:px-10 space-y-10">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div className="space-y-3">
            <h2 className="font-display text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight text-[#FAF8F3] leading-[0.98]">
              Let’s talk about your next project.
            </h2>
            <div className="flex items-center gap-2.5 text-xs sm:text-sm text-[#DED6C8]">
              <BrandLogo size="sm" inverted />
              <span>
                {KENNY_PROFILE.fullName} ({KENNY_PROFILE.moniker}) · Kigali, Rwanda
              </span>
            </div>
          </div>

          <button
            type="button"
            onClick={() => onNavigate('contact')}
            className="inline-flex items-center gap-2 self-start md:self-auto px-5 py-2.5 min-h-[44px] rounded-sm bg-[#2C3028] dark:bg-[#1A1C17] border border-[#DED6C8]/20 hover:border-[#A65B43] hover:bg-[#A65B43] text-sm font-medium text-[#FAF8F3] transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C5A46D]"
          >
            <span>Get in touch</span>
            <ArrowUpRight className="w-4 h-4 text-[#C5A46D]" aria-hidden="true" />
          </button>
        </div>

        {/* Direct Links Row */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 sm:gap-8 pt-8 border-t border-[#DED6C8]/15 text-sm">
          <div className="space-y-1">
            <div className="text-xs font-mono text-[#C5A46D]">Socials</div>
            <div className="text-[#FAF8F3] flex flex-wrap items-center gap-2">
              <a
                href={contacts.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-[#D47E63] underline underline-offset-4 transition-colors"
              >
                IG: {contacts.instagramHandle}
              </a>
              <span aria-hidden="true" className="text-[#DED6C8]/45">
                ·
              </span>
              <a
                href={contacts.xUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-[#D47E63] underline underline-offset-4 transition-colors"
              >
                X: {contacts.xHandle}
              </a>
              <span aria-hidden="true" className="text-[#DED6C8]/45">
                ·
              </span>
              <a
                href={contacts.facebookUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-[#D47E63] underline underline-offset-4 transition-colors"
              >
                FB: {contacts.facebookName}
              </a>
            </div>
          </div>

          <div className="space-y-1">
            <div className="text-xs font-mono text-[#C5A46D]">Email</div>
            <a
              href={`mailto:${contacts.email}`}
              className="block text-[#FAF8F3] hover:text-[#D47E63] transition-colors break-all"
            >
              {contacts.email}
            </a>
          </div>

          <div className="space-y-1">
            <div className="text-xs font-mono text-[#C5A46D]">WhatsApp &amp; Phone</div>
            <a
              href={`https://wa.me/${contacts.whatsappRaw}`}
              target="_blank"
              rel="noopener noreferrer"
              className="block text-[#FAF8F3] hover:text-[#D47E63] transition-colors tabular-nums"
            >
              +250 794669455
            </a>
          </div>
        </div>

        {/* Bottom Legal + Quick Navigation */}
        <div className="pt-6 border-t border-[#DED6C8]/15 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-[#DED6C8]">
          <span>
            © {new Date().getFullYear()} {KENNY_PROFILE.fullName} · Kigali, Rwanda
          </span>

          <nav aria-label="Footer navigation" className="flex flex-wrap items-center gap-x-5 gap-y-2 text-[#FAF8F3]/85">
            {FOOTER_LINKS.map((link) => (
              <button
                key={link.id}
                type="button"
                onClick={() => onNavigate(link.id)}
                className="py-1.5 hover:text-[#C5A46D] transition-colors whitespace-nowrap cursor-pointer"
              >
                {link.label}
              </button>
            ))}
            <button
              type="button"
              onClick={onOpenPhotoUpload}
              className="py-1.5 text-[#C5A46D] underline underline-offset-4 hover:text-[#FAF8F3] transition-colors whitespace-nowrap cursor-pointer"
            >
              Upload Photos
            </button>
            <button
              type="button"
              onClick={onToggleTheme}
              aria-pressed={isDark}
              className="inline-flex items-center gap-1.5 py-1.5 text-[#FAF8F3] hover:text-[#C5A46D] transition-colors whitespace-nowrap cursor-pointer"
            >
              {isDark ? (
                <>
                  <Sun className="w-3.5 h-3.5 text-[#C5A46D]" aria-hidden="true" />
                  <span>Light Mode</span>
                </>
              ) : (
                <>
                  <Moon className="w-3.5 h-3.5 text-[#C5A46D]" aria-hidden="true" />
                  <span>Dark Mode</span>
                </>
              )}
            </button>
          </nav>
        </div>
      </div>
    </footer>
  );
}
