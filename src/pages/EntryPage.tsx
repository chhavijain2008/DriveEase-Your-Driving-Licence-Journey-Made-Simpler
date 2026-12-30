import { useEffect, useState, type FormEvent } from 'react';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { LANDING_COPY } from '../lib/landingCopy';
import { LANDING_HASH } from '../lib/landingRoute';
import { BrandLogo } from '../components/ui/BrandLogo';
import { LanguageSwitcher } from '../components/ui/LanguageSwitcher';

/** Public demonstration credentials. This is not authentication and protects nothing. */
const DEMO = { email: 'demo@driveease.in', mobile: '9876543210', password: 'drive123' };
const INPUT = 'mt-1.5 w-full rounded-xl border border-latte bg-cream px-3.5 py-3 text-base focus:border-coffee';
const BUTTON = 'w-full inline-flex items-center justify-center gap-2 rounded-xl px-5 py-3 text-sm font-semibold transition-colors disabled:opacity-50';

export function EntryPage() {
  const { language, navigate, setDemoMode, authReady, user, isAuthBusy, signInWithGoogle } = useApp();
  const c = LANDING_COPY[language].entry;
  const [id, setId] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState(false);
  const [usedGoogle, setUsedGoogle] = useState(false);

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'auto' });
  }, []);
  useEffect(() => {
    if (usedGoogle && user) navigate('home');
  }, [usedGoogle, user, navigate]);

  const openDemo = () => {
    setDemoMode(true);
    navigate('home');
  };
  const submit = (e: FormEvent) => {
    e.preventDefault();
    const name = id.trim().toLowerCase();
    if ((name === DEMO.email || name === DEMO.mobile) && password === DEMO.password) openDemo();
    else setError(true);
  };

  return (
    <div className="min-h-screen text-espresso">
      <header className="border-b border-beige-deep/70 bg-cream/95">
        <div className="max-w-[960px] mx-auto flex h-16 items-center justify-between px-4 sm:px-6">
          <a href={`#${LANDING_HASH}`} aria-label="DriveEase" className="rounded-lg"><BrandLogo size="md" /></a>
          <LanguageSwitcher compact />
        </div>
      </header>
      <main className="max-w-[960px] mx-auto px-4 sm:px-6 py-10 sm:py-16">
        <a href={`#${LANDING_HASH}`} className="inline-flex items-center gap-1.5 text-sm font-semibold text-coffee">
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />{c.back}
        </a>
        <h1 className="mt-4 font-display text-4xl font-semibold">{c.title}</h1>
        <p className="mt-2 text-espresso-muted">{c.sub}</p>

        <div className="mt-8 grid overflow-hidden rounded-[24px] border border-latte/70 shadow-warm-md md:grid-cols-[1.2fr_1fr]">
          <form onSubmit={submit} noValidate className="bg-cream-light p-6 sm:p-9">
            <h2 className="font-display text-2xl font-semibold">{c.login}</h2>
            <label className="mt-5 block text-sm font-semibold">
              {c.id}
              <input className={INPUT} autoComplete="username" value={id} onChange={(e) => { setId(e.target.value); setError(false); }} />
            </label>
            <label className="mt-4 block text-sm font-semibold">
              {c.password}
              <input type="password" className={INPUT} autoComplete="off" value={password} onChange={(e) => { setPassword(e.target.value); setError(false); }} />
            </label>
            {error && <p role="alert" className="mt-3 text-sm text-status-action">{c.error}</p>}
            <button type="submit" disabled={!authReady} className={`${BUTTON} mt-5 bg-coffee text-cream-light hover:bg-coffee-dark`}>
              {c.submit}<ArrowRight className="h-4 w-4" aria-hidden="true" />
            </button>
            <div className="mt-4 rounded-xl bg-beige/60 p-3.5 text-sm">
              <p><strong>{c.creds}:</strong> {DEMO.email} / {DEMO.password}</p>
              <button type="button" onClick={() => { setId(DEMO.email); setPassword(DEMO.password); setError(false); }} className="mt-1 font-semibold text-coffee underline underline-offset-4">
                {c.fill}
              </button>
              <p className="mt-2 text-xs text-espresso-muted">{c.note}</p>
            </div>
            {window.location.protocol !== 'file:' && (
              <button type="button" disabled={!authReady || isAuthBusy} onClick={() => { setUsedGoogle(true); void signInWithGoogle(); }} className={`${BUTTON} mt-3 border border-caramel/60`}>
                {c.google}
              </button>
            )}
          </form>
          <div className="flex flex-col justify-center bg-espresso p-6 sm:p-9 text-cream-light">
            <h2 className="font-display text-2xl font-semibold">{c.demoTitle}</h2>
            <p className="mt-3 text-sm leading-relaxed text-beige">{c.demoBody}</p>
            <button type="button" disabled={!authReady} onClick={openDemo} className={`${BUTTON} mt-6 bg-latte text-espresso hover:bg-beige`}>
              {c.demo}<ArrowRight className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>
        </div>
      </main>
    </div>
  );
}
