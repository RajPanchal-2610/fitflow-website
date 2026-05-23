import { ArrowRight } from 'lucide-react'
import { useReveal } from '@/hooks/useReveal'

export default function CTASection() {
    const { ref, isVisible } = useReveal()

    return (
        <section className="section-padding relative overflow-hidden bg-white">
            <div className="max-w-5xl mx-auto relative z-10 px-6">
                <div
                    ref={ref}
                    className={`reveal ${isVisible ? 'visible' : ''} relative rounded-[2rem] overflow-hidden shadow-2xl shadow-blue-500/10`}
                >
                    {/* Gradient Background */}
                    <div className="absolute inset-0 bg-gradient-to-br from-blue-600/5 via-sky-600/10 to-indigo-600/5" />
                    <div className="absolute inset-0 bg-white/40" />
                    <div className="absolute -top-32 -right-32 w-80 h-80 bg-blue-500/10 rounded-full blur-[100px]" />
                    <div className="absolute -bottom-32 -left-32 w-80 h-80 bg-sky-500/10 rounded-full blur-[100px]" />

                    {/* Border */}
                    <div className="absolute inset-0 rounded-[2rem] border border-blue-100" />

                    {/* Content */}
                    <div className="relative px-8 py-16 sm:px-20 sm:py-24 text-center">
                        <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold mb-6 text-slate-900 leading-[1.2]">
                            Ready to Transform{' '}
                            <span className="gradient-text">Your Gym?</span>
                        </h2>
                        <p className="text-slate-500 text-lg sm:text-xl max-w-2xl mx-auto mb-10 leading-relaxed font-medium">
                            Join the savvy gym owners who are already managing smarter with Gymatrix. Start your free trial today — no credit card needed.
                        </p>
                        <div className="flex flex-col items-center justify-center gap-6">
                            <a
                                href={`${import.meta.env.VITE_DASHBOARD_URL}/auth/register`}
                                className="btn-primary text-lg px-10 py-4 shadow-xl shadow-blue-600/20"
                            >
                                Start Your 14-Day Free Trial
                                <ArrowRight className="w-5 h-5" />
                            </a>
                            <div className="flex items-center gap-6 text-xs text-slate-400 font-bold uppercase tracking-widest">
                                <span>No Credit Card</span>
                                <span className="w-1.5 h-1.5 rounded-full bg-slate-200" />
                                <span>Cancel Anytime</span>
                                <span className="w-1.5 h-1.5 rounded-full bg-slate-200" />
                                <span>Full Access</span>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    )
}
