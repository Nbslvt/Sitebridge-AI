export type FramePhase = 'vorbereitung' | 'freimessung' | 'tankeinstieg';

export interface VideoFrame {
  id: 'frame-00' | 'frame-01' | 'frame-02' | 'frame-03' | 'frame-04';
  timeSec: number;
  timestamp: string;
  fileName: string;
  phase: FramePhase;
  phaseLabel: string;
  title: string;
  description: string;
  telemetry: string;
  imageUrl: string;
  extractedDataUrl: string;
}

export interface PillarItem {
  number: string;
  category: string;
  title: string;
  description: string;
  parameters: string[];
}

export type BranchKey =
  | 'tankstellenbau'
  | 'tankstellenbetrieb'
  | 'evhubs'
  | 'petrochemie';

export interface BranchItem {
  key: BranchKey;
  tabLabel: string;
  tag: string;
  title: string;
  summary: string;
  points: string[];
  benefit: string;
}

export interface ProcessStep {
  step: string;
  title: string;
  description: string;
}

export type LegalDocType = 'impressum' | 'datenschutz' | 'cookies';

export interface LegalSection {
  heading: string;
  lines: string[];
}

export interface LegalDocument {
  title: string;
  subtitle: string;
  sections: LegalSection[];
}

export const INITIAL_VIDEO_FRAMES: VideoFrame[] = [
  {
    id: 'frame-00',
    timeSec: 10.0,
    timestamp: '00:10 (10s)',
    fileName: 'frame-00-10.jpg',
    phase: 'vorbereitung',
    phaseLabel: 'Vorbereitung & PSA',
    title: 'Baustellen-Setup & Drei-Punkt-Sensoraufstellung',
    description:
      'Ausgangssituation am offenen Tankstellen-Domschacht: Drei mobile Sensor-Stative und das Rettungs-Dreibein sichern das abgesperrte Baufeld im laufenden Stationsbetrieb.',
    telemetry: 'SITE_PERIMETER: SECURED · SENSORS_DEPLOYED: 3',
    imageUrl: './assets/frame-00-10.jpg',
    extractedDataUrl: '',
  },
  {
    id: 'frame-01',
    timeSec: 20.0,
    timestamp: '00:20 (20s)',
    fileName: 'frame-00-20.jpg',
    phase: 'vorbereitung',
    phaseLabel: 'Vorbereitung & PSA',
    title: '360°-Sensor-Mesh & Kamera-Ausrichtung',
    description:
      'Drei mobil positionierte Sensoreinheiten erfassen den gesamten abgesperrten Tankstellen-Baustellenbereich inklusive Domschacht und Technikcontainer lückenlos.',
    telemetry: 'SENSORS_ACTIVE: 3/3 · PERIMETER_COVERAGE: 100 %',
    imageUrl: './assets/frame-00-20.jpg',
    extractedDataUrl: '',
  },
  {
    id: 'frame-02',
    timeSec: 35.0,
    timestamp: '00:35 (35s)',
    fileName: 'frame-00-35.jpg',
    phase: 'vorbereitung',
    phaseLabel: 'Vorbereitung & PSA',
    title: 'Echtzeit-PSA- & Sicherheitsausrüstungs-Erkennung',
    description:
      'Lokale Objekterkennung verifiziert Helm und Warnweste („Helmet | High-Vis Vest | PPE“) sowie den bereitgestellten Feuerlöscher („Fire Extinguisher | Safety EQ“) bei aktivem grünen Sensor-Status.',
    telemetry: 'PPE_STATUS: OK · FIRE_EXTINGUISHER: PRESENT',
    imageUrl: './assets/frame-00-35.jpg',
    extractedDataUrl: '',
  },
  {
    id: 'frame-03',
    timeSec: 48.0,
    timestamp: '00:48 (48s)',
    fileName: 'frame-00-48.jpg',
    phase: 'freimessung',
    phaseLabel: 'Freimessung',
    title: 'Gas-Freimessung vor dem Tankeinstieg',
    description:
      'Überwachung der vorgeschriebenen Atmosphäre-Freimessung mit Messsonde am geöffneten Tankdom vor der Freigabe für den Einstieg.',
    telemetry: 'STEP_01_GAS_CHECK: VERIFIED · ENTRY_LOCK: ACTIVE',
    imageUrl: './assets/frame-00-48.jpg',
    extractedDataUrl: '',
  },
  {
    id: 'frame-04',
    timeSec: 70.0,
    timestamp: '01:10 (70s)',
    fileName: 'frame-01-10.jpg',
    phase: 'tankeinstieg',
    phaseLabel: 'Protokollierung',
    title: 'Mobile Vor-Ort-Protokollierung & Mängelbehebung',
    description:
      'Nachvollziehbare Ereignis-Dokumentation auf dem Einsatz-Tablet („Stolperfalle erkannt“, „Fehlender Helm“, „Verweildauer im Tank überschritten“) ohne Cloud-Videoübertragung.',
    telemetry: 'AUDIT_LOG: SYNCED · PRIVACY: 0_BYTE_CLOUD',
    imageUrl: './assets/frame-01-10.jpg',
    extractedDataUrl: '',
  },
];

