import { ArrowRight, Play } from 'lucide-react'
import dashboardMockup from '@/assets/dashboard.png'

export default function Hero() {
    return (
        <section id="hero" className="relative min-h-screen flex items-center justify-center overflow-hidden pt-[72px]">
            {/* Background Gradient Orbs */}
            <div className="glow-orb w-[600px] h-[600px] bg-blue-600/10 -top-40 -left-40 animate-float" />
            <div className="glow-orb w-[500px] h-[500px] bg-sky-600/10 top-1/3 -right-32 animate-float-slow" />
            <div className="glow-orb w-[300px] h-[300px] bg-indigo-600/10 bottom-20 left-1/4 animate-float" />

            {/* Grid Pattern Overlay */}
            <div
                className="absolute inset-0 opacity-[0.05]"
                style={{
                    backgroundImage: `linear-gradient(rgba(15, 23, 42, 0.1) 1px, transparent 1px), linear-gradient(90deg, rgba(15, 23, 42, 0.1) 1px, transparent 1px)`,
                    backgroundSize: '60px 60px',
                }}
            />

            <div className="relative z-10 max-w-5xl mx-auto px-6 text-center">
                {/* Badge */}
                <div className="animate-fade-in inline-flex items-center gap-2 px-4 py-2 rounded-full border border-slate-200 bg-slate-50/50 mb-8 shadow-sm">
                    <span className="w-2 h-2 rounded-full bg-blue-500 animate-pulse" />
                    <span className="text-sm text-slate-600 font-medium">Trusted by 500+ gyms across India</span>
                </div>

                {/* Headline */}
                <h1 className="animate-slide-up text-4xl sm:text-6xl lg:text-7xl font-extrabold leading-[1.1] tracking-tight mb-6 text-slate-900">
                    The Smarter Way to{' '}
                    <span className="gradient-text">Manage Your Gym</span>
                </h1>

                {/* Sub-headline */}
                <p className="animate-slide-up-delay text-lg sm:text-xl text-slate-600 max-w-2xl mx-auto mb-10 leading-relaxed opacity-0">
                    FitFlow gives you all the tools to manage members, track payments, and grow your fitness business — all in one beautiful dashboard.
                </p>

                {/* CTAs */}
                <div className="animate-slide-up-delay-2 flex flex-col sm:flex-row items-center justify-center gap-4 opacity-0">
                    <a
                        href={`${import.meta.env.VITE_DASHBOARD_URL}/auth/register`}
                        className="btn-primary text-base"
                    >
                        Start Free Trial
                        <ArrowRight className="w-4 h-4" />
                    </a>
                    <a href="#how-it-works" className="btn-secondary text-base border-slate-200 hover:bg-slate-50">
                        <Play className="w-4 h-4" />
                        See How It Works
                    </a>
                </div>

                {/* Dashboard Preview */}
                <div className="mt-16 animate-slide-up-delay-2 opacity-0 relative group">
                    <div className="absolute -inset-4 bg-gradient-to-r from-blue-500/10 via-sky-500/10 to-indigo-500/10 rounded-2xl blur-2xl opacity-60 group-hover:opacity-100 transition-opacity duration-700" />
                    <div className="relative rounded-xl overflow-hidden border border-slate-200 shadow-2xl shadow-blue-500/10">
                        {/* High-quality Dashboard Mockup Image */}
                        <div className="bg-white">
                            <img
                                src={dashboardMockup}
                                alt="FitFlow Dashboard Mockup"
                                className="w-full h-auto block shadow-inner"
                                loading="eager"
                            />
                        </div>
                    </div>
                </div>
            </div>
        </section>
    )
}
