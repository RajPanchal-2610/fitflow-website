import { useState, useEffect } from 'react'
import { Menu, X } from 'lucide-react'
import { Link, useLocation } from 'react-router-dom'
import logo from '../assets/logo.png'

const navLinks = [
    { label: 'Home', href: '/' },
    { label: 'Features', href: '/#features' },
    { label: 'How It Works', href: '/#how-it-works' },
    { label: 'Pricing', href: '/#pricing' },
    { label: 'Trainers', href: '/trainers' },
    { label: 'Testimonials', href: '/#testimonials' },
    { label: 'FAQ', href: '/#faq' },
]

const BACKEND_URL = import.meta.env.VITE_BACKEND_URL || 'http://localhost:5000'

export default function Navbar() {
    const [scrolled, setScrolled] = useState(false)
    const [mobileOpen, setMobileOpen] = useState(false)
    const [hasTrainers, setHasTrainers] = useState(false)
    const location = useLocation()
    const isHome = location.pathname === '/'

    useEffect(() => {
        const checkTrainers = async () => {
            try {
                const response = await fetch(`${BACKEND_URL}/api/public/trainers?limit=1`)
                if (response.ok) {
                    const data = await response.json()
                    setHasTrainers(data.pagination?.total > 0)
                }
            } catch (err) {
                console.error("Error checking trainer availability:", err)
            }
        }
        checkTrainers()
    }, [])

    useEffect(() => {
        const handleScroll = () => setScrolled(window.scrollY > 20)
        window.addEventListener('scroll', handleScroll)

        const updateHeight = () => {
            const navElement = document.getElementById('navbar');
            if (navElement) {
                document.documentElement.style.setProperty('--navbar-height', `${navElement.offsetHeight}px`);
            }
        };

        updateHeight();
        window.addEventListener('resize', updateHeight);

        return () => {
            window.removeEventListener('scroll', handleScroll);
            window.removeEventListener('resize', updateHeight);
        }
    }, [])

    const activeLinks = navLinks.filter(link => {
        if (link.href === '/trainers') {
            return hasTrainers
        }
        return true
    })

    const handleLinkClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
        if (href === '/' && isHome) {
            e.preventDefault()
            window.scrollTo({ top: 0, behavior: 'smooth' })
        } else if (href.startsWith('/#') && isHome) {
            e.preventDefault()
            const targetId = href.split('#')[1]
            const element = document.getElementById(targetId)
            if (element) {
                element.scrollIntoView({ behavior: 'smooth' })
            }
        }
        setMobileOpen(false)
    }

    return (
        <nav
            id="navbar"
            style={{
                top: 'var(--banner-height, 0px)',
                transition: 'top 0.3s ease-out, background-color 0.5s ease, padding 0.5s ease'
            }}
            className={`fixed left-0 right-0 z-[150] ${scrolled || !isHome
                ? 'glass-strong shadow-xl shadow-blue-500/5 py-1.5'
                : 'bg-transparent py-2.5 sm:py-4'
                }`}
        >
            <div className="max-w-7xl mx-auto px-4 sm:px-6 flex items-center justify-between">
                {/* Logo */}
                <Link to="/" className="flex items-center gap-2.5 group">
                    <img src={logo} alt="Gymatrix Logo" className="w-12 h-12 sm:w-14 sm:h-14 object-contain" />
                    <span className="text-xl sm:text-2xl font-black tracking-tight text-slate-900">
                        Gy<span className="gradient-text">matrix</span>
                    </span>
                </Link>

                {/* Desktop Links */}
                <div className="hidden md:flex items-center gap-10">
                    {activeLinks.map((link) => {
                        const isHash = link.href.startsWith('/#')
                        const isHomeLink = link.href === '/'

                        if ((isHash || isHomeLink) && isHome) {
                            return (
                                <a
                                    key={link.href}
                                    href={link.href}
                                    onClick={(e) => handleLinkClick(e, link.href)}
                                    className="text-sm font-bold text-slate-500 hover:text-blue-600 transition-colors duration-200 relative after:absolute after:bottom-[-4px] after:left-0 after:w-0 after:h-[2px] after:bg-blue-600 after:transition-all after:duration-300 hover:after:w-full tracking-wide"
                                >
                                    {link.label}
                                </a>
                            )
                        }

                        return (
                            <Link
                                key={link.href}
                                to={link.href}
                                onClick={() => setMobileOpen(false)}
                                className="text-sm font-bold text-slate-500 hover:text-blue-600 transition-colors duration-200 relative after:absolute after:bottom-[-4px] after:left-0 after:w-0 after:h-[2px] after:bg-blue-600 after:transition-all after:duration-300 hover:after:w-full tracking-wide"
                            >
                                {link.label}
                            </Link>
                        )
                    })}
                    <Link
                        to="/about"
                        className="text-sm font-bold text-slate-500 hover:text-blue-600 transition-colors duration-200 relative after:absolute after:bottom-[-4px] after:left-0 after:w-0 after:h-[2px] after:bg-blue-600 after:transition-all after:duration-300 hover:after:w-full tracking-wide"
                    >
                        About
                    </Link>
                </div>

                {/* CTA */}
                <div className="hidden md:flex items-center gap-4">
                    <a
                        href={`${import.meta.env.VITE_DASHBOARD_URL}/auth`}
                        className="text-sm font-bold text-slate-500 hover:text-slate-900 transition-colors px-4 py-2"
                    >
                        Log In
                    </a>
                    <a
                        href={`${import.meta.env.VITE_DASHBOARD_URL}/auth/register`}
                        className="btn-primary !py-3 !px-6 !text-sm !rounded-xl font-bold tracking-tight shadow-blue-600/10 hover:shadow-blue-600/20"
                    >
                        Start Free Trial
                    </a>
                </div>

                {/* Mobile Toggle */}
                <button
                    onClick={() => setMobileOpen(!mobileOpen)}
                    className="md:hidden w-9 h-9 rounded-lg bg-slate-100 flex items-center justify-center text-slate-600 hover:text-blue-600 transition-colors"
                >
                    {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
                </button>
            </div>

            <div
                className={`md:hidden absolute top-[calc(100%+0.5rem)] left-4 right-4 glass-strong rounded-2xl border border-slate-200 shadow-2xl shadow-blue-500/10 overflow-hidden transition-all duration-500 ${mobileOpen ? 'max-h-[500px] opacity-100 translate-y-0' : 'max-h-0 opacity-0 -translate-y-4'
                    }`}
            >
                <div className="px-6 py-6 flex flex-col gap-4">
                    {activeLinks.map((link) => {
                        const isHash = link.href.startsWith('/#')
                        const isHomeLink = link.href === '/'

                        if ((isHash || isHomeLink) && isHome) {
                            return (
                                <a
                                    key={link.href}
                                    href={link.href}
                                    onClick={(e) => handleLinkClick(e, link.href)}
                                    className="text-slate-500 hover:text-blue-600 font-bold transition-all py-1.5 text-lg tracking-tight"
                                >
                                    {link.label}
                                </a>
                            )
                        }

                        return (
                            <Link
                                key={link.href}
                                to={link.href}
                                onClick={() => setMobileOpen(false)}
                                className="text-slate-500 hover:text-blue-600 font-bold transition-all py-1.5 text-lg tracking-tight"
                            >
                                {link.label}
                            </Link>
                        )
                    })}
                    <Link
                        to="/about"
                        onClick={() => setMobileOpen(false)}
                        className="text-slate-500 hover:text-blue-600 font-bold transition-all py-1.5 text-lg tracking-tight"
                    >
                        About Us
                    </Link>
                    <div className="pt-4 border-t border-slate-100 flex flex-col gap-3">
                        <a
                            href={`${import.meta.env.VITE_DASHBOARD_URL}/auth`}
                            className="text-slate-500 hover:text-slate-900 font-bold py-2 text-center text-base"
                        >
                            Log In
                        </a>
                        <a
                            href={`${import.meta.env.VITE_DASHBOARD_URL}/auth/register`}
                            className="btn-primary justify-center !text-base !py-3 font-bold shadow-blue-600/20"
                        >
                            Start Free Trial
                        </a>
                    </div>
                </div>
            </div>
        </nav>
    )
}
