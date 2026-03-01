import { ArrowRight, Play } from 'lucide-react'

export default function Hero() {
    return (
        <section id="hero" className="relative min-h-screen flex items-center justify-center overflow-hidden pt-[72px]">
            {/* Background Gradient Orbs */}
            <div className="glow-orb w-[600px] h-[600px] bg-blue-600/10 -top-40 -left-40 animate-float" />
            <div className="glow-orb w-[500px] h-[500px] bg-sky-600/10 top-1/3 -right-32 animate-float-slow" />
            <div className="glow-orb w-[300px] h-[300px] bg-indigo-600/10 bottom-20 left-1/4 animate-float" />

            {/* Grid Pattern Overlay */}
            <div
                className="absolute inset-0 opacity-[0.05]"
                style={{
                    backgroundImage: `linear-gradient(rgba(15, 23, 42, 0.1) 1px, transparent 1px), linear-gradient(90deg, rgba(15, 23, 42, 0.1) 1px, transparent 1px)`,
                    backgroundSize: '60px 60px',
                }}
            />

            <div className="relative z-10 max-w-5xl mx-auto px-6 text-center">
                {/* Badge */}
                <div className="animate-fade-in inline-flex items-center gap-2 px-4 py-2 rounded-full border border-slate-200 bg-slate-50/50 mb-8 shadow-sm">
                    <span className="w-2 h-2 rounded-full bg-blue-500 animate-pulse" />
                    <span className="text-sm text-slate-600 font-medium">Trusted by 500+ gyms across India</span>
                </div>

                {/* Headline */}
                <h1 className="animate-slide-up text-5xl sm:text-6xl lg:text-7xl font-extrabold leading-[1.1] tracking-tight mb-6 text-slate-900">
                    The Smarter Way to{' '}
                    <span className="gradient-text">Manage Your Gym</span>
                </h1>

                {/* Sub-headline */}
                <p className="animate-slide-up-delay text-lg sm:text-xl text-slate-600 max-w-2xl mx-auto mb-10 leading-relaxed opacity-0">
                    FitFlow gives you all the tools to manage members, track payments, and grow your fitness business — all in one beautiful dashboard.
                </p>

                {/* CTAs */}
                <div className="animate-slide-up-delay-2 flex flex-col sm:flex-row items-center justify-center gap-4 opacity-0">
                    <a href="#pricing" className="btn-primary text-base">
                        Start Free Trial
                        <ArrowRight className="w-4 h-4" />
                    </a>
                    <a href="#how-it-works" className="btn-secondary text-base border-slate-200 hover:bg-slate-50">
                        <Play className="w-4 h-4" />
                        See How It Works
                    </a>
                </div>

                {/* Dashboard Preview */}
                <div className="mt-16 animate-slide-up-delay-2 opacity-0 relative group">
                    <div className="absolute -inset-4 bg-gradient-to-r from-blue-500/10 via-sky-500/10 to-indigo-500/10 rounded-2xl blur-2xl opacity-60 group-hover:opacity-100 transition-opacity duration-700" />
                    <div className="relative rounded-xl overflow-hidden border border-slate-200 shadow-2xl shadow-blue-500/10">
                        {/* Mock Dashboard Preview */}
                        <div className="bg-white p-6 sm:p-8">
                            {/* Title bar */}
                            <div className="flex items-center gap-2 mb-6">
                                <div className="w-3 h-3 rounded-full bg-red-400" />
                                <div className="w-3 h-3 rounded-full bg-amber-400" />
                                <div className="w-3 h-3 rounded-full bg-emerald-400" />
                                <div className="ml-4 flex-1 h-6 bg-slate-50 rounded-md border border-slate-100" />
                            </div>
                            {/* Stat Cards */}
                            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mb-6">
                                {[
                                    { label: 'Active Members', value: '1,247', color: 'from-blue-500 to-sky-500' },
                                    { label: 'Monthly Revenue', value: '₹4,85,000', color: 'from-emerald-500 to-teal-500' },
                                    { label: "Today's Check-ins", value: '89', color: 'from-sky-500 to-indigo-500' },
                                    { label: 'Pending Dues', value: '₹32,500', color: 'from-orange-500 to-red-500' },
                                ].map((stat) => (
                                    <div key={stat.label} className="bg-slate-50/50 rounded-lg p-4 border border-slate-100 text-left">
                                        <div className={`w-8 h-8 rounded-lg bg-gradient-to-br ${stat.color} mb-3 opacity-90 shadow-sm`} />
                                        <p className="text-[10px] text-slate-500 mb-1 uppercase tracking-wider font-semibold">{stat.label}</p>
                                        <p className="text-lg font-bold text-slate-900">{stat.value}</p>
                                    </div>
                                ))}
                            </div>
                            {/* Chart Placeholder */}
                            <div className="bg-slate-50/30 rounded-lg border border-slate-100 p-6 h-48 flex items-end gap-2">
                                {[40, 65, 45, 80, 55, 90, 70, 95, 60, 85, 75, 100].map((h, i) => (
                                    <div
                                        key={i}
                                        className="flex-1 bg-gradient-to-t from-blue-500 to-sky-400/50 rounded-t-lg transition-all hover:bg-blue-600 shadow-sm"
                                        style={{ height: `${h}%` }}
                                    />
                                ))}
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    )
}
