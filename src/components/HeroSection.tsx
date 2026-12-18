import { ArrowRight, Maximize2 } from 'lucide-react';
import type { VideoFrame } from '../data/siteContent';
import { FrameVisual } from './FrameVisual';

interface HeroSectionProps {
  heroFrame: VideoFrame;
  onOpenLightbox: () => void;
}

const FOCUS_TOPICS = [
  'Vorausschauende Arbeitssicherheit',
  'Wartung, Shop & Sanitär',
  'Diebstahl- & Sabotageschutz',
  'Qualität, Sauberkeit & Hygiene',
  'Energieeinsparung',
];

const METRICS = [
  { value: '0 Byte', label: 'Cloud-Bildtransfer · DSGVO Art. 25' },
  { value: '< 50 ms', label: 'Deterministische Echtzeit-Reaktion' },
  { value: '24 / 7', label: 'Autarker Sensorbetrieb vor Ort' },
];

export function HeroSection({ heroFrame, onOpenLightbox }: HeroSectionProps) {
  return (
    <section className="bg-white border-b border-eng-border">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* Left Column: Value Proposition */}
          <div className="lg:col-span-7 space-y-6">
            <div className="flex flex-wrap items-center gap-2 text-xs font-mono text-eng-muted">
              <span className="text-eng-navy font-semibold">DSGVO-konforme Embedded Intelligence</span>
              <span aria-hidden="true">·</span>
              <span className="text-eng-blue font-semibold">Tankstellen &amp; Petrochemie</span>
            </div>

            <h1 className="text-[clamp(2.15rem,4vw,3.25rem)] font-extrabold tracking-tight text-eng-navy leading-[1.1] text-balance">
              Embedded Intelligence für Tankstellen und Petrochemie.
            </h1>

            <p className="text-base sm:text-lg text-eng-muted leading-relaxed max-w-2xl">
              Hardware-basierte künstliche Intelligenz in Sensoren – deterministisch in Echtzeit vor Ort, autark ohne externe Serveranbindung und strikt konform zu DSGVO Art. 25. Wir greifen dabei auf bewährte, innovative Technologien zurück, die bereits bei Polizei, öffentlichen Behörden und führenden Unternehmen im Einsatz sind.
            </p>

            {/* Unboxed Clean Topic Strip */}
            <div className="flex flex-wrap items-center gap-x-4 gap-y-1.5 text-xs font-medium text-eng-navy pt-1">
              {FOCUS_TOPICS.map((topic, index) => (
                <span key={topic} className="inline-flex items-center gap-4">
                  <span>{topic}</span>
                  {index < FOCUS_TOPICS.length - 1 && (
                    <span className="text-eng-border" aria-hidden="true">/</span>
                  )}
                </span>
              ))}
            </div>

            {/* Primary & Secondary CTAs */}
            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 pt-2">
              <a
                href="#machbarkeitsbewertung"
                className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-lg bg-eng-blue hover:bg-blue-700 text-white font-semibold text-sm transition-colors whitespace-nowrap shrink-0"
              >
                <span>Kostenlose Machbarkeitsbewertung anfragen</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </a>
              <a
                href="#praxisbeispiel"
                className="inline-flex items-center justify-center gap-2 px-5 py-3.5 rounded-lg bg-white hover:bg-eng-slate text-eng-navy border border-eng-border font-semibold text-sm transition-colors whitespace-nowrap shrink-0"
              >
                <span>Praxisbeispiel ansehen</span>
              </a>
            </div>

            {/* Key Metrics Strip */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-4 border-t border-eng-border">
              {METRICS.map((metric) => (
                <div key={metric.value} className="p-3.5 rounded-lg bg-eng-slate border border-eng-border">
                  <div className="font-mono tabular-nums text-base font-bold text-eng-navy">
                    {metric.value}
                  </div>
                  <div className="text-xs text-eng-muted mt-0.5">{metric.label}</div>
                </div>
              ))}
            </div>
          </div>

          {/* Right Column: Key Frame Showcase Card */}
          <div className="lg:col-span-5">
            <div className="rounded-xl border border-eng-border bg-eng-navy text-white overflow-hidden">
              <div className="px-4 py-2.5 border-b border-slate-800 flex items-center justify-between gap-2 text-xs font-mono">
                <span className="text-eng-cyan font-semibold tabular-nums">
                  Embedded Sensor Stream · 00:35
                </span>
                <span className="text-slate-300">DSGVO-Lokal</span>
              </div>

              <div className="relative aspect-video bg-slate-900 overflow-hidden">
                <FrameVisual frame={heroFrame} objectFit="cover" />
                <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/85 via-black/45 to-transparent p-3 flex items-center justify-between gap-2">
                  <span className="font-mono text-[11px] text-emerald-300 truncate">
                    {heroFrame.telemetry}
                  </span>
                  <button
                    type="button"
                    onClick={onOpenLightbox}
                    className="inline-flex items-center gap-1.5 text-xs font-medium text-eng-cyan hover:text-white transition-colors whitespace-nowrap shrink-0"
                  >
                    <Maximize2 className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>Vergrößern</span>
                  </button>
                </div>
              </div>

              <div className="p-4 sm:p-5 bg-eng-navy space-y-1.5">
                <div className="font-mono text-[11px] text-slate-400">
                  Exemplarisches Anwendungsbeispiel · Arbeitssicherheit
                </div>
                <p className="text-sm text-slate-200 leading-relaxed">
                  Lokale Objekterkennung prüft Schutzausrüstung, Feuerlöscher und Arbeitsabläufe direkt im Sensor – ohne Speicherung personenbezogener Videodaten.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
