import { Theme } from './settings/types';
import { CryptoHeader } from './components/generated/CryptoHeader';
import { BackToHelpTopics } from './components/generated/BackToHelpTopics';
import { GooglePayHeader } from './components/generated/GooglePayHeader';
import { FaqAccordion } from './components/generated/FaqAccordion';
import { AllHelpTopics } from './components/generated/AllHelpTopics';
import { CannotFindSection } from './components/generated/CannotFindSection';
import { ContactUsSection } from './components/generated/ContactUsSection';
import { SiteFooter } from './components/generated/SiteFooter';

let theme: Theme = 'light';

function App() {
  function setTheme(theme: Theme) {
    if (theme === 'dark') {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }

  setTheme(theme);

  return (
    <div className="min-h-screen w-full bg-white">
      <CryptoHeader />
      <BackToHelpTopics />
      <GooglePayHeader />
      <FaqAccordion />
      <AllHelpTopics />
      <CannotFindSection />
      <ContactUsSection />
      <SiteFooter />
    </div>
  );
}

export default App;
