import { PROCESS_STEPS } from '../data/siteContent';

const PROVEN_SECTORS = [
  {
    label: 'Polizei & Sicherheitskräfte',
    detail:
      'Erprobte Echtzeit-Detektion für sicherheitskritische Einsatzlagen, Perimeterschutz und präventive Gefahrenabwehr.',
  },
  {
    label: 'Öffentliche Behörden',
    detail:
      'Geprüfte Konformität zu strengen Datenschutz- und Vergabevorgaben (DSGVO Art. 25) durch reine Vor-Ort-Verarbeitung.',
  },
  {
    label: 'Führende Unternehmen',
    detail:
      'Skalierbarer 24/7-Dauerbetrieb auf bewährter Sensor-Hardware in Industrie-, Energie- und Infrastrukturbetrieben.',
  },
];

export function ProcessSection() {
  return (
    <section id="vorgehen" className="bg-white border-b border-eng-border py-14 lg:py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
        <div className="max-w-3xl space-y-2">
          <div className="font-mono text-xs font-semibold text-eng-blue">
            Engineering-Ablauf &amp; Technologiefundament
          </div>
          <h2 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-eng-navy text-balance">
            In vier Schritten zur autarken Sensor-Lösung
          </h2>
          <p className="text-sm sm:text-base text-eng-muted leading-relaxed">
            Wir greifen auf bewährte, innovative Technologien zurück, die bereits bei Polizei, öffentlichen Behörden und führenden Unternehmen im produktiven Einsatz stehen.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {PROCESS_STEPS.map((item) => (
            <div
              key={item.step}
              className="rounded-xl border border-eng-border bg-eng-slate p-5 space-y-2.5"
            >
              <div className="font-mono tabular-nums text-xs font-bold text-eng-blue">
                Schritt {item.step}
              </div>
              <h3 className="text-base font-bold text-eng-navy">
                {item.title}
              </h3>
              <p className="text-sm text-eng-muted leading-relaxed">
                {item.description}
              </p>
            </div>
          ))}
        </div>

        <div className="pt-8 border-t border-eng-border grid grid-cols-1 md:grid-cols-3 gap-6">
          {PROVEN_SECTORS.map((sector) => (
            <div key={sector.label} className="space-y-1.5">
              <div className="text-sm font-bold text-eng-navy">{sector.label}</div>
              <p className="text-sm text-eng-muted leading-relaxed">{sector.detail}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
