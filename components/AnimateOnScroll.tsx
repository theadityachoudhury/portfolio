"use client";
import { motion, useInView } from "framer-motion";
import { useRef } from "react";

interface AnimateOnScrollProps {
    children: React.ReactNode;
    className?: string;
    delay?: number;
    direction?: "up" | "down" | "left" | "right" | "scale";
    once?: boolean;
}

export default function AnimateOnScroll({
    children,
    className = "",
    delay = 0,
    direction = "up",
    once = true,
}: AnimateOnScrollProps) {
    const ref = useRef(null);
    const isInView = useInView(ref, { once, margin: "-80px" });

    const getInitial = () => {
        switch (direction) {
            case "up":    return { opacity: 0, y: 60 };
            case "down":  return { opacity: 0, y: -60 };
            case "left":  return { opacity: 0, x: 80 };
            case "right": return { opacity: 0, x: -80 };
            case "scale": return { opacity: 0, scale: 0.8 };
        }
    };

    const getAnimate = () => {
        switch (direction) {
            case "up":
            case "down":  return { opacity: 1, y: 0 };
            case "left":
            case "right": return { opacity: 1, x: 0 };
            case "scale": return { opacity: 1, scale: 1 };
        }
    };

    return (
        <motion.div
            ref={ref}
            className={className}
            initial={getInitial()}
            animate={isInView ? getAnimate() : getInitial()}
            transition={{
                type: "spring",
                stiffness: 80,
                damping: 18,
                delay,
            }}
        >
            {children}
        </motion.div>
    );
}
