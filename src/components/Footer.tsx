import type { LegalDocType } from '../data/siteContent';

interface FooterProps {
  onOpenLegal: (type: LegalDocType) => void;
  onOpenCookieSettings: () => void;
}

export function Footer({ onOpenLegal, onOpenCookieSettings }: FooterProps) {
  return (
    <footer className="bg-white border-t border-eng-border py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-eng-muted">
        <div className="flex items-center gap-2">
          <span className="font-bold text-eng-navy">SiteBridge AI UG (haftungsbeschränkt)</span>
          <span aria-hidden="true">·</span>
          <span>DSGVO-konforme Embedded Intelligence</span>
        </div>
        <nav className="flex flex-wrap items-center justify-center gap-5" aria-label="Rechtliche Hinweise">
          <button
            type="button"
            onClick={() => onOpenLegal('impressum')}
            className="hover:text-eng-blue transition-colors whitespace-nowrap"
          >
            Impressum
          </button>
          <button
            type="button"
            onClick={() => onOpenLegal('datenschutz')}
            className="hover:text-eng-blue transition-colors whitespace-nowrap"
          >
            Datenschutz
          </button>
          <button
            type="button"
            onClick={() => onOpenLegal('cookies')}
            className="hover:text-eng-blue transition-colors whitespace-nowrap"
          >
            Cookies
          </button>
          <button
            type="button"
            onClick={onOpenCookieSettings}
            className="hover:text-eng-blue transition-colors whitespace-nowrap"
          >
            Cookie-Einstellungen
          </button>
        </nav>
      </div>
    </footer>
  );
}