export const PILLARS: PillarItem[] = [
  {
    number: '01',
    category: 'Predictive HSSE · Arbeitssicherheit',
    title: 'Vorausschauende Arbeitssicherheit',
    description:
      'Frühzeitige Erkennung kritischer Situationen bei Wartung, Tankeinstieg und Umschlag, bevor ein Unfall entsteht.',
    parameters: [
      'PSA-Vollständigkeit (Helm, Warnweste, Gurt) & Feuerlöscher-Präsenz',
      'Prozessabfolge bei Tankeinstieg (Freimessung, Belüftung, Verweildauer)',
      'Stolperfallen, ungesicherte Gefahrenzonen & Sperrbereichs-Zutritt',
    ],
  },
  {
    number: '02',
    category: 'Maintenance & Security · Wartung & Schutz',
    title: 'Vorausschauende Wartung, Diebstahl- & Sabotageschutz',
    description:
      'Zustandsorientierte Instandhaltung und lückenloser Objektschutz im Außenbereich, im Shop und in Sanitäranlagen.',
    parameters: [
      'Wartungsaktivitäten und Bedarfszustände in Shops und Sanitäranlagen (Toiletten)',
      'Präventive Erkennung von Diebstahl- und Sabotageversuchen an Zapfsäulen, Ladehubs und Technikschränken',
      'Tropfleckagen, Kabelverschleiß und ungewöhnliche Anlagenzustände',
    ],
  },
  {
    number: '03',
    category: 'Quality & Efficiency · Qualität & Energie',
    title: 'Qualitätssicherung, Sauberkeit & Energieeinsparung',
    description:
      'Automatisierte Qualitätskontrolle an Stationen und technische Prozessabnahmen bei gleichzeitiger Senkung der Betriebskosten.',
    parameters: [
      'Qualitätssicherung für Sauberkeit und Hygiene auf dem Vorfeld, im Shop und in Kunden-WCs',
      'Bedarfsgesteuerte Einsparung von Energiekosten (u. a. Beleuchtung auf Vorfeld, Dach und in Nebenräumen)',
      'Visuelle Qualitätsprüfung bei Wartungs-, Montage- und Rückbauarbeiten',
    ],
  },
];

export const BRANCHES: BranchItem[] = [
  {
    key: 'tankstellenbau',
    tabLabel: 'Tankstellenbau & Rückbau',
    tag: 'Baustellen & Instandhaltung',
    title: 'Tankstellenbau, Tankrevision & Rückbau',
    summary:
      'Lückenlose Überwachung von Schachtarbeiten, Domschächten und temporären Baustellenbereichen im laufenden Stationsbetrieb.',
    points: [
      'Echtzeit-Prüfung von PSA, Absperrungen und Feuerlöschern',
      'Einhaltung der Sicherheitsabfolge bei Tankeinstieg und Freimessung',
      'Schutz vor unbefugtem Zutritt und Sabotage außerhalb der Arbeitszeiten',
    ],
    benefit:
      'Minimierung von Baustellen-Stillständen und dokumentierte HSSE-Sicherheit ohne externe Video-Cloud.',
  },
  {
    key: 'tankstellenbetrieb',
    tabLabel: 'Tankstellenbetrieb, Shop & Hygiene',
    tag: 'Station, Shop & Sanitär',
    title: 'Tankstellenbetrieb, Shop, Hygiene & Energie',
    summary:
      'Automatisierte Qualitäts-, Sauberkeits- und Sicherheitskontrolle auf dem Vorfeld, im Verkaufsraum und in Sanitäranlagen.',
    points: [
      'Bedarfsgerechte Wartungs- und Reinigungshinweise für Shops und Toiletten',
      'Präventive Erkennung von Diebstahl- und Sabotageversuchen',
      'Bedarfsgesteuerte Reduzierung von Energiekosten (u. a. Beleuchtung)',
    ],
    benefit:
      'Höhere Standortqualität bei sinkenden Reinigungs- und Stromkosten unter voller Wahrung der Privatsphäre.',
  },
  {
    key: 'evhubs',
    tabLabel: 'EV-Ladehubs & Energieparks',
    tag: 'E-Mobilität & Ladeinfrastruktur',
    title: 'EV-Ladehubs & Schnellladeparks',
    summary:
      'Autarke Überwachung unbemannter Ladeparks auf Kabelschäden, Sabotage, Sauberkeit und Beleuchtungsbedarf.',
    points: [
      'Früherkennung von Kabelbeschädigungen, Vandalismus und Sabotage',
      'Qualitätssicherung für Sauberkeit an Ladeinseln und Aufenthaltsbereichen',
      'Intelligente Lichtsteuerung zur Senkung nächtlicher Energiekosten',
    ],
    benefit:
      'Maximale Ladeverfügbarkeit an dezentralen Standorten ohne dauerhafte Leitstand-Beobachtung.',
  },
  {
    key: 'petrochemie',
    tabLabel: 'Petrochemie & Tanklager',
    tag: 'Prozessindustrie & Tanklager',
    title: 'Petrochemie, Raffinerien & Verladeterminals',
    summary:
      'Deterministische Sensor-Intelligenz in sicherheitskritischen Umschlag-, Pump- und Lagerbereichen.',
    points: [
      'Überwachung von Sicherheitszonen, PSA-Pflicht und Verladeprozessen',
      'Frühzeitige Erkennung von Leckagen, Sabotage oder unbefugtem Zugang',
      'Autarker Betrieb in geschlossenen Werksnetzen ohne Internetanbindung',
    ],
    benefit:
      'Erfüllung strengster Werksschutz- und Datenschutzvorgaben direkt auf Sensor-Ebene.',
  },
];

