import { motion } from 'framer-motion'

export default function TermsOfService() {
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
                    <h1 className="text-4xl md:text-5xl font-bold mb-8 text-slate-900 border-b border-slate-100 pb-8">
                        Terms of Service
                    </h1>
                    <p className="text-slate-500 mb-12">
                        Last Updated: October 2023
                    </p>

                    <div className="space-y-12">
                        <section className="space-y-4">
                            <h2 className="text-2xl font-bold text-slate-800">1. Acceptance of Terms</h2>
                            <p className="text-slate-600 leading-relaxed">
                                By accessing or using the Gymatrix platform ("Service"), you agree to be bound by these Terms of Service ("Terms"). 
                                If you disagree with any part of the terms, then you may not access the Service.
                            </p>
                        </section>

                        <section className="space-y-4">
                            <h2 className="text-2xl font-bold text-slate-800">2. Use of the Service</h2>
                            <p className="text-slate-600 leading-relaxed">
                                You agree to use the Service only for lawful purposes related to the management of your fitness center. 
                                You are responsible for maintaining the confidentiality of your account credentials and for all activities that occur under your account.
                            </p>
                            <p className="text-slate-600 leading-relaxed">
                                You shall not:
                            </p>
                            <ul className="list-disc pl-6 text-slate-600 space-y-2">
                                <li>Modify, adapt, or hack the Service or modify another website so as to falsely imply that it is associated with Gymatrix.</li>
                                <li>Use the Service to store or transmit infringing, libelous, or otherwise unlawful or tortious material.</li>
                                <li>Interfere with or disrupt the integrity or performance of the Service.</li>
                            </ul>
                        </section>

                        <section className="space-y-4">
                            <h2 className="text-2xl font-bold text-slate-800">3. Membership and Billing</h2>
                            <p className="text-slate-600 leading-relaxed">
                                Gymatrix offers various subscription plans for its Service. 
                                Fees are billed in advance on a monthly or annual basis and are non-refundable for the period already paid. 
                                You agree to provide current, complete, and accurate purchase and account information for all purchases made through our Service.
                            </p>
                        </section>

                        <section className="space-y-4">
                            <h2 className="text-2xl font-bold text-slate-800">4. Intellectual Property</h2>
                            <p className="text-slate-600 leading-relaxed">
                                The Service and its original content, features, and functionality are and will remain the exclusive property of Gymatrix and its licensors. 
                                Our trademarks and trade dress may not be used in connection with any product or service without our prior written consent.
                            </p>
                        </section>

                        <section className="space-y-4">
                            <h2 className="text-2xl font-bold text-slate-800">5. Limitation of Liability</h2>
                            <p className="text-slate-600 leading-relaxed">
                                In no event shall Gymatrix, nor its directors, employees, partners, agents, suppliers, or affiliates, be liable for any indirect, incidental, special, consequential, or punitive damages, including without limitation, loss of profits, data, use, goodwill, or other intangible losses.
                            </p>
                        </section>

                        <section className="space-y-4">
                            <h2 className="text-2xl font-bold text-slate-800">6. Governing Law</h2>
                            <p className="text-slate-600 leading-relaxed">
                                These Terms shall be governed and construed in accordance with the laws of the jurisdiction where Gymatrix is headquartered, 
                                without regard to its conflict of law provisions.
                            </p>
                        </section>
                    </div>
                </motion.div>
            </div>
        </div>
    )
}
