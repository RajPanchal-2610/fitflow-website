import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
import { ReactLenis } from 'lenis/react'
import Navbar from '@/components/Navbar'
import Footer from '@/components/Footer'
import ScrollToTop from '@/components/ScrollToTop'
import PromoBanner from '@/components/PromoBanner'

// Pages
import Home from '@/pages/Home'
import AboutUs from '@/pages/AboutUs'
import ContactUs from '@/pages/ContactUs'
import PrivacyPolicy from '@/pages/PrivacyPolicy'
import TermsOfService from '@/pages/TermsOfService'
import RefundPolicy from '@/pages/RefundPolicy'
import Trainers from '@/pages/Trainers'

export default function App() {
    return (
        <Router>
            <ReactLenis root>
                <ScrollToTop />
                <div className="min-h-screen bg-white text-slate-900">
                    <PromoBanner />
                    <Navbar />
                    <Routes>
                        <Route path="/" element={<Home />} />
                        <Route path="/about" element={<AboutUs />} />
                        <Route path="/contact" element={<ContactUs />} />
                        <Route path="/trainers" element={<Trainers />} />
                        <Route path="/privacy" element={<PrivacyPolicy />} />
                        <Route path="/terms" element={<TermsOfService />} />
                        <Route path="/refund" element={<RefundPolicy />} />
                    </Routes>
                    <Footer />
                </div>
            </ReactLenis>
        </Router>
    )
}