export const PROCESS_STEPS: ProcessStep[] = [
  {
    step: '01',
    title: 'Technische Machbarkeitsbewertung',
    description:
      'Analyse Ihrer Sensorik, Umgebungsbedingungen und Zielparameter (Sicherheit, Wartung, Hygiene, Schutz, Energie).',
  },
  {
    step: '02',
    title: 'Embedded-Modellentwicklung',
    description:
      'Optimierung schlanker neuronaler Netze für direkte Ausführung auf der Sensor-Hardware nach DSGVO Art. 25.',
  },
  {
    step: '03',
    title: 'Vor-Ort-Pilotbetrieb, Validierung und Training',
    description:
      'Erprobung an Referenzstandorten, Feinjustierung der Erkennungslogik und Einweisung Ihrer Betriebsteams.',
  },
  {
    step: '04',
    title: 'Autarker Serien-Rollout',
    description:
      'Skalierbare Ausrollung über Ihr Tankstellennetz oder Werk ohne externe Cloud-Abhängigkeit.',
  },
];

export const LEGAL_TEXTS: Record<LegalDocType, LegalDocument> = {
  impressum: {
    title: 'Impressum',
    subtitle: 'Angaben gemäß § 5 Digitale-Dienste-Gesetz (DDG) & § 18 Abs. 2 MStV',
    sections: [
      {
        heading: 'Diensteanbieter (§ 5 Abs. 1 Nr. 1 DDG)',
        lines: [
          'SiteBridge AI UG (haftungsbeschränkt)',
          'Lindentalweg 16',
          '44388 Dortmund',
          'Deutschland',
        ],
      },
      {
        heading: 'Vertretungsberechtigte Geschäftsführer',
        lines: [
          'Michael Heine, Markus Lechthaler (jeweils einzelvertretungsberechtigt)',
        ],
      },
      {
        heading: 'Kontaktaufnahme (§ 5 Abs. 1 Nr. 2 DDG)',
        lines: [
          'E-Mail: kontakt@sitebridge-ai.de',
          'Unmittelbare elektronische Kontaktaufnahme: Über das Anfrageformular „Machbarkeitsbewertung anfragen“ auf dieser Website',
        ],
      },
      {
        heading: 'Registereintrag (§ 5 Abs. 1 Nr. 4 DDG)',
        lines: [
          'Eingetragen im Handelsregister des Amtsgerichts Dortmund',
          'Registernummer: HRB 39206',
          'Sitz der Gesellschaft: Dortmund',
        ],
      },
      {
        heading: 'Verantwortlich für den Inhalt nach § 18 Abs. 2 MStV',
        lines: [
          'Michael Heine, Markus Lechthaler',
          'Lindentalweg 16, 44388 Dortmund',
        ],
      },
      {
        heading: 'Verbraucherstreitbeilegung (§ 36 VSBG)',
        lines: [
          'Unser Angebot richtet sich ausschließlich an gewerbliche Kunden (B2B). Wir sind nicht verpflichtet und grundsätzlich nicht bereit, an Streitbeilegungsverfahren vor einer Verbraucherschlichtungsstelle teilzunehmen.',
        ],
      },
      {
        heading: 'Haftung für Inhalte, Links & Urheberrecht',
        lines: [
          'Als Diensteanbieter sind wir gemäß § 7 Abs. 1 DDG für eigene Inhalte auf diesen Seiten nach den allgemeinen Gesetzen verantwortlich. Verpflichtungen zur Entfernung oder Sperrung der Nutzung von Informationen nach den allgemeinen Gesetzen bleiben hiervon unberührt.',
          'Die durch die Seitenbetreiber erstellten Inhalte, technischen Darstellungen und Werke auf diesen Seiten unterliegen dem deutschen Urheberrecht.',
        ],
      },
    ],
  },
  datenschutz: {
    title: 'Datenschutzerklärung',
    subtitle: 'Informationen gemäß Art. 13, 14 DSGVO und § 25 TDDDG',
    sections: [
      {
        heading: '1. Verantwortlicher (Art. 4 Nr. 7 DSGVO)',
        lines: [
          'Verantwortlich für die Datenverarbeitung auf dieser Website ist:',
          'SiteBridge AI UG (haftungsbeschränkt)',
          'Lindentalweg 16, 44388 Dortmund, Deutschland',
          'Vertreten durch die Geschäftsführer: Michael Heine, Markus Lechthaler',
          'E-Mail: kontakt@sitebridge-ai.de · Handelsregister: Amtsgericht Dortmund, HRB 39206',
        ],
      },
      {
        heading: '2. Hosting & Server-Logfiles (Art. 6 Abs. 1 lit. f DSGVO)',
        lines: [
          'Diese statische Website wird über GitHub Pages (GitHub, Inc., 88 Colin P Kelly Jr St, San Francisco, CA 94107, USA / GitHub B.V., Prins Bernhardplein 200, Amsterdam) bzw. einen Webhoster bereitgestellt.',
          'Beim Aufruf der Website erfasst der Hosting-Anbieter aus technischen Gründen automatisch Server-Logfiles (IP-Adresse, Datum und Uhrzeit des Abrufs, abgerufene Datei, HTTP-Statuscode, Browsertyp/-version, Betriebssystem, Referrer-URL).',
          'Die Verarbeitung erfolgt auf Grundlage unseres berechtigten Interesses an der sicheren, stabilen und fehlerfreien Bereitstellung der Website (Art. 6 Abs. 1 lit. f DSGVO). Für Übermittlungen in die USA stützt sich GitHub auf den EU-US Data Privacy Framework (DPF) sowie Standardvertragsklauseln.',
        ],
      },
      {
        heading: '3. Lokale Schriftarten & Verzicht auf externes Tracking',
        lines: [
          'Sämtliche Schriftarten (Plus Jakarta Sans, JetBrains Mono) sowie alle Bild- und Grafikdateien werden lokal von dieser Domain ausgeliefert. Es findet beim Seitenaufruf keine Verbindung zu externen Schriftarten-Servern (z. B. Google Fonts) und keine Weitergabe Ihrer IP-Adresse zu Werbezwecken statt.',
        ],
      },
      {
        heading: '4. Embedded Intelligence & Privacy by Design (Art. 25 DSGVO)',
        lines: [
          'Die vorgestellten SiteBridge-AI-Sensorsysteme verarbeiten Bild- und Sensordaten ausschließlich deterministisch und lokal auf der Sensor-Hardware vor Ort. Es erfolgt keine Übertragung oder Speicherung personenbezogener Videoaufnahmen in externen Clouds.',
        ],
      },
      {
        heading: '5. Kontaktaufnahme & Machbarkeitsbewertung (Art. 6 Abs. 1 lit. b / f DSGVO)',
        lines: [
          'Wenn Sie uns über das Formular „Technische Machbarkeitsbewertung anfragen“ oder per E-Mail an sukram@gmx-topmail.de kontaktieren, werden Ihre angegebenen Daten (Unternehmen, Ansprechpartner, geschäftliche E-Mail, Branche, gewählte Schwerpunkte und Beschreibung) zur Bearbeitung Ihrer Anfrage und zur Anbahnung einer Geschäftsbeziehung verarbeitet.',
          'Für den technischen Versand des statischen Webformulars per E-Mail nutzen wir den Formular-Zustelldienst FormSubmit (formsubmit.co), der die Eingaben verschlüsselt an unsere Kontaktadresse weiterleitet. Rechtsgrundlage ist Art. 6 Abs. 1 lit. b DSGVO (vorvertragliche Maßnahmen) bzw. Art. 6 Abs. 1 lit. f DSGVO (berechtigtes Interesse an der Beantwortung geschäftlicher Anfragen). Die Daten werden gelöscht, sobald sie für die Erreichung des Zweckes nicht mehr erforderlich sind und keine gesetzlichen Aufbewahrungsfristen entgegenstehen.',
        ],
      },
      {
        heading: '6. Cookies & lokaler Speicher (§ 25 TDDDG)',
        lines: [
          'Wir setzen grundsätzlich keine einwilligungspflichtigen Tracking-, Analyse- oder Marketing-Cookies ein. Ausschließlich zur Dokumentation Ihrer Einwilligungs- oder Ablehnungsentscheidung speichern wir technisch notwendig einen Eintrag im lokalen Speicher (localStorage) Ihres Browsers gemäß § 25 Abs. 2 Nr. 2 TDDDG i. V. m. Art. 6 Abs. 1 lit. c / f DSGVO.',
          'Optionale Kategorien (Statistik / externe Medien) bleiben standardmäßig deaktiviert und werden nur nach Ihrer ausdrücklichen Einwilligung (§ 25 Abs. 1 TDDDG, Art. 6 Abs. 1 lit. a DSGVO) aktiviert.',
        ],
      },
      {
        heading: '7. Ihre Rechte als betroffene Person (Art. 15–21, 77 DSGVO)',
        lines: [
          'Sie haben jederzeit das Recht auf Auskunft (Art. 15 DSGVO), Berichtigung (Art. 16 DSGVO), Löschung (Art. 17 DSGVO), Einschränkung der Verarbeitung (Art. 18 DSGVO), Datenübertragbarkeit (Art. 20 DSGVO) sowie Widerspruch gegen die Verarbeitung (Art. 21 DSGVO).',
          'Eine erteilte Einwilligung können Sie jederzeit mit Wirkung für die Zukunft über „Cookie-Einstellungen“ im Footer dieser Website widerrufen (Art. 7 Abs. 3 DSGVO). Zudem steht Ihnen ein Beschwerderecht bei einer Datenschutz-Aufsichtsbehörde (Art. 77 DSGVO) zu.',
          'Diese Website nutzt zur Sicherung der Übertragung eine SSL-/TLS-Verschlüsselung (HTTPS).',
        ],
      },
    ],
  },
  cookies: {
    title: 'Cookie- & Speicherhinweise (§ 25 TDDDG)',
    subtitle: 'Transparente Übersicht gemäß TDDDG § 25 und DSGVO Art. 6 Abs. 1',
    sections: [
      {
        heading: 'Technisch notwendige Speicherung (§ 25 Abs. 2 Nr. 2 TDDDG)',
        lines: [
          'Name: sitebridge_cookie_consent_v1 (Browser localStorage)',
          'Zweck: Speichert Ihre gewählten Privatsphäre-Einstellungen (Nur notwendige / optionale Einwilligung) sowie den Zeitstempel Ihrer Entscheidung, damit der Hinweis nicht bei jedem Seitenaufruf erneut erscheint.',
          'Speicherdauer: Bis zum Widerruf über „Cookie-Einstellungen“ im Footer oder bis zur manuellen Löschung Ihrer Browserdaten.',
          'Rechtsgrundlage: § 25 Abs. 2 Nr. 2 TDDDG (unbedingt erforderlich für die Bereitstellung der vom Nutzer gewünschten Einwilligungsverwaltung) sowie Art. 6 Abs. 1 lit. c / f DSGVO.',
        ],
      },
      {
        heading: 'Statistik & Reichweitenmessung (Optional – deaktiviert)',
        lines: [
          'Aktuell werden auf dieser Website keine externen Analyse- oder Statistik-Tools (wie Google Analytics) eingesetzt.',
          'Status: Standardmäßig deaktiviert. Eine Aktivierung erfolgt ausschließlich bei ausdrücklicher Einwilligung gemäß § 25 Abs. 1 TDDDG i. V. m. Art. 6 Abs. 1 lit. a DSGVO.',
        ],
      },
      {
        heading: 'Externe Medien & Drittinhalte (Optional – deaktiviert)',
        lines: [
          'Alle Schriftarten, Bilder und grafischen Assets werden lokal gehostet. Es werden ohne Ihre Einwilligung keine externen Medien von Drittanbietern nachgeladen.',
        ],
      },
    ],
  },
};
