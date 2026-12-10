import React, { createContext, useCallback, useContext, useState } from 'react';

export type ConsentLevel = 'pending' | 'essential' | 'all';

interface CookieConsentContextValue {
  consent: ConsentLevel;
  bannerOpen: boolean;
  acceptAll: () => void;
  acceptEssential: () => void;
  openSettings: () => void;
}

const STORAGE_KEY = 'megadent_cookie_consent';

function readInitialConsent(): ConsentLevel {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved === 'all' || saved === 'essential') return saved;
  } catch {
    // Ignore storage access errors
  }
  return 'pending';
}

function persistConsent(level: 'essential' | 'all'): void {
  try {
    localStorage.setItem(STORAGE_KEY, level);
    document.cookie = `megadent_consent=${level}; path=/; max-age=31536000; SameSite=Lax`;
  } catch {
    // Ignore storage/cookie errors
  }
}

const CookieConsentContext = createContext<CookieConsentContextValue | undefined>(undefined);

export const CookieConsentProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [consent, setConsent] = useState<ConsentLevel>(readInitialConsent);
  const [forceOpen, setForceOpen] = useState(false);

  const acceptAll = useCallback(() => {
    persistConsent('all');
    setConsent('all');
    setForceOpen(false);
  }, []);

  const acceptEssential = useCallback(() => {
    persistConsent('essential');
    setConsent('essential');
    setForceOpen(false);
  }, []);

  const openSettings = useCallback(() => {
    setForceOpen(true);
  }, []);

  return (
    <CookieConsentContext.Provider
      value={{
        consent,
        bannerOpen: consent === 'pending' || forceOpen,
        acceptAll,
        acceptEssential,
        openSettings,
      }}
    >
      {children}
    </CookieConsentContext.Provider>
  );
};

export function useCookieConsent(): CookieConsentContextValue {
  const ctx = useContext(CookieConsentContext);
  if (!ctx) throw new Error('useCookieConsent must be used within CookieConsentProvider');
  return ctx;
}
