import { Users, CreditCard, BarChart3, Dumbbell, UserCheck, Bell, ChevronRight, CheckCircle2 } from 'lucide-react'
import { motion, AnimatePresence } from 'framer-motion'
import { useState } from 'react'

const features = [
    {
        id: 'members',
        icon: Users,
        title: 'Member Management',
        subtitle: 'Digital Directory & Profiles',
        description: 'Effortlessly oversee your gym community. Access comprehensive member profiles, track active memberships, and manage digital waivers from any device.',
        points: ['Profile Management', 'Membership Lifecycle', 'Integrated Member View', 'Digital Onboarding'],
        color: 'blue',
    },
    {
        id: 'plans',
        icon: ChevronRight, // Will replace with a better icon if needed, but keeping consistent for now
        title: 'Membership Plans',
        subtitle: 'Flexible Plan Structuring',
        description: 'Create and manage diverse membership tiers. Whether it is monthly recurring or fixed-term packages, Gymatrix gives you total pricing flexibility.',
        points: ['Custom Plan Creation', 'Duration Management', 'Pricing Flexibility', 'Renewal Automation'],
        color: 'indigo',
    },
    {
        id: 'payments',
        icon: CreditCard,
        title: 'Payment Tracking',
        subtitle: 'Automated Billing & Invoicing',
        description: 'Track every transaction and pending due. Generate GST-compliant invoices and monitor your gym financial health with real-time collection data.',
        points: ['Invoice Generation', 'Pending Dues Tracking', 'Revenue Overview', 'GST-Ready Billing'],
        color: 'emerald',
    },
    {
        id: 'analytics',
        icon: BarChart3,
        title: 'Business Analytics',
        subtitle: 'Data-Driven Growth',
        description: 'Gain a competitive edge with comprehensive business intelligence. Track your gym growth trends, analyze revenue peaks, and make informed decisions with detailed reports.',
        points: ['Revenue Reports', 'Growth Forecaster', 'Peak Time Analysis', 'Dashboard Insights'],
        color: 'indigo',
    },
    {
        id: 'inventory',
        icon: Dumbbell,
        title: 'Inventory Control',
        subtitle: 'Equipment Asset Tracking',
        description: 'Never lose track of your assets. Manage equipment inventory, track maintenance schedules, and monitor hardware health across your facility.',
        points: ['Asset Management', 'Equipment Status', 'Request Logging', 'Inventory Audit'],
        color: 'orange',
    },
    {
        id: 'staff',
        icon: UserCheck,
        title: 'Staff & Roles',
        subtitle: 'Team Access Control',
        description: 'Empower your team with granular permissions. Assign specific roles to trainers, receptionists, and managers to secure your sensitive data.',
        points: ['Custom Role Design', 'Access Management', 'Staff Performance', 'Secure Permissions'],
        color: 'rose',
    },
]

