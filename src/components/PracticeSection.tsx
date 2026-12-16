import { useState } from 'react';
import { ArrowLeft, ArrowRight, Maximize2 } from 'lucide-react';
import type { FramePhase, VideoFrame } from '../data/siteContent';
import { FrameVisual } from './FrameVisual';

interface PracticeSectionProps {
  frames: VideoFrame[];
  activeIndex: number;
  onSelectIndex: (index: number) => void;
  onOpenLightbox: (index: number) => void;
}

const FILTER_OPTIONS: { key: 'all' | FramePhase; label: string }[] = [
  { key: 'all', label: 'Alle (5)' },
  { key: 'vorbereitung', label: 'Vorbereitung & PSA' },
  { key: 'freimessung', label: 'Freimessung' },
  { key: 'tankeinstieg', label: 'Protokollierung' },
];

export function PracticeSection({
  frames,
  activeIndex,
  onSelectIndex,
  onOpenLightbox,
}: PracticeSectionProps) {
  const [activeFilter, setActiveFilter] = useState<'all' | FramePhase>('all');

  const activeFrame = frames[activeIndex] ?? frames[0];

  const handleFilterChange = (filterKey: 'all' | FramePhase) => {
    setActiveFilter(filterKey);
    const firstMatch = frames.findIndex((f) => filterKey === 'all' || f.phase === filterKey);
    if (firstMatch !== -1) {
      onSelectIndex(firstMatch);
    }
  };

  const visibleFrames = frames
    .map((frame, index) => ({ frame, index }))
    .filter(({ frame }) => activeFilter === 'all' || frame.phase === activeFilter);

  return (
    <section id="praxisbeispiel" className="bg-white border-b border-eng-border py-14 lg:py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        {/* Section Header + Filter Segmented Controls */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4">
          <div className="space-y-2 max-w-3xl">
            <div className="font-mono text-xs font-semibold text-eng-blue">
              Exemplarisches Anwendungsbeispiel · Fokus Arbeitssicherheit (HSSE)
            </div>
            <h2 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-eng-navy text-balance">
              Echtzeit-Überwachung einer Tankstellen-Schachtbaustelle
            </h2>
            <p className="text-sm sm:text-base text-eng-muted">
              Das folgende Beispiel zeigt exemplarisch die Anwendung im Bereich Arbeitssicherheit anhand von fünf realen Einsatz-Aufnahmen (<code className="font-mono text-eng-navy">10s</code>, <code className="font-mono text-eng-navy">20s</code>, <code className="font-mono text-eng-navy">35s</code>, <code className="font-mono text-eng-navy">48s</code> und <code className="font-mono text-eng-navy">01:10</code>).
            </p>
          </div>

          <div className="flex flex-wrap gap-1.5 p-1 bg-eng-slate border border-eng-border rounded-lg shrink-0">
            {FILTER_OPTIONS.map((opt) => {
              const active = activeFilter === opt.key;
              return (
                <button
                  key={opt.key}
                  type="button"
                  onClick={() => handleFilterChange(opt.key)}
                  className={`px-3 py-1.5 rounded-md text-xs font-semibold transition-colors whitespace-nowrap shrink-0 ${
                    active
                      ? 'bg-eng-navy text-white'
                      : 'text-eng-navy hover:bg-white'
                  }`}
                >
                  {opt.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Large Stage Detail Viewer */}
        <div className="rounded-xl border border-eng-border bg-eng-slate overflow-hidden">
          <div className="grid grid-cols-1 lg:grid-cols-12">
            <div className="lg:col-span-8 bg-eng-navy relative aspect-video overflow-hidden">
              <FrameVisual frame={activeFrame} objectFit="cover" />
              <div className="absolute top-3 left-3 px-2.5 py-1 rounded bg-eng-navy/90 border border-slate-700 font-mono tabular-nums text-xs text-eng-cyan">
                {activeFrame.timestamp}
              </div>
              <button
                type="button"
                onClick={() => onOpenLightbox(activeIndex)}
                className="absolute bottom-3 right-3 inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-eng-navy/90 hover:bg-eng-blue text-white border border-slate-700 text-xs font-semibold transition-colors whitespace-nowrap shrink-0"
              >
                <Maximize2 className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Vollbild-Ansicht</span>
              </button>
            </div>

            <div className="lg:col-span-4 p-6 flex flex-col justify-between space-y-5 bg-white border-t lg:border-t-0 lg:border-l border-eng-border">
              <div className="space-y-3">
                <div className="flex items-center justify-between gap-2 text-xs font-mono">
                  <span className="font-semibold text-eng-blue">{activeFrame.phaseLabel}</span>
                  <span className="tabular-nums text-eng-muted">
                    Aufnahme {activeIndex + 1} / {frames.length}
                  </span>
                </div>
                <h3 className="text-lg font-bold text-eng-navy leading-snug">
                  {activeFrame.title}
                </h3>
                <p className="text-sm text-eng-muted leading-relaxed">
                  {activeFrame.description}
                </p>
              </div>

              <div className="space-y-3 pt-4 border-t border-eng-border">
                <div className="p-3 rounded-lg bg-eng-slate border border-eng-border font-mono text-xs text-eng-navy">
                  {activeFrame.telemetry}
                </div>
                <div className="flex items-center justify-between gap-2">
                  <button
                    type="button"
                    onClick={() => onSelectIndex((activeIndex - 1 + frames.length) % frames.length)}
                    className="flex-1 inline-flex items-center justify-center gap-1.5 py-2 px-3 rounded-lg border border-eng-border hover:bg-eng-slate text-xs font-semibold text-eng-navy transition-colors whitespace-nowrap"
                  >
                    <ArrowLeft className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>Vorheriger</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => onSelectIndex((activeIndex + 1) % frames.length)}
                    className="flex-1 inline-flex items-center justify-center gap-1.5 py-2 px-3 rounded-lg border border-eng-border hover:bg-eng-slate text-xs font-semibold text-eng-navy transition-colors whitespace-nowrap"
                  >
                    <span>Nächster</span>
                    <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* 5-Frame Thumbnail Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4">
          {visibleFrames.map(({ frame, index }) => {
            const isSelected = index === activeIndex;
            return (
              <div
                key={frame.id}
                role="button"
                tabIndex={0}
                onClick={() => onSelectIndex(index)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    onSelectIndex(index);
                  }
                }}
                className={`cursor-pointer text-left rounded-xl overflow-hidden border transition-colors bg-white flex flex-col focus-visible:outline-2 focus-visible:outline-eng-blue ${
                  isSelected
                    ? 'border-eng-blue ring-2 ring-eng-blue/20'
                    : 'border-eng-border hover:border-eng-blue'
                }`}
              >
                <div className="relative aspect-video w-full bg-eng-navy overflow-hidden">
                  <FrameVisual frame={frame} objectFit="cover" />
                  <span className="absolute top-2 left-2 px-2 py-0.5 rounded bg-eng-navy/90 text-eng-cyan font-mono tabular-nums text-[11px] border border-slate-700">
                    {frame.timestamp}
                  </span>
                </div>
                <div className="p-3.5 space-y-1 flex-1 flex flex-col justify-between">
                  <div>
                    <div className="font-mono text-[11px] text-eng-blue font-semibold">
                      {frame.phaseLabel}
                    </div>
                    <div className="text-sm font-bold text-eng-navy line-clamp-2 mt-0.5">
                      {frame.title}
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
