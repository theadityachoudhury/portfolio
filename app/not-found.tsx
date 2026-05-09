"use client";
import { motion } from "framer-motion";
import Link from "next/link";
import { ArrowLeft, Home } from "lucide-react";

export default function NotFound() {
    return (
        <div
            className="relative min-h-screen flex flex-col items-center justify-center overflow-hidden grid-bg text-white"
            style={{ backgroundColor: "#090009" }}
        >
            {/* Floating orbs */}
            <div className="absolute inset-0 pointer-events-none overflow-hidden">
                <div className="orb-1 absolute w-[500px] h-[500px] rounded-full bg-violet-600/15 blur-3xl" style={{ top: "-10%", left: "-10%" }} />
                <div className="orb-2 absolute w-[400px] h-[400px] rounded-full bg-fuchsia-500/10 blur-3xl" style={{ bottom: "0%", right: "-5%" }} />
            </div>

            <div className="relative z-10 text-center px-6">
                {/* 404 */}
                <motion.div
                    initial={{ opacity: 0, scale: 0.6 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ type: "spring", stiffness: 100, damping: 16 }}
                >
                    <p className="text-[10rem] md:text-[14rem] font-bold leading-none gradient-text select-none">
                        404
                    </p>
                </motion.div>

                {/* Message */}
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.2, type: "spring", stiffness: 100 }}
                >
                    <h1 className="text-2xl md:text-3xl font-bold text-white mb-3">
                        Page not found
                    </h1>
                    <p className="text-gray-400 text-base max-w-sm mx-auto mb-10">
                        Whatever you&apos;re looking for doesn&apos;t exist — or was never hosted to begin with.
                    </p>
                </motion.div>

                {/* Buttons */}
                <motion.div
                    className="flex flex-wrap gap-3 justify-center"
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.35, type: "spring", stiffness: 100 }}
                >
                    <Link href="/">
                        <motion.button
                            className="flex items-center gap-2 px-6 py-3 rounded-xl bg-gradient-to-r from-violet-600 to-fuchsia-600 text-white font-medium text-sm shadow-lg shadow-violet-900/40 glow-pulse"
                            whileHover={{ scale: 1.06, boxShadow: "0 0 30px rgba(168,85,247,0.5)" }}
                            whileTap={{ scale: 0.96 }}
                        >
                            <Home size={15} />
                            Go Home
                        </motion.button>
                    </Link>
                    <motion.button
                        className="flex items-center gap-2 px-6 py-3 rounded-xl glass-card border border-purple-500/30 text-gray-200 font-medium text-sm"
                        onClick={() => window.history.back()}
                        whileHover={{ scale: 1.06, borderColor: "rgba(168,85,247,0.6)" }}
                        whileTap={{ scale: 0.96 }}
                    >
                        <ArrowLeft size={15} />
                        Go Back
                    </motion.button>
                </motion.div>
            </div>
        </div>
    );
}
