import { useEffect, useState, type ReactNode } from 'react';
import { motion } from 'framer-motion';
import {
  Accessibility, ArrowRight, BookOpen, CalendarCheck, Car, Check, ClipboardCheck, Copy,
  FileCheck2, Globe, HelpCircle, Languages, MapPin, Menu, MessageCircleQuestion,
  RefreshCw, Route, X,
} from 'lucide-react';
import { useApp } from '../context/AppContext';
import { ASSET_PATHS, LICENCE_SERVICES } from '../data/officialData';
import { LANDING_COPY } from '../lib/landingCopy';
import { ENTRY_HASH, OPEN_ASSISTANT_EVENT } from '../lib/landingRoute';
import { Walkthrough } from '../components/landing/Walkthrough';
import { BrandLogo } from '../components/ui/BrandLogo';
import { LanguageSwitcher } from '../components/ui/LanguageSwitcher';
import { DrivingLicence3DCard } from '../components/ui/DrivingLicence3DCard';
import { SafeImage } from '../components/ui/SafeImage';

const SERVICE_ICONS: Record<string, typeof Car> = {
  book: BookOpen, car: Car, refresh: RefreshCw, copy: Copy, 'map-pin': MapPin, globe: Globe,
};
const WHY_ICONS = [ClipboardCheck, FileCheck2, Route, CalendarCheck, Languages, Accessibility];

const BUTTON = 'inline-flex items-center justify-center gap-2 rounded-xl font-semibold transition-colors';
const PRIMARY = `${BUTTON} bg-coffee text-cream-light hover:bg-coffee-dark shadow-warm-sm`;
const SECONDARY = `${BUTTON} border border-caramel/60 bg-cream-light text-espresso hover:bg-beige/60`;
const WRAP = 'max-w-[1120px] mx-auto px-4 sm:px-6 lg:px-8';
const H2 = 'font-display text-2xl sm:text-3xl font-semibold text-espresso';

const scrollToSection = (id: string) => {
  const el = document.getElementById(id);
  el?.scrollIntoView({ block: 'start' });
  el?.focus({ preventScroll: true });
};

function Section({ id, className = '', children }: { id: string; className?: string; children: ReactNode }) {
  return (
    <section id={id} tabIndex={-1} className={`scroll-mt-20 py-14 sm:py-20 focus:outline-none ${className}`}>
      <div className={WRAP}>{children}</div>
    </section>
  );
}

