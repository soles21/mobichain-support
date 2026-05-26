import { CryptoHeader } from './components/generated/CryptoHeader';
import { BackToHelpTopics } from './components/generated/BackToHelpTopics';
import { GooglePayHeader } from './components/generated/GooglePayHeader';
import { FaqAccordion } from './components/generated/FaqAccordion';
import { AllHelpTopics } from './components/generated/AllHelpTopics';
import { CannotFindSection } from './components/generated/CannotFindSection';
import { ContactUsSection } from './components/generated/ContactUsSection';
import { SiteFooter } from './components/generated/SiteFooter';
import { ScrollReveal } from './components/ScrollReveal';

function App() {
  return (
    <div className="min-h-screen w-full bg-[#060606] text-[#dadada]">
      <CryptoHeader />
      <main>
        <ScrollReveal>
          <BackToHelpTopics />
        </ScrollReveal>
        <ScrollReveal delay={0.05}>
          <GooglePayHeader />
        </ScrollReveal>
        <ScrollReveal>
          <FaqAccordion />
        </ScrollReveal>
        <ScrollReveal>
          <AllHelpTopics />
        </ScrollReveal>
        <ScrollReveal>
          <CannotFindSection />
        </ScrollReveal>
        <ScrollReveal>
          <ContactUsSection />
        </ScrollReveal>
        <ScrollReveal offset={24}>
          <SiteFooter />
        </ScrollReveal>
      </main>
    </div>
  );
}

export default App;
