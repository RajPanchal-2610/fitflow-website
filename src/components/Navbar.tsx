import { useState, useEffect } from 'react'
import { Menu, X, Dumbbell } from 'lucide-react'

const navLinks = [
    { label: 'Features', href: '#features' },
    { label: 'How It Works', href: '#how-it-works' },
    { label: 'Pricing', href: '#pricing' },
    { label: 'Testimonials', href: '#testimonials' },
    { label: 'FAQ', href: '#faq' },
]

export default function Navbar() {
    const [scrolled, setScrolled] = useState(false)
    const [mobileOpen, setMobileOpen] = useState(false)

    useEffect(() => {
        const handleScroll = () => setScrolled(window.scrollY > 20)
        window.addEventListener('scroll', handleScroll)
        return () => window.removeEventListener('scroll', handleScroll)
    }, [])

    return (
        <nav
            id="navbar"
            className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${scrolled
                ? 'glass-strong shadow-xl shadow-blue-500/5 py-1'
                : 'bg-transparent py-3'
                }`}
        >
            <div className="max-w-7xl mx-auto px-6 h-[72px] flex items-center justify-between">
                {/* Logo */}
                <a href="#" className="flex items-center gap-3 group">
                    <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-blue-600 via-sky-500 to-indigo-600 flex items-center justify-center shadow-lg shadow-blue-500/20 group-hover:shadow-blue-500/40 transition-all duration-300">
                        <Dumbbell className="w-6 h-6 text-white" />
                    </div>
                    <span className="text-2xl font-black tracking-tight text-slate-900">
                        Fit<span className="gradient-text">Flow</span>
                    </span>
                </a>

                {/* Desktop Links */}
                <div className="hidden md:flex items-center gap-10">
                    {navLinks.map((link) => (
                        <a
                            key={link.href}
                            href={link.href}
                            className="text-sm font-bold text-slate-500 hover:text-blue-600 transition-colors duration-200 relative after:absolute after:bottom-[-4px] after:left-0 after:w-0 after:h-[2px] after:bg-blue-600 after:transition-all after:duration-300 hover:after:w-full lowercase tracking-wide"
                        >
                            {link.label}
                        </a>
                    ))}
                </div>

                {/* CTA */}
                <div className="hidden md:flex items-center gap-4">
                    <a href="#pricing" className="text-sm font-bold text-slate-500 hover:text-slate-900 transition-colors px-4 py-2">
                        Log In
                    </a>
                    <a href="#pricing" className="btn-primary !py-3 !px-6 !text-sm !rounded-xl font-bold tracking-tight shadow-blue-600/10 hover:shadow-blue-600/20">
                        Start Free Trial
                    </a>
                </div>

                {/* Mobile Toggle */}
                <button
                    onClick={() => setMobileOpen(!mobileOpen)}
                    className="md:hidden w-10 h-10 rounded-lg bg-slate-100 flex items-center justify-center text-slate-600 hover:text-blue-600 transition-colors"
                    aria-label="Toggle menu"
                >
                    {mobileOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
                </button>
            </div>

            {/* Mobile Menu */}
            <div
                className={`md:hidden absolute top-[85px] left-6 right-6 glass-strong rounded-3xl border border-slate-200 shadow-2xl shadow-blue-500/10 overflow-hidden transition-all duration-500 ${mobileOpen ? 'max-h-[500px] opacity-100 translate-y-0' : 'max-h-0 opacity-0 -translate-y-4'
                    }`}
            >
                <div className="px-8 py-8 flex flex-col gap-6">
                    {navLinks.map((link) => (
                        <a
                            key={link.href}
                            href={link.href}
                            onClick={() => setMobileOpen(false)}
                            className="text-slate-500 hover:text-blue-600 font-bold transition-all py-2 text-xl tracking-tight"
                        >
                            {link.label}
                        </a>
                    ))}
                    <div className="pt-6 border-t border-slate-100 flex flex-col gap-4">
                        <a href="#pricing" className="text-slate-500 hover:text-slate-900 font-bold py-2 text-center text-lg">
                            Log In
                        </a>
                        <a href="#pricing" className="btn-primary justify-center !text-lg !py-4 font-bold shadow-blue-600/20">
                            Start Free Trial
                        </a>
                    </div>
                </div>
            </div>
        </nav>
    )
}
