import './index.css'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import IntegrationScroll from './components/IntegrationScroll'
import Features from './components/Features'
import Benefits from './components/Benefits'
import Comparison from './components/Comparison'
import Onboarding from './components/Onboarding'
import Testimonials from './components/Testimonials'
import Calculator from './components/Calculator'
import FAQ from './components/FAQ'
import FooterCTA from './components/FooterCTA'
import Footer from './components/Footer'

export default function App() {
  return (
    <div className="min-h-screen bg-[#080810] text-white overflow-x-hidden">
      <Navbar />
      <main>
        <Hero />
        <IntegrationScroll />
        <Features />
        <Benefits />
        <Comparison />
        <Onboarding />
        <Testimonials />
        <Calculator />
        <FAQ />
        <FooterCTA />
      </main>
      <Footer />
    </div>
  )
}
