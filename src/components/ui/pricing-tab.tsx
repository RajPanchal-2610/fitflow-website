"use client"

import * as React from "react"
import { motion } from "framer-motion"

import { cn } from "@/lib/utils"
import { Badge } from "@/components/ui/badge"

interface TabProps {
    text: string
    selected: boolean
    setSelected: (text: string) => void
    discount?: boolean
    discountLabel?: string
}

export function Tab({
    text,
    selected,
    setSelected,
    discount = false,
    discountLabel = "Save 20%",
}: TabProps) {
    return (
        <button
            onClick={() => setSelected(text)}
            className={cn(
                "relative w-fit px-4 py-2 text-sm font-semibold capitalize",
                "text-foreground transition-colors",
                discount && "flex items-center justify-center gap-2.5"
            )}
        >
            <span className="relative z-10">{text}</span>
            {selected && (
                <motion.span
                    layoutId="tab"
                    transition={{ type: "spring", duration: 0.4 }}
                    className="absolute inset-0 z-0 rounded-full bg-white shadow-md dark:bg-slate-800"
                />
            )}
            {discount && (
                <motion.div
                    initial={{ opacity: 0, scale: 0.8, x: -5 }}
                    animate={{ opacity: 1, scale: 1, x: 0 }}
                    transition={{ type: "spring", stiffness: 400, damping: 25 }}
                >
                    <Badge
                        variant="default"
                        className={cn(
                            "relative z-10 whitespace-nowrap shadow-sm border-0 bg-emerald-500 hover:bg-emerald-600 text-white px-2 py-0.5 text-[10px] uppercase font-black tracking-wider",
                            !selected && "opacity-50"
                        )}
                    >
                        {discountLabel}
                    </Badge>
                </motion.div>
            )}
        </button>
    )
}
