import { useState } from 'react';
import { ArrowRight } from 'lucide-react';
import { BRANCHES, type BranchKey } from '../data/siteContent';

export function BranchesSection() {
  const [selectedBranch, setSelectedBranch] = useState<BranchKey>('tankstellenbau');

  const activeData = BRANCHES.find((b) => b.key === selectedBranch) ?? BRANCHES[0];

  return (
    <section id="branchen" className="bg-eng-slate border-b border-eng-border py-14 lg:py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        <div className="max-w-3xl space-y-2">
          <div className="font-mono text-xs font-semibold text-eng-blue">
            Branchen-Fokus
          </div>
          <h2 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-eng-navy text-balance">
            Einsatzszenarien in der Tankstellenwelt und Petrochemie
          </h2>
        </div>

        {/* Branch Selector Tabs */}
        <div className="flex flex-wrap gap-2" role="tablist" aria-label="Branchen auswählen">
          {BRANCHES.map((branch) => {
            const isActive = branch.key === selectedBranch;
            return (
              <button
                key={branch.key}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => setSelectedBranch(branch.key)}
                className={`px-4 py-2.5 rounded-lg text-xs sm:text-sm font-semibold transition-colors whitespace-nowrap shrink-0 ${
                  isActive
                    ? 'bg-eng-navy text-white'
                    : 'bg-white text-eng-navy border border-eng-border hover:border-eng-blue'
                }`}
              >
                {branch.tabLabel}
              </button>
            );
          })}
        </div>

        {/* Active Branch Detail Panel */}
        <div
          role="tabpanel"
          className="rounded-xl bg-white border border-eng-border p-6 sm:p-8"
        >
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
            <div className="lg:col-span-8 space-y-3">
              <div className="font-mono text-xs font-semibold text-eng-blue">
                {activeData.tag}
              </div>
              <h3 className="text-xl sm:text-2xl font-bold text-eng-navy">
                {activeData.title}
              </h3>
              <p className="text-sm sm:text-base text-eng-muted leading-relaxed">
                {activeData.summary}
              </p>
              <ul className="space-y-2 pt-2 text-sm text-eng-ink">
                {activeData.points.map((point) => (
                  <li key={point} className="flex items-start gap-2.5">
                    <span className="text-eng-blue font-bold leading-5" aria-hidden="true">
                      ·
                    </span>
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="lg:col-span-4 rounded-xl bg-eng-slate border border-eng-border p-5 space-y-3">
              <div className="font-mono text-xs font-bold text-eng-navy">
                Operativer Mehrwert
              </div>
              <p className="text-sm text-eng-muted leading-relaxed">
                {activeData.benefit}
              </p>
              <a
                href="#machbarkeitsbewertung"
                className="inline-flex items-center gap-1.5 text-xs font-semibold text-eng-blue hover:underline pt-1"
              >
                <span>Machbarkeitsbewertung für diesen Bereich</span>
                <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
