import Hero from '../components/Hero'
import SocialProofTicker from '../components/SocialProofTicker'
import TrustBar from '../components/TrustBar'
import About from '../components/About'
import HowItWorks from '../components/HowItWorks'
import LoanCalculator from '../components/LoanCalculator'
import Requirements from '../components/Requirements'
import FAQ from '../components/FAQ'
import Footer from '../components/Footer'
import ExitIntentModal from '../components/ExitIntentModal'

export default function LandingPage() {
  return (
    <div className="font-body bg-white text-navy">
      <Hero />
      <SocialProofTicker />
      <TrustBar />
      <About />
      <HowItWorks />
      <LoanCalculator />
      <Requirements />
      <FAQ />
      <Footer />
      <ExitIntentModal />
    </div>
  )
}
