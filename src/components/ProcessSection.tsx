import { PROCESS_STEPS } from '../data/siteContent';

export function ProcessSection() {
  return (
    <section id="vorgehen" className="bg-white border-b border-eng-border py-14 lg:py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        <div className="max-w-3xl space-y-2">
          <div className="font-mono text-xs font-semibold text-eng-blue">
            Engineering-Ablauf
          </div>
          <h2 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-eng-navy text-balance">
            In vier Schritten zur autarken Sensor-Lösung
          </h2>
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
      </div>
    </section>
  );
}
