import { useState } from 'react'
import { Star, ChevronLeft, ChevronRight, Quote } from 'lucide-react'
import { useReveal } from '@/hooks/useReveal'

const testimonials = [
    {
        name: 'Rajesh Sharma',
        role: 'Owner',
        gym: 'Iron Paradise Gym, Delhi',
        quote: 'Gymatrix completely transformed how we manage our gym. Payment tracking alone saved us ₹50,000 in missed dues in the first month!',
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
        quote: 'We manage 3 locations with Gymatrix. The multi-gym support and inventory tracking features are game-changers for scaling.',
        rating: 5,
    },
    {
        name: 'Anjali Reddy',
        role: 'Owner',
        gym: 'FlexFit Gym, Hyderabad',
        quote: 'Smart alerts for expiring memberships helped us retain 30% more members. The ROI on Gymatrix is incredible.',
        rating: 5,
    },
    {
        name: 'Arjun Patel',
        role: 'Co-founder',
        gym: 'Elite Fitness Club, Ahmedabad',
        quote: 'Moving from spreadsheets to Gymatrix was the best decision for our business. Revenue analytics give us insights we never had before.',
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
            <div className="glow-orb w-[400px] h-[400px] bg-blue-600/5 top-0 right-0 animate-float" />

            <div className="max-w-6xl mx-auto relative z-10">
                {/* Header */}
                <div ref={ref} className={`text-center mb-16 reveal ${isVisible ? 'visible' : ''}`}>
                    <p className="text-sm font-semibold uppercase tracking-widest text-blue-600 mb-4 px-3 py-1 bg-blue-50 rounded-full inline-block">Testimonials</p>
                    <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold mb-4">
                        Loved by{' '}
                        <span className="gradient-text">Gym Owners</span>{' '}
                        Across India
                    </h2>
                    <p className="text-zinc-400 max-w-2xl mx-auto text-lg">
                        Don't take our word for it — hear from gym owners who are growing their business with Gymatrix.
                    </p>
                </div>

                <div className="relative group">
                    <div className="overflow-hidden px-4 -mx-4">
                        <div
                            className="flex transition-transform duration-500 ease-[cubic-bezier(0.25,1,0.5,1)]"
                            style={{
                                transform: `translateX(-${activeIndex * (100 / (typeof window !== 'undefined' && window.innerWidth < 640 ? 1 : window.innerWidth < 1024 ? 2 : 3))}%)`,
                            }}
                        >
                            {testimonials.map((t, i) => (
                                <div
                                    key={i}
                                    className="w-full sm:w-1/2 lg:w-1/3 shrink-0 px-3"
                                >
                                    <TestimonialCard testimonial={t} />
                                </div>
                            ))}
                        </div>
                    </div>

                    {/* Navigation Controls */}
                    <div className="flex items-center justify-center gap-6 mt-12">
                        <button
                            onClick={prev}
                            disabled={activeIndex === 0}
                            className="w-12 h-12 rounded-full border border-slate-200 flex items-center justify-center text-slate-400 hover:text-blue-600 hover:border-blue-200 hover:bg-blue-50 transition-all disabled:opacity-20 disabled:cursor-not-allowed shadow-sm"
                            aria-label="Previous testimonial"
                        >
                            <ChevronLeft className="w-6 h-6" />
                        </button>

                        <div className="flex gap-2">
                            {testimonials.map((_, i) => {
                                // Determine how many dots to show 
                                const dotCount = typeof window !== 'undefined' && window.innerWidth < 640 ? testimonials.length : window.innerWidth < 1024 ? testimonials.length - 1 : testimonials.length - 2;
                                if (i > Math.max(0, dotCount - 1)) return null;
                                return (
                                    <button
                                        key={i}
                                        onClick={() => setActiveIndex(i)}
                                        className={`h-2 rounded-full transition-all duration-300 ${i === activeIndex ? 'w-10 bg-blue-600' : 'w-2 bg-slate-200 hover:bg-slate-300'
                                            }`}
                                        aria-label={`Go to slide ${i + 1}`}
                                    />
                                )
                            })}
                        </div>

                        <button
                            onClick={next}
                            disabled={activeIndex >= (typeof window !== 'undefined' && window.innerWidth < 640 ? testimonials.length - 1 : window.innerWidth < 1024 ? testimonials.length - 2 : testimonials.length - 3)}
                            className="w-12 h-12 rounded-full border border-slate-200 flex items-center justify-center text-slate-400 hover:text-blue-600 hover:border-blue-200 hover:bg-blue-50 transition-all disabled:opacity-20 disabled:cursor-not-allowed shadow-sm"
                            aria-label="Next testimonial"
                        >
                            <ChevronRight className="w-6 h-6" />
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
