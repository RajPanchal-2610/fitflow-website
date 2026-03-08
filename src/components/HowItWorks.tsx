import { UserPlus, Settings, Rocket } from 'lucide-react'
import { useReveal } from '@/hooks/useReveal'

const steps = [
    {
        number: '01',
        icon: UserPlus,
        title: 'Sign Up in Seconds',
        description: 'Create your account with just your email. No credit card required — start with a 14-day free trial instantly.',
        gradient: 'from-violet-500 to-purple-600',
    },
    {
        number: '02',
        icon: Settings,
        title: 'Set Up Your Gym',
        description: 'Add your gym details, membership plans, and staff. Import existing members or start fresh — we make it easy.',
        gradient: 'from-blue-500 to-cyan-600',
    },
    {
        number: '03',
        icon: Rocket,
        title: 'Start Managing',
        description: 'You\'re live! Track check-ins, collect payments, monitor inventory, and watch your business insights grow in real-time.',
        gradient: 'from-cyan-500 to-emerald-600',
    },
]

export default function HowItWorks() {
    const { ref, isVisible } = useReveal()

    return (
        <section id="how-it-works" className="section-padding relative overflow-hidden">
            <div className="glow-orb w-[400px] h-[400px] bg-cyan-600/8 bottom-0 right-0 animate-float-slow" />

            <div className="max-w-5xl mx-auto relative z-10">
                {/* Header */}
                <div ref={ref} className={`text-center mb-16 reveal ${isVisible ? 'visible' : ''}`}>
                    <p className="text-sm font-semibold uppercase tracking-widest text-blue-600 mb-4 px-3 py-1 bg-blue-50 rounded-full inline-block">How It Works</p>
                    <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold mb-4">
                        Up and Running in{' '}
                        <span className="gradient-text">3 Simple Steps</span>
                    </h2>
                    <p className="text-zinc-400 max-w-2xl mx-auto text-lg">
                        No complex setup. No technical skills needed. Get started in minutes.
                    </p>
                </div>

                {/* Steps */}
                <div className="relative">
                    {/* Connecting Line (desktop) */}
                    <div className="hidden lg:block absolute top-1/2 left-[calc(16.67%+1rem)] right-[calc(16.67%+1rem)] h-px bg-gradient-to-r from-violet-500/30 via-blue-500/30 to-cyan-500/30 -translate-y-1/2" />

                    <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 lg:gap-12">
                        {steps.map((step, i) => (
                            <StepCard key={step.number} step={step} index={i} />
                        ))}
                    </div>
                </div>
            </div>
        </section>
    )
}

function StepCard({ step, index }: { step: typeof steps[0]; index: number }) {
    const { ref, isVisible } = useReveal()

    return (
        <div
            ref={ref}
            className={`reveal reveal-delay-${index + 1} ${isVisible ? 'visible' : ''} text-center relative`}
        >
            {/* Number Badge */}
            <div className="relative inline-flex items-center justify-center mb-6">
                <div className={`w-20 h-20 rounded-2xl bg-gradient-to-br ${step.gradient} flex items-center justify-center shadow-lg shadow-violet-500/10`}>
                    <step.icon className="w-9 h-9 text-white" />
                </div>
                <span className="absolute -top-2 -right-2 w-8 h-8 rounded-full bg-surface border-2 border-violet-500/30 flex items-center justify-center text-xs font-bold text-violet-300">
                    {step.number}
                </span>
            </div>

            <h3 className="text-xl font-bold mb-3">{step.title}</h3>
            <p className="text-sm text-zinc-400 leading-relaxed max-w-xs mx-auto">{step.description}</p>
        </div>
    )
}
