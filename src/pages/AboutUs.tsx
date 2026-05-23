import { motion } from 'framer-motion'
import { CheckCircle, ShieldCheck, Zap, Users } from 'lucide-react'

export default function AboutUs() {
    return (
        <div 
            className="pb-20"
            style={{ 
                paddingTop: 'calc(var(--banner-height, 0px) + var(--navbar-height, 0px) + 2rem)' 
            }}
        >
            <div className="container mx-auto px-6">
                <motion.div 
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6 }}
                    className="max-w-4xl mx-auto text-center"
                >
                    <h1 className="text-4xl md:text-6xl font-bold mb-8 bg-gradient-to-r from-blue-600 to-indigo-600 bg-clip-text text-transparent">
                        We're on a Mission to Streamline Fitness.
                    </h1>
                    <p className="text-xl text-slate-600 mb-12">
                        Gymatrix is a comprehensive gym management platform designed to help gym owners focus on what matters most: their members. 
                        We combine powerful technology with intuitive design to simplify daily operations and accelerate growth.
                    </p>
                </motion.div>

                <div className="grid md:grid-cols-2 gap-12 mt-20">
                    <motion.div 
                        initial={{ opacity: 0, x: -20 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.2 }}
                        className="space-y-6"
                    >
                        <h2 className="text-3xl font-bold text-slate-900 line-clamp-2">Our Story</h2>
                        <p className="text-slate-600 leading-relaxed">
                            Founded by fitness enthusiasts and software engineers, Gymatrix was born from a simple observation: gym management shouldn't be a struggle. We saw owners spending hours on paperwork, member tracking, and inefficient scheduling.
                        </p>
                        <p className="text-slate-600 leading-relaxed">
                            We set out to build a platform that automates the mundane, provides actionable insights, and creates a seamless experience for both staff and members. Today, Gymatrix is the backbone of modern fitness centers worldwide.
                        </p>
                    </motion.div>

                    <div className="grid grid-cols-2 gap-4">
                        {[
                            { icon: Users, title: 'Member-Centric', desc: 'Putting your community first always.' },
                            { icon: Zap, title: 'Innovation', desc: 'Constantly evolving with the fitness industry.' },
                            { icon: ShieldCheck, title: 'Reliability', desc: 'Secure, fast, and always online for you.' },
                            { icon: CheckCircle, title: 'Simplicity', desc: 'Powerful tools that are easy to use.' },
                        ].map((item, idx) => (
                            <motion.div
                                key={idx}
                                initial={{ opacity: 0, scale: 0.9 }}
                                whileInView={{ opacity: 1, scale: 1 }}
                                viewport={{ once: true }}
                                transition={{ delay: 0.1 * idx }}
                                className="bg-slate-50 p-6 rounded-2xl border border-slate-100 hover:shadow-lg transition-all"
                            >
                                <item.icon className="w-8 h-8 text-blue-600 mb-4" />
                                <h3 className="font-bold text-slate-900 mb-2">{item.title}</h3>
                                <p className="text-sm text-slate-500">{item.desc}</p>
                            </motion.div>
                        ))}
                    </div>
                </div>

                <motion.div 
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="mt-32 p-12 bg-blue-600 rounded-3xl text-center text-white relative overflow-hidden"
                >
                    <div className="absolute top-0 right-0 w-64 h-64 bg-white/10 rounded-full blur-3xl -mr-32 -mt-32" />
                    <div className="absolute bottom-0 left-0 w-64 h-64 bg-indigo-400/20 rounded-full blur-3xl -ml-32 -mb-32" />
                    
                    <h2 className="text-3xl font-bold mb-6">Ready to transform your gym management?</h2>
                    <p className="text-blue-100 mb-8 max-w-2xl mx-auto text-lg leading-relaxed">
                        Join thousands of fitness centers that have scaled their operations with Gymatrix. 
                        Let's build a stronger fitness community together.
                    </p>
                    <button className="bg-white text-blue-600 px-8 py-4 rounded-full font-bold hover:shadow-xl hover:scale-105 transition-all">
                        Get Started Today
                    </button>
                </motion.div>
            </div>
        </div>
    )
}
