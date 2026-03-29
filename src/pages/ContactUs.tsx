import { motion } from 'framer-motion'
import { MapPin, Phone, Mail, Clock, Send, Twitter, Linkedin, Facebook } from 'lucide-react'

export default function ContactUs() {
    return (
        <div className="pt-32 pb-20">
            <div className="container mx-auto px-6">
                <motion.div 
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6 }}
                    className="max-w-4xl mx-auto text-center"
                >
                    <h1 className="text-4xl md:text-5xl font-bold mb-8 text-slate-900">
                        Get in Touch
                    </h1>
                    <p className="text-xl text-slate-600 mb-12">
                        Have questions about FitFlow? Our team is here to help you optimize your gym membership management and operations.
                    </p>
                </motion.div>

                <div className="grid lg:grid-cols-3 gap-8 mt-20 max-w-6xl mx-auto">
                    {/* Contact Info Card */}
                    <div className="lg:col-span-1 space-y-4">
                        <div className="bg-slate-50 p-8 rounded-3xl border border-slate-100 flex items-start gap-4">
                            <div className="p-3 bg-blue-100 rounded-2xl">
                                <Mail className="w-6 h-6 text-blue-600" />
                            </div>
                            <div>
                                <h3 className="font-bold text-slate-900 mb-1">Email Us</h3>
                                <p className="text-slate-600 font-medium">hello@fitflow.app</p>
                            </div>
                        </div>

                        <div className="bg-slate-50 p-8 rounded-3xl border border-slate-100 flex items-start gap-4">
                            <div className="p-3 bg-indigo-100 rounded-2xl">
                                <Phone className="w-6 h-6 text-indigo-600" />
                            </div>
                            <div>
                                <h3 className="font-bold text-slate-900 mb-1">Call Us</h3>
                                <p className="text-slate-600 font-medium">+1 (234) 567-890</p>
                            </div>
                        </div>

                        <div className="bg-slate-50 p-8 rounded-3xl border border-slate-100 flex items-start gap-4">
                            <div className="p-3 bg-green-100 rounded-2xl">
                                <Clock className="w-6 h-6 text-green-600" />
                            </div>
                            <div>
                                <h3 className="font-bold text-slate-900 mb-1">Working Hours</h3>
                                <p className="text-slate-600 font-medium">Mon - Fri: 9am - 6pm</p>
                            </div>
                        </div>

                        <div className="bg-slate-50 p-8 rounded-3xl border border-slate-100 flex items-start gap-4">
                            <div className="p-3 bg-orange-100 rounded-2xl">
                                <MapPin className="w-6 h-6 text-orange-600" />
                            </div>
                            <div>
                                <h3 className="font-bold text-slate-900 mb-1">Location</h3>
                                <p className="text-slate-600 font-medium">Fitness District, CA 90210</p>
                            </div>
                        </div>

                        <div className="flex justify-center gap-4 pt-4">
                            {[Twitter, Linkedin, Facebook].map((Icon, idx) => (
                                <a 
                                    key={idx} 
                                    href="#" 
                                    className="p-3 bg-slate-100 text-slate-600 hover:bg-blue-600 hover:text-white rounded-xl transition-all"
                                >
                                    <Icon className="w-5 h-5" />
                                </a>
                            ))}
                        </div>
                    </div>

                    {/* Contact Form */}
                    <motion.div 
                        initial={{ opacity: 0, x: 20 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        className="lg:col-span-2 bg-white p-8 md:p-12 rounded-3xl border border-slate-100 shadow-xl shadow-slate-200/50"
                    >
                        <h2 className="text-3xl font-bold mb-8 text-slate-900">Send us a Message</h2>
                        <form className="space-y-6">
                            <div className="grid md:grid-cols-2 gap-6">
                                <div className="space-y-2">
                                    <label className="text-sm font-bold text-slate-700 ml-1">Full Name</label>
                                    <input 
                                        type="text" 
                                        placeholder="Enter your name"
                                        className="w-full px-5 py-4 bg-slate-50 rounded-2xl border border-slate-100 focus:outline-none focus:ring-2 focus:ring-blue-500 transition-all font-medium"
                                    />
                                </div>
                                <div className="space-y-2">
                                    <label className="text-sm font-bold text-slate-700 ml-1">Email Address</label>
                                    <input 
                                        type="email" 
                                        placeholder="Enter your email"
                                        className="w-full px-5 py-4 bg-slate-50 rounded-2xl border border-slate-100 focus:outline-none focus:ring-2 focus:ring-blue-500 transition-all font-medium"
                                    />
                                </div>
                            </div>
                            <div className="space-y-2">
                                <label className="text-sm font-bold text-slate-700 ml-1">Subject</label>
                                <select 
                                    className="w-full px-5 py-4 bg-slate-50 rounded-2xl border border-slate-100 focus:outline-none focus:ring-2 focus:ring-blue-500 transition-all font-medium appearance-none"
                                >
                                    <option>General Inquiry</option>
                                    <option>Technical Support</option>
                                    <option>Billing Question</option>
                                    <option>Partnership</option>
                                </select>
                            </div>
                            <div className="space-y-2">
                                <label className="text-sm font-bold text-slate-700 ml-1">Message</label>
                                <textarea 
                                    rows={5} 
                                    placeholder="Write your message here..."
                                    className="w-full px-5 py-4 bg-slate-50 rounded-2xl border border-slate-100 focus:outline-none focus:ring-2 focus:ring-blue-500 transition-all font-medium resize-none text-slate-800"
                                />
                            </div>
                            <button 
                                type="submit"
                                className="w-full bg-blue-600 text-white font-bold py-4 rounded-2xl hover:bg-blue-700 hover:shadow-lg transition-all flex items-center justify-center gap-2 group shadow-xl shadow-blue-500/20"
                            >
                                Send Message
                                <Send className="w-5 h-5 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
                            </button>
                        </form>
                    </motion.div>
                </div>
            </div>
        </div>
    )
}
