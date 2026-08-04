import { HeroSection }        from '@/components/sections/hero-section';
import { AboutSection }       from '@/components/sections/about-section';
import { ProjectsSection }    from '@/components/sections/projects-section';
import { DemoSection }        from '@/components/sections/demo-section';
import { ServicesSection }    from '@/components/sections/services-section';
import { HowIWorkSection }    from '@/components/sections/how-i-work-section';
import { ResumeSection }      from '@/components/sections/resume-section';
import { ContactFormSection } from '@/components/sections/contact-form-section';
import { ContactCtaSection }  from '@/components/sections/contact-cta-section';
import { Footer }             from '@/components/sections/footer';
import { WhatsAppFab }        from '@/components/whatsapp-fab';

export default function HomePage() {
  return (
    <main className="relative overflow-x-clip">
      <HeroSection />
      <AboutSection />
      <ProjectsSection />
      <DemoSection />
      <ServicesSection />
      <HowIWorkSection />
      <ResumeSection />
      <ContactFormSection />
      <ContactCtaSection />
      <Footer />
      <WhatsAppFab />
    </main>
  );
}
