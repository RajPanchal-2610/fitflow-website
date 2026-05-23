import { useReveal } from '@/hooks/useReveal'
import { Users, BarChart3, CreditCard, Bell, Dumbbell, TrendingUp } from 'lucide-react'

export default function DashboardShowcase() {
    const { ref, isVisible } = useReveal()

    return (
        <section className="section-padding relative overflow-hidden">
            {/* Background */}
            <div className="glow-orb w-[600px] h-[600px] bg-blue-600/10 top-1/4 -left-40 animate-float" />

            <div className="max-w-7xl mx-auto relative z-10">
                <div ref={ref} className={`reveal ${isVisible ? 'visible' : ''}`}>
                    {/* Header */}
                    <div className="text-center mb-16">
                        <p className="text-sm font-semibold uppercase tracking-widest text-blue-600 mb-4 px-3 py-1 bg-blue-50 rounded-full inline-block">Dashboard</p>
                        <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold mb-4 text-slate-900">
                            A Dashboard That{' '}
                            <span className="gradient-text">Works for You</span>
                        </h2>
                        <p className="text-slate-500 max-w-2xl mx-auto text-lg leading-relaxed">
                            See everything at a glance — members, revenue, attendance, and alerts — in one powerful, beautiful interface.
                        </p>
                    </div>

                    {/* Large Dashboard Mockup */}
                    <div className="relative group px-6">
                        {/* Glow behind the card */}
                        <div className="absolute -inset-6 bg-gradient-to-r from-blue-500/5 via-sky-500/5 to-indigo-500/5 rounded-3xl blur-3xl opacity-50 group-hover:opacity-80 transition-opacity duration-700" />

                        <div className="relative rounded-2xl border border-slate-200 bg-white overflow-hidden shadow-2xl">
                            {/* Browser Chrome */}
                            <div className="flex items-center gap-2 px-5 py-3.5 bg-slate-50/50 border-b border-slate-100">
                                <div className="w-3 h-3 rounded-full bg-red-400" />
                                <div className="w-3 h-3 rounded-full bg-amber-400" />
                                <div className="w-3 h-3 rounded-full bg-emerald-400" />
                                <div className="ml-6 flex-1 max-w-md h-7 bg-white rounded-md border border-slate-200 flex items-center px-3 gap-2 shadow-sm">
                                    <div className="w-2.5 h-2.5 rounded-full bg-blue-400" />
                                    <span className="text-[10px] text-slate-500 font-medium tracking-tight">app.gymatrix.in/dashboard</span>
                                </div>
                            </div>

                            {/* Dashboard Content */}
                            <div className="p-6 sm:p-8 flex gap-8">
                                {/* Sidebar */}
                                <div className="hidden lg:flex flex-col w-56 shrink-0 border-r border-slate-100 pr-8 gap-2">
                                    {[
                                        { icon: BarChart3, label: 'Dashboard', active: true },
                                        { icon: Users, label: 'Members', active: false },
                                        { icon: CreditCard, label: 'Payments', active: false },
                                        { icon: Dumbbell, label: 'Inventory', active: false },
                                        { icon: Bell, label: 'Alerts', active: false },
                                        { icon: TrendingUp, label: 'Analytics', active: false },
                                    ].map((item) => (
                                        <div
                                            key={item.label}
                                            className={`flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-sm font-medium transition-all ${item.active
                                                ? 'bg-blue-600 text-white shadow-lg shadow-blue-500/20'
                                                : 'text-slate-500 hover:bg-slate-50 hover:text-slate-900'
                                                }`}
                                        >
                                            <item.icon className={`w-4 h-4 ${item.active ? 'text-white' : 'text-slate-400'}`} />
                                            {item.label}
                                        </div>
                                    ))}
                                </div>

                                {/* Main Content */}
                                <div className="flex-1 min-w-0">
                                    {/* Stats Row */}
                                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
                                        {[
                                            { label: 'Active Members', value: '1,247', change: '+12%', color: 'from-blue-500 to-sky-600' },
                                            { label: 'Monthly Revenue', value: '₹4,85,000', change: '+8%', color: 'from-emerald-500 to-teal-600' },
                                            { label: 'Check-ins Today', value: '89', change: '+5%', color: 'from-sky-500 to-indigo-600' },
                                            { label: 'Pending Dues', value: '₹32,500', change: '-15%', color: 'from-orange-500 to-red-600' },
                                        ].map((stat) => (
                                            <div key={stat.label} className="bg-slate-50 rounded-2xl p-5 border border-slate-100 shadow-sm transition-hover hover:scale-[1.02] duration-300">
                                                <div className="flex items-center justify-between mb-4">
                                                    <div className={`w-9 h-9 rounded-xl bg-gradient-to-br ${stat.color} shadow-sm opacity-90`} />
                                                    <span className={`text-xs font-bold px-2 py-0.5 rounded-full ${stat.change.startsWith('+') ? 'text-emerald-600 bg-emerald-50' : 'text-rose-600 bg-rose-50'}`}>
                                                        {stat.change}
                                                    </span>
                                                </div>
                                                <p className="text-[10px] text-slate-500 mb-1 uppercase tracking-wider font-bold">{stat.label}</p>
                                                <p className="text-xl font-extrabold text-slate-900">{stat.value}</p>
                                            </div>
                                        ))}
                                    </div>

                                    {/* Chart + Right panel */}
                                    <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                                        {/* Revenue Chart */}
                                        <div className="lg:col-span-2 bg-white rounded-2xl border border-slate-100 p-6 shadow-sm">
                                            <div className="flex items-center justify-between mb-8">
                                                <p className="text-sm font-bold text-slate-900">Revenue Overview</p>
                                                <div className="flex gap-1 bg-slate-50 p-1 rounded-lg">
                                                    {['6M', '1Y', 'All'].map((t) => (
                                                        <button
                                                            key={t}
                                                            className={`text-[10px] font-bold px-3 py-1 rounded-md transition-all ${t === '6M' ? 'bg-white text-blue-600 shadow-sm' : 'text-slate-400 hover:text-slate-600'
                                                                }`}
                                                        >
                                                            {t}
                                                        </button>
                                                    ))}
                                                </div>
                                            </div>
                                            <div className="h-44 flex items-end gap-2">
                                                {[35, 50, 42, 68, 55, 80, 62, 90, 58, 78, 72, 95].map((h, i) => (
                                                    <div key={i} className="flex-1 flex flex-col justify-end">
                                                        <div
                                                            className="bg-gradient-to-t from-blue-600 to-sky-400/50 rounded-t-sm hover:from-blue-700 hover:scale-x-110 transition-all duration-300"
                                                            style={{ height: `${h}%` }}
                                                        />
                                                    </div>
                                                ))}
                                            </div>
                                        </div>

                                        {/* Recent Activity */}
                                        <div className="bg-white rounded-2xl border border-slate-100 p-6 shadow-sm">
                                            <p className="text-sm font-bold text-slate-900 mb-6">Recent Activity</p>
                                            <div className="space-y-4">
                                                {[
                                                    { name: 'Rajesh K.', action: 'Joined', time: '2m ago', color: 'bg-emerald-500' },
                                                    { name: 'Priya S.', action: 'Payment ₹2,500', time: '8m ago', color: 'bg-blue-500' },
                                                    { name: 'Amit P.', action: 'Check-in', time: '12m ago', color: 'bg-indigo-500' },
                                                    { name: 'Neha M.', action: 'Renewal', time: '1h ago', color: 'bg-sky-500' },
                                                ].map((item) => (
                                                    <div key={item.name} className="flex items-center gap-4">
                                                        <div className={`w-8 h-8 rounded-full ${item.color} flex items-center justify-center shadow-sm`}>
                                                            <span className="text-[10px] font-bold text-white">{item.name.slice(0, 2)}</span>
                                                        </div>
                                                        <div className="flex-1 min-w-0">
                                                            <p className="text-xs font-bold text-slate-900 truncate">{item.name}</p>
                                                            <p className="text-[10px] text-slate-500 font-medium">{item.action}</p>
                                                        </div>
                                                        <span className="text-[10px] text-slate-400 font-medium">{item.time}</span>
                                                    </div>
                                                ))}
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    )
}
