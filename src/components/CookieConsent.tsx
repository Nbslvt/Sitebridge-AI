import { useEffect, useState } from 'react';
import { Cookie, ShieldCheck, SlidersHorizontal, X } from 'lucide-react';

export interface CookiePreferences {
  necessary: true;
  analytics: boolean;
  externalMedia: boolean;
  decidedAt: string;
}

const STORAGE_KEY = 'sitebridge_cookie_consent_v1';

export function loadStoredConsent(): CookiePreferences | null {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as Partial<CookiePreferences>;
    if (typeof parsed.analytics !== 'boolean' || typeof parsed.externalMedia !== 'boolean') {
      return null;
    }
    return {
      necessary: true,
      analytics: parsed.analytics,
      externalMedia: parsed.externalMedia,
      decidedAt: typeof parsed.decidedAt === 'string' ? parsed.decidedAt : new Date().toISOString(),
    };
  } catch {
    return null;
  }
}

export function saveStoredConsent(prefs: Omit<CookiePreferences, 'necessary' | 'decidedAt'>): CookiePreferences {
  const full: CookiePreferences = {
    necessary: true,
    analytics: prefs.analytics,
    externalMedia: prefs.externalMedia,
    decidedAt: new Date().toISOString(),
  };
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(full));
  } catch {
    // Ignore storage quota errors in restricted browsers
  }
  return full;
}

interface CookieBannerProps {
  visible: boolean;
  onAcceptNecessary: () => void;
  onAcceptAll: () => void;
  onOpenSettings: () => void;
  onOpenPrivacy: () => void;
}

export function CookieBanner({
  visible,
  onAcceptNecessary,
  onAcceptAll,
  onOpenSettings,
  onOpenPrivacy,
}: CookieBannerProps) {
  if (!visible) return null;

  return (
    <aside
      role="region"
      aria-label="Cookie- und Datenschutzeinstellungen"
      className="fixed bottom-2.5 inset-x-2.5 sm:inset-x-auto sm:right-4 sm:bottom-4 sm:max-w-lg z-40 rounded-xl bg-white border border-eng-border shadow-lg p-3.5 sm:p-4 space-y-2.5"
    >
      <div className="flex items-start gap-2">
        <Cookie className="w-4 h-4 text-eng-blue mt-0.5 shrink-0" aria-hidden="true" />
        <div className="space-y-0.5 text-xs text-eng-muted leading-snug">
          <p className="font-semibold text-eng-navy">
            Datenschutz &amp; Cookies (§ 25 TDDDG)
          </p>
          <p>
            Nur technisch notwendige Speicherung für Ihre Einwilligung – kein Tracking.{' '}
            <button
              type="button"
              onClick={onOpenPrivacy}
              className="text-eng-blue font-semibold hover:underline"
            >
              Datenschutz
            </button>
          </p>
        </div>
      </div>

      <div className="flex flex-wrap items-center gap-2 pt-1">
        <button
          type="button"
          onClick={onAcceptNecessary}
          className="flex-1 min-w-[130px] px-3.5 py-2 rounded-lg border border-eng-border bg-eng-slate hover:bg-slate-200 text-eng-navy text-xs font-semibold transition-colors whitespace-nowrap"
        >
          Nur notwendige
        </button>
        <button
          type="button"
          onClick={onAcceptAll}
          className="flex-1 min-w-[130px] px-3.5 py-2 rounded-lg bg-eng-blue hover:bg-blue-700 text-white text-xs font-semibold transition-colors whitespace-nowrap"
        >
          Alle akzeptieren
        </button>
        <button
          type="button"
          onClick={onOpenSettings}
          className="inline-flex items-center justify-center gap-1.5 px-3 py-2 rounded-lg border border-eng-border bg-white hover:bg-eng-slate text-eng-navy text-xs font-semibold transition-colors whitespace-nowrap"
        >
          <SlidersHorizontal className="w-3.5 h-3.5" aria-hidden="true" />
          <span>Einstellungen</span>
        </button>
      </div>
    </aside>
  );
}

interface CookieSettingsModalProps {
  isOpen: boolean;
  currentPrefs: CookiePreferences | null;
  onSave: (prefs: { analytics: boolean; externalMedia: boolean }) => void;
  onClose: () => void;
  onOpenLegal: (type: 'impressum' | 'datenschutz' | 'cookies') => void;
}

