import { UserPlus, Settings, Rocket, CheckCircle2, ChevronRight } from 'lucide-react'
import { motion, useScroll, useTransform } from 'framer-motion'
import { useRef } from 'react'

const steps = [
    {
        number: '01',
        icon: Settings,
        title: 'Configure Plans & Staff',
        subtitle: 'Lay the foundation',
        description: 'Set up your membership tiers (Monthly, Annual, Pro) and add your team members with custom role permissions.',
        features: ['Flexible Pricing Plans', 'Staff Role Management', 'Permission Controls'],
        color: 'from-blue-600 to-indigo-600',
        image: 'https://images.unsplash.com/photo-1593062096033-9a26b09da705?auto=format&fit=crop&q=80&w=600',
    },
    {
        number: '02',
        icon: UserPlus,
        title: 'Onboard Your Members',
        subtitle: 'Grow your community',
        description: 'Rapidly add members, assign them to plans, and capture billing details. Everything is synced instantly with your secure database.',
        features: ['Quick Member Add', 'Plan Assignment', 'Billing Automation'],
        color: 'from-violet-600 to-purple-600',
        image: 'https://images.unsplash.com/photo-1571019614242-c5c5dee9f50b?auto=format&fit=crop&q=80&w=600',
    },
    {
        number: '03',
        icon: Rocket,
        title: 'Live Management',
        subtitle: 'Everything at a glance',
        description: 'Launch your dashboard to visualize revenue trends, manage payments, and identify expiring memberships automatically.',
        features: ['Revenue Analytics', 'Payment Management', 'Expiry Alerts'],
        color: 'from-sky-600 to-blue-600',
        image: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&q=80&w=600',
    },
]

export default function HowItWorks() {
    return (
        <section id="how-it-works" className="py-24 sm:py-32 bg-slate-50/50 overflow-hidden">
            <div className="max-w-7xl mx-auto px-6">
                {/* Header */}
                <div className="max-w-3xl mb-24">
                    <motion.span
                        initial={{ opacity: 0, x: -20 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        className="inline-block px-4 py-1.5 rounded-full bg-blue-100/50 text-blue-700 text-xs font-bold uppercase tracking-widest mb-6"
                    >
                        How It Works
                    </motion.span>
                    <motion.h2
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        className="text-4xl sm:text-6xl font-black text-slate-900 leading-[1.1] mb-8"
                    >
                        Your Gym, <span className="gradient-text">Streamlined</span>.<br />
                        In Just <span className="text-blue-600">3 Steps</span>.
                    </motion.h2>
                    <motion.p
                        initial={{ opacity: 0 }}
                        whileInView={{ opacity: 1 }}
                        transition={{ delay: 0.2 }}
                        viewport={{ once: true }}
                        className="text-xl text-slate-500 leading-relaxed max-w-2xl"
                    >
                        We've optimized every touchpoint to ensure you spend less time on administration and more time building your community.
                    </motion.p>
                </div>

                {/* Vertical Steps */}
                <div className="space-y-32 sm:space-y-48">
                    {steps.map((step, i) => (
                        <StepRow key={step.number} step={step} index={i} />
                    ))}
                </div>

                {/* Final Connect Card */}
                <motion.div
                    initial={{ opacity: 0, y: 40 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="mt-32 p-10 sm:p-20 rounded-[3rem] bg-slate-900 relative overflow-hidden group"
                >
                    <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-blue-600/20 rounded-full blur-[120px] -translate-y-1/2 translate-x-1/2 group-hover:bg-blue-600/30 transition-colors duration-700" />

                    <div className="relative z-10 flex flex-col lg:flex-row items-center justify-between gap-12">
                        <div className="text-center lg:text-left">
                            <h3 className="text-3xl sm:text-5xl font-black text-white mb-6">Experience the difference.</h3>
                            <p className="text-slate-400 text-lg max-w-xl">
                                Join the elite group of forward-thinking gym owners who have reclaimed their time and boosted their revenue with Gymatrix.
                            </p>
                        </div>
                        <div className="flex flex-col sm:flex-row gap-4 w-full sm:w-auto">
                            <a href={`${import.meta.env.VITE_DASHBOARD_URL}/auth/register`} className="btn-primary !px-10 !py-4 !text-lg justify-center">
                                Start Free Trial
                                <ChevronRight className="w-5 h-5" />
                            </a>
                        </div>
                    </div>
                </motion.div>
            </div>
        </section>
    )
}

function StepRow({ step, index }: { step: typeof steps[0]; index: number }) {
    const isEven = index % 2 === 0
    const containerRef = useRef(null)

    return (
        <div
            ref={containerRef}
            className={`flex flex-col ${isEven ? 'lg:flex-row' : 'lg:flex-row-reverse'} items-center gap-12 lg:gap-24`}
        >
            {/* Content Side */}
            <div className="flex-1 space-y-8">
                <motion.div
                    initial={{ opacity: 0, scale: 0.8 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true }}
                    className="flex items-center gap-4"
                >
                    <span className="text-5xl sm:text-7xl font-black text-slate-200/60 leading-none">{step.number}</span>
                    <div className="w-12 h-px bg-slate-200" />
                    <span className="text-sm font-bold text-blue-600 uppercase tracking-widest">{step.subtitle}</span>
                </motion.div>

                <motion.div
                    initial={{ opacity: 0, x: isEven ? -40 : 40 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
                    viewport={{ once: true }}
                >
                    <h3 className="text-3xl sm:text-5xl font-black text-slate-900 mb-6">{step.title}</h3>
                    <p className="text-lg text-slate-500 leading-relaxed mb-10 max-w-xl">
                        {step.description}
                    </p>

                    <ul className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        {step.features.map((feature) => (
                            <li key={feature} className="flex items-center gap-3 text-slate-700 font-medium">
                                <div className={`flex-shrink-0 w-6 h-6 rounded-full bg-gradient-to-br ${step.color} flex items-center justify-center`}>
                                    <CheckCircle2 className="w-4 h-4 text-white" />
                                </div>
                                {feature}
                            </li>
                        ))}
                    </ul>
                </motion.div>
            </div>

            {/* Image/Visual Side */}
            <motion.div
                initial={{ opacity: 0, x: isEven ? 60 : -60, rotate: isEven ? 2 : -2 }}
                whileInView={{ opacity: 1, x: 0, rotate: 0 }}
                transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
                viewport={{ once: true }}
                className="flex-1 relative group w-full"
            >
                <div className="relative aspect-[4/3] rounded-[2.5rem] overflow-hidden shadow-2xl border-8 border-white">
                    <img
                        src={step.image}
                        alt={step.title}
                        className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                    />
                </div>

                {/* Decorative Elements (Blobs instead of lines) */}
                <div className={`absolute -inset-4 bg-gradient-to-br ${step.color} opacity-10 blur-3xl -z-10 group-hover:opacity-20 transition-opacity duration-700`} />
            </motion.div>
        </div>
    )
}
