import { motion } from 'framer-motion'
import { RotateCcw, ShieldCheck, Mail } from 'lucide-react'

export default function RefundPolicy() {
    return (
        <div 
            className="pb-20"
            style={{ 
                paddingTop: 'calc(var(--banner-height, 0px) + var(--navbar-height, 0px) + 2rem)' 
            }}
        >
            <div className="container mx-auto px-6 max-w-4xl">
                <motion.div 
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6 }}
                >
                    <div className="flex items-center gap-4 mb-8 pb-8 border-b border-slate-100">
                        <div className="p-3 bg-blue-100 rounded-2xl">
                            <RotateCcw className="w-8 h-8 text-blue-600" />
                        </div>
                        <h1 className="text-4xl md:text-5xl font-bold text-slate-900">
                            Refund Policy
                        </h1>
                    </div>

                    <p className="text-xl text-slate-600 mb-12 leading-relaxed">
                        At Gymatrix, we are committed to providing you with a high-quality gym management platform. 
                        We offer a clear and fair refund policy to ensure your satisfaction.
                    </p>

                    <div className="grid md:grid-cols-2 gap-8 mb-16">
                        <div className="bg-slate-50 p-8 rounded-3xl border border-slate-100">
                            <ShieldCheck className="w-10 h-10 text-green-600 mb-4" />
                            <h3 className="text-xl font-bold mb-3 text-slate-900">Subscription Refunds</h3>
                            <p className="text-slate-600 leading-relaxed">
                                Gymatrix is a subscription-based service. Billing occurs in advance on a monthly or annual basis. 
                                Payments are non-refundable for the period already paid.
                            </p>
                        </div>
                        <div className="bg-slate-50 p-8 rounded-3xl border border-slate-100">
                            <Mail className="w-10 h-10 text-blue-600 mb-4" />
                            <h3 className="text-xl font-bold mb-3 text-slate-900">How to Cancel</h3>
                            <p className="text-slate-600 leading-relaxed">
                                You can cancel your subscription at any time through your dashboard. 
                                Your access will remain active until the end of the current billing cycle.
                            </p>
                        </div>
                    </div>

                    <div className="space-y-12">
                        <section className="space-y-4">
                            <h2 className="text-2xl font-bold text-slate-800">1. Cancellation Policy</h2>
                            <p className="text-slate-600 leading-relaxed">
                                We believe in flexibility. You are free to cancel your subscription at any time. 
                                We do not have long-term contracts; however, we do not provide refunds for any part of the subscription period that remains after cancellation.
                            </p>
                        </section>

                        <section className="space-y-4">
                            <h2 className="text-2xl font-bold text-slate-800">2. Exceptions</h2>
                            <p className="text-slate-600 leading-relaxed">
                                In certain cases, we may consider a refund request at our sole discretion. 
                                These exceptions may include, but are not limited to, a technical failure of our system for more than 48 hours or an accidental double billing.
                            </p>
                        </section>

                        <section className="space-y-4 text-center mt-20 pt-12 border-t border-slate-100">
                            <h2 className="text-2xl font-bold text-slate-800 mb-4">Questions?</h2>
                            <p className="text-slate-600 leading-relaxed mb-8">
                                If you have any questions regarding your refund or subscription, please don't hesitate to reach out.
                            </p>
                            <a 
                                href="mailto:billing@gymatrix.in" 
                                className="inline-block bg-blue-600 text-white px-8 py-3 rounded-full font-bold hover:bg-blue-700 transition-colors"
                            >
                                Contact Billing Support
                            </a>
                        </section>
                    </div>
                </motion.div>
            </div>
        </div>
    )
}
