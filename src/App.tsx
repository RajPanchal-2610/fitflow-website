import { ReactLenis } from 'lenis/react'
import Navbar from '@/components/Navbar'
import Hero from '@/components/Hero'
import Features from '@/components/Features'

import HowItWorks from '@/components/HowItWorks'
import Pricing from '@/components/Pricing'
import Testimonials from '@/components/Testimonials'
import FAQ from '@/components/FAQ'
import CTASection from '@/components/CTASection'
import Footer from '@/components/Footer'

export default function App() {
    return (
        <ReactLenis root>
            <div className="min-h-screen bg-white text-slate-900">
                <Navbar />
                <main>
                    <Hero />
                    <Features />

                    <HowItWorks />
                    <Pricing />
                    <Testimonials />
                    <FAQ />
                    <CTASection />
                </main>
                <Footer />
            </div>
        </ReactLenis>
    )
}
