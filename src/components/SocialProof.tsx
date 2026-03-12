import { useReveal } from '@/hooks/useReveal'

const stats = [
    { value: 'PAN India', label: 'Presence' },
    { value: '1,00,000+', label: 'Members Managed' },
    { value: '₹10 Cr+', label: 'Payments Processed' },
    { value: '99.9%', label: 'Uptime' },
]

export default function SocialProof() {
    const { ref, isVisible } = useReveal()

    return (
        <section className="relative py-16 border-y border-border-subtle overflow-hidden">
            {/* Subtle gradient line */}
            <div className="absolute top-0 left-1/2 -translate-x-1/2 w-1/2 h-px bg-gradient-to-r from-transparent via-violet-500/40 to-transparent" />

            <div
                ref={ref}
                className={`max-w-6xl mx-auto px-6 grid grid-cols-2 md:grid-cols-4 gap-8 text-center reveal ${isVisible ? 'visible' : ''}`}
            >
                {stats.map((stat, i) => (
                    <div key={stat.label} className={`reveal-delay-${i + 1}`}>
                        <p className="text-2xl sm:text-4xl font-extrabold gradient-text mb-2">{stat.value}</p>
                        <p className="text-sm text-zinc-500">{stat.label}</p>
                    </div>
                ))}
            </div>
        </section>
    )
}
