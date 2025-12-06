import Header from '@/components/layout/header';
import Footer from '@/components/layout/footer';
import HeroSection from '@/components/sections/hero';
import AboutSection from '@/components/sections/about';
import ExpertiseSection from '@/components/sections/expertise';
import ServicesSection from '@/components/sections/services';
import PortfolioSection from '@/components/sections/portfolio';
import PhilosophySection from '@/components/sections/philosophy';
import ContactSection from '@/components/sections/contact';
import AiAgentShowcaseSection from '@/components/sections/ai-agent-showcase';

export default function Home() {
  return (
    <div className="flex flex-col min-h-dvh bg-background">
      <Header />
      <main className="flex-1">
        <HeroSection />
        <AboutSection />
        <ExpertiseSection />
        <AiAgentShowcaseSection />
        <ServicesSection />
        <PortfolioSection />
        <PhilosophySection />
        <ContactSection />
      </main>
      <Footer />
    </div>
  );
}
