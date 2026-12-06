/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { Header } from './components/Header';
import { HeroSection } from './components/HeroSection';
import { ScenesAndWhySection } from './components/ScenesAndWhySection';
import { PatternsInteractiveSection } from './components/PatternsInteractiveSection';
import { PsychoanalysisSections } from './components/PsychoanalysisSections';
import { ReflectionAndFaqSection } from './components/ReflectionAndFaqSection';
import { AboutAndCtaFooter } from './components/AboutAndCtaFooter';

export default function App() {
  return (
    <div className="min-h-screen bg-[#0B1B26] text-[#F4EFE6]">
      <Header />
      <main>
        <HeroSection />
        <ScenesAndWhySection />
        <PatternsInteractiveSection />
        <PsychoanalysisSections />
        <ReflectionAndFaqSection />
        <AboutAndCtaFooter />
      </main>
    </div>
  );
}