export function CookieSettingsModal({
  isOpen,
  currentPrefs,
  onSave,
  onClose,
  onOpenLegal,
}: CookieSettingsModalProps) {
  const [analytics, setAnalytics] = useState(false);
  const [externalMedia, setExternalMedia] = useState(false);

  useEffect(() => {
    if (isOpen) {
      setAnalytics(currentPrefs?.analytics ?? false);
      setExternalMedia(currentPrefs?.externalMedia ?? false);
    }
  }, [isOpen, currentPrefs]);

  useEffect(() => {
    if (!isOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Cookie-Einstellungen verwalten"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
      className="fixed inset-0 z-50 bg-eng-navy/80 backdrop-blur-sm flex items-center justify-center p-4"
    >
      <div className="max-w-xl w-full rounded-xl bg-white border border-eng-border p-6 space-y-5 shadow-xl">
        <div className="flex items-start justify-between gap-3 border-b border-eng-border pb-3">
          <div className="space-y-1">
            <h3 className="text-lg font-bold text-eng-navy">
              Cookie- &amp; Datenschutzeinstellungen
            </h3>
            <p className="text-xs text-eng-muted">
              Verwalten Sie Ihre Einwilligung gemäß § 25 TDDDG und Art. 6 Abs. 1 DSGVO. Sie können Ihre Auswahl jederzeit ändern oder widerrufen.
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Schließen"
            className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg bg-eng-slate hover:bg-slate-200 text-xs font-semibold text-eng-navy transition-colors shrink-0"
          >
            <span>Schließen</span>
            <X className="w-3.5 h-3.5" aria-hidden="true" />
          </button>
        </div>

        <div className="space-y-3 max-h-[55vh] overflow-y-auto pr-1">
          {/* Strictly Necessary */}
          <div className="rounded-lg border border-eng-border bg-eng-slate p-4 space-y-1.5">
            <div className="flex items-center justify-between gap-3">
              <div className="flex items-center gap-2 font-semibold text-sm text-eng-navy">
                <ShieldCheck className="w-4 h-4 text-eng-blue shrink-0" aria-hidden="true" />
                <span>Technisch notwendig (§ 25 Abs. 2 Nr. 2 TDDDG)</span>
              </div>
              <span className="font-mono text-xs font-semibold text-eng-blue whitespace-nowrap">
                Immer aktiv
              </span>
            </div>
            <p className="text-xs text-eng-muted leading-relaxed">
              Speichert ausschließlich Ihre Einwilligungs- oder Ablehnungsentscheidung lokal im Browser (<code className="font-mono text-eng-navy">localStorage</code>). Keine Übermittlung an Dritte.
            </p>
          </div>

          {/* Optional Analytics */}
          <label className="block rounded-lg border border-eng-border bg-white p-4 space-y-1.5 cursor-pointer">
            <div className="flex items-center justify-between gap-3">
              <span className="font-semibold text-sm text-eng-navy">
                Statistik &amp; Reichweitenmessung (Optional)
              </span>
              <input
                type="checkbox"
                checked={analytics}
                onChange={(e) => setAnalytics(e.target.checked)}
                className="w-4 h-4 accent-eng-blue"
              />
            </div>
            <p className="text-xs text-eng-muted leading-relaxed">
              Standardmäßig deaktiviert. Auf dieser statischen Website sind aktuell keine Analyse-Dienste aktiv. Rechtsgrundlage bei Auswahl: § 25 Abs. 1 TDDDG, Art. 6 Abs. 1 lit. a DSGVO.
            </p>
          </label>

          {/* Optional External Media */}
          <label className="block rounded-lg border border-eng-border bg-white p-4 space-y-1.5 cursor-pointer">
            <div className="flex items-center justify-between gap-3">
              <span className="font-semibold text-sm text-eng-navy">
                Externe Medien (Optional)
              </span>
              <input
                type="checkbox"
                checked={externalMedia}
                onChange={(e) => setExternalMedia(e.target.checked)}
                className="w-4 h-4 accent-eng-blue"
              />
            </div>
            <p className="text-xs text-eng-muted leading-relaxed">
              Standardmäßig deaktiviert. Alle Schriftarten und Bilder werden lokal ausgeliefert, sodass keine Drittanbieter-Verbindungen aufgebaut werden.
            </p>
          </label>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-3 pt-3 border-t border-eng-border">
          <div className="flex items-center gap-3 text-xs text-eng-muted">
            <button
              type="button"
              onClick={() => onOpenLegal('datenschutz')}
              className="hover:text-eng-blue underline-offset-2 hover:underline"
            >
              Datenschutz
            </button>
            <button
              type="button"
              onClick={() => onOpenLegal('cookies')}
              className="hover:text-eng-blue underline-offset-2 hover:underline"
            >
              Cookie-Details
            </button>
            <button
              type="button"
              onClick={() => onOpenLegal('impressum')}
              className="hover:text-eng-blue underline-offset-2 hover:underline"
            >
              Impressum
            </button>
          </div>

          <div className="flex flex-wrap items-center gap-2 ml-auto">
            <button
              type="button"
              onClick={() => onSave({ analytics: false, externalMedia: false })}
              className="px-3.5 py-2 rounded-lg border border-eng-border bg-eng-slate hover:bg-slate-200 text-eng-navy text-xs font-semibold transition-colors whitespace-nowrap"
            >
              Nur notwendige
            </button>
            <button
              type="button"
              onClick={() => onSave({ analytics, externalMedia })}
              className="px-4 py-2 rounded-lg bg-eng-blue hover:bg-blue-700 text-white text-xs font-semibold transition-colors whitespace-nowrap"
            >
              Auswahl speichern
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
