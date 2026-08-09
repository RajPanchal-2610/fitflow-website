import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Search, Mail, MessageSquare, Award, Dumbbell, Instagram, Linkedin, MapPin, Loader2, X } from 'lucide-react'

interface Trainer {
    user_id: string
    full_name: string
    email: string
    phone: string
    title: string
    bio: string
    specialties: string[]
    experience_years: number
    social_links: {
        instagram?: string
        linkedin?: string
    }
    avatar_url: string | null
    gym: {
        name: string
        city: string
    } | null
}

const BACKEND_URL = import.meta.env.VITE_BACKEND_URL || 'http://localhost:5000'

export default function Trainers() {
    const [trainers, setTrainers] = useState<Trainer[]>([])
    const [loading, setLoading] = useState(true)
    const [loadingMore, setLoadingMore] = useState(false)
    const [searchQuery, setSearchQuery] = useState('')
    const [debouncedSearch, setDebouncedSearch] = useState('')
    const [page, setPage] = useState(1)
    const [hasMore, setHasMore] = useState(false)
    const [error, setError] = useState<string | null>(null)
    const [selectedTrainer, setSelectedTrainer] = useState<Trainer | null>(null)

    // Inquiry form state
    const [clientName, setClientName] = useState('')
    const [clientEmail, setClientEmail] = useState('')
    const [clientPhone, setClientPhone] = useState('')
    const [inquiryMessage, setInquiryMessage] = useState('')
    const [submittingInquiry, setSubmittingInquiry] = useState(false)
    const [inquirySuccess, setInquirySuccess] = useState(false)
    const [inquiryError, setInquiryError] = useState<string | null>(null)

    // Reset inquiry form when selected trainer changes
    useEffect(() => {
        setClientName('')
        setClientEmail('')
        setClientPhone('')
        setInquiryMessage('')
        setInquirySuccess(false)
        setInquiryError(null)
    }, [selectedTrainer])

    const handleInquirySubmit = async (e: React.FormEvent) => {
        e.preventDefault()
        if (!selectedTrainer) return

        try {
            setSubmittingInquiry(true)
            setInquiryError(null)

            const response = await fetch(`${BACKEND_URL}/api/public/trainers/${selectedTrainer.user_id}/inquiry`, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                    clientName,
                    clientEmail,
                    clientPhone,
                    message: inquiryMessage
                })
            })

            if (!response.ok) {
                const errData = await response.json()
                throw new Error(errData.error || 'Failed to submit inquiry')
            }

            setInquirySuccess(true)
            setClientName('')
            setClientEmail('')
            setClientPhone('')
            setInquiryMessage('')
        } catch (err: any) {
            console.error(err)
            setInquiryError(err.message || 'Something went wrong. Please try again.')
        } finally {
            setSubmittingInquiry(false)
        }
    }

    // Debounce search query input (400ms delay)
    useEffect(() => {
        const timer = setTimeout(() => {
            setDebouncedSearch(searchQuery)
        }, 400)
        return () => clearTimeout(timer)
    }, [searchQuery])

    // Reset pagination to page 1 when search query changes
    useEffect(() => {
        setPage(1)
    }, [debouncedSearch])

    // Fetch trainer profiles from backend API
    useEffect(() => {
        const fetchTrainers = async () => {
            try {
                if (page === 1) {
                    setLoading(true)
                } else {
                    setLoadingMore(true)
                }
                setError(null)

                const url = `${BACKEND_URL}/api/public/trainers?page=${page}&limit=12&search=${encodeURIComponent(debouncedSearch)}`
                const response = await fetch(url)
                if (!response.ok) throw new Error('Failed to load trainers')
                const data = await response.json()

                if (page === 1) {
                    setTrainers(data.trainers)
                } else {
                    setTrainers(prev => {
                        // Avoid duplicates if rapid calls occur
                        const existingIds = new Set(prev.map(p => p.user_id));
                        const uniqueNew = data.trainers.filter((p: Trainer) => !existingIds.has(p.user_id));
                        return [...prev, ...uniqueNew];
                    })
                }
                setHasMore(data.pagination.has_more)
            } catch (err: any) {
                console.error(err)
                setError(err.message || 'Something went wrong')
            } finally {
                setLoading(false)
                setLoadingMore(false)
            }
        }
        fetchTrainers()
    }, [page, debouncedSearch])

    // Intersection Observer for Automatic Infinite Scrolling
    useEffect(() => {
        if (loading || loadingMore || !hasMore) return

        const observer = new IntersectionObserver(
            (entries) => {
                if (entries[0].isIntersecting) {
                    setPage(prev => prev + 1)
                }
            },
            { threshold: 0.1 }
        )

        const target = document.getElementById('infinite-scroll-trigger')
        if (target) observer.observe(target)

        return () => {
            if (target) observer.unobserve(target)
        }
    }, [loading, loadingMore, hasMore])

    const getInitials = (name: string) => {
        return name
            .split(' ')
            .map(n => n[0])
            .join('')
            .toUpperCase()
            .slice(0, 2)
    }

    return (
        <div 
            className="min-h-screen bg-slate-50/50 pb-24"
            style={{ 
                paddingTop: 'calc(var(--banner-height, 0px) + var(--navbar-height, 0px) + 3rem)' 
            }}
        >
            <div className="max-w-7xl mx-auto px-6">
                {/* Header Section */}
                <div className="text-center max-w-3xl mx-auto mb-16">
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.6 }}
                    >
                        <p className="text-sm font-bold uppercase tracking-[0.2em] text-blue-600 mb-4 flex items-center justify-center gap-2">
                            <span className="w-8 h-[2px] bg-blue-600" />
                            Expert Coaches
                        </p>
                        <h1 className="text-4xl md:text-6xl font-black mb-6 text-slate-900 leading-[1.1]">
                             Find the Perfect <span className="gradient-text">Personal Trainer</span>
                        </h1>
                        <p className="text-lg md:text-xl text-slate-600">
                            Connect with verified personal trainers, yoga instructors, and nutrition coaches from gyms in the Gymatrix network to kickstart your fitness journey.
                        </p>
                    </motion.div>

                    {/* Search Bar */}
                    <motion.div 
                        initial={{ opacity: 0, y: 15 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.6, delay: 0.2 }}
                        className="mt-10 relative max-w-xl mx-auto"
                    >
                        <div className="absolute inset-y-0 left-4 flex items-center pointer-events-none">
                            <Search className="h-5 w-5 text-slate-400" />
                        </div>
                        <input
                            type="text"
                            value={searchQuery}
                            onChange={(e) => setSearchQuery(e.target.value)}
                            placeholder="Search by trainer name or title..."
                            className="w-full pl-12 pr-4 py-4 rounded-2xl border border-slate-200 bg-white shadow-sm placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all text-slate-800"
                        />
                    </motion.div>
                </div>

                {/* Main Content Area */}
                {loading ? (
                    <div className="flex flex-col items-center justify-center py-20">
                        <Loader2 className="h-10 w-10 animate-spin text-blue-600 mb-4" />
                        <p className="text-slate-500 font-medium">Loading trainer profiles...</p>
                    </div>
                ) : error ? (
                    <div className="text-center py-20 bg-white border border-slate-200 rounded-3xl p-8 max-w-lg mx-auto">
                        <p className="text-red-500 font-semibold mb-2">Failed to connect</p>
                        <p className="text-slate-500 text-sm mb-6">Could not fetch trainer profiles from the server. Make sure the backend is running.</p>
                        <button 
                            onClick={() => window.location.reload()}
                            className="bg-blue-600 text-white px-6 py-2.5 rounded-full font-bold hover:shadow-lg transition-all"
                        >
                            Retry
                        </button>
                    </div>
                ) : trainers.length === 0 ? (
                    <div className="text-center py-20 bg-white border border-slate-100 rounded-3xl p-12 max-w-xl mx-auto shadow-sm">
                        <Dumbbell className="h-12 w-12 text-slate-300 mx-auto mb-4" />
                        <h3 className="text-xl font-bold text-slate-800 mb-2">No Trainers Found</h3>
                        <p className="text-slate-500 text-sm">
                            We couldn't find any public trainers matching "{searchQuery}". Try modifying your search keywords.
                        </p>
                    </div>
                ) : (
                    <>
                        <motion.div 
                            layout 
                            className="grid grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6 lg:gap-8"
                        >
                            <AnimatePresence mode="popLayout">
                                {trainers.map((trainer) => (
                                    <motion.div
                                        key={trainer.user_id}
                                        layout
                                        initial={{ opacity: 0, scale: 0.9 }}
                                        animate={{ opacity: 1, scale: 1 }}
                                        exit={{ opacity: 0, scale: 0.9 }}
                                        transition={{ duration: 0.4 }}
                                        className="bg-white border border-slate-100 rounded-3xl shadow-sm hover:shadow-xl hover:border-slate-200/80 transition-all duration-300 overflow-hidden flex flex-col group cursor-pointer"
                                        onClick={() => setSelectedTrainer(trainer)}
                                    >
                                        {/* Card Top / Header info */}
                                        <div className="p-4 sm:p-6 flex-grow flex flex-col items-center text-center">
                                            {trainer.avatar_url ? (
                                                <img 
                                                    src={trainer.avatar_url} 
                                                    alt={trainer.full_name} 
                                                    loading="lazy"
                                                    className="w-20 h-20 sm:w-24 sm:h-24 rounded-full object-cover border-2 border-slate-100 shadow-sm mb-3 sm:mb-4"
                                                />
                                            ) : (
                                                <div className="w-20 h-20 sm:w-24 sm:h-24 rounded-full bg-blue-50 text-blue-600 flex items-center justify-center font-bold text-lg sm:text-2xl border-2 border-blue-100/50 flex-shrink-0 shadow-sm mb-3 sm:mb-4">
                                                    {getInitials(trainer.full_name)}
                                                </div>
                                            )}
                                            <div className="space-y-0.5 min-w-0 w-full">
                                                <h3 className="font-extrabold text-sm sm:text-lg text-slate-800 group-hover:text-blue-600 transition-colors truncate">
                                                    {trainer.full_name}
                                                </h3>
                                                <p className="text-[10px] sm:text-xs font-semibold text-slate-500 uppercase tracking-wide truncate">
                                                    {trainer.title}
                                                </p>
                                                {trainer.gym && (
                                                    <p className="text-[10px] sm:text-xs font-medium text-slate-400 flex items-center justify-center gap-1 truncate">
                                                        <MapPin className="h-3 w-3 text-slate-400 flex-shrink-0" />
                                                        {trainer.gym.name}, {trainer.gym.city}
                                                    </p>
                                                )}
                                            </div>

                                            {/* Details Badges & Brief Specialties */}
                                            <div className="mt-3 sm:mt-4 pt-3 sm:pt-4 border-t border-slate-100/60 w-full flex flex-col items-center gap-2 sm:gap-3">
                                                <div className="flex items-center justify-center gap-1.5">
                                                    <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-md bg-emerald-50 text-emerald-700 text-[9px] sm:text-[10px] font-bold border border-emerald-100/50">
                                                        <Award className="h-3.5 w-3.5" />
                                                        {trainer.experience_years} Years Exp
                                                    </span>
                                                </div>
                                                {trainer.specialties.length > 0 && (
                                                    <div className="hidden sm:flex flex-wrap gap-1 justify-center">
                                                        {trainer.specialties.slice(0, 3).map((spec, i) => (
                                                            <span 
                                                                key={i}
                                                                className="px-2 py-0.5 rounded-md bg-slate-50 border border-slate-100 text-slate-600 text-[10px] font-semibold"
                                                            >
                                                                {spec}
                                                            </span>
                                                        ))}
                                                        {trainer.specialties.length > 3 && (
                                                            <span className="text-[10px] text-slate-400 font-semibold self-center pl-1">
                                                                +{trainer.specialties.length - 3} more
                                                            </span>
                                                        )}
                                                    </div>
                                                )}
                                            </div>
                                        </div>

                                        {/* Card Action */}
                                        <div className="px-4 pb-4 sm:px-6 sm:pb-6 pt-0 mt-auto">
                                            <button 
                                                onClick={(e) => {
                                                    e.stopPropagation();
                                                    setSelectedTrainer(trainer);
                                                }}
                                                className="w-full bg-blue-50 hover:bg-blue-100 text-blue-600 font-bold text-[10px] sm:text-xs py-2 sm:py-2.5 rounded-xl transition-all text-center tracking-wide"
                                            >
                                                View Details
                                            </button>
                                        </div>
                                    </motion.div>
                                ))}
                            </AnimatePresence>
                        </motion.div>

                        {/* Infinite Scroll Trigger & Loader */}
                        <div id="infinite-scroll-trigger" className="h-20 w-full flex items-center justify-center mt-8 mb-4">
                            {loadingMore && (
                                <div className="flex items-center gap-2 text-slate-500">
                                    <Loader2 className="h-5 w-5 animate-spin text-blue-600" />
                                    <span className="text-sm font-semibold">Loading more coaches...</span>
                                </div>
                            )}
                            {!loadingMore && hasMore && (
                                <button 
                                    onClick={() => setPage(prev => prev + 1)}
                                    className="bg-white border border-slate-200 text-slate-600 px-6 py-2.5 rounded-xl font-bold hover:bg-slate-50 hover:text-slate-800 transition-all text-xs shadow-sm"
                                >
                                    Load More
                                </button>
                            )}
                        </div>

                        {/* Details Modal */}
                        <AnimatePresence>
                            {selectedTrainer && (
                                <motion.div
                                    initial={{ opacity: 0 }}
                                    animate={{ opacity: 1 }}
                                    exit={{ opacity: 0 }}
                                    className="fixed inset-0 z-[200] bg-slate-900/60 backdrop-blur-sm flex items-center justify-center p-4"
                                    onClick={() => setSelectedTrainer(null)}
                                >
                                    <motion.div
                                        initial={{ scale: 0.95, y: 15, opacity: 0 }}
                                        animate={{ scale: 1, y: 0, opacity: 1 }}
                                        exit={{ scale: 0.95, y: 15, opacity: 0 }}
                                        transition={{ type: "spring", duration: 0.4 }}
                                        className="bg-white rounded-3xl max-w-2xl w-full max-h-[90vh] overflow-y-auto shadow-2xl relative border border-slate-100 flex flex-col"
                                        onClick={(e) => e.stopPropagation()}
                                    >
                                        {/* Close Button */}
                                        <button
                                            onClick={() => setSelectedTrainer(null)}
                                            className="absolute top-5 right-5 h-9 w-9 rounded-full bg-slate-100 hover:bg-slate-200/80 text-slate-500 hover:text-slate-800 flex items-center justify-center transition-all z-10"
                                        >
                                            <X className="h-5 w-5" />
                                        </button>

                                        {/* Modal Header */}
                                        <div className="p-8 pb-6 border-b border-slate-100 flex flex-col items-center text-center">
                                            {selectedTrainer.avatar_url ? (
                                                <img 
                                                    src={selectedTrainer.avatar_url} 
                                                    alt={selectedTrainer.full_name} 
                                                    loading="lazy"
                                                    className="w-32 h-32 rounded-full object-cover border-4 border-slate-50 shadow-md mb-4"
                                                />
                                            ) : (
                                                <div className="w-32 h-32 rounded-full bg-blue-50 text-blue-600 flex items-center justify-center font-bold text-4xl border-4 border-blue-100/30 flex-shrink-0 shadow-md mb-4">
                                                    {getInitials(selectedTrainer.full_name)}
                                                </div>
                                            )}
                                            <div className="space-y-1.5 min-w-0">
                                                <h2 className="text-2xl font-black text-slate-800 leading-tight">
                                                    {selectedTrainer.full_name}
                                                </h2>
                                                <p className="text-sm font-bold text-blue-600 uppercase tracking-wide">
                                                    {selectedTrainer.title}
                                                </p>
                                                {selectedTrainer.gym && (
                                                    <p className="text-sm font-semibold text-slate-500 flex items-center justify-center gap-1.5">
                                                        <MapPin className="h-4 w-4 text-slate-400 flex-shrink-0" />
                                                        {selectedTrainer.gym.name}, {selectedTrainer.gym.city}
                                                    </p>
                                                )}
                                                <div className="pt-2 flex justify-center">
                                                    <span className="inline-flex items-center gap-1 px-3 py-1 rounded-lg bg-emerald-50 text-emerald-700 text-xs font-bold border border-emerald-100">
                                                        <Award className="h-3.5 w-3.5 flex-shrink-0" />
                                                        {selectedTrainer.experience_years} Years Experience
                                                    </span>
                                                </div>
                                            </div>
                                        </div>

                                        {/* Modal Body */}
                                        <div className="p-8 space-y-6 overflow-y-auto">
                                            {/* Bio */}
                                            <div className="space-y-2">
                                                <h3 className="text-xs font-bold text-slate-400 uppercase tracking-wider">About Coach</h3>
                                                <p className="text-slate-600 text-sm leading-relaxed whitespace-pre-wrap">
                                                    {selectedTrainer.bio || "No biography provided."}
                                                </p>
                                            </div>

                                            {/* Specialties */}
                                            {selectedTrainer.specialties.length > 0 && (
                                                <div className="space-y-2">
                                                    <h3 className="text-xs font-bold text-slate-400 uppercase tracking-wider">Specialties</h3>
                                                    <div className="flex flex-wrap gap-2">
                                                        {selectedTrainer.specialties.map((spec, i) => (
                                                            <span 
                                                                key={i}
                                                                className="px-3 py-1 rounded-full bg-slate-100 text-slate-600 text-xs font-semibold"
                                                            >
                                                                {spec}
                                                            </span>
                                                        ))}
                                                    </div>
                                                </div>
                                            )}

                                            {/* Inquiry Form */}
                                            <div className="border-t border-slate-100 pt-6 space-y-4">
                                                <h3 className="text-sm font-extrabold text-slate-800 uppercase tracking-wider">Inquire Now</h3>
                                                {inquirySuccess ? (
                                                    <div className="bg-emerald-50 border border-emerald-100 rounded-2xl p-4 text-center">
                                                        <p className="text-emerald-800 text-sm font-bold">Inquiry Sent Successfully!</p>
                                                        <p className="text-emerald-600 text-xs mt-1">The trainer will review your message and contact you shortly.</p>
                                                        <button 
                                                            onClick={() => setInquirySuccess(false)}
                                                            className="mt-3 text-xs font-bold text-emerald-800 underline hover:text-emerald-950"
                                                        >
                                                            Send another message
                                                        </button>
                                                    </div>
                                                ) : (
                                                    <form onSubmit={handleInquirySubmit} className="space-y-4">
                                                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                                                            <div className="space-y-1">
                                                                <label className="text-[10px] font-bold text-slate-400 uppercase">Your Name *</label>
                                                                <input 
                                                                    type="text" 
                                                                    required
                                                                    value={clientName}
                                                                    onChange={(e) => setClientName(e.target.value)}
                                                                    placeholder="John Doe" 
                                                                    className="w-full px-3.5 py-2 text-sm rounded-xl border border-slate-200 bg-white focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 text-slate-800"
                                                                />
                                                            </div>
                                                            <div className="space-y-1">
                                                                <label className="text-[10px] font-bold text-slate-400 uppercase">Email Address *</label>
                                                                <input 
                                                                    type="email" 
                                                                    required
                                                                    value={clientEmail}
                                                                    onChange={(e) => setClientEmail(e.target.value)}
                                                                    placeholder="john@example.com" 
                                                                    className="w-full px-3.5 py-2 text-sm rounded-xl border border-slate-200 bg-white focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 text-slate-800"
                                                                />
                                                            </div>
                                                        </div>
                                                        <div className="space-y-1">
                                                            <label className="text-[10px] font-bold text-slate-400 uppercase">Phone Number (Optional)</label>
                                                            <input 
                                                                type="tel" 
                                                                value={clientPhone}
                                                                onChange={(e) => setClientPhone(e.target.value)}
                                                                placeholder="+1 (555) 000-0000" 
                                                                className="w-full px-3.5 py-2 text-sm rounded-xl border border-slate-200 bg-white focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 text-slate-800"
                                                            />
                                                        </div>
                                                        <div className="space-y-1">
                                                            <label className="text-[10px] font-bold text-slate-400 uppercase">Fitness Goals / Message *</label>
                                                            <textarea 
                                                                required
                                                                rows={3}
                                                                value={inquiryMessage}
                                                                onChange={(e) => setInquiryMessage(e.target.value)}
                                                                placeholder="Tell the coach about your training goals or schedule preferences..." 
                                                                className="w-full px-3.5 py-2 text-sm rounded-xl border border-slate-200 bg-white focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 resize-none text-slate-800"
                                                            />
                                                        </div>
                                                        {inquiryError && (
                                                            <p className="text-red-500 text-xs font-semibold">{inquiryError}</p>
                                                        )}
                                                        <button 
                                                            type="submit"
                                                            disabled={submittingInquiry}
                                                            className="w-full sm:w-auto px-6 py-2.5 bg-blue-600 hover:bg-blue-700 text-white font-bold text-xs rounded-xl transition-all shadow-md shadow-blue-600/10 flex items-center justify-center gap-1.5 disabled:opacity-50"
                                                        >
                                                            {submittingInquiry ? (
                                                                <>
                                                                    <Loader2 className="h-3 w-3 animate-spin" />
                                                                    Sending...
                                                                </>
                                                            ) : (
                                                                "Send Inquiry"
                                                            )}
                                                        </button>
                                                    </form>
                                                )}
                                            </div>
                                        </div>

                                        {/* Modal Footer Actions */}
                                        <div className="p-8 bg-slate-50 border-t border-slate-100 flex flex-col sm:flex-row gap-4 items-center justify-between">
                                            {/* Social Links */}
                                            <div className="flex gap-3">
                                                {selectedTrainer.social_links?.instagram && (
                                                    <a 
                                                        href={selectedTrainer.social_links.instagram} 
                                                        target="_blank" 
                                                        rel="noopener noreferrer"
                                                        className="h-10 w-10 rounded-full bg-white border border-slate-200 flex items-center justify-center text-slate-500 hover:text-pink-600 hover:border-pink-200 transition-all hover:scale-110 shadow-sm"
                                                    >
                                                        <Instagram className="h-5 w-5" />
                                                    </a>
                                                )}
                                                {selectedTrainer.social_links?.linkedin && (
                                                    <a 
                                                        href={selectedTrainer.social_links.linkedin} 
                                                        target="_blank" 
                                                        rel="noopener noreferrer"
                                                        className="h-10 w-10 rounded-full bg-white border border-slate-200 flex items-center justify-center text-slate-500 hover:text-blue-700 hover:border-blue-200 transition-all hover:scale-110 shadow-sm"
                                                    >
                                                        <Linkedin className="h-5 w-5" />
                                                    </a>
                                                )}
                                            </div>

                                            {/* Connect Buttons */}
                                            <div className="flex gap-3 w-full sm:w-auto">
                                                <a 
                                                    href={`mailto:${selectedTrainer.email}`}
                                                    className="w-full sm:w-auto h-11 px-5 rounded-2xl bg-white border border-slate-200 flex items-center justify-center text-slate-600 hover:bg-slate-100 hover:text-slate-900 transition-all font-semibold text-sm gap-2 shadow-sm"
                                                >
                                                    <Mail className="h-4 w-4" />
                                                    Email
                                                </a>
                                                {selectedTrainer.phone && (
                                                    <a 
                                                        href={`https://wa.me/${selectedTrainer.phone.replace(/[\s\-\(\)\+]/g, '').startsWith('91') || selectedTrainer.phone.replace(/[\s\-\(\)\+]/g, '').length > 10 ? selectedTrainer.phone.replace(/[\s\-\(\)\+]/g, '') : '91' + selectedTrainer.phone.replace(/[\s\-\(\)\+]/g, '')}?text=${encodeURIComponent(`Hi ${selectedTrainer.full_name}, I saw your trainer profile on Gymatrix and would like to connect about training!`)}`}
                                                        target="_blank"
                                                        rel="noopener noreferrer"
                                                        className="w-full sm:w-auto h-11 px-6 rounded-2xl bg-emerald-600 text-white flex items-center justify-center hover:bg-emerald-700 transition-all font-bold text-sm gap-2 shadow-sm"
                                                    >
                                                        <MessageSquare className="h-4 w-4" />
                                                        WhatsApp
                                                    </a>
                                                )}
                                            </div>
                                        </div>
                                    </motion.div>
                                </motion.div>
                            )}
                        </AnimatePresence>
                    </>
                )}
            </div>
        </div>
    )
}
