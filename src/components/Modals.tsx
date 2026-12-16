import { useEffect } from 'react';
import { ArrowLeft, ArrowRight, X } from 'lucide-react';
import { LEGAL_TEXTS, type LegalDocType, type VideoFrame } from '../data/siteContent';
import { FrameVisual } from './FrameVisual';

interface LightboxModalProps {
  isOpen: boolean;
  frame: VideoFrame;
  onClose: () => void;
  onPrev: () => void;
  onNext: () => void;
}

export function LightboxModal({
  isOpen,
  frame,
  onClose,
  onPrev,
  onNext,
}: LightboxModalProps) {
  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowLeft') onPrev();
      if (e.key === 'ArrowRight') onNext();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose, onPrev, onNext]);

  if (!isOpen) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={frame.title}
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
      className="fixed inset-0 z-50 bg-eng-navy/95 backdrop-blur-sm flex items-center justify-center p-4"
    >
      <div className="max-w-5xl w-full rounded-xl bg-slate-900 border border-slate-700 overflow-hidden shadow-2xl">
        <div className="px-4 py-3 border-b border-slate-800 flex items-center justify-between gap-3">
          <div className="font-mono tabular-nums text-xs text-eng-cyan">
            {frame.timestamp} · {frame.fileName}
          </div>
          <button
            type="button"
            onClick={onClose}
            className="inline-flex items-center gap-1.5 px-3 py-1 rounded-lg bg-slate-800 hover:bg-slate-700 text-white text-xs font-semibold transition-colors"
          >
            <span>Schließen</span>
            <X className="w-3.5 h-3.5" aria-hidden="true" />
          </button>
        </div>

        <div className="bg-black aspect-video flex items-center justify-center overflow-hidden">
          <FrameVisual frame={frame} objectFit="contain" />
        </div>

        <div className="p-4 sm:p-5 bg-slate-900 border-t border-slate-800 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="space-y-1">
            <h4 className="text-base font-bold text-white">{frame.title}</h4>
            <p className="text-xs sm:text-sm text-slate-300">{frame.description}</p>
          </div>
          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={onPrev}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-slate-800 hover:bg-slate-700 text-white text-xs font-semibold transition-colors whitespace-nowrap"
            >
              <ArrowLeft className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Zurück</span>
            </button>
            <button
              type="button"
              onClick={onNext}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-slate-800 hover:bg-slate-700 text-white text-xs font-semibold transition-colors whitespace-nowrap"
            >
              <span>Weiter</span>
              <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

interface LegalModalProps {
  activeType: LegalDocType | null;
  onSelectType: (type: LegalDocType) => void;
  onOpenCookieSettings: () => void;
  onClose: () => void;
}

export function LegalModal({
  activeType,
  onSelectType,
  onOpenCookieSettings,
  onClose,
}: LegalModalProps) {
  useEffect(() => {
    if (!activeType) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [activeType, onClose]);

  if (!activeType) return null;

  const entry = LEGAL_TEXTS[activeType];

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={entry.title}
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
      className="fixed inset-0 z-50 bg-eng-navy/80 backdrop-blur-sm flex items-center justify-center p-4"
    >
      <div className="max-w-3xl w-full rounded-xl bg-white border border-eng-border p-6 space-y-4 shadow-xl">
        <div className="flex items-start justify-between gap-4 border-b border-eng-border pb-3">
          <div className="space-y-1">
            <h3 className="text-lg font-bold text-eng-navy">{entry.title}</h3>
            <p className="text-xs text-eng-muted">{entry.subtitle}</p>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg bg-eng-slate hover:bg-slate-200 text-xs font-semibold text-eng-navy transition-colors shrink-0"
          >
            <span>Schließen</span>
            <X className="w-3.5 h-3.5" aria-hidden="true" />
          </button>
        </div>

        {/* Quick switcher tabs between Impressum, Datenschutz, Cookies */}
        <div className="flex flex-wrap gap-1.5 p-1 bg-eng-slate border border-eng-border rounded-lg">
          {(
            [
              { key: 'impressum', label: 'Impressum (§ 5 DDG)' },
              { key: 'datenschutz', label: 'Datenschutz (DSGVO)' },
              { key: 'cookies', label: 'Cookies (§ 25 TDDDG)' },
            ] as const
          ).map((tab) => {
            const active = activeType === tab.key;
            return (
              <button
                key={tab.key}
                type="button"
                onClick={() => onSelectType(tab.key)}
                className={`px-3 py-1.5 rounded-md text-xs font-semibold transition-colors whitespace-nowrap ${
                  active
                    ? 'bg-eng-navy text-white'
                    : 'text-eng-navy hover:bg-white'
                }`}
              >
                {tab.label}
              </button>
            );
          })}
        </div>

        <div className="text-sm text-eng-muted space-y-4 leading-relaxed max-h-[58vh] overflow-y-auto pr-1">
          {entry.sections.map((section) => (
            <div key={section.heading} className="space-y-1.5">
              <h4 className="font-semibold text-eng-navy text-sm">{section.heading}</h4>
              {section.lines.map((line) => (
                <p key={line} className="text-xs sm:text-sm text-eng-muted leading-relaxed">
                  {line}
                </p>
              ))}
            </div>
          ))}
        </div>

        <div className="pt-3 border-t border-eng-border flex items-center justify-between gap-3 text-xs">
          <button
            type="button"
            onClick={() => {
              onClose();
              onOpenCookieSettings();
            }}
            className="text-eng-blue font-semibold hover:underline"
          >
            Cookie-Einstellungen anpassen
          </button>
          <button
            type="button"
            onClick={onClose}
            className="px-4 py-2 rounded-lg bg-eng-navy hover:bg-slate-800 text-white font-semibold transition-colors"
          >
            Verstanden
          </button>
        </div>
      </div>
    </div>
  );
}
