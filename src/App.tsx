import { useState } from 'react';
import { FooterAndFab } from './components/FooterAndFab';
import { Header } from './components/Header';
import { HeroSection } from './components/HeroSection';
import { PricingSection } from './components/PricingSection';
import { ProcessAndReviews } from './components/ProcessAndReviews';
import { ProjectsCarousel } from './components/ProjectsCarousel';
import { QuoteContactSection } from './components/QuoteContactSection';
import { ServicesSection } from './components/ServicesSection';

export default function App() {
  const [preselectedCategory, setPreselectedCategory] = useState<string | null>(null);
  const [preselectedNote, setPreselectedNote] = useState('');

  const handleSelectServiceForQuote = (category: string, serviceTitle: string) => {
    setPreselectedCategory(category);
    setPreselectedNote(serviceTitle);
  };

  return (
    <div className="min-h-screen flex flex-col bg-surface text-on-surface">
      <Header />
      <main className="flex-1">
        <HeroSection />
        <ServicesSection onSelectServiceForQuote={handleSelectServiceForQuote} />
        <ProjectsCarousel />
        <PricingSection />
        <ProcessAndReviews />
        <QuoteContactSection
          preselectedCategory={preselectedCategory}
          preselectedNote={preselectedNote}
        />
      </main>
      <FooterAndFab />
    </div>
  );
}
