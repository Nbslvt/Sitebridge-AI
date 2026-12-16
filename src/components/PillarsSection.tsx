import { PILLARS } from '../data/siteContent';

export function PillarsSection() {
  return (
    <section id="leistungen" className="bg-eng-slate border-b border-eng-border py-14 lg:py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
        <div className="max-w-3xl space-y-2">
          <div className="font-mono text-xs font-semibold text-eng-blue">
            Plattform-Spektrum
          </div>
          <h2 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-eng-navy text-balance">
            Drei Einsatzfelder auf einer Embedded-Intelligence-Plattform
          </h2>
          <p className="text-sm sm:text-base text-eng-muted">
            Modulare Sensor-Intelligenz für Sicherheit, Anlagenverfügbarkeit, Sauberkeit, Objektschutz und Energieeffizienz an Tankstellen und in Industrieanlagen.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {PILLARS.map((pillar) => (
            <article
              key={pillar.number}
              className="rounded-xl bg-white border border-eng-border p-6 flex flex-col justify-between space-y-5"
            >
              <div className="space-y-4">
                <div className="flex items-center justify-between gap-2 text-xs font-mono">
                  <span className="font-semibold text-eng-blue">{pillar.category}</span>
                  <span className="tabular-nums text-eng-muted">{pillar.number}</span>
                </div>

                <h3 className="text-xl font-bold text-eng-navy leading-snug">
                  {pillar.number}. {pillar.title}
                </h3>

                <p className="text-sm text-eng-muted leading-relaxed">
                  {pillar.description}
                </p>

                <div className="pt-3 border-t border-eng-border space-y-2.5">
                  <div className="text-xs font-semibold text-eng-muted">
                    Mögliche Detektions-Parameter
                  </div>
                  <ul className="space-y-2 text-sm text-eng-ink">
                    {pillar.parameters.map((param) => (
                      <li key={param} className="flex items-start gap-2.5">
                        <span className="text-eng-blue font-bold leading-5" aria-hidden="true">
                          ·
                        </span>
                        <span>{param}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
