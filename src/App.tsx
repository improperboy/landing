import { useTheme } from './lib/hooks'
import { Navbar } from './components/Navbar'
import { Hero } from './components/Hero'
import { LogoCloud } from './components/LogoCloud'
import { HowItWorks } from './components/HowItWorks'
import { Features } from './components/Features'
import { Timeline } from './components/Timeline'
import { Testimonials } from './components/Testimonials'
import { Pricing } from './components/Pricing'
import { FAQ } from './components/FAQ'
import { Contact } from './components/Contact'
import { CTA, Footer } from './components/CTAFooter'

export default function App() {
  const { theme, toggleTheme } = useTheme()

  return (
    <div style={{ background: 'var(--bg)', minHeight: '100vh' }}>
      <Navbar theme={theme} toggleTheme={toggleTheme} />
      <Hero />
      <LogoCloud />
      <HowItWorks />
      <Features />
      <Timeline />
      <Testimonials />
      <Pricing />
      <FAQ />
      <Contact />
      <CTA />
      <Footer />
    </div>
  )
}
