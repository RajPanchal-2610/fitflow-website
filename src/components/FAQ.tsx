import { useState } from 'react'
import { ChevronDown } from 'lucide-react'
import { useReveal } from '@/hooks/useReveal'

const faqs = [
    {
        question: 'Is there a free trial?',
        answer: 'Yes! Every plan comes with a 14-day free trial. No credit card required. You get full access to all features during the trial period.',
    },
    {
        question: 'Can I manage multiple gym locations?',
        answer: 'Absolutely! Our Pro plan supports up to 3 locations, and the Enterprise plan supports unlimited locations. Each location gets its own dashboard with centralized reporting.',
    },
    {
        question: 'What payment methods do you support?',
        answer: 'Gymatrix supports UPI, credit/debit cards, net banking, and wallet payments. You can track cash payments manually as well. All amounts are displayed in ₹ (INR).',
    },
    {
        question: 'Is my data secure?',
        answer: 'Your data is encrypted at rest and in transit. We use industry-standard security practices including SSL/TLS encryption, regular backups, and SOC 2 compliant infrastructure.',
    },
    {
        question: 'Can I upgrade or downgrade my plan anytime?',
        answer: 'Yes, you can change your plan at any time. When upgrading, you\'ll be prorated for the remaining billing period. Downgrades take effect at the next billing cycle.',
    },
    {
        question: 'Do you offer onboarding support?',
        answer: 'Every plan includes email support. Pro plans get priority support with faster response times. Enterprise plans include a dedicated account manager and custom onboarding.',
    },
    {
        question: 'Can I import my existing member data?',
        answer: 'Yes! You can import members via CSV/Excel upload. Our onboarding wizard guides you through the process, and our support team is available to help with any migration needs.',
    },
]

export default function FAQ() {
    const { ref, isVisible } = useReveal()

    return (
        <section id="faq" className="section-padding relative bg-white overflow-hidden">
            <div className="max-w-3xl mx-auto relative z-10 px-6">
                {/* Header */}
                <div ref={ref} className={`text-center mb-16 reveal ${isVisible ? 'visible' : ''}`}>
                    <p className="text-sm font-semibold uppercase tracking-widest text-blue-600 mb-4 px-3 py-1 bg-blue-50 rounded-full inline-block">FAQ</p>
                    <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold mb-4 text-slate-900">
                        Frequently Asked{' '}
                        <span className="gradient-text">Questions</span>
                    </h2>
                    <p className="text-slate-500 text-lg leading-relaxed">
                        Everything you need to know about Gymatrix.
                    </p>
                </div>

                {/* Accordion */}
                <div className="space-y-4">
                    {faqs.map((faq, i) => (
                        <FAQItem key={i} faq={faq} index={i} />
                    ))}
                </div>
            </div>
        </section>
    )
}

function FAQItem({ faq, index }: { faq: typeof faqs[0]; index: number }) {
    const [open, setOpen] = useState(false)
    const { ref, isVisible } = useReveal()

    return (
        <div
            ref={ref}
            className={`reveal ${isVisible ? 'visible' : ''} rounded-2xl border transition-all duration-500 ${open ? 'bg-blue-50/30 border-blue-200 shadow-xl shadow-blue-500/5' : 'bg-white border-slate-100 hover:border-blue-200 hover:bg-slate-50 shadow-sm'
                }`}
            style={{ transitionDelay: `${index * 0.05}s` }}
        >
            <button
                onClick={() => setOpen(!open)}
                className="w-full flex items-center justify-between gap-4 p-6 text-left group"
            >
                <span className={`text-base font-bold transition-colors ${open ? 'text-blue-600' : 'text-slate-900 group-hover:text-blue-600'}`}>{faq.question}</span>
                <div className={`w-8 h-8 rounded-full flex items-center justify-center transition-all ${open ? 'bg-blue-600 text-white' : 'bg-slate-100 text-slate-400 group-hover:bg-blue-100 group-hover:text-blue-600'}`}>
                    <ChevronDown
                        className={`w-4 h-4 transition-transform duration-500 ${open ? 'rotate-180' : ''}`}
                    />
                </div>
            </button>
            <div
                className={`overflow-hidden transition-all duration-500 ease-in-out ${open ? 'max-h-60 opacity-100' : 'max-h-0 opacity-0'}`}
            >
                <div className="px-6 pb-6 mt-1">
                    <p className="text-base text-slate-500 leading-relaxed font-medium">{faq.answer}</p>
                </div>
            </div>
        </div>
    )
}
