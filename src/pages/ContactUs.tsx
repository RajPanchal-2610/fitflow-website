import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { MapPin, Phone, Mail, Clock, Send, Twitter, Linkedin, Facebook, Loader2, CheckCircle2 } from 'lucide-react'

export default function ContactUs() {
    const [formData, setFormData] = useState({
        full_name: '',
        email: '',
        subject: 'General Inquiry',
        customSubject: '',
        message: ''
    })
    const [status, setStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle')
    const [errorMessage, setErrorMessage] = useState('')

    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
        const { name, value } = e.target
        setFormData(prev => ({ 
            ...prev, 
            [name]: value,
            // Reset custom subject if they switch away from "Other"
            ...(name === 'subject' && value !== 'Other' ? { customSubject: '' } : {})
        }))
    }

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault()
        setStatus('loading')
        setErrorMessage('')

        const finalSubject = formData.subject === 'Other' ? formData.customSubject : formData.subject

        if (formData.subject === 'Other' && !formData.customSubject.trim()) {
            setStatus('error')
            setErrorMessage('Please enter a subject')
            return
        }

        try {
            const response = await fetch(`${import.meta.env.VITE_BACKEND_URL}/api/contact/submit`, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify({
                    ...formData,
                    subject: finalSubject
                })
            })

            const result = await response.json()

            if (!response.ok) {
                throw new Error(result.error || 'Something went wrong')
            }

            setStatus('success')
            setFormData({
                full_name: '',
                email: '',
                subject: 'General Inquiry',
                customSubject: '',
                message: ''
            })

            // Reset status after 5 seconds
            setTimeout(() => setStatus('idle'), 5000)
        } catch (err: any) {
            console.error('Submission error:', err)
            setStatus('error')
            setErrorMessage(err.message || 'Failed to send message. Please try again.')
        }
    }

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
                    <h1 className="text-4xl md:text-5xl font-bold mb-8 text-slate-900">
                        Get in Touch
                    </h1>
                    <p className="text-xl text-slate-600 mb-12">
                        Have questions about Gymatrix? Our team is here to help you optimize your gym membership management and operations.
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
                                <p className="text-slate-600 font-medium">hello@gymatrix.in</p>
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
                        
                        <AnimatePresence mode="wait">
                            {status === 'success' ? (
                                <motion.div 
                                    initial={{ opacity: 0, scale: 0.95 }}
                                    animate={{ opacity: 1, scale: 1 }}
                                    exit={{ opacity: 0, scale: 0.95 }}
                                    className="bg-green-50 border border-green-100 p-8 rounded-2xl text-center space-y-4"
                                >
                                    <div className="flex justify-center">
                                        <div className="p-3 bg-green-100 rounded-full">
                                            <CheckCircle2 className="w-8 h-8 text-green-600" />
                                        </div>
                                    </div>
                                    <h3 className="text-2xl font-bold text-green-900">Message Sent!</h3>
                                    <p className="text-green-700">Thank you for reaching out. Our team will get back to you shortly.</p>
                                    <button 
                                        onClick={() => setStatus('idle')}
                                        className="text-green-600 font-bold hover:underline"
                                    >
                                        Send another message
                                    </button>
                                </motion.div>
                            ) : (
                                <form onSubmit={handleSubmit} className="space-y-6">
                                    {status === 'error' && (
                                        <div className="p-4 bg-red-50 border border-red-100 text-red-600 rounded-xl font-medium">
                                            {errorMessage}
                                        </div>
                                    )}
                                    <div className="grid md:grid-cols-2 gap-6">
                                        <div className="space-y-2">
                                            <label className="text-sm font-bold text-slate-700 ml-1">Full Name</label>
                                            <input 
                                                type="text" 
                                                name="full_name"
                                                value={formData.full_name}
                                                onChange={handleChange}
                                                required
                                                placeholder="Enter your name"
                                                className="w-full px-5 py-4 bg-slate-50 rounded-2xl border border-slate-100 focus:outline-none focus:ring-2 focus:ring-blue-500 transition-all font-medium"
                                            />
                                        </div>
                                        <div className="space-y-2">
                                            <label className="text-sm font-bold text-slate-700 ml-1">Email Address</label>
                                            <input 
                                                type="email" 
                                                name="email"
                                                value={formData.email}
                                                onChange={handleChange}
                                                required
                                                placeholder="Enter your email"
                                                className="w-full px-5 py-4 bg-slate-50 rounded-2xl border border-slate-100 focus:outline-none focus:ring-2 focus:ring-blue-500 transition-all font-medium"
                                            />
                                        </div>
                                    </div>
                                    <div className="space-y-4">
                                        <div className="space-y-2">
                                            <label className="text-sm font-bold text-slate-700 ml-1">Subject</label>
                                            <select 
                                                name="subject"
                                                value={formData.subject}
                                                onChange={handleChange}
                                                className="w-full px-5 py-4 bg-slate-50 rounded-2xl border border-slate-100 focus:outline-none focus:ring-2 focus:ring-blue-500 transition-all font-medium appearance-none"
                                            >
                                                <option>General Inquiry</option>
                                                <option>Technical Support</option>
                                                <option>Billing Question</option>
                                                <option>Partnership</option>
                                                <option value="Other">Other (Please specify)</option>
                                            </select>
                                        </div>

                                        <AnimatePresence>
                                            {formData.subject === 'Other' && (
                                                <motion.div 
                                                    initial={{ opacity: 0, height: 0 }}
                                                    animate={{ opacity: 1, height: 'auto' }}
                                                    exit={{ opacity: 0, height: 0 }}
                                                    className="space-y-2 overflow-hidden"
                                                >
                                                    <label className="text-sm font-bold text-slate-700 ml-1">Specify Subject</label>
                                                    <input 
                                                        type="text" 
                                                        name="customSubject"
                                                        value={formData.customSubject}
                                                        onChange={handleChange}
                                                        required
                                                        placeholder="Enter your subject"
                                                        className="w-full px-5 py-4 bg-blue-50/50 rounded-2xl border border-blue-100 focus:outline-none focus:ring-2 focus:ring-blue-500 transition-all font-medium"
                                                    />
                                                </motion.div>
                                            )}
                                        </AnimatePresence>
                                    </div>
                                    <div className="space-y-2">
                                        <label className="text-sm font-bold text-slate-700 ml-1">Message</label>
                                        <textarea 
                                            name="message"
                                            value={formData.message}
                                            onChange={handleChange}
                                            required
                                            rows={5} 
                                            placeholder="Write your message here..."
                                            className="w-full px-5 py-4 bg-slate-50 rounded-2xl border border-slate-100 focus:outline-none focus:ring-2 focus:ring-blue-500 transition-all font-medium resize-none text-slate-800"
                                        />
                                    </div>
                                    <button 
                                        type="submit"
                                        disabled={status === 'loading'}
                                        className="w-full bg-blue-600 text-white font-bold py-4 rounded-2xl hover:bg-blue-700 hover:shadow-lg transition-all flex items-center justify-center gap-2 group shadow-xl shadow-blue-500/20 disabled:opacity-70 disabled:cursor-not-allowed"
                                    >
                                        {status === 'loading' ? (
                                            <>
                                                <Loader2 className="w-5 h-5 animate-spin" />
                                                Sending...
                                            </>
                                        ) : (
                                            <>
                                                Send Message
                                                <Send className="w-5 h-5 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
                                            </>
                                        )}
                                    </button>
                                </form>
                            )}
                        </AnimatePresence>
                    </motion.div>
                </div>
            </div>
        </div>
    )
}
