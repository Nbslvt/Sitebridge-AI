import { useState } from 'react';
import { ArrowRight, Menu, X } from 'lucide-react';

const NAV_LINKS = [
  { href: '#leistungen', label: 'Einsatzfelder' },
  { href: '#praxisbeispiel', label: 'Praxisbeispiel' },
  { href: '#branchen', label: 'Branchen' },
  { href: '#vorgehen', label: 'Vorgehen' },
];

export function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 bg-white/95 backdrop-blur border-b border-eng-border">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-8">
        {/* Zone 1: Clean single-line brand wordmark */}
        <a
          href="#"
          className="inline-flex items-center gap-2.5 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-eng-blue rounded-md"
        >
          <span className="w-8 h-8 rounded-lg bg-eng-navy flex items-center justify-center border border-eng-border shrink-0">
            <svg className="w-4 h-4" viewBox="0 0 32 32" fill="none" aria-hidden="true">
              <path
                d="M13 8H8.5C6.8 8 5.5 9.3 5.5 11C5.5 12.7 6.8 14 8.5 14H11.5C13.2 14 14.5 15.3 14.5 17C14.5 18.7 13.2 20 11.5 20H5.5"
                stroke="#009EE3"
                strokeWidth="2.6"
                strokeLinecap="round"
              />
              <path d="M17.5 23L20.5 7" stroke="#FFFFFF" strokeWidth="2" strokeLinecap="round" />
              <path
                d="M21 8H24.5C26.2 8 27.5 9.2 27.5 10.8C27.5 12.2 26.5 13.3 25.1 13.6C26.7 13.9 27.8 15.1 27.8 16.7C27.8 18.5 26.4 20 24.5 20H21V8Z"
                stroke="#0066FF"
                strokeWidth="2.4"
                strokeLinejoin="round"
              />
            </svg>
          </span>
          <span className="font-extrabold tracking-tight text-eng-navy text-lg">
            SiteBridge <span className="text-eng-blue">AI</span>
          </span>
        </a>

        {/* Zone 2: 4 concise single-line text nav links */}
        <nav className="hidden lg:flex items-center gap-7 text-sm font-medium text-eng-muted" aria-label="Hauptnavigation">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="hover:text-eng-navy hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0"
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Zone 3: 1 primary CTA + mobile menu toggle */}
        <div className="flex items-center gap-3 shrink-0">
          <a
            href="#machbarkeitsbewertung"
            className="hidden sm:inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-eng-blue hover:bg-blue-700 text-white text-sm font-semibold transition-colors whitespace-nowrap shrink-0"
          >
            <span>Machbarkeitsbewertung</span>
            <ArrowRight className="w-4 h-4" aria-hidden="true" />
          </a>

          <button
            type="button"
            aria-label={mobileMenuOpen ? 'Menü schließen' : 'Menü öffnen'}
            aria-expanded={mobileMenuOpen}
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            className="lg:hidden p-2.5 rounded-lg border border-eng-border text-eng-navy hover:bg-eng-slate transition-colors"
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileMenuOpen && (
        <div className="lg:hidden border-t border-eng-border bg-white px-4 py-4 space-y-1.5">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={() => setMobileMenuOpen(false)}
              className="block py-2.5 px-3 rounded-lg text-sm font-medium text-eng-navy hover:bg-eng-slate"
            >
              {link.label}
            </a>
          ))}
          <a
            href="#machbarkeitsbewertung"
            onClick={() => setMobileMenuOpen(false)}
            className="block mt-2 py-2.5 px-4 rounded-lg bg-eng-blue text-white text-center text-sm font-semibold"
          >
            Machbarkeitsbewertung anfragen
          </a>
        </div>
      )}
    </header>
  );
}
