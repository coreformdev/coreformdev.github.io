import { LanguageProvider } from '@/components/language-provider'
import { SiteNav } from '@/components/site-nav'
import { HeroSection } from '@/components/hero-section'
import { AboutSection } from '@/components/about-section'
import { ProjectsSection } from '@/components/projects-section'
import { StackSection } from '@/components/stack-section'
import { ContactSection } from '@/components/contact-section'

export default function Home() {
  return (
    <LanguageProvider>
      <div className="min-h-screen bg-background">
        <SiteNav />
        <main>
          <HeroSection />
          <AboutSection />
          <ProjectsSection />
          <StackSection />
          <ContactSection />
        </main>
      </div>
    </LanguageProvider>
  )
}
