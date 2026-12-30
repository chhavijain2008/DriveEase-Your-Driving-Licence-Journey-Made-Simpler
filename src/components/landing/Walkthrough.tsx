import { useState, type KeyboardEvent } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowLeft, ArrowRight, ClipboardCheck, Compass, FileText, FolderOpen, HelpCircle, LogIn, Play, RotateCcw, Route } from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { LANDING_COPY } from '../../lib/landingCopy';
import { ENTRY_HASH } from '../../lib/landingRoute';
import type { PageId } from '../../types/driveease';

const ICONS = [LogIn, Compass, ClipboardCheck, FolderOpen, FileText, Route, HelpCircle];
/** null opens the entry screen; the rest are existing portal pages. */
const PAGES: (PageId | null)[] = [null, 'services', 'service-finder', 'documents', 'apply', 'applications', 'help'];
const CONTROL = 'inline-flex items-center justify-center gap-2 rounded-xl px-4 py-2.5 text-sm font-semibold transition-colors disabled:opacity-40';

export function Walkthrough() {
  const { language, navigate, startTour } = useApp();
  const c = LANDING_COPY[language];
  const w = c.walk;
  const [index, setIndex] = useState(0);
  const total = w.steps.length;
  const [title, body, then] = w.steps[index];
  const Icon = ICONS[index];
  const page = PAGES[index];
  const go = (i: number) => setIndex(Math.max(0, Math.min(total - 1, i)));
  const onKeyDown = (e: KeyboardEvent) => {
    if (e.key === 'ArrowRight') go(index + 1);
    if (e.key === 'ArrowLeft') go(index - 1);
  };

  return (
    <div onKeyDown={onKeyDown}>
      <div className="flex flex-col gap-5 md:flex-row md:items-end md:justify-between">
        <div>
          <h2 className="font-display text-3xl sm:text-4xl font-semibold text-cream-light">{c.how.title}</h2>
          <p className="mt-2 max-w-[56ch] text-beige">{w.intro}</p>
        </div>
        <button type="button" onClick={startTour} className={`${CONTROL} bg-latte text-espresso hover:bg-beige`}>
          <Play className="h-4 w-4" aria-hidden="true" />{w.live}
        </button>
      </div>

      {/* Progress drawn as a road: the travelled part is solid */}
      <ol className="relative mt-10 flex justify-between">
        <li aria-hidden="true" className="absolute inset-x-4 top-1/2 border-t-2 border-dashed border-cream-light/30" />
        <li aria-hidden="true" className="absolute inset-x-4 top-1/2 h-0.5">
          <span className="block h-full bg-latte transition-[width] duration-300" style={{ width: `${(index / (total - 1)) * 100}%` }} />
        </li>
        {w.steps.map(([name], i) => (
          <li key={name} className="relative">
            <button
              type="button"
              onClick={() => go(i)}
              aria-label={`${i + 1}. ${name}`}
              aria-current={i === index ? 'step' : undefined}
              className={`flex h-9 w-9 sm:h-11 sm:w-11 items-center justify-center rounded-full border-2 text-sm font-semibold tabular-nums transition ${
                i === index ? 'scale-110 border-cream-light bg-latte text-espresso' : i < index ? 'border-latte bg-coffee text-cream-light' : 'border-cream-light/40 bg-espresso text-beige hover:border-latte'
              }`}
            >
              {i + 1}
            </button>
          </li>
        ))}
      </ol>

      <div className="mt-8 rounded-[24px] bg-cream-light p-6 sm:p-9 text-espresso shadow-warm-lg">
        <div className="min-h-[190px] sm:min-h-[140px]" aria-live="polite">
          <AnimatePresence mode="wait" initial={false}>
            <motion.div
              key={index}
              initial={{ opacity: 0, x: 24 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -24 }}
              transition={{ duration: 0.2 }}
              className="grid gap-5 md:grid-cols-[auto_1.3fr_1fr] md:gap-8"
            >
              <span className="flex h-14 w-14 items-center justify-center rounded-2xl bg-beige text-coffee">
                <Icon className="h-7 w-7" aria-hidden="true" />
              </span>
              <div>
                <h3 className="font-display text-2xl font-semibold">{title}</h3>
                <p className="mt-2 leading-relaxed text-espresso-muted">{body}</p>
              </div>
              <div className="border-t border-latte/70 pt-4 md:border-l md:border-t-0 md:pl-8 md:pt-0">
                <h4 className="text-sm font-semibold text-coffee">{w.then}</h4>
                <p className="mt-1.5 text-sm leading-relaxed text-espresso-muted">{then}</p>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
        <div className="mt-6 flex flex-wrap items-center gap-3">
          <button type="button" onClick={() => go(index - 1)} disabled={index === 0} className={`${CONTROL} border border-caramel/60`}>
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />{w.back}
          </button>
          <button type="button" onClick={() => (index === total - 1 ? go(0) : go(index + 1))} className={`${CONTROL} bg-coffee text-cream-light hover:bg-coffee-dark`}>
            {index === total - 1 ? <><RotateCcw className="h-4 w-4" aria-hidden="true" />{w.restart}</> : <>{w.next}<ArrowRight className="h-4 w-4" aria-hidden="true" /></>}
          </button>
          {index > 0 && index < total - 1 && (
            <button type="button" onClick={() => go(0)} className={`${CONTROL} text-coffee hover:bg-beige/60`}>{w.restart}</button>
          )}
          <button
            type="button"
            onClick={() => (page ? navigate(page) : void (window.location.hash = ENTRY_HASH))}
            className={`${CONTROL} sm:ml-auto text-coffee underline underline-offset-4`}
          >
            {w.open}
          </button>
        </div>
      </div>
    </div>
  );
}
