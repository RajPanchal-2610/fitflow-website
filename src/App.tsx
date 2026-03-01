import Navbar from '@/components/Navbar'
import Hero from '@/components/Hero'
import SocialProof from '@/components/SocialProof'
import Features from '@/components/Features'
import DashboardShowcase from '@/components/DashboardShowcase'
import HowItWorks from '@/components/HowItWorks'
import Pricing from '@/components/Pricing'
import Testimonials from '@/components/Testimonials'
import FAQ from '@/components/FAQ'
import CTASection from '@/components/CTASection'
import Footer from '@/components/Footer'

export default function App() {
    return (
        <div className="min-h-screen bg-white text-slate-900">
            <Navbar />
            <main>
                <Hero />
                <SocialProof />
                <Features />
                <DashboardShowcase />
                <HowItWorks />
                <Pricing />
                <Testimonials />
                <FAQ />
                <CTASection />
            </main>
            <Footer />
        </div>
    )
}
