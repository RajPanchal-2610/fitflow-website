import { useEffect, useState, useRef } from 'react'
import { Check, Sparkles, Building2, Users, Loader2 } from 'lucide-react'
import { useReveal } from '@/hooks/useReveal'
import { Tab } from '@/components/ui/pricing-tab'
import NumberFlow from '@number-flow/react'
import confetti from 'canvas-confetti'
import { supabase } from '@/lib/supabase'

interface PlanPrice {
    id: number;
    plan_id: number;
    price: number;
    duration_value: number;
    duration_unit: 'month' | 'year';
    is_active: boolean;
}

interface Feature {
    id: number;
    name: string;
    description: string | null;
    feature_type: 'MODULE' | 'LIMIT' | 'ACTION';
}

interface PlanFeature {
    id: number;
    plan_id: number;
    feature_id: number;
    value: string;
    features: Feature;
}

interface Plan {
    id: number;
    name: string;
    description: string | null;
    max_gyms: number;
    max_members: number;
    is_active: boolean;
    plan_prices: PlanPrice[];
    plan_features: PlanFeature[];
}

export default function Pricing() {
    const [plans, setPlans] = useState<Plan[]>([])
    const [loading, setLoading] = useState(true)
    const [yearly, setYearly] = useState(false)
    const { ref, isVisible } = useReveal()
    const containerRef = useRef<HTMLDivElement>(null)

    useEffect(() => {
        fetchPlans()
    }, [])

    const fetchPlans = async () => {
        try {
            setLoading(true)
            const { data, error } = await supabase
                .from('plans')
                .select(`
                    *,
                    plan_prices (*),
                    plan_features (
                        *,
                        features (*)
                    )
                `)
                .eq('is_active', true)
                .eq('plan_prices.is_active', true)
                .order('id')

            if (error) throw error
            setPlans(data || [])
        } catch (error) {
            console.error("Error fetching plans:", error)
        } finally {
            setLoading(false)
        }
    }

    const handleToggle = (unit: string) => {
        const isYearly = unit === 'year'
        setYearly(isYearly)
        if (isYearly && containerRef.current) {
            const rect = containerRef.current.getBoundingClientRect()
            const x = rect.left + rect.width / 2
            const y = rect.top + rect.height / 2

            confetti({
                particleCount: 50,
                spread: 60,
                origin: {
                    x: x / window.innerWidth,
                    y: y / window.innerHeight,
                },
                colors: ['#2563eb', '#3b82f6', '#0ea5e9'],
                ticks: 200,
                gravity: 1.2,
                decay: 0.94,
                startVelocity: 30,
                shapes: ['circle'],
            })
        }
    }

    // Get unique intervals from plans
    const availableIntervals = Array.from(
        new Set(plans.flatMap(p => p.plan_prices.map(pp => pp.duration_unit)))
    ).sort((a, b) => a === 'month' ? -1 : 1);

    // Calculate saving percentage if 'year' and 'month' exist
    let savings = 0;
    const proPlan = plans.find(p => p.name.toLowerCase().includes('pro')) || plans[0];
    if (proPlan) {
        const monthly = proPlan.plan_prices.find(p => p.duration_unit === 'month')?.price;
        const yearlyPrice = proPlan.plan_prices.find(p => p.duration_unit === 'year')?.price;
        if (monthly && yearlyPrice) {
            savings = Math.round(((monthly * 12 - yearlyPrice) / (monthly * 12)) * 100);
        }
    }

    return (
        <section id="pricing" className="section-padding relative bg-slate-50/50 min-h-[600px] overflow-hidden">
            <div className="glow-orb w-[500px] h-[500px] bg-blue-600/5 top-0 left-0 animate-float-slow" />

            <div className="max-w-6xl mx-auto relative z-10 px-6">
                {/* Header */}
                <div ref={ref} className={`text-center mb-12 reveal ${isVisible ? 'visible' : ''}`}>
                    <p className="text-sm font-semibold uppercase tracking-widest text-blue-600 mb-4 px-3 py-1 bg-blue-50 rounded-full inline-block">Pricing</p>
                    <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold mb-4 px-2 text-slate-900">
                        Simple, Transparent{' '}
                        <span className="gradient-text">Pricing</span>
                    </h2>
                    <p className="text-slate-500 max-w-2xl mx-auto text-lg mb-8 leading-relaxed">
                        Choose the perfect plan for your gym business. Scale as you grow.
                    </p>

                    {/* Toggle */}
                    <div ref={containerRef} className="flex w-fit mx-auto rounded-full bg-slate-200/50 p-1 border border-slate-200/60 backdrop-blur-md shadow-inner">
                        {availableIntervals.map((interval) => (
                            <Tab
                                key={interval}
                                text={interval === 'month' ? 'monthly' : interval === 'year' ? 'yearly' : interval}
                                selected={(interval === 'year' && yearly) || (interval === 'month' && !yearly)}
                                setSelected={() => handleToggle(interval)}
                                discount={interval === 'year'}
                                discountLabel={savings > 0 ? `Save ${savings}%` : undefined}
                            />
                        ))}
                    </div>
                </div>

                {loading ? (
                    <div className="flex flex-col items-center justify-center py-20 animate-pulse">
                        <Loader2 className="w-12 h-12 text-blue-600 animate-spin mb-4" />
                        <p className="text-slate-500 font-medium">Fetching best plans for you...</p>
                    </div>
                ) : (
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
                        {plans.map((plan, i) => (
                            <PricingCard key={plan.id} plan={plan} yearly={yearly} index={i} />
                        ))}
                    </div>
                )}

                {!loading && plans.length === 0 && (
                    <div className="text-center py-20">
                        <p className="text-slate-500">No active plans found. Please check back later.</p>
                    </div>
                )}
            </div>
        </section>
    )
}