export default function Features() {
    const [activeIndex, setActiveIndex] = useState(0)

    return (
        <section id="features" className="py-32 bg-white relative overflow-hidden">
            {/* Background Decorations */}
            <div className="absolute inset-0 z-0 opacity-40">
                <div className="absolute top-0 left-0 w-full h-full bg-[radial-gradient(#e2e8f0_1px,transparent_1px)] [background-size:32px_32px]" />
            </div>
            
            <div className="max-w-7xl mx-auto relative z-10 px-6">
                <div className="mb-20">
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                    >
                        <p className="text-sm font-bold uppercase tracking-[0.2em] text-blue-600 mb-4 flex items-center gap-2">
                            <span className="w-8 h-[2px] bg-blue-600" />
                            Core Capabilities
                        </p>
                        <h2 className="text-4xl sm:text-6xl font-black mb-6 text-slate-900 leading-[1.1]">
                            The Foundation of <br />
                            <span className="gradient-text">Modern Management</span>
                        </h2>
                    </motion.div>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-16 items-start min-h-[500px]">
                    {/* Left Side: Navigation (Feature Names) */}
                    <div className="lg:col-span-4 flex lg:flex-col overflow-x-auto lg:overflow-visible pb-4 lg:pb-0 gap-2 no-scrollbar snap-x snap-mandatory -mx-6 px-6 lg:mx-0 lg:px-0">
                        {features.map((feature, i) => {
                            const isActive = activeIndex === i
                            
                            return (
                                <button
                                    key={feature.id}
                                    onMouseEnter={() => !window.matchMedia('(max-width: 1024px)').matches && setActiveIndex(i)}
                                    onClick={() => setActiveIndex(i)}
                                    className={`flex-shrink-0 lg:w-full group px-6 lg:px-8 py-4 lg:py-6 rounded-2xl lg:rounded-3xl text-left transition-all duration-300 relative snap-center ${
                                        isActive 
                                        ? 'bg-blue-600 shadow-xl shadow-blue-500/20' 
                                        : 'bg-slate-50 lg:bg-transparent hover:bg-slate-50 grayscale lg:opacity-70 hover:opacity-100 hover:grayscale-0'
                                    }`}
                                >
                                    <div className="flex items-center gap-3 lg:gap-4 whitespace-nowrap">
                                        <feature.icon className={`w-4 h-4 lg:w-5 lg:h-5 transition-colors duration-300 ${
                                            isActive ? 'text-white' : 'text-slate-400'
                                        }`} />
                                        <span className={`text-sm lg:text-lg font-bold transition-colors duration-300 ${
                                            isActive ? 'text-white' : 'text-slate-600 group-hover:text-slate-900'
                                        }`}>
                                            {feature.title}
                                        </span>
                                    </div>
                                    {isActive && (
                                        <motion.div 
                                            layoutId="active-nav"
                                            className="absolute inset-0 border-2 border-blue-600 rounded-2xl lg:rounded-3xl hidden lg:block"
                                            transition={{ type: "spring", bounce: 0.2, duration: 0.6 }}
                                        />
                                    )}
                                </button>
                            )
                        })}
                    </div>

                    {/* Right Side: Showcase (Description) */}
                    <div className="lg:col-span-8">
                        <div className="relative p-6 sm:p-16 rounded-3xl sm:rounded-[3rem] bg-slate-50 border border-slate-100 min-h-[380px] sm:min-h-[480px] flex flex-col justify-center overflow-hidden shadow-sm">
                            {/* Dynamic Background Blob */}
                            <div className="absolute top-0 right-0 w-80 h-80 bg-blue-500/5 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2" />
                            
                            <AnimatePresence mode="wait">
                                <motion.div
                                    key={activeIndex}
                                    initial={{ opacity: 0, y: 10 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    exit={{ opacity: 0, y: -10 }}
                                    transition={{ duration: 0.3, ease: "easeOut" }}
                                    className="relative z-10"
                                >
                                    <div className="space-y-8">
                                        <div className="space-y-4">
                                            <span className="inline-block px-4 py-1 rounded-full bg-blue-50 text-blue-600 text-xs font-bold uppercase tracking-widest border border-blue-100 shadow-sm">
                                                {features[activeIndex].subtitle}
                                            </span>
                                            <h3 className="text-3xl sm:text-5xl font-black text-slate-900">
                                                {features[activeIndex].title}
                                            </h3>
                                            <p className="text-xl text-slate-500 leading-relaxed font-medium max-w-2xl">
                                                {features[activeIndex].description}
                                            </p>
                                        </div>

                                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-4 pt-8 border-t border-slate-200">
                                            {features[activeIndex].points.map((point) => (
                                                <div key={point} className="flex items-center gap-3">
                                                    <div className="w-6 h-6 rounded-full bg-blue-100 flex items-center justify-center">
                                                        <CheckCircle2 className="w-3.5 h-3.5 text-blue-600" />
                                                    </div>
                                                    <span className="font-bold text-slate-700">{point}</span>
                                                </div>
                                            ))}
                                        </div>
                                    </div>
                                </motion.div>
                            </AnimatePresence>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    )
}