export function LandingPage() {
  const { language, navigate } = useApp();
  const c = LANDING_COPY[language];
  const [menuOpen, setMenuOpen] = useState(false);
  const enter = () => { window.location.hash = ENTRY_HASH; };
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'auto' });
  }, []);

  const links = [
    ['landing-home', c.nav.home],
    ['landing-services', c.nav.services],
    ['landing-how', c.nav.how],
    ['landing-help', c.nav.help],
  ];
  const goTo = (id: string) => {
    setMenuOpen(false);
    scrollToSection(id);
  };

  return (
    <div id="driveease-landing" className="min-h-screen text-espresso">
      <button type="button" onClick={() => scrollToSection('landing-home')} className="sr-only focus:not-sr-only focus:absolute focus:z-50 focus:m-2 focus:rounded-lg focus:bg-espresso focus:px-4 focus:py-2 focus:text-cream-light">
        {c.skip}
      </button>
      <header className="sticky top-0 z-30 border-b border-beige-deep/70 bg-cream/95 backdrop-blur-md">
        <div className={`${WRAP} flex h-16 items-center justify-between gap-3`}>
          <button type="button" onClick={() => goTo('landing-home')} aria-label="DriveEase" className="rounded-lg">
            <BrandLogo size="md" />
          </button>
          <nav aria-label="Main" className="hidden lg:flex items-center gap-1">
            {links.map(([id, label]) => (
              <button key={id} type="button" onClick={() => goTo(id)} className="rounded-lg px-3 py-2 text-sm font-medium text-espresso-muted hover:bg-beige/60 hover:text-espresso">
                {label}
              </button>
            ))}
          </nav>
          <div className="flex items-center gap-2">
            <LanguageSwitcher compact />
            <div className="hidden sm:block">
              <button type="button" onClick={enter} className={`${PRIMARY} px-4 py-2 text-sm whitespace-nowrap`}>
                {c.nav.enter}
              </button>
            </div>
            <button type="button" onClick={() => setMenuOpen((o) => !o)} aria-expanded={menuOpen} aria-controls="landing-menu" aria-label={c.nav.menu} className="lg:hidden rounded-lg border border-beige-deep bg-cream-light p-2">
              {menuOpen ? <X className="h-5 w-5" aria-hidden="true" /> : <Menu className="h-5 w-5" aria-hidden="true" />}
            </button>
          </div>
        </div>
        {menuOpen && (
          <nav id="landing-menu" aria-label={c.nav.menu} className="lg:hidden border-t border-beige-deep/70 bg-cream-light px-4 py-3">
            {links.map(([id, label]) => (
              <button key={id} type="button" onClick={() => goTo(id)} className="block w-full rounded-lg px-3 py-3 text-left text-sm font-medium hover:bg-beige/60">
                {label}
              </button>
            ))}
            <button type="button" onClick={enter} className={`${PRIMARY} mt-2 w-full px-4 py-3 text-sm`}>{c.nav.enter}</button>
          </nav>
        )}
      </header>

      <main>
        <Section id="landing-home" className="!py-10 sm:!py-16">
          <div className="grid items-center gap-10 lg:grid-cols-[1.05fr_1fr] lg:gap-14">
            <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.4 }}>
              <p className="text-sm font-semibold text-coffee">{c.hero.eyebrow}</p>
              <h1 className="mt-3 font-display text-4xl sm:text-5xl lg:text-[56px] font-semibold leading-[1.1] tracking-tight text-balance">{c.hero.title}</h1>
              <p className="mt-5 max-w-[52ch] text-base sm:text-lg leading-relaxed text-espresso-muted">{c.hero.body}</p>
              <div className="mt-7 flex flex-col sm:flex-row gap-3">
                <button type="button" onClick={enter} className={`${PRIMARY} px-6 py-3`}>
                  {c.hero.enter} <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </button>
                <button type="button" onClick={() => scrollToSection('landing-how')} className={`${SECONDARY} px-6 py-3`}>{c.how.title}</button>
              </div>
              <ul className="mt-7 flex flex-wrap gap-x-5 gap-y-2 text-sm text-espresso-muted">
                {c.hero.points.map((p) => (
                  <li key={p} className="inline-flex items-center gap-1.5">
                    <Check className="h-4 w-4 text-status-done" aria-hidden="true" />{p}
                  </li>
                ))}
              </ul>
            </motion.div>
            <div className="relative">
              <SafeImage src={ASSET_PATHS.roadTest} alt={c.hero.photoAlt} className="h-56 sm:h-80 w-full rounded-[24px] border border-latte/70 object-cover shadow-warm-md" />
              <div className="relative -mt-16 px-4 sm:-mt-24 sm:ml-auto sm:max-w-[390px] sm:pr-5">
                <DrivingLicence3DCard compact interactiveLabel={false} />
              </div>
            </div>
          </div>
        </Section>

        <Section id="landing-how" className="bg-espresso">
          <Walkthrough />
        </Section>

        <Section id="landing-services" className="border-y border-beige-deep/60 bg-cream-light/80">
          <h2 className={H2}>{c.services.title}</h2>
          <p className="mt-2 text-espresso-muted">{c.services.body}</p>
          <ul className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {LICENCE_SERVICES.map((service) => {
              const Icon = SERVICE_ICONS[service.iconKey] ?? Car;
              const [name, description] = c.services.items[service.id] ?? [service.shortTitle, ''];
              return (
                <li key={service.id}>
                  <button type="button" onClick={() => navigate('apply', { serviceId: service.id })} className="group flex h-full w-full flex-col items-start rounded-[18px] border border-beige-deep bg-cream-light p-5 text-left shadow-warm-sm transition hover:-translate-y-0.5 hover:border-caramel hover:shadow-warm-md">
                    <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-beige text-coffee">
                      <Icon className="h-5 w-5" aria-hidden="true" />
                    </span>
                    <span className="mt-4 font-display text-lg font-semibold">{name}</span>
                    <span className="mt-1.5 flex-1 text-sm leading-relaxed text-espresso-muted">{description}</span>
                    <span className="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-coffee">
                      {c.services.start}
                      <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" aria-hidden="true" />
                    </span>
                  </button>
                </li>
              );
            })}
          </ul>
          <div className="mt-6 flex flex-col sm:flex-row gap-3">
            <button type="button" onClick={() => navigate('services', { category: 'all' })} className={`${SECONDARY} px-5 py-2.5 text-sm`}>{c.services.all}</button>
            <button type="button" onClick={() => navigate('service-finder')} className={`${BUTTON} px-3 py-2.5 text-sm text-coffee underline underline-offset-4 hover:text-espresso`}>{c.services.unsure}</button>
          </div>
        </Section>

        <Section id="landing-why" className="border-y border-beige-deep/60 bg-beige/40">
          <h2 className={H2}>{c.why.title}</h2>
          <p className="mt-2 text-espresso-muted">{c.why.body}</p>
          <ul className="mt-8 grid gap-x-10 gap-y-7 sm:grid-cols-2 lg:grid-cols-3">
            {c.why.items.map(([title, body], i) => {
              const Icon = WHY_ICONS[i];
              return (
                <li key={title} className="flex gap-3.5 border-t border-latte/70 pt-5">
                  <Icon className="mt-0.5 h-5 w-5 shrink-0 text-coffee" aria-hidden="true" />
                  <div>
                    <h3 className="font-semibold">{title}</h3>
                    <p className="mt-1 text-sm leading-relaxed text-espresso-muted">{body}</p>
                  </div>
                </li>
              );
            })}
          </ul>
        </Section>

        <Section id="landing-help">
          <div className="flex flex-col gap-6 rounded-[24px] border border-latte/70 bg-cream-light p-6 sm:p-9 shadow-warm-sm lg:flex-row lg:items-center lg:justify-between">
            <div>
              <h2 className={H2}>{c.help.title}</h2>
              <p className="mt-2 text-espresso-muted">{c.help.body}</p>
            </div>
            <div className="flex flex-col sm:flex-row gap-3">
              <button type="button" onClick={() => navigate('help')} className={`${PRIMARY} px-5 py-3 text-sm`}>
                <HelpCircle className="h-4 w-4" aria-hidden="true" />{c.help.faq}
              </button>
              <button type="button" onClick={() => window.dispatchEvent(new Event(OPEN_ASSISTANT_EVENT))} className={`${SECONDARY} px-5 py-3 text-sm`}>
                <MessageCircleQuestion className="h-4 w-4" aria-hidden="true" />{c.help.assistant}
              </button>
            </div>
          </div>
        </Section>
      </main>

      <footer className="border-t border-beige-deep bg-cream-light pt-12 pb-24">
        <div className={`${WRAP} grid gap-8 md:grid-cols-[1.2fr_0.8fr_1.6fr]`}>
          <div>
            <BrandLogo size="md" />
            <p className="mt-3 text-sm text-espresso-muted">{c.footer.tagline}</p>
          </div>
          <nav aria-label={c.footer.links}>
            <h2 className="text-sm font-semibold">{c.footer.links}</h2>
            <ul className="mt-3 space-y-2 text-sm text-espresso-muted">
              {links.map(([id, label]) => (
                <li key={id}><button type="button" onClick={() => goTo(id)} className="hover:text-espresso hover:underline">{label}</button></li>
              ))}
              <li><button type="button" onClick={enter} className="hover:text-espresso hover:underline">{c.nav.enter}</button></li>
            </ul>
          </nav>
          <div>
            <h2 className="text-sm font-semibold">{c.footer.important}</h2>
            <p className="mt-3 text-sm leading-relaxed text-espresso-muted">{c.footer.disclaimer}</p>
            <a href="https://parivahan.gov.in" target="_blank" rel="noopener noreferrer" className="mt-3 inline-block text-sm font-semibold text-coffee underline underline-offset-4">
              {c.footer.official}
            </a>
          </div>
        </div>
      </footer>
    </div>
  );
}
