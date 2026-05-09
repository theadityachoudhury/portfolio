"use client";
import { motion, useInView } from "framer-motion";
import { useRef } from "react";

export default function SectionName({ name, side }: { name: string; side: string }) {
    const ref = useRef(null);
    const isInView = useInView(ref, { once: true, margin: "-60px" });

    return (
        <div ref={ref} className="flex items-center gap-4 mb-10">
            {side !== "left" && (
                <motion.div
                    className="h-[2px] flex-grow rounded-full"
                    style={{
                        background: "linear-gradient(90deg, transparent, #a855f7, #ec4899)",
                        transformOrigin: "left",
                    }}
                    initial={{ scaleX: 0, opacity: 0 }}
                    animate={isInView ? { scaleX: 1, opacity: 1 } : { scaleX: 0, opacity: 0 }}
                    transition={{ duration: 0.8, ease: "easeOut", delay: 0.2 }}
                />
            )}

            <motion.h2
                className="text-3xl md:text-4xl font-bold whitespace-nowrap gradient-text"
                initial={{ opacity: 0, y: 20 }}
                animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
                transition={{ type: "spring", stiffness: 100, damping: 15, delay: 0.1 }}
            >
                {name}
            </motion.h2>

            {side === "left" && (
                <motion.div
                    className="h-[2px] flex-grow rounded-full"
                    style={{
                        background: "linear-gradient(90deg, #a855f7, #ec4899, transparent)",
                        transformOrigin: "left",
                    }}
                    initial={{ scaleX: 0, opacity: 0 }}
                    animate={isInView ? { scaleX: 1, opacity: 1 } : { scaleX: 0, opacity: 0 }}
                    transition={{ duration: 0.8, ease: "easeOut", delay: 0.2 }}
                />
            )}
        </div>
    );
}
