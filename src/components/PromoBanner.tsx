import { useState, useEffect } from "react";
import { TicketPercent, X, ArrowRight, Sparkles } from "lucide-react";
import { createClient } from "@supabase/supabase-js";
import { motion, AnimatePresence } from "framer-motion";

// Initialize supabase specifically for this component if not already provided via context/lib
const supabaseUrl = import.meta.env.VITE_SUPABASE_URL;
const supabaseKey = import.meta.env.VITE_SUPABASE_ANON_KEY;
const supabase = createClient(supabaseUrl, supabaseKey);

export default function PromoBanner() {
    const [coupon, setCoupon] = useState<any>(null);
    const [isVisible, setIsVisible] = useState(true);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchPromoCoupon = async () => {
            try {
                // Fetch the latest active coupon
                const { data, error } = await supabase
                    .from('coupons')
                    .select('*, usage:coupon_usage(count)')
                    .eq('is_active', true)
                    .order('created_at', { ascending: false });

                if (error) throw error;

                // Find first coupon that has usage < 20
                const validCoupon = data?.find((c: any) => {
                    const usageCount = c.usage?.[0]?.count || 0;
                    return usageCount < 20;
                });

                if (validCoupon) {
                    setCoupon({
                        ...validCoupon,
                        usage_count: validCoupon.usage?.[0]?.count || 0
                    });
                }
            } catch (err) {
                console.error("Error fetching promo coupon:", err);
            } finally {
                setLoading(false);
            }
        };

        fetchPromoCoupon();
    }, []);

    useEffect(() => {
        if (isVisible && coupon) {
            document.documentElement.style.setProperty('--banner-height', '44px');
        } else {
            document.documentElement.style.setProperty('--banner-height', '0px');
        }
    }, [isVisible, coupon]);

    if (!isVisible || loading || !coupon) return null;

    const remaining = 20 - coupon.usage_count;

    return (
        <AnimatePresence>
            {isVisible && (
                <motion.div 
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: 'auto', opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    className="fixed top-0 left-0 right-0 isolate bg-gradient-to-r from-blue-700 via-blue-600 to-sky-500 text-white overflow-hidden shadow-lg z-[100]"
                >
                    <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-20 mix-blend-soft-light pointer-events-none"></div>
                    
                    <div className="relative z-10 max-w-7xl mx-auto px-4 py-2 sm:px-6 lg:px-8">
                        <div className="flex items-center justify-between flex-wrap gap-x-6 gap-y-2">
                            <div className="flex-1 flex items-center gap-x-4">
                                <div className="hidden sm:flex h-8 w-8 items-center justify-center rounded-lg bg-white/20 backdrop-blur-sm">
                                    <Sparkles className="h-4 w-4 text-yellow-300" />
                                </div>
                                <p className="text-sm sm:text-base font-medium flex items-center flex-wrap gap-x-2">
                                    <span className="bg-white/20 px-2 py-0.5 rounded backdrop-blur-sm text-xs uppercase tracking-wider font-bold">
                                        Limited Offer
                                    </span>
                                    <span>
                                        First 20 users get <span className="font-bold underline decoration-yellow-300 underline-offset-4">{coupon.discount_type === 'PERCENTAGE' ? `${coupon.discount_value}%` : `₹${coupon.discount_value}`} OFF</span> with code:
                                    </span>
                                    <span className="inline-flex items-center px-2.5 py-0.5 rounded-md text-sm font-black bg-yellow-400 text-slate-900 shadow-sm border border-yellow-200 uppercase tracking-tighter mx-1 animate-pulse">
                                        {coupon.code}
                                    </span>
                                </p>
                            </div>

                            <div className="flex items-center gap-x-4">
                                <div className="flex items-center bg-black/20 rounded-full px-3 py-1 backdrop-blur-md border border-white/10">
                                    <div className="h-2 w-2 rounded-full bg-green-400 animate-ping mr-2"></div>
                                    <span className="text-[10px] sm:text-xs font-bold uppercase tracking-widest text-green-300">
                                        {remaining} Slots Remaining
                                    </span>
                                </div>
                                
                                <a
                                    href={import.meta.env.VITE_DASHBOARD_URL + "/auth/register"}
                                    className="flex-none rounded-full bg-white px-4 py-1.5 text-xs sm:text-sm font-bold text-blue-600 shadow-xl hover:bg-yellow-400 hover:text-slate-900 transition-all duration-300 flex items-center gap-2 group"
                                >
                                    Get Started <ArrowRight className="h-3 w-3 group-hover:translate-x-1 transition-transform" />
                                </a>

                                <button
                                    onClick={() => setIsVisible(false)}
                                    className="text-white/70 hover:text-white transition-colors"
                                >
                                    <X className="h-5 w-5" />
                                </button>
                            </div>
                        </div>
                    </div>
                    
                    {/* Progress bar line */}
                    <div className="h-0.5 w-full bg-black/20">
                        <motion.div 
                            initial={{ width: 0 }}
                            animate={{ width: `${(coupon.usage_count / 20) * 100}%` }}
                            className="h-full bg-yellow-400"
                        />
                    </div>
                </motion.div>
            )}
        </AnimatePresence>
    );
}
