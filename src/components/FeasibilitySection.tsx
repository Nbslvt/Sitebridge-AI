import { useState, type FormEvent } from 'react';
import { Check, Copy, Mail } from 'lucide-react';

const FOCUS_AREAS = [
  'Vorausschauende Arbeitssicherheit (HSSE)',
  'Wartung (Shop, Sanitär, Technik)',
  'Diebstahl- & Sabotageschutz',
  'Sauberkeit, Hygiene & Energieeinsparung',
];

const SECTORS = [
  'Tankstellennetz / Forecourt & Shop',
  'Tankstellenbau / Wartung / Rückbau',
  'EV-Ladehub / Energiepark',
  'Petrochemie / Raffinerie / Tanklager',
];

interface FeasibilitySectionProps {
  onOpenPrivacy: () => void;
}

interface SubmittedPayload {
  summary: string;
  mailtoHref: string;
  plainText: string;
}

export function FeasibilitySection({ onOpenPrivacy }: FeasibilitySectionProps) {
  const [company, setCompany] = useState('');
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [sector, setSector] = useState(SECTORS[0]);
  const [selectedFocus, setSelectedFocus] = useState<string[]>([FOCUS_AREAS[0]]);
  const [message, setMessage] = useState('');
  const [submitted, setSubmitted] = useState<SubmittedPayload | null>(null);
  const [copied, setCopied] = useState(false);

  const toggleFocus = (area: string) => {
    setSelectedFocus((prev) =>
      prev.includes(area) ? prev.filter((item) => item !== area) : [...prev, area]
    );
  };

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const cleanName = name.trim();
    const cleanCompany = company.trim();
    const cleanEmail = email.trim();
    if (!cleanName || !cleanCompany || !cleanEmail) return;

    const focusList =
      selectedFocus.length > 0 ? selectedFocus.join(', ') : 'Keine Angabe';
    const cleanMessage = message.trim() || 'Keine ergänzende Beschreibung';

    const subject = `Machbarkeitsbewertung SiteBridge AI – ${cleanCompany}`;
    const plainText = [
      `Unternehmen: ${cleanCompany}`,
      `Ansprechpartner: ${cleanName}`,
      `E-Mail: ${cleanEmail}`,
      `Branche / Standorttyp: ${sector}`,
      `Schwerpunkte: ${focusList}`,
      `Beschreibung: ${cleanMessage}`,
    ].join('\n');

    const mailtoHref = `mailto:kontakt@sitebridge-ai.de?subject=${encodeURIComponent(
      subject
    )}&body=${encodeURIComponent(plainText)}`;

    setSubmitted({
      summary: `Vielen Dank, ${cleanName} (${cleanCompany}). Ihre Anfrage wurde vorbereitet – klicken Sie unten auf „Per E-Mail senden“, um die Anfrage direkt an kontakt@sitebridge-ai.de zu übermitteln.`,
      mailtoHref,
      plainText,
    });
    setCopied(false);
    setCompany('');
    setName('');
    setEmail('');
    setSector(SECTORS[0]);
    setSelectedFocus([FOCUS_AREAS[0]]);
    setMessage('');
  };

  const handleCopy = async () => {
    if (!submitted) return;
    try {
      await navigator.clipboard.writeText(submitted.plainText);
      setCopied(true);
    } catch {
      setCopied(false);
    }
  };

  return (
    <section id="machbarkeitsbewertung" className="bg-eng-navy text-white py-14 lg:py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          <div className="lg:col-span-5 space-y-4">
            <div className="font-mono text-xs font-semibold text-eng-cyan">
              Projektstart
            </div>
            <h2 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-balance">
              Technische Machbarkeitsbewertung anfragen
            </h2>
            <p className="text-sm sm:text-base text-slate-300 leading-relaxed">
              Beschreiben Sie kurz Ihren Standort oder Anwendungsfall. Wir bewerten Sensor-Eignung, DSGVO-Konformität und wirtschaftliches Einsparpotenzial.
            </p>
            <ul className="space-y-2.5 text-sm text-slate-200 pt-2">
              <li className="flex items-center gap-2.5">
                <Check className="w-4 h-4 text-eng-cyan shrink-0" aria-hidden="true" />
                <span>Unverbindliche technische Ersteinschätzung</span>
              </li>
              <li className="flex items-center gap-2.5">
                <Check className="w-4 h-4 text-eng-cyan shrink-0" aria-hidden="true" />
                <span>100 % lokale Verarbeitung ohne Cloud-Bilddaten</span>
              </li>
              <li className="flex items-center gap-2.5">
                <Check className="w-4 h-4 text-eng-cyan shrink-0" aria-hidden="true" />
                <span>Direkte Rückmeldung durch unser Engineering-Team</span>
              </li>
            </ul>
          </div>

          <div className="lg:col-span-7">
            <form
              onSubmit={handleSubmit}
              className="rounded-xl bg-white text-eng-ink p-6 sm:p-8 space-y-5"
            >
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label htmlFor="inputCompany" className="block text-xs font-semibold text-eng-navy mb-1">
                    Unternehmen *
                  </label>
                  <input
                    id="inputCompany"
                    type="text"
                    required
                    value={company}
                    onChange={(e) => setCompany(e.target.value)}
                    placeholder="z. B. Mineralölgesellschaft / Betreiber"
                    className="w-full px-3.5 py-2.5 rounded-lg border border-eng-border text-sm focus:outline-none focus:border-eng-blue"
                  />
                </div>
                <div>
                  <label htmlFor="inputName" className="block text-xs font-semibold text-eng-navy mb-1">
                    Ansprechpartner *
                  </label>
                  <input
                    id="inputName"
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Vor- und Nachname"
                    className="w-full px-3.5 py-2.5 rounded-lg border border-eng-border text-sm focus:outline-none focus:border-eng-blue"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label htmlFor="inputEmail" className="block text-xs font-semibold text-eng-navy mb-1">
                    Geschäftliche E-Mail *
                  </label>
                  <input
                    id="inputEmail"
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="name@unternehmen.de"
                    className="w-full px-3.5 py-2.5 rounded-lg border border-eng-border text-sm focus:outline-none focus:border-eng-blue"
                  />
                </div>
                <div>
                  <label htmlFor="inputSector" className="block text-xs font-semibold text-eng-navy mb-1">
                    Branche / Standorttyp
                  </label>
                  <select
                    id="inputSector"
                    value={sector}
                    onChange={(e) => setSector(e.target.value)}
                    className="w-full px-3.5 py-2.5 rounded-lg border border-eng-border text-sm bg-white focus:outline-none focus:border-eng-blue"
                  >
                    {SECTORS.map((item) => (
                      <option key={item} value={item}>
                        {item}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div>
                <span className="block text-xs font-semibold text-eng-navy mb-2">
                  Gewünschte Schwerpunkte
                </span>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs text-eng-ink">
                  {FOCUS_AREAS.map((area) => {
                    const checked = selectedFocus.includes(area);
                    return (
                      <label
                        key={area}
                        className="flex items-center gap-2.5 p-2.5 rounded-lg border border-eng-border bg-eng-slate cursor-pointer"
                      >
                        <input
                          type="checkbox"
                          checked={checked}
                          onChange={() => toggleFocus(area)}
                          className="accent-eng-blue"
                        />
                        <span>{area}</span>
                      </label>
                    );
                  })}
                </div>
              </div>

              <div>
                <label htmlFor="inputMessage" className="block text-xs font-semibold text-eng-navy mb-1">
                  Kurzbeschreibung Ihres Vorhabens
                </label>
                <textarea
                  id="inputMessage"
                  rows={3}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Anzahl Standorte, bestehende Sensorik/Kameras oder konkrete Zielsetzung..."
                  className="w-full px-3.5 py-2.5 rounded-lg border border-eng-border text-sm focus:outline-none focus:border-eng-blue"
                />
              </div>

              <p className="text-xs text-eng-muted leading-relaxed">
                Hinweis zur Datenverarbeitung: Ihre Angaben werden ausschließlich zur Bearbeitung Ihrer B2B-Anfrage verwendet. Weitere Informationen finden Sie in unserer{' '}
                <button
                  type="button"
                  onClick={onOpenPrivacy}
                  className="text-eng-blue font-semibold hover:underline"
                >
                  Datenschutzerklärung
                </button>
                .
              </p>

              <button
                type="submit"
                className="w-full py-3 px-5 rounded-lg bg-eng-blue hover:bg-blue-700 text-white font-semibold text-sm transition-colors"
              >
                Machbarkeitsbewertung unverbindlich anfragen
              </button>

              {submitted && (
                <div
                  role="status"
                  className="p-4 rounded-lg bg-emerald-50 border border-emerald-200 text-emerald-950 text-xs space-y-3"
                >
                  <p className="font-medium leading-relaxed">{submitted.summary}</p>
                  <div className="flex flex-wrap items-center gap-2">
                    <a
                      href={submitted.mailtoHref}
                      className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-eng-navy hover:bg-slate-800 text-white font-semibold transition-colors"
                    >
                      <Mail className="w-3.5 h-3.5" aria-hidden="true" />
                      <span>Per E-Mail senden</span>
                    </a>
                    <button
                      type="button"
                      onClick={handleCopy}
                      className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg border border-emerald-300 bg-white hover:bg-emerald-100 text-emerald-950 font-semibold transition-colors"
                    >
                      <Copy className="w-3.5 h-3.5" aria-hidden="true" />
                      <span>{copied ? 'Kopiert' : 'Anfragetext kopieren'}</span>
                    </button>
                  </div>
                </div>
              )}
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
