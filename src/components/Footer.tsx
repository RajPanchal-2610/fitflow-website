import { Dumbbell, Twitter, Instagram, Linkedin, Youtube, Mail } from 'lucide-react'

const footerLinks = {
    Product: [
        { label: 'Features', href: '#features' },
        { label: 'Pricing', href: '#pricing' },
        { label: 'Testimonials', href: '#testimonials' },
        { label: 'FAQ', href: '#faq' },
    ],
    Company: [
        { label: 'About Us', href: '#' },
        { label: 'Blog', href: '#' },
        { label: 'Careers', href: '#' },
        { label: 'Contact', href: '#' },
    ],
    Legal: [
        { label: 'Privacy Policy', href: '#' },
        { label: 'Terms of Service', href: '#' },
        { label: 'Refund Policy', href: '#' },
    ],
}

const socialLinks = [
    { icon: Twitter, href: '#', label: 'Twitter' },
    { icon: Instagram, href: '#', label: 'Instagram' },
    { icon: Linkedin, href: '#', label: 'LinkedIn' },
    { icon: Youtube, href: '#', label: 'YouTube' },
]

export default function Footer() {
    return (
        <footer className="bg-slate-50 border-t border-slate-200">
            <div className="max-w-6xl mx-auto px-6 py-20">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-16">
                    {/* Brand Column */}
                    <div className="lg:col-span-2">
                        <a href="#" className="flex items-center gap-3 mb-8">
                            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-blue-600 via-sky-500 to-indigo-600 flex items-center justify-center shadow-lg shadow-blue-500/20">
                                <Dumbbell className="w-6 h-6 text-white" />
                            </div>
                            <span className="text-2xl font-black text-slate-900 tracking-tight">
                                Fit<span className="gradient-text">Flow</span>
                            </span>
                        </a>
                        <p className="text-base text-slate-500 leading-relaxed mb-8 max-w-xs font-medium">
                            The smarter way to manage your gym. Built for Indian fitness businesses that want to grow.
                        </p>

                        {/* Newsletter */}
                        <div className="flex flex-col gap-4 max-w-sm">
                            <p className="text-sm font-bold text-slate-900 uppercase tracking-widest">Subscribe to our newsletter</p>
                            <div className="flex gap-2">
                                <div className="flex-1 flex items-center gap-3 px-4 py-3 rounded-xl border border-slate-200 bg-white shadow-sm focus-within:border-blue-500 focus-within:ring-2 focus-within:ring-blue-500/20 transition-all">
                                    <Mail className="w-5 h-5 text-slate-400" />
                                    <input
                                        type="email"
                                        placeholder="Enter your email"
                                        className="bg-transparent outline-none text-sm w-full text-slate-900 placeholder:text-slate-400 font-medium"
                                    />
                                </div>
                                <button className="btn-primary !px-6 !py-3 !text-sm !rounded-xl font-bold whitespace-nowrap shadow-blue-600/10">
                                    Join
                                </button>
                            </div>
                        </div>
                    </div>

                    {/* Link Columns */}
                    {Object.entries(footerLinks).map(([title, links]) => (
                        <div key={title}>
                            <h4 className="text-sm font-bold mb-6 text-slate-900 uppercase tracking-widest">{title}</h4>
                            <ul className="space-y-4">
                                {links.map((link) => (
                                    <li key={link.label}>
                                        <a
                                            href={link.href}
                                            className="text-sm text-slate-500 hover:text-blue-600 font-medium transition-colors duration-200 flex items-center gap-2 group"
                                        >
                                            <span className="w-1.5 h-1.5 rounded-full bg-slate-200 group-hover:bg-blue-600 transition-colors" />
                                            {link.label}
                                        </a>
                                    </li>
                                ))}
                            </ul>
                        </div>
                    ))}
                </div>

                {/* Bottom Bar */}
                <div className="mt-20 pt-10 border-t border-slate-200 flex flex-col sm:flex-row items-center justify-between gap-8">
                    <p className="text-sm text-slate-400 font-medium">
                        © {new Date().getFullYear()} FitFlow. All rights reserved. Made with ❤️ in India 🇮🇳
                    </p>

                    <div className="flex items-center gap-4">
                        {socialLinks.map((social) => (
                            <a
                                key={social.label}
                                href={social.href}
                                aria-label={social.label}
                                className="w-10 h-10 rounded-xl border border-slate-200 bg-white flex items-center justify-center text-slate-400 hover:text-blue-600 hover:border-blue-200 hover:shadow-lg hover:shadow-blue-500/5 transition-all duration-300"
                            >
                                <social.icon className="w-5 h-5" />
                            </a>
                        ))}
                    </div>
                </div>
            </div>
        </footer>
    )
}
