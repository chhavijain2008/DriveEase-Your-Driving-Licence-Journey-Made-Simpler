import { useEffect, useState } from 'react';

/** The landing page owns the empty hash (fresh visit) and `#welcome`. Every other hash is a portal route. */
export const LANDING_HASH = 'welcome';
export const OPEN_ASSISTANT_EVENT = 'driveease:open-assistant';

export const ENTRY_HASH = 'enter';

const currentRoute = () => window.location.hash.replace(/^#\/?/, '').trim().toLowerCase();

/** Which screen the hash points at: public landing, entry (login/demo) or the portal. */
export function useScreen() {
  const read = () => {
    const route = currentRoute();
    if (route === '' || route === LANDING_HASH) return 'landing' as const;
    return route === ENTRY_HASH ? ('entry' as const) : ('portal' as const);
  };
  const [screen, setScreen] = useState(read);
  useEffect(() => {
    const sync = () => setScreen(read());
    window.addEventListener('hashchange', sync);
    return () => window.removeEventListener('hashchange', sync);
  }, []);
  return screen;
}
