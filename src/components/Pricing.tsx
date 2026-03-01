import { useState } from 'react'
import { Check, Sparkles } from 'lucide-react'
import { useReveal } from '@/hooks/useReveal'

const plans = [
    {
        name: 'Starter',
        description: 'Perfect for small gyms getting started',
        monthlyPrice: 999,
        yearlyPrice: 799,
        features: [
            '1 Gym Location',
            'Up to 200 Members',
            'Member Management',
            'Payment Tracking',
            'Basic Reports',
            'Email Support',
        ],
        cta: 'Start Free Trial',
        popular: false,
    },
    {
        name: 'Pro',
        description: 'For growing gyms that need more power',
        monthlyPrice: 1999,
        yearlyPrice: 1599,
        features: [
            'Up to 3 Gym Locations',
            'Up to 1,000 Members',
            'Everything in Starter',
            'Inventory Management',
            'Staff & Attendance',
            'Smart Alerts',
            'Advanced Analytics',
            'Priority Support',
        ],
        cta: 'Start Free Trial',
        popular: true,
    },
    {
        name: 'Enterprise',
        description: 'For chains & large fitness businesses',
        monthlyPrice: 4999,
        yearlyPrice: 3999,
        features: [
            'Unlimited Locations',
            'Unlimited Members',
            'Everything in Pro',
            'Custom Reports',
            'API Access',
            'Dedicated Account Manager',
            'Custom Integrations',
            'SLA Guarantee',
        ],
        cta: 'Contact Sales',
        popular: false,
    },
]

export default function Pricing() {
    const [yearly, setYearly] = useState(false)
    const { ref, isVisible } = useReveal()

    return (
        <section id="pricing" className="section-padding relative bg-slate-50/50">
            <div className="glow-orb w-[500px] h-[500px] bg-blue-600/5 top-0 left-0 animate-float-slow" />

            <div className="max-w-6xl mx-auto relative z-10 px-6">
                {/* Header */}
                <div ref={ref} className={`text-center mb-12 reveal ${isVisible ? 'visible' : ''}`}>
                    <p className="text-sm font-semibold uppercase tracking-widest text-blue-600 mb-4 px-3 py-1 bg-blue-50 rounded-full inline-block">Pricing</p>
                    <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold mb-4 text-slate-900">
                        Simple, Transparent{' '}
                        <span className="gradient-text">Pricing</span>
                    </h2>
                    <p className="text-slate-500 max-w-2xl mx-auto text-lg mb-8 leading-relaxed">
                        Start free for 14 days. No credit card required. Scale as your gym grows.
                    </p>

                    {/* Toggle */}
                    <div className="inline-flex items-center gap-1 p-1.5 rounded-2xl border border-slate-200 bg-white shadow-sm">
                        <button
                            onClick={() => setYearly(false)}
                            className={`px-6 py-2 rounded-xl text-sm font-bold transition-all duration-300 ${!yearly ? 'bg-blue-600 text-white shadow-lg shadow-blue-500/20' : 'text-slate-400 hover:text-slate-600'
                                }`}
                        >
                            Monthly
                        </button>
                        <button
                            onClick={() => setYearly(true)}
                            className={`px-6 py-2 rounded-xl text-sm font-bold transition-all duration-300 ${yearly ? 'bg-blue-600 text-white shadow-lg shadow-blue-500/20' : 'text-slate-400 hover:text-slate-600'
                                }`}
                        >
                            Yearly <span className="text-[10px] ml-1 opacity-90 px-1.5 py-0.5 bg-blue-500/20 rounded-md">-20%</span>
                        </button>
                    </div>
                </div>

                {/* Pricing Cards */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8">
                    {plans.map((plan, i) => (
                        <PricingCard key={plan.name} plan={plan} yearly={yearly} index={i} />
                    ))}
                </div>
            </div>
        </section>
    )
}

function PricingCard({ plan, yearly, index }: { plan: typeof plans[0]; yearly: boolean; index: number }) {
    const { ref, isVisible } = useReveal()
    const price = yearly ? plan.yearlyPrice : plan.monthlyPrice

    return (
        <div
            ref={ref}
            className={`reveal reveal-delay-${index + 1} ${isVisible ? 'visible' : ''} relative rounded-3xl p-px ${plan.popular
                ? 'bg-gradient-to-b from-blue-500 via-sky-400 to-indigo-500 shadow-xl shadow-blue-500/10'
                : 'bg-slate-200 border border-transparent'
                }`}
        >
            {/* Popular Badge */}
            {plan.popular && (
                <div className="absolute -top-4 left-1/2 -translate-x-1/2 z-10">
                    <div className="flex items-center gap-1.5 px-4 py-1.5 rounded-full bg-blue-600 text-white text-[10px] font-bold uppercase tracking-wider shadow-lg shadow-blue-500/40 border border-blue-400/50">
                        <Sparkles className="w-3 h-3" />
                        Most Popular
                    </div>
                </div>
            )}

            <div className={`rounded-[23px] p-8 h-full flex flex-col ${plan.popular ? 'bg-white' : 'bg-white'
                }`}>
                <div className="mb-8">
                    <h3 className="text-2xl font-extrabold mb-2 text-slate-900">{plan.name}</h3>
                    <p className="text-sm text-slate-500 font-medium leading-relaxed">{plan.description}</p>
                </div>

                <div className="mb-8 p-6 bg-slate-50 rounded-2xl border border-slate-100">
                    <div className="flex items-baseline gap-1">
                        <span className="text-4xl font-black text-slate-900">₹{price.toLocaleString('en-IN')}</span>
                        <span className="text-slate-400 text-sm font-bold uppercase tracking-tight">/mo</span>
                    </div>
                    {yearly && (
                        <p className="text-xs text-emerald-600 font-bold mt-2 flex items-center gap-1">
                            <Check className="w-3 h-3" />
                            Save ₹{((plan.monthlyPrice - plan.yearlyPrice) * 12).toLocaleString('en-IN')}/year
                        </p>
                    )}
                </div>

                {/* Features */}
                <ul className="space-y-4 mb-8 flex-1">
                    {plan.features.map((feature) => (
                        <li key={feature} className="flex items-center gap-3 text-sm">
                            <div className="w-5 h-5 rounded-full bg-blue-50 flex items-center justify-center shrink-0">
                                <Check className="w-3 h-3 text-blue-600" />
                            </div>
                            <span className="text-slate-600 font-medium">{feature}</span>
                        </li>
                    ))}
                </ul>

                {/* CTA */}
                <button
                    className={`w-full py-4 rounded-2xl font-bold text-sm transition-all duration-300 ${plan.popular
                        ? 'bg-blue-600 text-white shadow-xl shadow-blue-500/20 hover:shadow-blue-500/40 hover:-translate-y-1'
                        : 'bg-slate-100 text-slate-900 hover:bg-slate-200 hover:-translate-y-1'
                        }`}
                >
                    {plan.cta}
                </button>
            </div>
        </div>
    )
}
