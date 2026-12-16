/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useEffect, useState } from 'react';
import { BranchesSection } from './components/BranchesSection';
import {
  CookieBanner,
  CookieSettingsModal,
  loadStoredConsent,
  saveStoredConsent,
  type CookiePreferences,
} from './components/CookieConsent';
import { FeasibilitySection } from './components/FeasibilitySection';
import { Footer } from './components/Footer';
import { Header } from './components/Header';
import { HeroSection } from './components/HeroSection';
import { LegalModal, LightboxModal } from './components/Modals';
import { isGateUnlocked, PasswordGate } from './components/PasswordGate';
import { PillarsSection } from './components/PillarsSection';
import { PracticeSection } from './components/PracticeSection';
import { ProcessSection } from './components/ProcessSection';
import { INITIAL_VIDEO_FRAMES, type LegalDocType } from './data/siteContent';

export default function App() {
  const frames = INITIAL_VIDEO_FRAMES;
  const [unlocked, setUnlocked] = useState<boolean>(() => isGateUnlocked());
  const [activeStageIndex, setActiveStageIndex] = useState<number>(2);
  const [lightboxOpen, setLightboxOpen] = useState<boolean>(false);
  const [legalModalType, setLegalModalType] = useState<LegalDocType | null>(null);

  const [cookiePrefs, setCookiePrefs] = useState<CookiePreferences | null>(null);
  const [showCookieBanner, setShowCookieBanner] = useState<boolean>(false);
  const [cookieSettingsOpen, setCookieSettingsOpen] = useState<boolean>(false);

  useEffect(() => {
    const stored = loadStoredConsent();
    if (stored) {
      setCookiePrefs(stored);
      setShowCookieBanner(false);
    } else {
      setShowCookieBanner(true);
    }
  }, []);

  const handleSaveCookiePrefs = (prefs: { analytics: boolean; externalMedia: boolean }) => {
    const saved = saveStoredConsent(prefs);
    setCookiePrefs(saved);
    setShowCookieBanner(false);
    setCookieSettingsOpen(false);
  };

  const openLightboxAt = (idx: number) => {
    setActiveStageIndex((idx + frames.length) % frames.length);
    setLightboxOpen(true);
  };

  const activeFrame = frames[activeStageIndex] ?? frames[0];

  if (!unlocked) {
    return (
      <>
        <PasswordGate
          onUnlock={() => setUnlocked(true)}
          onOpenLegal={setLegalModalType}
        />
        <LegalModal
          activeType={legalModalType}
          onSelectType={setLegalModalType}
          onOpenCookieSettings={() => setCookieSettingsOpen(true)}
          onClose={() => setLegalModalType(null)}
        />
        <CookieSettingsModal
          isOpen={cookieSettingsOpen}
          currentPrefs={cookiePrefs}
          onSave={handleSaveCookiePrefs}
          onClose={() => setCookieSettingsOpen(false)}
          onOpenLegal={(type) => {
            setCookieSettingsOpen(false);
            setLegalModalType(type);
          }}
        />
      </>
    );
  }

  return (
    <div className="min-h-screen flex flex-col bg-white text-eng-ink">
      <Header />

      <main className="flex-1">
        <HeroSection heroFrame={frames[2]} onOpenLightbox={() => openLightboxAt(2)} />
        <PillarsSection />
        <PracticeSection
          frames={frames}
          activeIndex={activeStageIndex}
          onSelectIndex={setActiveStageIndex}
          onOpenLightbox={openLightboxAt}
        />
        <BranchesSection />
        <ProcessSection />
        <FeasibilitySection onOpenPrivacy={() => setLegalModalType('datenschutz')} />
      </main>

      <Footer
        onOpenLegal={setLegalModalType}
        onOpenCookieSettings={() => setCookieSettingsOpen(true)}
      />

      <CookieBanner
        visible={showCookieBanner}
        onAcceptNecessary={() => handleSaveCookiePrefs({ analytics: false, externalMedia: false })}
        onAcceptAll={() => handleSaveCookiePrefs({ analytics: true, externalMedia: true })}
        onOpenSettings={() => setCookieSettingsOpen(true)}
        onOpenPrivacy={() => setLegalModalType('datenschutz')}
      />

      <CookieSettingsModal
        isOpen={cookieSettingsOpen}
        currentPrefs={cookiePrefs}
        onSave={handleSaveCookiePrefs}
        onClose={() => setCookieSettingsOpen(false)}
        onOpenLegal={(type) => {
          setCookieSettingsOpen(false);
          setLegalModalType(type);
        }}
      />

      <LightboxModal
        isOpen={lightboxOpen}
        frame={activeFrame}
        onClose={() => setLightboxOpen(false)}
        onPrev={() => setActiveStageIndex((prev) => (prev - 1 + frames.length) % frames.length)}
        onNext={() => setActiveStageIndex((prev) => (prev + 1) % frames.length)}
      />

      <LegalModal
        activeType={legalModalType}
        onSelectType={setLegalModalType}
        onOpenCookieSettings={() => setCookieSettingsOpen(true)}
        onClose={() => setLegalModalType(null)}
      />
    </div>
  );
}
