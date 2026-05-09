"use client";
import { motion } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import { ExternalLink, Github, ArrowLeft, CheckCircle2, WifiOff } from "lucide-react";
import type { Project } from "@/utils/projects";

export default function ProjectPage({ data }: { data: Project }) {
    const typeColor = "from-violet-500 to-fuchsia-500";

    return (
        <div className="max-w-5xl mx-auto px-6 pb-24">
            {/* Back link */}
            <motion.div
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.1 }}
                className="mb-8"
            >
                <Link
                    href="/"
                    className="inline-flex items-center gap-2 text-sm text-gray-400 hover:text-violet-400 transition-colors"
                >
                    <ArrowLeft size={14} />
                    Back to portfolio
                </Link>
            </motion.div>

            {/* Header */}
            <motion.div
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ type: "spring", stiffness: 80, damping: 18 }}
                className="mb-8"
            >
                <div className="flex flex-wrap items-center gap-3 mb-3">
                    <span className={`text-xs font-semibold uppercase tracking-wider bg-gradient-to-r ${typeColor} bg-clip-text text-transparent`}>
                        {data.projectType}
                    </span>
                    <span className="text-xs text-gray-500 bg-purple-900/30 px-2 py-0.5 rounded-full">
                        {data.year}
                    </span>
                </div>
                <h1 className="text-5xl md:text-6xl font-bold gradient-text mb-4">{data.projectName}</h1>
                <p className="text-gray-300 text-xl leading-relaxed max-w-3xl">
                    {data.longDescription ?? data.description}
                </p>
            </motion.div>

            {/* Tech Stack */}
            <motion.div
                className="flex flex-wrap gap-2 mb-8"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.15 }}
            >
                {data.techStack.split(", ").map((tech) => (
                    <span
                        key={tech}
                        className="text-sm px-3 py-1 rounded-full border border-purple-500/30 text-purple-300 bg-purple-900/20"
                    >
                        {tech}
                    </span>
                ))}
            </motion.div>

            {/* Action Buttons */}
            <motion.div
                className="flex flex-wrap items-center gap-3 mb-10"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2 }}
            >
                {data.isLive ? (
                    <Link href={data.hostedLink} target="_blank">
                        <motion.button
                            className="flex items-center gap-2 px-5 py-2.5 rounded-xl bg-gradient-to-r from-violet-600 to-fuchsia-600 text-white text-sm font-medium shadow-lg shadow-violet-900/30"
                            whileHover={{ scale: 1.05, boxShadow: "0 0 25px rgba(168,85,247,0.4)" }}
                            whileTap={{ scale: 0.96 }}
                        >
                            <ExternalLink size={15} />
                            Live Demo
                        </motion.button>
                    </Link>
                ) : (
                    <div className="flex items-center gap-2 px-4 py-2 rounded-xl border border-amber-500/25 bg-amber-500/5 text-amber-400 text-sm">
                        <WifiOff size={13} />
                        Not currently hosted
                    </div>
                )}
                <Link href={data.githubLink} target="_blank">
                    <motion.button
                        className="flex items-center gap-2 px-5 py-2.5 rounded-xl glass-card border border-purple-500/30 text-gray-200 text-sm font-medium"
                        whileHover={{ scale: 1.05, borderColor: "rgba(168,85,247,0.6)" }}
                        whileTap={{ scale: 0.96 }}
                    >
                        <Github size={15} />
                        Source Code
                    </motion.button>
                </Link>
            </motion.div>

            {/* Hero Image */}
            <motion.div
                className="relative rounded-2xl overflow-hidden mb-12 border border-purple-500/20 shadow-2xl shadow-purple-900/20"
                initial={{ opacity: 0, scale: 0.96 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.25, type: "spring", stiffness: 80 }}
                style={{ height: "400px" }}
            >
                <Image
                    src={data.projectImage}
                    alt={data.projectName}
                    fill
                    className="object-cover"
                    priority
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#090009]/60 to-transparent" />
            </motion.div>

            {/* Features */}
            {data.features && data.features.length > 0 && (
                <motion.div
                    initial={{ opacity: 0, y: 40 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.3, type: "spring", stiffness: 80 }}
                >
                    <h2 className="text-2xl font-bold mb-6 gradient-text">Features</h2>
                    <div className="grid md:grid-cols-2 gap-4">
                        {data.features.map((feature, i) => (
                            <motion.div
                                key={i}
                                className="glass-card rounded-2xl p-5 border border-purple-500/20"
                                initial={{ opacity: 0, y: 30 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ delay: i * 0.08, type: "spring", stiffness: 100 }}
                                whileHover={{
                                    borderColor: "rgba(168,85,247,0.4)",
                                    boxShadow: "0 0 25px rgba(168,85,247,0.15)",
                                }}
                            >
                                <h3 className="text-base font-semibold text-violet-300 mb-3">{feature.title}</h3>
                                <ul className="space-y-1.5">
                                    {feature.details.map((detail, j) => (
                                        <li key={j} className="flex items-start gap-2 text-sm text-gray-400">
                                            <CheckCircle2 size={14} className="text-fuchsia-500 mt-0.5 flex-shrink-0" />
                                            {detail}
                                        </li>
                                    ))}
                                </ul>
                            </motion.div>
                        ))}
                    </div>
                </motion.div>
            )}
        </div>
    );
}