function PricingCard({ plan, yearly, index }: { plan: Plan; yearly: boolean; index: number }) {
    const { ref, isVisible } = useReveal()
    const interval = yearly ? 'year' : 'month'
    const priceData = plan.plan_prices.find(p => p.duration_unit === interval)
    const isPopular = plan.name.toLowerCase().includes('pro')

    if (!priceData) return null

    return (
        <div
            ref={ref}
            className={`reveal reveal-delay-${index + 1} ${isVisible ? 'visible' : ''} relative rounded-3xl p-px ${isPopular
                ? 'bg-gradient-to-b from-blue-500 via-sky-400 to-indigo-500 shadow-xl shadow-blue-500/10'
                : 'bg-slate-200 border border-transparent'
                }`}
        >
            {/* Popular Badge */}
            {isPopular && (
                <div className="absolute -top-4 left-1/2 -translate-x-1/2 z-10">
                    <div className="flex items-center gap-1.5 px-4 py-1.5 rounded-full bg-blue-600 text-white text-[10px] font-bold uppercase tracking-wider shadow-lg shadow-blue-500/40 border border-blue-400/50">
                        <Sparkles className="w-3 h-3" />
                        Most Popular
                    </div>
                </div>
            )}

            <div className="rounded-[23px] p-6 sm:p-8 h-full flex flex-col bg-white">
                <div className="mb-8">
                    <h3 className="text-2xl font-extrabold mb-2 text-slate-900">{plan.name}</h3>
                    {/* <p className="text-sm text-slate-500 font-medium leading-relaxed min-h-[40px]">{plan.description}</p> */}
                </div>

                <div className="mb-8 p-6 bg-slate-50 rounded-2xl border border-slate-100">
                    <div className="flex items-baseline gap-2">
                        <NumberFlow
                            value={priceData.price}
                            format={{
                                style: "currency",
                                currency: "INR",
                                minimumFractionDigits: 0,
                                maximumFractionDigits: 0,
                            }}
                            locales="en-IN"
                            transformTiming={{
                                duration: 500,
                                easing: "ease-out",
                            }}
                            willChange
                            className="text-3xl sm:text-4xl font-black text-slate-900 font-variant-numeric: tabular-nums"
                        />
                        <span className="text-slate-400 text-sm font-bold uppercase tracking-tight">/{interval}</span>
                    </div>
                    {yearly && (
                        <p className="text-xs text-emerald-600 font-bold mt-2 flex items-center gap-1">
                            <Check className="w-3 h-3" />
                            Save with annual billing
                        </p>
                    )}
                </div>

                {/* Dynamic Features from Supabase */}
                <ul className="space-y-4 mb-8 flex-1">
                    <li className="flex items-center gap-3 text-sm">
                        <div className="w-8 h-8 rounded-full bg-blue-50 flex items-center justify-center shrink-0">
                            <Building2 className="w-4 h-4 text-blue-600" />
                        </div>
                        <div>
                            <p className="text-slate-700 font-bold">Manage {plan.max_gyms} Gym{plan.max_gyms > 1 ? 's' : ''}</p>
                            <p className="text-xs text-slate-400">Multi-location support</p>
                        </div>
                    </li>
                    <li className="flex items-center gap-3 text-sm">
                        <div className="w-8 h-8 rounded-full bg-blue-50 flex items-center justify-center shrink-0">
                            <Users className="w-4 h-4 text-blue-600" />
                        </div>
                        <div>
                            <p className="text-slate-700 font-bold">Up to {plan.max_members} Members</p>
                            <p className="text-xs text-slate-400">Active member capacity</p>
                        </div>
                    </li>

                    {plan.plan_features
                        ?.filter(pf => pf.value !== 'false')
                        .map((pf) => (
                            <li key={pf.id} className="flex items-center gap-3 text-sm">
                                <div className="w-8 h-8 rounded-full bg-blue-50 flex items-center justify-center shrink-0">
                                    <Check className="w-4 h-4 text-blue-600" />
                                </div>
                                <div>
                                    <p className="text-slate-600 font-medium">
                                        {pf.features.name}
                                        {pf.features.feature_type === 'LIMIT' && pf.value !== 'true' && (
                                            <span className="text-blue-600 font-bold ml-1">({pf.value})</span>
                                        )}
                                    </p>
                                    {pf.features.description && (
                                        <p className="text-[10px] text-slate-400 leading-tight">{pf.features.description}</p>
                                    )}
                                </div>
                            </li>
                        ))}
                </ul>

                {/* CTA */}
                <a
                    href={`${import.meta.env.VITE_DASHBOARD_URL}/auth/register`}
                    className={`w-full py-4 rounded-2xl font-bold text-sm transition-all duration-300 text-center ${isPopular
                        ? 'bg-blue-600 text-white shadow-xl shadow-blue-500/20 hover:shadow-blue-500/40 hover:-translate-y-1'
                        : 'bg-slate-100 text-slate-900 hover:bg-slate-200 hover:-translate-y-1'
                        }`}
                >
                    {plan.name.toLowerCase().includes('enterprise') ? 'Contact Sales' : 'Start Free Trial'}
                </a>
            </div>
        </div>
    )
}
