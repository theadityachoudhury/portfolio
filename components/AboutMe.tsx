"use client";
import { motion, AnimatePresence } from "framer-motion";
import { useEffect, useState } from "react";
import { ArrowDown, Github, Instagram, Mail } from "lucide-react";
import Link from "next/link";

const roles = ["Full-Stack Developer", "Software Engineer", "Photographer", "CS Undergraduate"];

const bio = [
    "CS Graduate from KIIT University",
    "Junior Software Developer at EPAM Systems",
    "Building real-time web apps",
    "Capturing the world through a lens",
];

const letterVariants = {
    hidden: { opacity: 0, y: 60 },
    visible: (i: number) => ({
        opacity: 1,
        y: 0,
        transition: {
            type: "spring" as const,
            stiffness: 200,
            damping: 20,
            delay: i * 0.04,
        },
    }),
};

const containerVariants = {
    hidden: {},
    visible: { transition: { staggerChildren: 0.04 } },
};

const listVariants = {
    hidden: {},
    visible: { transition: { staggerChildren: 0.12, delayChildren: 1.2 } },
};

const listItemVariants = {
    hidden: { opacity: 0, x: -40 },
    visible: {
        opacity: 1,
        x: 0,
        transition: { type: "spring" as const, stiffness: 100, damping: 15 },
    },
};

export default function AboutMe() {
    const [roleIndex, setRoleIndex] = useState(0);

    useEffect(() => {
        const interval = setInterval(() => {
            setRoleIndex((prev) => (prev + 1) % roles.length);
        }, 2800);
        return () => clearInterval(interval);
    }, []);

    const name = "Aditya Choudhury";
    const words = name.split(" ");

    return (
        <section className="relative min-h-screen flex flex-col items-center justify-center overflow-hidden grid-bg pt-20">
            {/* Floating Orbs */}
            <div className="absolute inset-0 pointer-events-none overflow-hidden">
                <div className="orb-1 absolute w-[500px] h-[500px] rounded-full bg-violet-600/15 blur-3xl" style={{ top: "-10%", left: "-10%" }} />
                <div className="orb-2 absolute w-[400px] h-[400px] rounded-full bg-fuchsia-500/10 blur-3xl" style={{ bottom: "0%", right: "-5%" }} />
                <div className="orb-3 absolute w-[300px] h-[300px] rounded-full bg-purple-700/10 blur-2xl" style={{ top: "40%", left: "55%" }} />
            </div>

            {/* Content */}
            <div className="relative z-10 max-w-4xl mx-auto px-6 text-center">
                {/* Greeting */}
                <motion.p
                    className="text-gray-400 text-lg mb-4 tracking-widest uppercase"
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.2, duration: 0.6 }}
                >
                    Hello, World. I&apos;m
                </motion.p>

                {/* Name — letter-by-letter reveal */}
                <motion.h1
                    className="text-6xl md:text-8xl font-bold mb-6 flex flex-wrap justify-center gap-x-5 gap-y-1"
                    variants={containerVariants}
                    initial="hidden"
                    animate="visible"
                    aria-label={name}
                >
                    {words.map((word, wordIndex) => {
                        const letterOffset = words.slice(0, wordIndex).reduce((acc, w) => acc + w.length, 0) + wordIndex;
                        const isFirst = wordIndex === 0;
                        return (
                            <span key={wordIndex} style={{ display: "inline-flex", whiteSpace: "nowrap" }}>
                                {word.split("").map((char, charIndex) => (
                                    <motion.span
                                        key={charIndex}
                                        custom={letterOffset + charIndex}
                                        variants={letterVariants}
                                        className={isFirst ? "gradient-text" : "text-white"}
                                        style={{ display: "inline-block" }}
                                    >
                                        {char}
                                    </motion.span>
                                ))}
                            </span>
                        );
                    })}
                </motion.h1>

                {/* Cycling Role */}
                <div className="h-10 mb-8 flex items-center justify-center">
                    <AnimatePresence mode="wait">
                        <motion.span
                            key={roleIndex}
                            className="text-xl md:text-2xl text-violet-300 font-light"
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0, y: -20 }}
                            transition={{ duration: 0.4 }}
                        >
                            {roles[roleIndex]}
                        </motion.span>
                    </AnimatePresence>
                </div>

                {/* Bio List */}
                <motion.ul
                    className="flex flex-col items-center gap-2 mb-10"
                    variants={listVariants}
                    initial="hidden"
                    animate="visible"
                >
                    {bio.map((item, i) => (
                        <motion.li
                            key={i}
                            variants={listItemVariants}
                            className="flex items-center gap-2 text-gray-300 text-base md:text-lg"
                        >
                            <span className="w-1.5 h-1.5 rounded-full bg-gradient-to-r from-violet-500 to-fuchsia-500 flex-shrink-0" />
                            {item}
                        </motion.li>
                    ))}
                </motion.ul>

                {/* CTA Buttons */}
                <motion.div
                    className="flex flex-wrap gap-4 justify-center mb-12"
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 1.8, type: "spring", stiffness: 100 }}
                >
                    <Link href="mailto:aditya@adityachoudhury.com">
                        <motion.button
                            className="flex items-center gap-2 px-6 py-3 rounded-xl bg-gradient-to-r from-violet-600 to-fuchsia-600 text-white font-medium text-sm shadow-lg shadow-violet-900/40 glow-pulse"
                            whileHover={{ scale: 1.06, boxShadow: "0 0 30px rgba(168,85,247,0.5)" }}
                            whileTap={{ scale: 0.96 }}
                        >
                            <Mail size={16} />
                            Get in Touch
                        </motion.button>
                    </Link>
                    <Link href="https://github.com/theadityachoudhury" target="_blank">
                        <motion.button
                            className="flex items-center gap-2 px-6 py-3 rounded-xl glass-card text-gray-200 font-medium text-sm border border-purple-500/30"
                            whileHover={{ scale: 1.06, borderColor: "rgba(168,85,247,0.6)", boxShadow: "0 0 20px rgba(168,85,247,0.2)" }}
                            whileTap={{ scale: 0.96 }}
                        >
                            <Github size={16} />
                            GitHub
                        </motion.button>
                    </Link>
                    <Link href="https://instagram.com/the_aditya27" target="_blank">
                        <motion.button
                            className="flex items-center gap-2 px-6 py-3 rounded-xl glass-card text-gray-200 font-medium text-sm border border-purple-500/30"
                            whileHover={{ scale: 1.06, borderColor: "rgba(236,72,153,0.6)", boxShadow: "0 0 20px rgba(236,72,153,0.2)" }}
                            whileTap={{ scale: 0.96 }}
                        >
                            <Instagram size={16} />
                            Instagram
                        </motion.button>
                    </Link>
                </motion.div>
            </div>

            {/* Scroll Indicator */}
            <motion.div
                className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-1"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 2.2 }}
            >
                <span className="text-xs text-gray-500 tracking-widest uppercase">Scroll</span>
                <motion.div
                    animate={{ y: [0, 8, 0] }}
                    transition={{ repeat: Infinity, duration: 1.5, ease: "easeInOut" }}
                >
                    <ArrowDown size={18} className="text-violet-400" />
                </motion.div>
            </motion.div>
        </section>
    );
}
