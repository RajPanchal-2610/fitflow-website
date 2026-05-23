import { motion } from 'framer-motion'

export default function PrivacyPolicy() {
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
                        Privacy Policy
                    </h1>
                    <p className="text-slate-500 mb-12">
                        Last Updated: October 2023
                    </p>

                    <div className="space-y-12">
                        <section className="space-y-4">
                            <h2 className="text-2xl font-bold text-slate-800">1. Introduction</h2>
                            <p className="text-slate-600 leading-relaxed">
                                Gymatrix ("we", "us", or "our") respects your privacy and is committed to protecting it through our compliance with this policy. 
                                This policy describes the types of information we may collect from you or that you may provide when you visit our website and use our platform.
                            </p>
                        </section>

                        <section className="space-y-4">
                            <h2 className="text-2xl font-bold text-slate-800">2. Information We Collect</h2>
                            <p className="text-slate-600 leading-relaxed">
                                We collect information from and about users of our SaaS platform, including:
                            </p>
                            <ul className="list-disc pl-6 text-slate-600 space-y-2">
                                <li><strong>Personal Information:</strong> Name, email address, phone number, and billing information for gym owners and their staff.</li>
                                <li><strong>Member Information:</strong> Information about gym members provided by the gym owner (e.g., membership type, attendance, activity logs).</li>
                                <li><strong>Usage Data:</strong> Information about how you use our platform, including browser type, IP address, and platform interactions.</li>
                            </ul>
                        </section>

                        <section className="space-y-4">
                            <h2 className="text-2xl font-bold text-slate-800">3. How We Use Your Information</h2>
                            <p className="text-slate-600 leading-relaxed">
                                We use information that we collect about you or that you provide to us, including any personal information:
                            </p>
                            <ul className="list-disc pl-6 text-slate-600 space-y-2">
                                <li>To provide you with the Gymatrix platform and its services.</li>
                                <li>To manage your account and billing.</li>
                                <li>To notify you about changes to our website or any products or services we offer.</li>
                                <li>To allow you to participate in interactive features on our platform.</li>
                                <li>To fulfill any other purpose for which you provide it.</li>
                            </ul>
                        </section>

                        <section className="space-y-4">
                            <h2 className="text-2xl font-bold text-slate-800">4. Data Security</h2>
                            <p className="text-slate-600 leading-relaxed">
                                We have implemented measures designed to secure your personal information from accidental loss and from unauthorized access, use, alteration, and disclosure. All sensitive data is stored using industry-standard encryption and processed through our secure backend infrastructure, powered by Supabase and hosted on cloud platforms with rigorous security standards.
                            </p>
                        </section>

                        <section className="space-y-4">
                            <h2 className="text-2xl font-bold text-slate-800">5. Contact Information</h2>
                            <p className="text-slate-600 leading-relaxed">
                                To ask questions or comment about this privacy policy and our privacy practices, contact us at:
                                <br />
                                <span className="font-bold text-blue-600">privacy@gymatrix.in</span>
                            </p>
                        </section>
                    </div>
                </motion.div>
            </div>
        </div>
    )
}
