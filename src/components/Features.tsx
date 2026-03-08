import { Users, CreditCard, BarChart3, Dumbbell, UserCheck, Bell } from 'lucide-react'
import { useReveal } from '@/hooks/useReveal'

const features = [
    {
        icon: Users,
        title: 'Member Management',
        description: 'Track every member\'s journey from day one. Add, edit, and manage memberships with powerful search and filters.',
        gradient: 'from-violet-500 to-purple-600',
    },
    {
        icon: CreditCard,
        title: 'Payment Tracking',
        description: 'Never miss a payment. Auto-track dues in ₹, generate invoices, and get alerts for pending collections.',
        gradient: 'from-emerald-500 to-green-600',
    },
    {
        icon: BarChart3,
        title: 'Revenue Analytics',
        description: 'Real-time revenue charts, membership distribution, and financial insights to make smarter business decisions.',
        gradient: 'from-blue-500 to-cyan-600',
    },
    {
        icon: Dumbbell,
        title: 'Inventory Management',
        description: 'Track equipment, categories, vendors, and maintenance schedules. Never let a treadmill break unnoticed.',
        gradient: 'from-amber-500 to-orange-600',
    },
    {
        icon: UserCheck,
        title: 'Staff & Attendance',
        description: 'Manage your team with daily attendance tracking, role assignments, and performance monitoring.',
        gradient: 'from-pink-500 to-rose-600',
    },
    {
        icon: Bell,
        title: 'Smart Alerts',
        description: 'Get notified about expiring memberships, pending dues, and equipment maintenance — before it\'s too late.',
        gradient: 'from-cyan-500 to-teal-600',
    },
]

export default function Features() {
    const { ref, isVisible } = useReveal()

    return (
        <section id="features" className="section-padding relative bg-white overflow-hidden">
            {/* Background Orb */}
            <div className="glow-orb w-[500px] h-[500px] bg-blue-600/5 top-0 right-0 animate-float-slow" />

            <div className="max-w-6xl mx-auto relative z-10 px-6">
                {/* Header */}
                <div ref={ref} className={`text-center mb-16 reveal ${isVisible ? 'visible' : ''}`}>
                    <p className="text-sm font-semibold uppercase tracking-widest text-blue-600 mb-4 px-3 py-1 bg-blue-50 rounded-full inline-block">Features</p>
                    <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold mb-4 text-slate-900">
                        Everything You Need to{' '}
                        <span className="gradient-text">Run a Modern Gym</span>
                    </h2>
                    <p className="text-slate-500 max-w-2xl mx-auto text-lg leading-relaxed">
                        From member sign-ups to revenue reports, FitFlow handles it all so you can focus on what matters — your members.
                    </p>
                </div>

                {/* Feature Grid */}
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                    {features.map((feature, i) => (
                        <FeatureCard key={feature.title} feature={feature} index={i} />
                    ))}
                </div>
            </div>
        </section>
    )
}

function FeatureCard({ feature, index }: { feature: typeof features[0]; index: number }) {
    const { ref, isVisible } = useReveal()

    return (
        <div
            ref={ref}
            className={`reveal reveal-delay-${(index % 3) + 1} ${isVisible ? 'visible' : ''} group bg-white border border-slate-100 rounded-2xl p-8 hover:bg-slate-50 hover:border-blue-200 hover:shadow-xl hover:shadow-blue-500/5 transition-all duration-500 cursor-default shadow-sm`}
        >
            <div className={`w-14 h-14 rounded-2xl bg-gradient-to-br ${feature.gradient} flex items-center justify-center mb-6 shadow-md group-hover:scale-110 transition-transform duration-300`}>
                <feature.icon className="w-7 h-7 text-white" />
            </div>
            <h3 className="text-xl font-bold mb-3 text-slate-900">{feature.title}</h3>
            <p className="text-base text-slate-500 leading-relaxed">{feature.description}</p>
        </div>
    )
}
