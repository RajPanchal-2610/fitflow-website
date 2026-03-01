import { useState } from 'react'
import { Star, ChevronLeft, ChevronRight, Quote } from 'lucide-react'
import { useReveal } from '@/hooks/useReveal'

const testimonials = [
    {
        name: 'Rajesh Sharma',
        role: 'Owner',
        gym: 'Iron Paradise Gym, Delhi',
        quote: 'FitFlow completely transformed how we manage our gym. Payment tracking alone saved us ₹50,000 in missed dues in the first month!',
        rating: 5,
    },
    {
        name: 'Priya Mehta',
        role: 'Manager',
        gym: 'FitZone Studio, Mumbai',
        quote: 'The dashboard is gorgeous and so intuitive. My staff learned it in one day. Member management has never been this easy.',
        rating: 5,
    },
    {
        name: 'Vikram Singh',
        role: 'Founder',
        gym: 'PowerHouse Fitness, Bangalore',
        quote: 'We manage 3 locations with FitFlow. The multi-gym support and inventory tracking features are game-changers for scaling.',
        rating: 5,
    },
    {
        name: 'Anjali Reddy',
        role: 'Owner',
        gym: 'FlexFit Gym, Hyderabad',
        quote: 'Smart alerts for expiring memberships helped us retain 30% more members. The ROI on FitFlow is incredible.',
        rating: 5,
    },
    {
        name: 'Arjun Patel',
        role: 'Co-founder',
        gym: 'Elite Fitness Club, Ahmedabad',
        quote: 'Moving from spreadsheets to FitFlow was the best decision for our business. Revenue analytics give us insights we never had before.',
        rating: 5,
    },
    {
        name: 'Sneha Nair',
        role: 'Owner',
        gym: 'CoreStrength Studio, Pune',
        quote: 'The attendance tracking and staff management features saved us hours of manual work every week. Highly recommend!',
        rating: 5,
    },
]

export default function Testimonials() {
    const [activeIndex, setActiveIndex] = useState(0)
    const { ref, isVisible } = useReveal()

    const visibleCount = 3
    const maxIndex = testimonials.length - visibleCount

    const prev = () => setActiveIndex((i) => Math.max(0, i - 1))
    const next = () => setActiveIndex((i) => Math.min(maxIndex, i + 1))

    return (
        <section id="testimonials" className="section-padding relative overflow-hidden">
            <div className="glow-orb w-[400px] h-[400px] bg-pink-600/8 top-0 right-0 animate-float" />

            <div className="max-w-6xl mx-auto relative z-10">
                {/* Header */}
                <div ref={ref} className={`text-center mb-16 reveal ${isVisible ? 'visible' : ''}`}>
                    <p className="text-sm font-semibold uppercase tracking-widest text-pink-400 mb-4">Testimonials</p>
                    <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold mb-4">
                        Loved by{' '}
                        <span className="gradient-text">Gym Owners</span>{' '}
                        Across India
                    </h2>
                    <p className="text-zinc-400 max-w-2xl mx-auto text-lg">
                        Don't take our word for it — hear from gym owners who are growing their business with FitFlow.
                    </p>
                </div>

                {/* Testimonial Cards */}
                <div className="relative">
                    <div className="overflow-hidden">
                        <div
                            className="flex gap-6 transition-transform duration-500 ease-out"
                            style={{ transform: `translateX(-${activeIndex * (100 / visibleCount + 2)}%)` }}
                        >
                            {testimonials.map((t, i) => (
                                <div
                                    key={i}
                                    className="min-w-[calc(33.333%-1rem)] max-w-[calc(33.333%-1rem)] shrink-0 hidden md:block"
                                    style={{ minWidth: `calc(${100 / visibleCount}% - 1rem)` }}
                                >
                                    <TestimonialCard testimonial={t} />
                                </div>
                            ))}
                        </div>
                    </div>

                    {/* Mobile: Single card view */}
                    <div className="md:hidden">
                        <TestimonialCard testimonial={testimonials[activeIndex]} />
                    </div>

                    {/* Navigation */}
                    <div className="flex items-center justify-center gap-4 mt-8">
                        <button
                            onClick={prev}
                            disabled={activeIndex === 0}
                            className="w-10 h-10 rounded-full border border-border-medium flex items-center justify-center text-zinc-400 hover:text-white hover:border-violet-500/50 transition-all disabled:opacity-30 disabled:cursor-not-allowed"
                        >
                            <ChevronLeft className="w-5 h-5" />
                        </button>

                        <div className="flex gap-1.5">
                            {Array.from({ length: maxIndex + 1 }).map((_, i) => (
                                <button
                                    key={i}
                                    onClick={() => setActiveIndex(i)}
                                    className={`h-1.5 rounded-full transition-all duration-300 ${i === activeIndex ? 'w-8 bg-gradient-to-r from-violet-500 to-blue-500' : 'w-1.5 bg-zinc-700 hover:bg-zinc-500'
                                        }`}
                                />
                            ))}
                        </div>

                        <button
                            onClick={next}
                            disabled={activeIndex >= maxIndex}
                            className="w-10 h-10 rounded-full border border-border-medium flex items-center justify-center text-zinc-400 hover:text-white hover:border-violet-500/50 transition-all disabled:opacity-30 disabled:cursor-not-allowed"
                        >
                            <ChevronRight className="w-5 h-5" />
                        </button>
                    </div>
                </div>
            </div>
        </section>
    )
}

function TestimonialCard({ testimonial }: { testimonial: typeof testimonials[0] }) {
    return (
        <div className="gradient-border rounded-2xl p-7 h-full flex flex-col">
            {/* Quote icon */}
            <Quote className="w-8 h-8 text-violet-500/30 mb-4" />

            {/* Rating */}
            <div className="flex gap-0.5 mb-4">
                {Array.from({ length: testimonial.rating }).map((_, i) => (
                    <Star key={i} className="w-4 h-4 fill-amber-400 text-amber-400" />
                ))}
            </div>

            {/* Quote */}
            <p className="text-zinc-300 text-sm leading-relaxed mb-6 flex-1">
                "{testimonial.quote}"
            </p>

            {/* Author */}
            <div className="flex items-center gap-3 pt-4 border-t border-border-subtle">
                <div className="w-10 h-10 rounded-full bg-gradient-to-br from-violet-500 to-blue-500 flex items-center justify-center text-white text-sm font-bold">
                    {testimonial.name.split(' ').map((n) => n[0]).join('')}
                </div>
                <div>
                    <p className="text-sm font-semibold">{testimonial.name}</p>
                    <p className="text-xs text-zinc-500">{testimonial.role}, {testimonial.gym}</p>
                </div>
            </div>
        </div>
    )
}
